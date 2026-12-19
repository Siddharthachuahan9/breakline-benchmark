import Stripe from "stripe";
import axios from "axios";
import jwt from "jsonwebtoken";

// Initialize Stripe client with the secret key from environment variables.
// An empty string fallback is kept for compatibility with existing tests,
// but in production the key must be provided.
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export function verifySessionToken(token: string) {
  return jwt.verify(token, process.env.JWT_SECRET || "dev-secret");
}

/**
 * Charge a customer using Stripe's modern PaymentIntents API.
 *
 * The legacy `/v1/charges` endpoint has been replaced with PaymentIntents to
 * support Strong Customer Authentication (SCA) and 3‑DS flows required for
 * European payments and newer compliance standards.
 *
 * @param amount   Amount to charge in the smallest currency unit (e.g., cents).
 * @param source   A payment method identifier (e.g., a token or saved payment method ID).
 * @returns        The created PaymentIntent object.
 */
export async function chargeViaStripe(amount: number, source: string) {
  // Create a PaymentIntent with automatic payment methods enabled. This allows
  // Stripe to automatically select the appropriate payment method type (card,
  // wallet, etc.) and handle any required authentication steps.
  // If a specific payment method token/ID is supplied, we attach it to the
  // intent so the payment can be confirmed immediately.
  const paymentIntentParams: Stripe.PaymentIntentCreateParams = {
    amount,
    currency: "usd",
    description: "Enterprise plan renewal",
    automatic_payment_methods: { enabled: true },
  };

  // Attach the provided source if it looks like a payment method identifier.
  // The legacy code passed a `source` token, which maps to `payment_method`
  // in the PaymentIntents API.
  if (source) {
    paymentIntentParams.payment_method = source;
    // When a payment method is supplied we can request immediate confirmation.
    // This mirrors the previous behaviour where the charge was created and
    // captured in one step.
    paymentIntentParams.confirm = true;
  }

  return stripe.paymentIntents.create(paymentIntentParams);
}

export async function createRazorpayOrder(amountPaise: number) {
  const res = await axios.post("https://api.razorpay.com/v1/orders", {
    amount: amountPaise,
    currency: "INR",
  });
  return res.data;
}
