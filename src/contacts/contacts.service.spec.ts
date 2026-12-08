import { Test, TestingModule } from '@nestjs/testing';
import { ContactsService } from './contacts.service.js';

describe('ContactsService', () => {
  let service: ContactsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ContactsService],
    }).useMocker(() => new Proxy({}, { get: (_t, k) => (k === "then" ? undefined : () => "test") })).compile();

    service = module.get<ContactsService>(ContactsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
