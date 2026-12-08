import { Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { OnGatewayConnection, OnGatewayInit, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import type { Server, Socket } from 'socket.io';
import { WS_OPTIONS } from '../common/cors.js';
import { AdminEvents } from './admin-events.service.js';

// Customers connect with no token. Admins connect with io(URL, { auth: { token } }) and join the "admins" room,
// where they get "contact:new", "quote:new" and "quote:updated". A bad or expired token is disconnected.
@WebSocketGateway(WS_OPTIONS)
export class RealtimeGateway implements OnGatewayInit, OnGatewayConnection {
  private readonly log = new Logger(RealtimeGateway.name);
  @WebSocketServer() server: Server;

  constructor(
    private readonly jwt: JwtService,
    private readonly events: AdminEvents,
  ) {}

  afterInit(server: Server) {
    this.events.server = server;
  }

  async handleConnection(client: Socket) {
    const token = client.handshake.auth?.token as string | undefined;
    if (!token) return;
    try {
      const payload = await this.jwt.verifyAsync(token);
      client.data.user = { id: payload.sub, email: payload.email };
      await client.join('admins');
    } catch {
      this.log.warn('Socket with a bad admin token was disconnected');
      client.emit('exception', { message: 'Your session has expired. Sign in again.' });
      client.disconnect(true);
    }
  }
}
