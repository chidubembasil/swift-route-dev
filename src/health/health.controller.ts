import { Controller,  Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
    @Get()
    checkHealth() {
        return {
            status: 'ok',
            service: 'swift-route-api',
            timestamp: new Date().toISOString(),
        };
    }
}