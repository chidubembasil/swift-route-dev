import { Test, TestingModule } from '@nestjs/testing';
import { ContactsGateway } from './contacts.gateway.js';
import { ContactsService } from './contacts.service.js';

describe('ContactsGateway', () => {
  let gateway: ContactsGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ContactsGateway, ContactsService],
    }).useMocker(() => new Proxy({}, { get: (_t, k) => (k === "then" ? undefined : () => "test") })).compile();

    gateway = module.get<ContactsGateway>(ContactsGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
