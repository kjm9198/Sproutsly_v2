/**
 * Stripe Webhook Handler
 * Records successful transactions to the legal registry (Ewidencja)
 * 
 * This webhook should be registered in the Stripe Dashboard:
 * https://dashboard.stripe.com/webhooks
 * 
 * Events to subscribe: payment_intent.succeeded
 * SECURITY: Verifies Stripe signature for all requests
 */

import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { recordTransaction } from '@/lib/transaction-registry';

// SECURITY: Lazy initialization - fail at runtime if keys missing
function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("[CRITICAL] STRIPE_SECRET_KEY not configured");
  }
  return new Stripe(key, {
    apiVersion: '2025-12-15.clover',
  });
}

function getWebhookSecret(): string {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    throw new Error("[CRITICAL] STRIPE_WEBHOOK_SECRET not configured");
  }
  return secret;
}

export async function POST(request: NextRequest) {
  try {
    const stripe = getStripe();
    const webhookSecret = getWebhookSecret();

    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      );
    }

    // Verify webhook signature
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch {
      // SECURITY: Silent fail - errors tracked in Stripe dashboard
      return NextResponse.json(
        { error: 'Webhook signature verification failed' },
        { status: 400 }
      );
    }

    // Handle payment_intent.succeeded event
    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      
      // Determine payment method (P24/BLIK, Card, etc.)
      let gateway = 'Stripe';
      if (paymentIntent.payment_method_types.includes('p24')) {
        // Check if it was actually paid via P24
        const charges = await stripe.charges.list({
          payment_intent: paymentIntent.id,
          limit: 1,
        });
        
        if (charges.data.length > 0) {
          const charge = charges.data[0];
          if (charge.payment_method_details?.type === 'p24') {
            const p24Bank = charge.payment_method_details.p24?.bank;
            gateway = p24Bank === 'blik' ? 'Stripe/P24 (BLIK)' : `Stripe/P24 (${p24Bank || 'Unknown'})`;
          } else if (charge.payment_method_details?.type === 'card') {
            gateway = 'Stripe/Card';
          }
        }
      }

      // Convert from grosze to PLN
      const amountPLN = paymentIntent.amount / 100;

      // Record transaction to legal registry
      const transaction = recordTransaction({
        customer: paymentIntent.metadata.customer_name || 'Unknown',
        email: paymentIntent.metadata.customer_email || paymentIntent.receipt_email || 'unknown@email.com',
        item: paymentIntent.metadata.product_name || 'Course Access',
        amount: amountPLN,
        gateway,
        stripePaymentId: paymentIntent.id,
      });

      // SECURITY: Debug logging removed for production

      return NextResponse.json({
        received: true,
        transactionId: transaction.id,
      });
    }

    // Handle payment_intent.payment_failed for logging
    if (event.type === 'payment_intent.payment_failed') {
      // SECURITY: Debug logging removed for production - failures are tracked in Stripe dashboard
    }

    return NextResponse.json({ received: true });

  } catch (error) {
    console.error('[Webhook] Error processing webhook:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

// Disable body parsing - we need the raw body for signature verification (Handled by App Router automatically)
// export const config = {
//   api: {
//     bodyParser: false,
//   },
// };
