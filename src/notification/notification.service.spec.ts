import { Test, TestingModule } from '@nestjs/testing';
import { NotificationService } from './notification.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotificationGateway } from './notification.gateway.js';

const mockPrismaService = {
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

const mockNotificationGateway = {
  notifyNewNotification: vi.fn(),
};

describe('NotificationService', () => {
  let service: NotificationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotificationService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: NotificationGateway, useValue: mockNotificationGateway },
      ],
    }).compile();

    service = module.get<NotificationService>(NotificationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
