import { Test, TestingModule } from '@nestjs/testing';
import { TrackingService } from './tracking.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { TrackingGateway } from './tracking.gateway.js';
import { NotificationService } from '../notification/notification.service.js';

const mockPrismaService = {
  tracking: {
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    count: vi.fn(),
    findMany: vi.fn(),
  },
  trackingEvent: {
    create: vi.fn(),
    findMany: vi.fn(),
  },
  trackingLocation: {
    create: vi.fn(),
    findMany: vi.fn(),
  },
  notification: {
    create: vi.fn(),
    findMany: vi.fn(),
    count: vi.fn(),
    update: vi.fn(),
    updateMany: vi.fn(),
    delete: vi.fn(),
    findUnique: vi.fn(),
  },
  admin: {
    findMany: vi.fn(),
  },
  $transaction: vi.fn(),
};

const mockTrackingGateway = {
  notifyStatusUpdate: vi.fn(),
  notifyLocationUpdate: vi.fn(),
  notifyNewShipment: vi.fn(),
};

const mockNotificationService = {
  createNotification: vi.fn(),
  createNotificationForAllAdmins: vi.fn(),
};

describe('TrackingService', () => {
  let service: TrackingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TrackingService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: TrackingGateway, useValue: mockTrackingGateway },
        { provide: NotificationService, useValue: mockNotificationService },
      ],
    }).compile();

    service = module.get<TrackingService>(TrackingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
