import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyWebhookSignature } from "@/lib/stripe";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "No signature provided" },
        { status: 400 }
      );
    }

    // Verify webhook signature
    const event = verifyWebhookSignature(body, signature);

    // Handle the event
    switch (event.type) {
      case "payment_intent.succeeded":
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        await handlePaymentSuccess(paymentIntent);
        break;

      case "payment_intent.payment_failed":
        const failedPayment = event.data.object as Stripe.PaymentIntent;
        await handlePaymentFailure(failedPayment);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 400 }
    );
  }
}

async function handlePaymentSuccess(paymentIntent: Stripe.PaymentIntent) {
  try {
    const transaction = await db.transaction.findUnique({
      where: { stripePaymentId: paymentIntent.id },
      include: { stayRequest: true },
    });

    if (!transaction) {
      console.error(`Transaction not found for payment intent: ${paymentIntent.id}`);
      return;
    }

    // Update transaction status
    await db.transaction.update({
      where: { id: transaction.id },
      data: { status: "completed" },
    });

    // Ensure stay request is accepted
    if (transaction.stayRequest.status !== "accepted") {
      await db.stayRequest.update({
        where: { id: transaction.stayRequestId },
        data: { status: "accepted" },
      });
    }

    // TODO: Send confirmation emails to both parties
  } catch (error) {
    console.error("Error handling payment success:", error);
    throw error;
  }
}

async function handlePaymentFailure(paymentIntent: Stripe.PaymentIntent) {
  try {
    const transaction = await db.transaction.findUnique({
      where: { stripePaymentId: paymentIntent.id },
    });

    if (!transaction) {
      console.error(`Transaction not found for payment intent: ${paymentIntent.id}`);
      return;
    }

    // Update transaction status
    await db.transaction.update({
      where: { id: transaction.id },
      data: { status: "failed" },
    });

    // TODO: Send notification email to guest about payment failure
  } catch (error) {
    console.error("Error handling payment failure:", error);
    throw error;
  }
}

