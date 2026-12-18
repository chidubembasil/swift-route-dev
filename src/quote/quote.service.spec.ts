import { Test, TestingModule } from '@nestjs/testing';
import { QuoteService } from './quote.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { TrackingService } from '../tracking/tracking.service.js';
import { NotificationService } from '../notification/notification.service.js';
import { MailService } from '../mail/mail.service.js';
import { TrackingGateway } from '../tracking/tracking.gateway.js';
import { BadRequestException, ForbiddenException } from '@nestjs/common';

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

const mockMail = {
  sendQuotePrice: vi.fn().mockResolvedValue({}),
  sendBookingConfirmed: vi.fn().mockResolvedValue({}),
};

const mockLive = { toAdmins: vi.fn() };

const quote = (over = {}) => ({
  id: 'q1', customerName: 'Pat Lee', customerEmail: 'pat@example.com', whereFrom: 'A', whereTo: 'B',
  price: { toFixed: () => '120.00' }, response: 'pending', ...over,
});

describe('QuoteService', () => {
  let service: QuoteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        QuoteService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: TrackingService, useValue: mockTrackingService },
        { provide: NotificationService, useValue: mockNotificationService },
        { provide: MailService, useValue: mockMail },
        { provide: TrackingGateway, useValue: mockLive },
      ],
    }).compile();

    service = module.get<QuoteService>(QuoteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('customer answering a quote', () => {
    beforeEach(() => vi.clearAllMocks());

    it('refuses a different email', async () => {
      mockPrismaService.quote.findUnique.mockResolvedValue(quote());
      await expect(service.QuoteResponse('q1', { response: 'accepted', email: 'someone@else.com' } as any))
        .rejects.toBeInstanceOf(ForbiddenException);
    });

    it('refuses a quote with no price yet', async () => {
      mockPrismaService.quote.findUnique.mockResolvedValue(quote({ price: null }));
      await expect(service.QuoteResponse('q1', { response: 'accepted', email: 'PAT@example.com' } as any))
        .rejects.toBeInstanceOf(BadRequestException);
    });

    it('refuses changing a booked quote', async () => {
      mockPrismaService.quote.findUnique.mockResolvedValue(quote({ response: 'accepted' }));
      await expect(service.QuoteResponse('q1', { response: 'rejected', email: 'pat@example.com' } as any))
        .rejects.toBeInstanceOf(BadRequestException);
    });

    it('books it and emails the tracking number', async () => {
      mockPrismaService.quote.findUnique.mockResolvedValue(quote());
      mockPrismaService.$transaction.mockResolvedValue({ ...quote({ response: 'accepted' }), tracking: { trackingNumber: 'SR-2026-ABC123' } });
      const res: any = await service.QuoteResponse('q1', { response: 'accepted', email: 'pat@example.com' } as any);
      expect(res.tracking.trackingNumber).toBe('SR-2026-ABC123');
      expect(mockMail.sendBookingConfirmed).toHaveBeenCalledWith('pat@example.com', 'Pat Lee', 'SR-2026-ABC123');
      expect(mockLive.toAdmins).toHaveBeenCalledWith('quote:updated', expect.anything());
    });

    it('lets an admin answer without the email', async () => {
      mockPrismaService.quote.findUnique.mockResolvedValue(quote({ price: null }));
      mockPrismaService.$transaction.mockResolvedValue(quote({ response: 'rejected' }));
      const res: any = await service.QuoteResponse('q1', { response: 'rejected' } as any, true);
      expect(res.response).toBe('rejected');
    });
  });
});
