// app/api/stripe/webhook/route.js
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { supabase } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const key = process.env.STRIPE_SECRET_KEY;

  if (!secret || !key) {
    return NextResponse.json(
      { ok: false, error: 'Missing STRIPE_WEBHOOK_SECRET or STRIPE_SECRET_KEY' },
      { status: 500 }
    );
  }

  // Read raw body for signature verification
  const payload = await request.text();
  const sig = request.headers.get('stripe-signature') || '';

  let event;
  try {
    // No apiVersion here (avoids build-time type/union issues)
    const stripe = new Stripe(key);
    event = stripe.webhooks.constructEvent(payload, sig, secret);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { ok: false, error: `Signature verification failed: ${msg}` },
      { status: 400 }
    );
  }

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object; // Stripe.Checkout.Session
      const uid = session?.metadata?.userId;
      const credits = Number(session?.metadata?.credits || '0') || 0;

      // One-time credits purchase flow remains supported
      if (uid && credits > 0) {
        // 获取当前用户积分
        const { data: user, error: userError } = await supabase
          .from('User')
          .select('credits')
          .eq('id', uid)
          .single();

        if (userError) {
          throw new Error(userError.message);
        }

        // 更新用户积分
        const newCredits = user.credits + credits;
        const { error: updateError } = await supabase
          .from('User')
          .update({
            credits: newCredits,
            updatedAt: new Date().toISOString()
          })
          .eq('id', uid);

        if (updateError) {
          throw new Error(updateError.message);
        }

        // 暂时跳过积分记录（等表创建后再启用）
        // const { error: ledgerError } = await supabase
        //   .from('CreditLedger')
        //   .insert({
        //     userId: uid,
        //     delta: credits,
        //     reason: 'purchase:checkout',
        //     ref: session.id ?? null,
        //     createdAt: new Date().toISOString()
        //   });

        // if (ledgerError) {
        //   throw new Error(ledgerError.message);
        // }
      }

      // Attach Stripe customer id to user for subscription management
      const customerId = session?.customer;
      if (uid && customerId) {
        const { error: updateError } = await supabase
          .from('User')
          .update({
            stripeId: String(customerId),
            updatedAt: new Date().toISOString()
          })
          .eq('id', uid);

        if (updateError) {
          throw new Error(updateError.message);
        }
      }
    } else if (event.type === 'invoice.paid') {
      // Activate subscription entitlements when first invoice is paid
      const invoice = event.data.object;
      const customerId = invoice.customer;
      const subscriptionId = invoice.subscription;

      if (customerId && subscriptionId) {
        // Look up the user by stripeId
        const { data: user, error: userError } = await supabase
          .from('User')
          .select('id')
          .eq('stripeId', String(customerId))
          .single();

        if (userError) {
          throw new Error(userError.message);
        }

        if (user) {
          const { error: updateError } = await supabase
            .from('User')
            .update({
              plan: 'pro-monthly',
              updatedAt: new Date().toISOString()
            })
            .eq('id', user.id);

          if (updateError) {
            throw new Error(updateError.message);
          }
        }
      }
    } else if (event.type === 'customer.subscription.deleted') {
      const sub = event.data.object;
      const customerId = sub.customer;
      if (customerId) {
        const { data: user, error: userError } = await supabase
          .from('User')
          .select('id')
          .eq('stripeId', String(customerId))
          .single();

        if (userError) {
          throw new Error(userError.message);
        }

        if (user) {
          const { error: updateError } = await supabase
            .from('User')
            .update({
              plan: 'free',
              updatedAt: new Date().toISOString()
            })
            .eq('id', user.id);

          if (updateError) {
            throw new Error(updateError.message);
          }
        }
      }
    }
  } catch (err) {
    // Log but return 200 so Stripe doesn't keep retrying
    console.error('Webhook handler error:', err);
  }

  return new NextResponse(null, { status: 200 });
}
