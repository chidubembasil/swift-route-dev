import { Test, TestingModule } from '@nestjs/testing';
import { OtpController } from './otp.controller.js';
import { OtpService } from './otp.service.js';

describe('OtpController', () => {
  let controller: OtpController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OtpController],
      providers: [OtpService],
    }).useMocker(() => new Proxy({}, { get: (_t, k) => (k === "then" ? undefined : () => "test") })).compile();

    controller = module.get<OtpController>(OtpController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
