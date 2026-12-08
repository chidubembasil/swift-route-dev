import { Test, TestingModule } from '@nestjs/testing';
import { QuotesGateway } from './quotes.gateway.js';
import { QuotesService } from './quotes.service.js';

describe('QuotesGateway', () => {
  let gateway: QuotesGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [QuotesGateway, QuotesService],
    }).useMocker(() => new Proxy({}, { get: (_t, k) => (k === "then" ? undefined : () => "test") })).compile();

    gateway = module.get<QuotesGateway>(QuotesGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
