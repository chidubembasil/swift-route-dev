import { Test, TestingModule } from '@nestjs/testing';
import { QuoteService } from './quote.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { TrackingService } from '../tracking/tracking.service.js';
import { NotificationService } from '../notification/notification.service.js';

const mockPrismaService = {
  quote: {
    create: vi.fn(),
    findUnique: vi.fn(),
    update: vi.fn(),
    findMany: vi.fn(),
  },
  $transaction: vi.fn(),
};

const mockTrackingService = {
  createTrackingInTransaction: vi.fn(),
};

const mockNotificationService = {
  createNotification: vi.fn(),
  createNotificationForAllAdmins: vi.fn(),
};

describe('QuoteService', () => {
  let service: QuoteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        QuoteService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: TrackingService, useValue: mockTrackingService },
        { provide: NotificationService, useValue: mockNotificationService },
      ],
    }).compile();

    service = module.get<QuoteService>(QuoteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
