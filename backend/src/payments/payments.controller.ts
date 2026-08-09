import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-order')
  async createOrder(
    @Req() req: any,
    @Body() body: { eventId: string; amount: number }
  ) {
    return this.paymentsService.createOrder(req.user.id, body.eventId, body.amount);  }

  @Post('verify')
  async verifyPayment(
    @Body() body: { razorpayOrderId: string; razorpayPaymentId: string; signature: string }
  ) {
    return this.paymentsService.verifyPayment(
      body.razorpayOrderId,
      body.razorpayPaymentId,
      body.signature
    );
  }
}
