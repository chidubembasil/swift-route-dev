import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { corsOrigin } from '../common/origins.js';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';

@WebSocketGateway({
  cors: { origin: corsOrigin, credentials: true },
  transports: ['websocket', 'polling'],
  allowUpgrades: true,
})
export class TrackingGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server;
  private readonly logger = new Logger(TrackingGateway.name);

  constructor(
    private readonly jwt: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  afterInit(_server: Server): void {
    this.logger.log('TrackingGateway initialized');
  }

  async handleConnection(client: Socket): Promise<void> {
    const token =
      client.handshake.auth?.token ?? client.handshake.query?.token;

    if (token) {
      try {
        const payload = await this.jwt.verifyAsync(token);
        client.data.user = { id: payload.sub, email: payload.email };
        await client.join('admins');
        this.logger.log(`Admin connected: ${client.id}`);
      } catch {
        client.data.user = undefined;
      }
    }
  }

  // Live updates for the admin desk (clients that connected with an admin token).
  toAdmins(event: string, payload: unknown): void {
    this.server?.to('admins').emit(event, payload);
  }

  handleDisconnect(client: Socket): void {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('joinShipment')
  async handleJoinShipment(
    @ConnectedSocket() client: Socket,
    @MessageBody()
    payload: { trackingId?: string; trackingNumber?: string; customerEmail?: string },
  ) {
    let trackingId: string | undefined;

    if (client.data.user) {
      // Authenticated admin can join any shipment room by internal tracking id.
      trackingId = payload.trackingId;
      if (!trackingId) {
        client.emit('error', { message: 'trackingId is required' });
        return;
      }
    } else {
      // Customer joins statelessly using tracking number + customer email.
      const { trackingNumber, customerEmail } = payload;
      if (!trackingNumber || !customerEmail) {
        client.emit('error', {
          message: 'trackingNumber and customerEmail are required',
        });
        return;
      }
      const tracking = await this.prisma.tracking.findUnique({
        where: { trackingNumber },
        include: { quote: true },
      });
      if (!tracking) {
        client.emit('error', { message: 'Shipment not found' });
        return;
      }
      if (
        tracking.quote.customerEmail.toLowerCase() !==
        customerEmail.toLowerCase()
      ) {
        client.emit('error', {
          message: 'You are not authorized to join this shipment',
        });
        return;
      }
      trackingId = tracking.id;
    }

    await client.join(`shipment:${trackingId}`);
    client.emit('joined', { trackingId, trackingNumber: payload.trackingNumber });
  }

  @SubscribeMessage('leaveShipment')
  handleLeaveShipment(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { trackingId: string },
  ) {
    void client.leave(`shipment:${payload.trackingId}`);
    client.emit('left', { trackingId: payload.trackingId });
  }

  notifyStatusUpdate(trackingId: string, data: unknown) {
    this.server.to(`shipment:${trackingId}`).emit('tracking:status_updated', data);
  }

  notifyLocationUpdate(trackingId: string, data: unknown) {
    this.server.to(`shipment:${trackingId}`).emit('tracking:location_updated', data);
  }

  notifyNewShipment(data: unknown) {
    this.server.to('admins').emit('shipment:created', data);
  }
}
