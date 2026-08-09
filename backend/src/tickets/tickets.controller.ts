import { Controller, Param, Post, UseGuards } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../auth/roles.guard';
import { Role } from '@prisma/client';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post('generate/:registrationId')
  @UseGuards(JwtAuthGuard)
  generate(@Param('registrationId') registrationId: string) {
    return this.ticketsService.generateTicket(registrationId);
  }

  @Post('verify/:qrCode')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.ORGANIZER)
  verify(@Param('qrCode') qrCode: string) {
    return this.ticketsService.verifyTicket(qrCode);
  }
}
