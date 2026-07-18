/**
 * Stripe Payment Intent API Route
 * Configured for Polish BLIK payments via Przelewy24
 * 
 * For "Działalność Nierejestrowana" - tracks all transactions for tax compliance
 * SECURITY: Requires authenticated user
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import Stripe from 'stripe';

const PRODUCT_CATALOG = {
  monthly: { name: 'Sproutsly Monthly Access', amountPLN: 49 },
  annual: { name: 'Sproutsly Annual Access', amountPLN: 499 },
} as const;

// SECURITY: Lazy initialization - fail at runtime if key missing
function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("[CRITICAL] STRIPE_SECRET_KEY not configured");
  }
  return new Stripe(key, {
    apiVersion: '2026-02-25.clover',
  });
}

export async function POST(request: NextRequest) {
  try {
    // SECURITY: Verify user is authenticated
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: '[ACCESS_DENIED]: Authentication required' },
        { status: 401 }
      );
    }

    // Get Stripe instance (fails if key missing)
    const stripe = getStripe();

    const body = await request.json();
    const productId = body?.productId as keyof typeof PRODUCT_CATALOG;
    const product = PRODUCT_CATALOG[productId];
    if (!product) {
      return NextResponse.json(
        { error: 'Invalid product' },
        { status: 400 }
      );
    }

    const clerkUser = await currentUser();
    const customerEmail = clerkUser?.primaryEmailAddress?.emailAddress;
    if (!customerEmail) {
      return NextResponse.json({ error: 'Verified email required' }, { status: 400 });
    }
    const customerName = clerkUser?.fullName || clerkUser?.username || 'Sproutsly customer';
    const amountInGrosze = Math.round(product.amountPLN * 100);

    // Create Payment Intent with P24 (Przelewy24/BLIK) enabled
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInGrosze,
      currency: 'pln',
      payment_method_types: ['p24', 'card'], // P24 enables BLIK, Card as fallback
      confirmation_method: 'automatic', // Required for BLIK code entry flow
      metadata: {
        customer_name: customerName,
        customer_email: customerEmail,
        product_name: product.name,
        product_id: productId,
        clerk_user_id: userId,
        platform: 'sproutsly',
        tax_year: new Date().getFullYear().toString(),
      },
      receipt_email: customerEmail,
      description: `Sproutsly - ${product.name}`,
      statement_descriptor_suffix: 'SPROUTSLY',
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      amount: product.amountPLN,
      currency: 'PLN',
    });

  } catch (err: unknown) {
    console.error('[Stripe] Payment Intent creation error:', err);
    
    if (err instanceof Stripe.errors.StripeError) {
      return NextResponse.json(
        { error: err.message },
        { status: err.statusCode || 500 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST.' },
    { status: 405 }
  );
}
