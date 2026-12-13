import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { corsOrigin } from '../common/origins.js';
import { Logger } from '@nestjs/common';
import { Notification } from '@prisma/client';

@WebSocketGateway({
  cors: { origin: corsOrigin, credentials: true },
  transports: ['websocket', 'polling'],
  allowUpgrades: true,
})
export class NotificationGateway implements OnGatewayInit {
  @WebSocketServer() server: Server;
  private readonly logger = new Logger(NotificationGateway.name);

  afterInit(_server: Server): void {
    this.logger.log('NotificationGateway initialized (shares Socket.IO server with TrackingGateway)');
  }

  @SubscribeMessage('joinAdminNotifications')
  async handleJoinAdminNotifications(
    @ConnectedSocket() client: Socket,
    @MessageBody() _payload: unknown,
  ) {
    // client.data.user is set by TrackingGateway.handleConnection on connect.
    // Only authenticated admins reach this point with a user attached.
    if (!client.data.user) {
      client.emit('error', { message: 'Authentication required' });
      return;
    }

    await client.join('admin:notifications');
    client.emit('joined', { room: 'admin:notifications' });
  }

  notifyNewNotification(notification: Notification) {
    this.server.to('admin:notifications').emit('admin:notification:new', {
      id: notification.id,
      title: notification.title,
      message: notification.message,
      type: notification.type,
      relatedEntityId: notification.relatedEntityId,
      relatedEntityType: notification.relatedEntityType,
      isRead: notification.isRead,
      createdAt: notification.createdAt,
    });
  }
}
