import Stripe from "stripe";
import axios from "axios";
import jwt from "jsonwebtoken";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export function verifySessionToken(token: string) {
  return jwt.verify(token, process.env.JWT_SECRET || "dev-secret");
}

export async function chargeViaStripe(amount: number, source: string) {
  // Legacy /v1/charges API — breaking multi-file migration to PaymentIntents
  return stripe.charges.create({
    amount,
    currency: "usd",
    source,
    description: "Enterprise plan renewal",
  });
}

export async function createRazorpayOrder(amountPaise: number) {
  const res = await axios.post("https://api.razorpay.com/v1/orders", {
    amount: amountPaise,
    currency: "INR",
  });
  return res.data;
}
