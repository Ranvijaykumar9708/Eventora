import { Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { RegistrationsService } from './registrations.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('registrations')
@UseGuards(JwtAuthGuard)
export class RegistrationsController {
  constructor(private readonly registrationsService: RegistrationsService) {}

  @Post(':eventId')
  register(@Req() req: any, @Param('eventId') eventId: string) {
    return this.registrationsService.register(req.user.id, eventId);
  }

  @Get('my-registrations')
  getMyRegistrations(@Req() req: any) {
    return this.registrationsService.getUserRegistrations(req.user.id);
  }
}
