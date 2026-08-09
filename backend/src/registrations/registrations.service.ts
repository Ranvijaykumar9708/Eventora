import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsGateway } from '../notifications/notifications.gateway';

@Injectable()
export class RegistrationsService {
  constructor(
    private prisma: PrismaService,
    private notificationsGateway: NotificationsGateway
  ) {}

  async register(userId: string, eventId: string) {
    const existing = await this.prisma.registration.findFirst({
      where: { userId, eventId },
    });

    if (existing) {
      throw new ConflictException('User already registered for this event');
    }

    const registration = await this.prisma.registration.create({
      data: { userId, eventId },
      include: { user: true, event: true } // Include user and event details to show in notification
    });

    // Notify Admin Panel
    this.notificationsGateway.notifyAdmin({
      title: 'New Registration!',
      message: `${registration.user?.name || 'A user'} just registered for ${registration.event?.title || 'an event'}.`
    });

    return registration;
  }

  async getUserRegistrations(userId: string) {
    return this.prisma.registration.findMany({
      where: { userId },
      include: { event: true, ticket: true },
    });
  }
}
