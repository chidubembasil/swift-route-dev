import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, UseGuards } from '@nestjs/common';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { Controller, Get } from '@nestjs/common';
import request from 'supertest';

@UseGuards(ThrottlerGuard)
@Controller('throttle-test')
class ThrottleTestController {
  @Get()
  getHello() {
    return { message: 'Hello World!' };
  }
}

describe('Throttler (rate limiting)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ThrottlerModule.forRoot([
          {
            name: 'default',
            ttl: 60000,
            limit: 3,
          },
        ]),
      ],
      controllers: [ThrottleTestController],
    }).compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('should allow requests within the limit', async () => {
    for (let i = 0; i < 3; i++) {
      const response = await request(app.getHttpServer())
        .get('/throttle-test')
        .expect(200);
      expect(response.body.message).toBe('Hello World!');
    }
  });

  it('should reject requests exceeding the limit with 429', async () => {
    for (let i = 0; i < 3; i++) {
      await request(app.getHttpServer()).get('/throttle-test').expect(200);
    }

    const response = await request(app.getHttpServer())
      .get('/throttle-test')
      .expect(429);
    expect(response.body.message).toContain('Too Many Requests');
  });
});
