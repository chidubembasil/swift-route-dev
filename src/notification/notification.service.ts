import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
  forwardRef,
  Inject,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  Prisma,
  Notification,
  NotificationType,
} from '@prisma/client';
import { NotificationGateway } from './notification.gateway.js';
import { CreateNotificationDto } from './dto/create-notification.dto.js';
import { NotificationQueryDto } from './dto/create-notification.dto.js';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(
    private readonly prisma: PrismaService,
    @Inject(forwardRef(() => NotificationGateway))
    private readonly gateway: NotificationGateway,
  ) {}

  /**
   * Creates a notification for a single administrator and broadcasts it in
   * real time after the database write succeeds.
   */
  async createNotification(dto: CreateNotificationDto): Promise<Notification> {
    const notification = await this.prisma.notification.create({
      data: {
        adminId: dto.adminId,
        title: dto.title,
        message: dto.message,
        type: dto.type,
        relatedEntityId: dto.relatedEntityId,
        relatedEntityType: dto.relatedEntityType,
      },
    });

    this.logger.log(
      `Notification created for admin ${dto.adminId}: ${dto.type}`,
    );

    // Broadcast only after the database write succeeds.
    this.gateway.notifyNewNotification(notification);

    return notification;
  }

  /**
   * Creates the same notification for every administrator (one row per admin
   * so each has independent read state).
   */
  async createNotificationForAllAdmins({
    title,
    message,
    type,
    relatedEntityId,
    relatedEntityType,
  }: {
    title: string;
    message: string;
    type: NotificationType;
    relatedEntityId?: string;
    relatedEntityType?: string;
  }): Promise<Notification[]> {
    const admins = await this.prisma.admin.findMany({
      select: { id: true },
    });

    const notifications: Notification[] = [];
    for (const admin of admins) {
      const notification = await this.createNotification({
        adminId: admin.id,
        title,
        message,
        type,
        relatedEntityId,
        relatedEntityType,
      });
      notifications.push(notification);
    }

    return notifications;
  }

  async getNotifications(adminId: string, query: NotificationQueryDto) {
    const { page = '1', limit = '20', isRead, type } = query;
    const take = Math.min(Math.max(Number(limit) || 20, 1), 100);
    const skip = (Math.max(Number(page) || 1, 1) - 1) * take;

    const where: Prisma.NotificationWhereInput = {
      adminId,
    };
    if (isRead !== undefined) {
      where.isRead = isRead === 'true';
    }
    if (type) {
      where.type = type;
    }

    const [data, total] = await this.prisma.$transaction([
      this.prisma.notification.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.notification.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page: Number(page),
        limit: take,
        totalPages: Math.ceil(total / take),
      },
    };
  }

  async getUnreadCount(adminId: string): Promise<{ count: number }> {
    const count = await this.prisma.notification.count({
      where: { adminId, isRead: false },
    });
    return { count };
  }

  async markAsRead(
    adminId: string,
    notificationId: string,
  ): Promise<Notification> {
    const notification = await this.prisma.notification.findUnique({
      where: { id: notificationId },
    });
    if (!notification) {
      throw new NotFoundException('Notification not found');
    }
    if (notification.adminId !== adminId) {
      throw new ForbiddenException(
        'You are not authorized to access this notification',
      );
    }

    return this.prisma.notification.update({
      where: { id: notificationId },
      data: { isRead: true, readAt: new Date() },
    });
  }

  async markAllRead(adminId: string): Promise<{ count: number }> {
    const result = await this.prisma.notification.updateMany({
      where: { adminId, isRead: false },
      data: { isRead: true, readAt: new Date() },
    });
    return { count: result.count };
  }

  async deleteNotification(
    adminId: string,
    notificationId: string,
  ): Promise<{ id: string }> {
    const notification = await this.prisma.notification.findUnique({
      where: { id: notificationId },
    });
    if (!notification) {
      throw new NotFoundException('Notification not found');
    }
    if (notification.adminId !== adminId) {
      throw new ForbiddenException(
        'You are not authorized to delete this notification',
      );
    }

    await this.prisma.notification.delete({
      where: { id: notificationId },
    });
    return { id: notificationId };
  }
}
