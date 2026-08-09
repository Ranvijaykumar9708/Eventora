import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) {}

  async create(organizerId: string, data: CreateEventDto) {
    return this.prisma.event.create({
      data: {
        ...data,
        organizerId,
      },
    });
  }

  async findAll() {
    return this.prisma.event.findMany({
      include: { category: true, organizer: { select: { id: true, name: true } } },
    });
  }

  async findOne(id: string) {
    const event = await this.prisma.event.findUnique({
      where: { id },
      include: { category: true, organizer: { select: { id: true, name: true } } },
    });
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }
}
