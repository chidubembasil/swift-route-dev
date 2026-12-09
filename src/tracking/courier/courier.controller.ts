import {
  Controller,
  Post,
  Param,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBody,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AuthGuard } from '../../auth/auth.guard.js';
import { TrackingService } from '../tracking.service.js';
import { TrackingLocationDto } from '../dto/tracking-location.dto.js';
import { Request } from 'express';

@ApiTags('Courier')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('courier/shipments')
export class CourierTrackingController {
  constructor(private readonly trackingService: TrackingService) {}

  @Post(':trackingId/location')
  @ApiOperation({ summary: 'Submit courier GPS location update' })
  @ApiParam({ name: 'trackingId', description: 'Shipment (tracking) id' })
  @ApiBody({ type: TrackingLocationDto })
  @ApiResponse({ status: 200, description: 'GPS location saved and broadcast' })
  @ApiResponse({ status: 400, description: 'Invalid or stale GPS update' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Shipment not found' })
  updateLocation(
    @Param('trackingId') trackingId: string,
    @Body() dto: TrackingLocationDto,
    @Req() req: Request & { user?: { id: string; email: string } },
  ) {
    return this.trackingService.submitCourierLocation(
      trackingId,
      dto,
      req.user?.id ?? '',
    );
  }
}
