

import express from "express";
import Stripe from "stripe";

import { authMiddleware }
    from "../middleware/auth.middleware.js";

import db
    from "../config/database.js";

import { PLANS, getPriceId }
    from "../config/plans.js";

import "../config/env.js";

const router = express.Router();

/* ========================= */
/* STRIPE INIT */
/* ========================= */

if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY missing");
}

const stripe = new Stripe(
    process.env.STRIPE_SECRET_KEY
);

const FRONT_URL = process.env.FRONT_URL;

if (!FRONT_URL) {
    throw new Error("FRONT_URL missing");
}

/* ========================= */
/* CHECKOUT */
/* ========================= */

router.post(
    "/checkout",
    authMiddleware,
    async (req, res) => {

        console.log("🚀 CHECKOUT ROUTE CALLED");

        try {

            const userId = req.user?.id;

            if (!userId) {
                return res.status(401).json({
                    success: false,
                    error: "Unauthorized"
                });
            }

            if (!req.body) {
                return res.status(400).json({
                    success: false,
                    error: "Body missing"
                });
            }

            let {
                plan,
                billing,
                isYearly
            } = req.body;

            if (!plan) {
                return res.status(400).json({
                    success: false,
                    error: "Missing plan"
                });
            }

            /* ========================= */
            /* VALIDATION */
            /* ========================= */

            plan = String(plan)
                .trim()
                .toUpperCase();

            if (plan !== "PRO") {
                return res.status(400).json({
                    success: false,
                    error: "Invalid plan",
                    availablePlans: ["PRO"]
                });
            }

            // Compatibilité avec l'ancien Frontend
            if (!billing) {

                if (
                    isYearly === true ||
                    String(isYearly).toLowerCase() === "true"
                ) {
                    billing = "yearly";
                } else {
                    billing = "monthly";
                }

            }

            billing = String(billing)
                .trim()
                .toLowerCase();

            const allowedBilling = [
                "monthly",
                "quarterly",
                "yearly"
            ];

            if (!allowedBilling.includes(billing)) {
                return res.status(400).json({
                    success: false,
                    error: "Invalid billing period",
                    availableBilling: allowedBilling
                });
            }

            const selectedPlan = PLANS.PRO;

            if (!selectedPlan) {
                return res.status(500).json({
                    success: false,
                    error: "PRO plan configuration missing"
                });
            }

            const priceId = getPriceId(
                plan,
                billing
            );

            if (!priceId) {
                return res.status(400).json({
                    success: false,
                    error: `Missing Stripe price for ${billing}`
                });
            }

            console.log("🚀 PLAN:", plan);
            console.log("🚀 BILLING:", billing);

            /* ========================= */
            /* USER */
            /* ========================= */

            const user = await db.get(
                `
                SELECT
                    email,
                    stripe_customer_id,
                    subscription_status
                FROM users
                WHERE id = ?
                LIMIT 1
                `,
                [userId]
            );

            if (!user) {
                return res.status(404).json({
                    success: false,
                    error: "User not found"
                });
            }

            if (user.subscription_status === "active") {
                return res.status(400).json({
                    success: false,
                    error: "Already subscribed"
                });
            }

            if (!user.email) {
                return res.status(400).json({
                    success: false,
                    error: "Email missing"
                });
            }

            /* ========================= */
            /* STRIPE CUSTOMER */
            /* ========================= */

            let customerId = null;

            try {

                if (user.stripe_customer_id) {

                    const existingCustomer =
                        await stripe.customers.retrieve(
                            user.stripe_customer_id
                        );

                    if (
                        existingCustomer &&
                        !existingCustomer.deleted
                    ) {
                        customerId = existingCustomer.id;

                        console.log(
                            "✅ Existing Stripe customer:",
                            customerId
                        );
                    }

                }

            } catch (error) {

                console.log(
                    "⚠️ Invalid Stripe customer detected"
                );

                await db.run(
                    `
                    UPDATE users
                    SET stripe_customer_id = NULL
                    WHERE id = ?
                    `,
                    [userId]
                );

            }

            if (!customerId) {

                console.log("🆕 Creating Stripe customer");

                const customer =
                    await stripe.customers.create({
                        email: user.email,
                        metadata: {
                            userId: String(userId)
                        }
                    });

                customerId = customer.id;

                await db.run(
                    `
                    UPDATE users
                    SET stripe_customer_id = ?
                    WHERE id = ?
                    `,
                    [
                        customerId,
                        userId
                    ]
                );

                console.log(
                    "✅ New Stripe customer:",
                    customerId
                );

            }

            /* ========================= */
            /* CHECKOUT SESSION */
            /* ========================= */

            const session =
                await stripe.checkout.sessions.create({

                    mode: "subscription",

                    customer: customerId,

                    payment_method_types: ["card"],

                    line_items: [
                        {
                            price: priceId,
                            quantity: 1
                        }
                    ],

                    metadata: {
                        userId: String(userId),
                        plan: "PRO",
                        billing
                    },

                    subscription_data: {
                        metadata: {
                            userId: String(userId),
                            plan: "PRO",
                            billing
                        }
                    },

                    success_url:
                        `${FRONT_URL}/dashboard?success=true`,

                    cancel_url:
                        `${FRONT_URL}/pricing?cancel=true`

                });

            console.log(
                "✅ STRIPE SESSION CREATED:",
                session.id
            );

            return res.json({
                success: true,
                url: session.url
            });

        } catch (error) {

            console.error(
                "🔥 STRIPE CHECKOUT ERROR"
            );

            console.error(error);

            return res.status(500).json({
                success: false,
                error: "Stripe checkout failed"
            });

        }

    }
);

/* ========================= */
/* CUSTOMER PORTAL */
/* ========================= */

router.post(
    "/portal",
    authMiddleware,
    async (req, res) => {

        try {

            const user = await db.get(
                `
                SELECT
                    stripe_customer_id
                FROM users
                WHERE id = ?
                `,
                [req.user.id]
            );

            if (!user?.stripe_customer_id) {
                return res.status(400).json({
                    error: "No active subscription"
                });
            }

            const session =
                await stripe.billingPortal.sessions.create({

                    customer: user.stripe_customer_id,

                    return_url:
                        `${FRONT_URL}/pricing`

                });

            return res.json({
                url: session.url
            });

        } catch (error) {

            console.error(
                "🔥 PORTAL ERROR:",
                error.message
            );

            return res.status(500).json({
                error: "Portal error"
            });

        }

    }
);

export default router;
