import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TicketsService {
  constructor(private prisma: PrismaService) {}

  async generateTicket(registrationId: string) {
    const registration = await this.prisma.registration.findUnique({
      where: { id: registrationId },
      include: { ticket: true },
    });

    if (!registration) throw new NotFoundException('Registration not found');
    if (registration.ticket) return registration.ticket; // already generated

    return this.prisma.ticket.create({
      data: {
        registrationId,
        qrCode: uuidv4(),
        entryInstructions: 'Present this QR code at the entrance.',
      },
    });
  }

  async verifyTicket(qrCode: string) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { qrCode },
      include: { registration: { include: { user: true, event: true } } },
    });

    if (!ticket) throw new NotFoundException('Invalid ticket');
    
    // Check if valid, then mark as used
    if (ticket.status !== 'VALID') {
      return { success: false, message: `Ticket is ${ticket.status}`, ticket };
    }

    const updated = await this.prisma.ticket.update({
      where: { id: ticket.id },
      data: { status: 'USED' },
      include: { registration: { include: { user: true, event: true } } },
    });

    return { success: true, message: 'Ticket verified successfully', ticket: updated };
  }
}
