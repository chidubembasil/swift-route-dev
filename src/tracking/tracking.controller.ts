import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import { TrackingService } from './tracking.service.js';
import { UpdateTrackingStatusDto } from './dto/update-tracking-status.dto.js';
import { UpdateEstimatedDeliveryDto } from './dto/update-estimated-delivery.dto.js';
import { TrackingQueryDto } from './dto/tracking-query.dto.js';

@ApiTags('Admin - Shipments')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('admin/shipments')
export class AdminTrackingController {
  constructor(private readonly trackingService: TrackingService) {}

  @Get()
  @ApiOperation({ summary: 'List shipments with pagination and filters' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 20 })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: [
      'pending_pickup',
      'picked_up',
      'in_transit',
      'out_for_delivery',
      'delivered',
      'delayed',
      'failed',
      'returned',
    ],
  })
  @ApiQuery({ name: 'trackingNumber', required: false, type: String })
  @ApiQuery({ name: 'startDate', required: false, type: String })
  @ApiQuery({ name: 'endDate', required: false, type: String })
  @ApiResponse({ status: 200, description: 'Paginated list of shipments' })
  list(@Query() query: TrackingQueryDto) {
    return this.trackingService.getAllShipments(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve shipment details by id' })
  @ApiParam({ name: 'id', description: 'Shipment (tracking) id' })
  @ApiResponse({ status: 200, description: 'Shipment details' })
  @ApiResponse({ status: 404, description: 'Shipment not found' })
  getById(@Param('id') id: string) {
    return this.trackingService.getShipmentById(id);
  }

  @Get('tracking/:trackingNumber')
  @ApiOperation({ summary: 'Search shipment by tracking number' })
  @ApiParam({ name: 'trackingNumber', description: 'Shipment tracking number' })
  @ApiResponse({ status: 200, description: 'Shipment details' })
  @ApiResponse({ status: 404, description: 'Shipment not found' })
  getByTrackingNumber(@Param('trackingNumber') trackingNumber: string) {
    return this.trackingService.getShipmentByTrackingNumber(trackingNumber);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update shipment status' })
  @ApiParam({ name: 'id', description: 'Shipment (tracking) id' })
  @ApiBody({ type: UpdateTrackingStatusDto })
  @ApiResponse({ status: 200, description: 'Shipment status updated' })
  @ApiResponse({ status: 400, description: 'Invalid status transition' })
  @ApiResponse({ status: 404, description: 'Shipment not found' })
  async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateTrackingStatusDto,
  ) {
    return this.trackingService.updateShipmentStatus(id, dto);
  }

  @Patch(':id/estimated-delivery')
  @ApiOperation({ summary: 'Update estimated delivery date' })
  @ApiParam({ name: 'id', description: 'Shipment (tracking) id' })
  @ApiBody({ type: UpdateEstimatedDeliveryDto })
  @ApiResponse({ status: 200, description: 'Estimated delivery updated' })
  @ApiResponse({ status: 404, description: 'Shipment not found' })
  updateEstimatedDelivery(
    @Param('id') id: string,
    @Body() dto: UpdateEstimatedDeliveryDto,
  ) {
    return this.trackingService.updateEstimatedDelivery(id, dto);
  }

  @Get(':id/events')
  @ApiOperation({ summary: 'Retrieve shipment status history' })
  @ApiParam({ name: 'id', description: 'Shipment (tracking) id' })
  @ApiResponse({ status: 200, description: 'Shipment status history' })
  @ApiResponse({ status: 404, description: 'Shipment not found' })
  getEvents(@Param('id') id: string) {
    return this.trackingService.getShipmentEvents(id);
  }

  @Get(':id/locations')
  @ApiOperation({ summary: 'Retrieve GPS location history' })
  @ApiParam({ name: 'id', description: 'Shipment (tracking) id' })
  @ApiResponse({ status: 200, description: 'GPS location history' })
  @ApiResponse({ status: 404, description: 'Shipment not found' })
  getLocations(@Param('id') id: string) {
    return this.trackingService.getShipmentLocations(id);
  }
}
