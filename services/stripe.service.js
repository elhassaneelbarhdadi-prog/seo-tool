
import Stripe from "stripe";

/* ========================= */
/* 🔐 INIT */
/* ========================= */

if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("Missing STRIPE_SECRET_KEY");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2024-06-20",
});

/* ========================= */
/* 💰 PRICES (ID STRIPE) */
/* ========================= */

const PRICE_IDS = {
    PRO: process.env.STRIPE_PRICE_PRO,
};

/* ========================= */
/* 🚀 CHECKOUT */
/* ========================= */

export const createCheckoutSession = async ({
    email,
    userId,
    plan = "PRO"
}) => {

    if (!email) {
        throw new Error("Email required");
    }

    // Seul le forfait PRO est autorisé
    const selectedPlan = String(plan)
        .trim()
        .toUpperCase();

    if (selectedPlan !== "PRO") {
        throw new Error("Invalid plan");
    }

    const priceId = PRICE_IDS.PRO;

    if (!priceId) {
        throw new Error("Missing PRO Stripe price");
    }

    const session = await stripe.checkout.sessions.create({

        mode: "subscription",

        customer_email: email,

        line_items: [
            {
                price: priceId,
                quantity: 1
            }
        ],

        /* ========================= */
        /* 🔥 CRUCIAL POUR WEBHOOK */
        /* ========================= */

        metadata: {
            userId: String(userId),
            plan: "PRO"
        },

        success_url: `${process.env.FRONT_URL}/fr/dashboard?success=1`,
        cancel_url: `${process.env.FRONT_URL}/fr/dashboard/pricing?cancel=1`,

    });

    return session.url;
};
