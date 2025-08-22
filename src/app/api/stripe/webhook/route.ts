import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import Stripe from "stripe";

import { db } from "@/db";
import { orderTable } from "@/db/schema";

export const POST = async (request: Request) => {
  console.log("[STRIPE WEBHOOK] Received webhook request");
  
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    console.error("[STRIPE WEBHOOK] Missing environment variables: STRIPE_SECRET_KEY or STRIPE_WEBHOOK_SECRET");
    return NextResponse.json(
      { error: "Missing Stripe configuration" },
      { status: 500 }
    );
  }
  
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    console.error("[STRIPE WEBHOOK] Missing stripe-signature header");
    return NextResponse.json(
      { error: "Missing signature" },
      { status: 400 }
    );
  }
  
  try {
    const text = await request.text();
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    
    console.log("[STRIPE WEBHOOK] Constructing event from webhook");
    const event = stripe.webhooks.constructEvent(
      text,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
    
    console.log(`[STRIPE WEBHOOK] Event type: ${event.type}`);
    
    if (event.type === "checkout.session.completed") {
      console.log("[STRIPE WEBHOOK] Processing checkout.session.completed event");
      const session = event.data.object as Stripe.Checkout.Session;
      const orderId = session.metadata?.orderId;
      
      console.log(`[STRIPE WEBHOOK] Order ID from metadata: ${orderId}`);
      
      if (!orderId) {
        console.error("[STRIPE WEBHOOK] No orderId found in session metadata");
        return NextResponse.json(
          { error: "No orderId in metadata" },
          { status: 400 }
        );
      }
      
      console.log(`[STRIPE WEBHOOK] Updating order ${orderId} status to paid`);
      const result = await db
        .update(orderTable)
        .set({
          status: "paid",
        })
        .where(eq(orderTable.id, orderId))
        .returning();
      
      if (result.length === 0) {
        console.error(`[STRIPE WEBHOOK] Order ${orderId} not found in database`);
        return NextResponse.json(
          { error: "Order not found" },
          { status: 404 }
        );
      }
      
      console.log(`[STRIPE WEBHOOK] Successfully updated order ${orderId} to paid status`);
    } else {
      console.log(`[STRIPE WEBHOOK] Ignoring event type: ${event.type}`);
    }
    
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[STRIPE WEBHOOK] Error processing webhook:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
};
