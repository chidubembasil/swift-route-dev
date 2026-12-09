import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { TrackingService } from '../tracking.service.js';
import { CustomerTrackingQueryDto } from '../dto/customer-tracking-query.dto.js';

@ApiTags('Customer - Tracking')
@Controller('tracking')
export class CustomerTrackingController {
  constructor(private readonly trackingService: TrackingService) {}

  @Get(':trackingNumber')
  @ApiOperation({ summary: 'Retrieve authorized shipment tracking information' })
  @ApiParam({ name: 'trackingNumber', description: 'Shipment tracking number' })
  @ApiQuery({ name: 'customerEmail', required: true, type: String })
  @ApiResponse({ status: 200, description: 'Authorized tracking information' })
  @ApiResponse({ status: 403, description: 'Not authorized to view this shipment' })
  @ApiResponse({ status: 404, description: 'Shipment not found' })
  getTracking(
    @Param('trackingNumber') trackingNumber: string,
    @Query() query: CustomerTrackingQueryDto,
  ) {
    return this.trackingService.getCustomerTracking(
      trackingNumber,
      query.customerEmail,
    );
  }

  @Get(':trackingNumber/events')
  @ApiOperation({ summary: 'Retrieve shipment status history' })
  @ApiParam({ name: 'trackingNumber', description: 'Shipment tracking number' })
  @ApiQuery({ name: 'customerEmail', required: true, type: String })
  @ApiResponse({ status: 200, description: 'Shipment status history' })
  @ApiResponse({ status: 403, description: 'Not authorized to view this shipment' })
  @ApiResponse({ status: 404, description: 'Shipment not found' })
  getEvents(
    @Param('trackingNumber') trackingNumber: string,
    @Query() query: CustomerTrackingQueryDto,
  ) {
    return this.trackingService.getCustomerTrackingEvents(
      trackingNumber,
      query.customerEmail,
    );
  }
}
