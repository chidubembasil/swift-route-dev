import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
  InternalServerErrorException,
  Logger,
  forwardRef,
  Inject,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  Prisma,
  TrackingStatus,
  NotificationType,
} from '@prisma/client';
import { TrackingGateway } from './tracking.gateway.js';
import { NotificationService } from '../notification/notification.service.js';
import { generateTrackingNumber } from '../common/utils/generate-tracking-code.js';
import { UpdateTrackingStatusDto } from './dto/update-tracking-status.dto.js';
import { UpdateEstimatedDeliveryDto } from './dto/update-estimated-delivery.dto.js';
import { TrackingLocationDto } from './dto/tracking-location.dto.js';
import { TrackingQueryDto } from './dto/tracking-query.dto.js';

type TrackingTx = Pick<
  Prisma.TransactionClient,
  'tracking' | 'trackingEvent' | 'trackingLocation'
>;

const ALLOWED_TRANSITIONS: Record<TrackingStatus, TrackingStatus[]> = {
  [TrackingStatus.pending_pickup]: [
    TrackingStatus.picked_up,
    TrackingStatus.in_transit,
    TrackingStatus.delayed,
    TrackingStatus.failed,
    TrackingStatus.returned,
  ],
  [TrackingStatus.picked_up]: [
    TrackingStatus.in_transit,
    TrackingStatus.out_for_delivery,
    TrackingStatus.delayed,
    TrackingStatus.failed,
    TrackingStatus.returned,
  ],
  [TrackingStatus.in_transit]: [
    TrackingStatus.out_for_delivery,
    TrackingStatus.delayed,
    TrackingStatus.failed,
    TrackingStatus.returned,
  ],
  [TrackingStatus.out_for_delivery]: [
    TrackingStatus.delivered,
    TrackingStatus.delayed,
    TrackingStatus.failed,
    TrackingStatus.returned,
  ],
  [TrackingStatus.delivered]: [],
  [TrackingStatus.delayed]: [
    TrackingStatus.in_transit,
    TrackingStatus.out_for_delivery,
    TrackingStatus.failed,
    TrackingStatus.returned,
  ],
  [TrackingStatus.failed]: [
    TrackingStatus.pending_pickup,
    TrackingStatus.in_transit,
    TrackingStatus.out_for_delivery,
    TrackingStatus.returned,
  ],
  [TrackingStatus.returned]: [],
};

@Injectable()
export class TrackingService {
  private readonly logger = new Logger(TrackingService.name);

  constructor(
    private readonly prisma: PrismaService,
    @Inject(forwardRef(() => TrackingGateway))
    private readonly gateway: TrackingGateway,
    private readonly notificationService: NotificationService,
  ) {}

