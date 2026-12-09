import { Test, TestingModule } from '@nestjs/testing';
import { TrackingGateway } from './tracking.gateway.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtService } from '@nestjs/jwt';

const mockPrismaService = {
  tracking: {
    findUnique: vi.fn(),
  },
};

const mockJwtService = {
  verifyAsync: vi.fn(),
};

describe('TrackingGateway', () => {
  let gateway: TrackingGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TrackingGateway,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    gateway = module.get<TrackingGateway>(TrackingGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
