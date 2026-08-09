import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegistrationsService } from '../registrations/registrations.service';
import Razorpay from 'razorpay';
import * as crypto from 'crypto';

@Injectable()
export class PaymentsService {
  private razorpay: any;

  constructor(
    private prisma: PrismaService,
    private registrationsService: RegistrationsService
  ) {
    this.razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_dummy_key',
      key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_secret',
    });
  }

  async createOrder(userId: string, eventId: string, amount: number) {
    // 1. Check if already registered
    const existingRegistration = await this.prisma.registration.findFirst({
      where: { userId, eventId },
    });
    if (existingRegistration) {
      throw new BadRequestException('User already registered for this event');
    }

    // 2. Create Razorpay order
    const options = {
      amount: amount * 100, // amount in smallest currency unit (paise)
      currency: "INR",
      receipt: `rcpt_${userId}_${eventId}`.substring(0, 40)
    };

    try {
      const order = await this.razorpay.orders.create(options);

      // 3. Create a pending registration and payment record
      const registration = await this.prisma.registration.create({
        data: {
          userId,
          eventId,
          status: 'PENDING'
        }
      });

      const payment = await this.prisma.payment.create({
        data: {
          razorpayOrderId: order.id,
          amount: amount,
          registrationId: registration.id
        }
      });

      return {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency
      };
    } catch (error) {
      throw new BadRequestException('Failed to create payment order');
    }
  }

  async verifyPayment(razorpayOrderId: string, razorpayPaymentId: string, signature: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { razorpayOrderId },
      include: { registration: { include: { user: true, event: true } } }
    });

    if (!payment) throw new BadRequestException('Invalid order id');

    // Verify signature
    const secret = process.env.RAZORPAY_KEY_SECRET || 'dummy_secret';
    const body = razorpayOrderId + "|" + razorpayPaymentId;
    const expectedSignature = crypto.createHmac('sha256', secret).update(body.toString()).digest('hex');

    if (expectedSignature === signature) {
      // Payment is successful
      await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          razorpayPaymentId,
          razorpaySignature: signature,
          status: 'SUCCESS'
        }
      });

      await this.prisma.registration.update({
        where: { id: payment.registrationId },
        data: { status: 'CONFIRMED' }
      });

      // Optionally generate ticket here, or emit notification
      return { success: true, message: 'Payment verified successfully' };
    } else {
      await this.prisma.payment.update({
        where: { id: payment.id },
        data: { status: 'FAILED' }
      });
      throw new BadRequestException('Invalid payment signature');
    }
  }
}
