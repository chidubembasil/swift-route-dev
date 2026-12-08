import { Global, Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { AdminEvents } from './admin-events.service.js';
import { RealtimeGateway } from './realtime.gateway.js';

@Global()
@Module({
  imports: [AuthModule],
  providers: [AdminEvents, RealtimeGateway],
  exports: [AdminEvents],
})
export class RealtimeModule {}
