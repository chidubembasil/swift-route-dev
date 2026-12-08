import { Test, TestingModule } from '@nestjs/testing';
import { QuotesService } from './quotes.service.js';

describe('QuotesService', () => {
  let service: QuotesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [QuotesService],
    }).useMocker(() => new Proxy({}, { get: (_t, k) => (k === "then" ? undefined : () => "test") })).compile();

    service = module.get<QuotesService>(QuotesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