  /**
   * Creates a Tracking record and its initial TrackingEvent when a quote is
   * accepted / booking is confirmed. Runs inside a Prisma transaction with
   * P2002 retry handling for unique tracking numbers.
   */
  async createTrackingOnBookingConfirmed(quoteId: string) {
    const MAX_RETRIES = 5;
    let lastError: unknown;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        const existing = await this.prisma.tracking.findUnique({
          where: { quoteId },
        });
        if (existing) return existing;

        const trackingNumber = generateTrackingNumber();
        return await this.prisma.$transaction(async (tx) => {
          const existing2 = await tx.tracking.findUnique({ where: { quoteId } });
          if (existing2) return existing2;
          return this.persistTracking(tx, quoteId, trackingNumber);
        });
      } catch (e: unknown) {
        lastError = e;
        if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
          if (attempt === MAX_RETRIES) break;
          continue;
        }
        throw e;
      }
    }

    throw new InternalServerErrorException(
      'Unable to generate a unique tracking number',
      { cause: lastError },
    );
  }

  /**
   * Creates a Tracking record inside an already-open transaction (used by the
   * quote booking confirmation workflow so both commit atomically).
   */
  async createTrackingInTransaction(tx: TrackingTx, quoteId: string) {
    const MAX_RETRIES = 5;
    let lastError: unknown;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        const existing = await tx.tracking.findUnique({ where: { quoteId } });
        if (existing) return existing;
        const trackingNumber = generateTrackingNumber();
        return await this.persistTracking(tx, quoteId, trackingNumber);
      } catch (e: unknown) {
        lastError = e;
        if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
          if (attempt === MAX_RETRIES) break;
          continue;
        }
        throw e;
      }
    }

    throw new InternalServerErrorException(
      'Unable to generate a unique tracking number',
      { cause: lastError },
    );
  }

  private async persistTracking(
    tx: TrackingTx,
    quoteId: string,
    trackingNumber: string,
  ) {
    const tracking = await tx.tracking.create({
      data: {
        quoteId,
        trackingNumber,
        status: TrackingStatus.pending_pickup,
      },
    });

    await tx.trackingEvent.create({
      data: {
        trackingId: tracking.id,
        status: TrackingStatus.pending_pickup,
        description: 'Booking confirmed. Shipment created and awaiting pickup.',
      },
    });

    return tracking;
  }

  async getAllShipments(query: TrackingQueryDto) {
    const {
      page = 1,
      limit = 20,
      status,
      trackingNumber,
      startDate,
      endDate,
    } = query;
    const take = Math.min(Math.max(Number(limit ?? 20), 1), 100);
    const skip = (Math.max(Number(page ?? 1), 1) - 1) * take;

    const where: Prisma.TrackingWhereInput = {};
    if (status) where.status = status;
    if (trackingNumber) {
      where.trackingNumber = { contains: trackingNumber, mode: 'insensitive' };
    }
    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = new Date(startDate);
      if (endDate) where.createdAt.lte = new Date(endDate);
    }

    const [data, total] = await this.prisma.$transaction([
      this.prisma.tracking.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          quote: {
            select: {
              customerName: true,
              customerEmail: true,
              phoneNumber: true,
              whereFrom: true,
              whereTo: true,
              whatItIs: true,
              when: true,
              price: true,
              response: true,
              createdAt: true,
            },
          },
          locations: { take: 1, orderBy: { recordedAt: 'desc' } },
        },
      }),
      this.prisma.tracking.count({ where }),
    ]);

    return {
      data: data.map((t) => this.shipmentToAdminResponse(t)),
      meta: {
        total,
        page: Number(page),
        limit: take,
        totalPages: Math.ceil(total / take),
      },
    };
  }

  async getShipmentById(id: string) {
    const tracking = await this.prisma.tracking.findUnique({
      where: { id },
      include: {
        quote: true,
        events: { orderBy: { createdAt: 'desc' } },
        locations: { orderBy: { recordedAt: 'desc' }, take: 100 },
      },
    });
    if (!tracking) throw new NotFoundException('Shipment not found');
    return this.shipmentToAdminResponse(tracking, {
      includeEvents: true,
      includeLocations: true,
    });
  }

  async getShipmentByTrackingNumber(trackingNumber: string) {
    const tracking = await this.prisma.tracking.findUnique({
      where: { trackingNumber },
      include: {
        quote: true,
        events: { orderBy: { createdAt: 'desc' } },
        locations: { orderBy: { recordedAt: 'desc' }, take: 100 },
      },
    });
    if (!tracking) throw new NotFoundException('Shipment not found');
    return this.shipmentToAdminResponse(tracking, {
      includeEvents: true,
      includeLocations: true,
    });
  }

  async updateShipmentStatus(trackingId: string, dto: UpdateTrackingStatusDto) {
    const tracking = await this.prisma.tracking.findUnique({
      where: { id: trackingId },
    });
    if (!tracking) throw new NotFoundException('Shipment not found');

    if (!dto.isCorrection) {
      const allowed = ALLOWED_TRANSITIONS[tracking.status];
      if (!allowed.includes(dto.status)) {
        throw new BadRequestException(
          `Invalid status transition from ${tracking.status} to ${dto.status}`,
        );
      }
    }

    const updated = await this.prisma.$transaction(async (tx) => {
      const data: Prisma.TrackingUpdateInput = { status: dto.status };
      if (dto.status === TrackingStatus.delivered) {
        data.deliveredAt = new Date();
      }

      const u = await tx.tracking.update({
        where: { id: trackingId },
        data,
      });

      await tx.trackingEvent.create({
        data: {
          trackingId,
          status: dto.status,
          description:
            dto.description ?? `Status updated to ${dto.status}`,
          location: dto.location,
          latitude: dto.latitude,
          longitude: dto.longitude,
        },
      });

      return u;
    });

    this.logger.log(
      `Shipment ${trackingId} status updated to ${updated.status}`,
    );

    // Broadcast only after the database transaction commits successfully.
    this.gateway.notifyStatusUpdate(trackingId, {
      trackingId,
      trackingNumber: tracking.trackingNumber,
      status: updated.status,
      deliveredAt: updated.deliveredAt,
      description: dto.description,
      isCorrection: dto.isCorrection,
      updatedAt: updated.updatedAt,
    });

    // Notify administrators of the shipment status change.
    try{
      if (updated.status === TrackingStatus.delivered) {
        await this.notificationService.createNotificationForAllAdmins({
          title: 'Shipment Delivered',
          message: `Shipment ${tracking.trackingNumber} has been delivered.`,
          type: NotificationType.SHIPMENT_DELIVERED,
          relatedEntityId: trackingId,
          relatedEntityType: 'tracking',
        });
      } else {
        await this.notificationService.createNotificationForAllAdmins({
          title: 'Shipment Status Updated',
          message: `Shipment ${tracking.trackingNumber} status changed to ${updated.status}.`,
          type: NotificationType.SHIPMENT_STATUS_UPDATED,
          relatedEntityId: trackingId,
          relatedEntityType: 'tracking',
        });
      }
    }catch(e){
      console.error('Failed to create shipment-status notification:', e);
    }

    return updated;
  }

  async updateEstimatedDelivery(
    id: string,
    dto: UpdateEstimatedDeliveryDto,
  ) {
    const tracking = await this.prisma.tracking.findUnique({
      where: { id },
    });
    if (!tracking) throw new NotFoundException('Shipment not found');

    return this.prisma.tracking.update({
      where: { id },
      data: { estimatedDelivery: new Date(dto.estimatedDelivery) },
    });
  }

  async getShipmentEvents(trackingId: string) {
    const tracking = await this.prisma.tracking.findUnique({
      where: { id: trackingId },
      select: { id: true },
    });
    if (!tracking) throw new NotFoundException('Shipment not found');

    return this.prisma.trackingEvent.findMany({
      where: { trackingId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getShipmentLocations(trackingId: string) {
    const tracking = await this.prisma.tracking.findUnique({
      where: { id: trackingId },
      select: { id: true },
    });
    if (!tracking) throw new NotFoundException('Shipment not found');

    return this.prisma.trackingLocation.findMany({
      where: { trackingId },
      orderBy: { recordedAt: 'desc' },
    });
  }

  /**
   * Receives a courier GPS update, validates it, persists it atomically, and
   * broadcasts the new coordinates.
   */
  async submitCourierLocation(
    trackingId: string,
    dto: TrackingLocationDto,
    courierId: string,
  ) {
    const tracking = await this.prisma.tracking.findUnique({
      where: { id: trackingId },
    });
    if (!tracking) throw new NotFoundException('Shipment not found');

    if (
      tracking.status !== TrackingStatus.picked_up &&
      tracking.status !== TrackingStatus.in_transit &&
      tracking.status !== TrackingStatus.out_for_delivery
    ) {
      throw new BadRequestException(
        'GPS updates are only accepted for shipments actively being delivered',
      );
    }

    const recordedAt = dto.recordedAt ? new Date(dto.recordedAt) : new Date();

    if (tracking.lastLocationAt && recordedAt <= tracking.lastLocationAt) {
      throw new BadRequestException(
        'Stale GPS update: recordedAt must be after the last recorded location',
      );
    }

    const location = await this.prisma.$transaction(async (tx) => {
      const loc = await tx.trackingLocation.create({
        data: {
          trackingId,
          latitude: dto.latitude,
          longitude: dto.longitude,
          accuracyMeters: dto.accuracyMeters,
          speedKph: dto.speedKph,
          heading: dto.heading,
          recordedAt,
        },
      });

      await tx.tracking.update({
        where: { id: trackingId },
        data: {
          currentLatitude: dto.latitude,
          currentLongitude: dto.longitude,
          lastLocationAt: recordedAt,
        },
      });

      return loc;
    });

    this.logger.log(
      `GPS location saved for shipment ${trackingId}`,
    );

    // Broadcast only after the database transaction commits successfully.
    this.gateway.notifyLocationUpdate(trackingId, {
      trackingId,
      trackingNumber: tracking.trackingNumber,
      latitude: dto.latitude,
      longitude: dto.longitude,
      accuracyMeters: dto.accuracyMeters,
      speedKph: dto.speedKph,
      heading: dto.heading,
      recordedAt,
      courierId,
    });

    return location;
  }

  /**
   * Public customer tracking lookup. Authorized by tracking number AND the
   * customer email on the quote. A tracking number alone is not sufficient.
   */
  async getCustomerTracking(trackingNumber: string, customerEmail: string) {
    const tracking = await this.prisma.tracking.findUnique({
      where: { trackingNumber },
      include: {
        quote: true,
        events: {
          take: 100,
          orderBy: { createdAt: 'desc' },
        },
        locations: { take: 1, orderBy: { recordedAt: 'desc' } },
      },
    });
    if (!tracking) throw new NotFoundException('Shipment not found');

    if (
      tracking.quote.customerEmail.toLowerCase() !==
      customerEmail.toLowerCase()
    ) {
      throw new ForbiddenException(
        'You are not authorized to view this shipment',
      );
    }

    const latest = tracking.locations?.[0];
    return {
      trackingNumber: tracking.trackingNumber,
      status: tracking.status,
      pickupAddress: tracking.quote.whereFrom,
      destinationAddress: tracking.quote.whereTo,
      goods: tracking.quote.whatItIs,
      estimatedDelivery: tracking.estimatedDelivery,
      deliveredAt: tracking.deliveredAt,
      latestLocation: latest
        ? {
            latitude: latest.latitude,
            longitude: latest.longitude,
            recordedAt: latest.recordedAt,
          }
        : null,
      events: (tracking.events ?? []).map((e) => ({
        status: e.status,
        description: e.description,
        location: e.location,
        createdAt: e.createdAt,
      })),
    };
  }

  async getCustomerTrackingEvents(
    trackingNumber: string,
    customerEmail: string,
  ) {
    const tracking = await this.prisma.tracking.findUnique({
      where: { trackingNumber },
      include: { quote: true },
    });
    if (!tracking) throw new NotFoundException('Shipment not found');

    if (
      tracking.quote.customerEmail.toLowerCase() !==
      customerEmail.toLowerCase()
    ) {
      throw new ForbiddenException(
        'You are not authorized to view this shipment',
      );
    }

    return this.prisma.trackingEvent.findMany({
      where: { trackingId: tracking.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Stateless authorization used by the gateway to let a customer join their
   * shipment room. Requires tracking number + customer email.
   */
  async findForPublic(trackingNumber: string, customerEmail: string) {
    const tracking = await this.prisma.tracking.findUnique({
      where: { trackingNumber },
      include: { quote: true },
    });
    if (!tracking) throw new NotFoundException('Shipment not found');

    if (
      tracking.quote.customerEmail.toLowerCase() !==
      customerEmail.toLowerCase()
    ) {
      throw new ForbiddenException(
        'You are not authorized to join this shipment',
      );
    }

    return tracking;
  }

  private shipmentToAdminResponse(
    tracking: any,
    opts: { includeEvents?: boolean; includeLocations?: boolean } = {},
  ) {
    const latest = tracking.locations?.[0];
    return {
      id: tracking.id, // needed for PATCH /admin/shipments/:id/status
      quoteId: tracking.quoteId,
      trackingNumber: tracking.trackingNumber,
      status: tracking.status,
      estimatedDelivery: tracking.estimatedDelivery,
      deliveredAt: tracking.deliveredAt,
      currentLatitude: tracking.currentLatitude,
      currentLongitude: tracking.currentLongitude,
      lastLocationAt: tracking.lastLocationAt,
      createdAt: tracking.createdAt,
      updatedAt: tracking.updatedAt,
      quote: tracking.quote
        ? {
            customerName: tracking.quote.customerName,
            customerEmail: tracking.quote.customerEmail,
            phoneNumber: tracking.quote.phoneNumber,
            whereFrom: tracking.quote.whereFrom,
            whereTo: tracking.quote.whereTo,
            whatItIs: tracking.quote.whatItIs,
            when: tracking.quote.when,
            price: tracking.quote.price,
            response: tracking.quote.response,
          }
        : null,
      latestLocation: latest
        ? {
            latitude: latest.latitude,
            longitude: latest.longitude,
            recordedAt: latest.recordedAt,
          }
        : null,
      ...(opts.includeEvents
        ? {
            events: (tracking.events ?? []).map((e: any) => ({
              status: e.status,
              description: e.description,
              location: e.location,
              latitude: e.latitude,
              longitude: e.longitude,
              createdAt: e.createdAt,
            })),
          }
        : {}),
      ...(opts.includeLocations
        ? {
            locations: (tracking.locations ?? []).map((l: any) => ({
              latitude: l.latitude,
              longitude: l.longitude,
              accuracyMeters: l.accuracyMeters,
              speedKph: l.speedKph,
              heading: l.heading,
              recordedAt: l.recordedAt,
            })),
          }
        : {}),
    };
  }
}
