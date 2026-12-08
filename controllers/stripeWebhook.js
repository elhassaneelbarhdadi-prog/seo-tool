

import Stripe from "stripe";
import db from "../config/database.js";

/* ========================= */
/* STRIPE */
/* ========================= */

if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error(
        "Missing STRIPE_SECRET_KEY"
    );
}

if (!process.env.STRIPE_WEBHOOK_SECRET) {
    throw new Error(
        "Missing STRIPE_WEBHOOK_SECRET"
    );
}

const stripe = new Stripe(
    process.env.STRIPE_SECRET_KEY
);

/* ========================= */
/* IDEMPOTENCY */
/* ========================= */

const isEventProcessed =
    async (eventId) => {

        const existing =
            await db.get(
                `
                SELECT id
                FROM stripe_events
                WHERE event_id = ?
                LIMIT 1
                `,
                [eventId]
            );

        return !!existing;
    };

const saveEvent =
    async (eventId) => {

        await db.run(
            `
            INSERT INTO stripe_events (
                event_id,
                created_at
            )
            VALUES (
                ?,
                datetime('now')
            )
            `,
            [eventId]
        );
    };

/* ========================= */
/* PLAN */
/* ========================= */

const getPlanFromPrice =
    (priceId) => {

        const proPrices = [
            process.env.STRIPE_PRICE_PRO_MONTHLY,
            process.env.STRIPE_PRICE_PRO_QUARTERLY,
            process.env.STRIPE_PRICE_PRO_YEARLY
        ].filter(Boolean);

        if (proPrices.includes(priceId)) {
            return "PRO";
        }

        // Aucun ancien tarif BUSINESS n'est accepté.
        // Un tarif inconnu ne doit jamais attribuer un plan.

        return null;
    };

/* ========================= */
/* WEBHOOK */
/* ========================= */

export const stripeWebhook =
    async (req, res) => {

        console.log("🔥 WEBHOOK RECEIVED");
        console.log("🔥 URL:", req.originalUrl);
        console.log("🔥 METHOD:", req.method);

        const sig =
            req.headers["stripe-signature"];

        let event;

        /* ========================= */
        /* VERIFY SIGNATURE */
        /* ========================= */

        try {

            event =
                stripe.webhooks.constructEvent(
                    req.body,
                    sig,
                    process.env.STRIPE_WEBHOOK_SECRET
                );

            console.log(
                "🔥 EVENT:",
                event.type
            );

            console.log(
                "🔥 EVENT ID:",
                event.id
            );

        } catch (err) {

            console.error(
                "❌ SIGNATURE ERROR:",
                err.message
            );

            return res
                .status(400)
                .send(
                    `Webhook Error: ${err.message}`
                );
        }

        /* ========================= */
        /* PROCESS EVENT */
        /* ========================= */

        try {

            /* ========================= */
            /* IDEMPOTENCY CHECK */
            /* ========================= */

            if (
                await isEventProcessed(event.id)
            ) {

                console.log(
                    "⚠️ EVENT ALREADY PROCESSED:",
                    event.id
                );

                return res.json({
                    received: true
                });
            }

            /* ========================= */
            /* EVENTS */
            /* ========================= */

            switch (event.type) {

                /* ========================= */
                /* CHECKOUT COMPLETED */
                /* ========================= */

                case "checkout.session.completed": {

                    const session =
                        event.data.object;

                    console.log(
                        "🔥 CHECKOUT COMPLETED:",
                        session.id
                    );

                    console.log(
                        "🔥 SESSION METADATA:",
                        session.metadata
                    );

                    const userId =
                        session.metadata?.userId;

                    console.log(
                        "🔥 USER ID:",
                        userId
                    );

                    if (!userId) {

                        console.error(
                            "❌ USER ID MISSING"
                        );

                        break;
                    }

                    if (!session.subscription) {

                        console.error(
                            "❌ SUBSCRIPTION MISSING"
                        );

                        break;
                    }

                    /* ========================= */
                    /* RETRIEVE SUBSCRIPTION */
                    /* ========================= */

                    const subscription =
                        await stripe.subscriptions.retrieve(
                            session.subscription
                        );

                    console.log(
                        "🔥 SUBSCRIPTION:",
                        subscription.id
                    );

                    /* ========================= */
                    /* PRICE ID */
                    /* ========================= */

                    const priceId =
                        subscription
                            ?.items
                            ?.data?.[0]
                            ?.price
                            ?.id;

                    console.log(
                        "🔥 PRICE ID:",
                        priceId
                    );

                    if (!priceId) {

                        console.error(
                            "❌ PRICE ID MISSING"
                        );

                        break;
                    }

                    /* ========================= */
                    /* DETECT PLAN */
                    /* ========================= */

                    const plan =
                        getPlanFromPrice(priceId);

                    console.log(
                        "🔥 PLAN DETECTED:",
                        plan
                    );

                    // Sécurité : seul PRO est accepté.
                    // Les anciens tarifs BUSINESS et les tarifs
                    // inconnus ne peuvent pas modifier le compte.

                    if (plan !== "PRO") {

                        console.error(
                            "❌ UNKNOWN OR UNAUTHORIZED STRIPE PRICE:",
                            priceId
                        );

                        break;
                    }

                    /* ========================= */
                    /* UPDATE USER */
                    /* ========================= */

                    const result =
                        await db.run(
                            `
                            UPDATE users
                            SET
                                plan = ?,
                                subscription_id = ?,
                                subscription_status = 'active'
                            WHERE id = ?
                            `,
                            [
                                plan,
                                subscription.id,
                                userId
                            ]
                        );

                    console.log(
                        "🔥 UPDATE RESULT:",
                        result
                    );

                    /* ========================= */
                    /* VERIFY USER */
                    /* ========================= */

                    const updatedUser =
                        await db.get(
                            `
                            SELECT
                                id,
                                email,
                                plan,
                                subscription_status,
                                subscription_id
                            FROM users
                            WHERE id = ?
                            `,
                            [userId]
                        );

                    console.log(
                        "🔥 UPDATED USER:",
                        updatedUser
                    );

                    break;
                }

                /* ========================= */
                /* INVOICE PAID */
                /* ========================= */

                case "invoice.paid": {

                    const invoice =
                        event.data.object;

                    console.log(
                        "💰 INVOICE PAID:",
                        invoice.id
                    );

                    await db.run(
                        `
                        UPDATE users
                        SET subscription_status = 'active'
                        WHERE subscription_id = ?
                        `,
                        [
                            invoice.subscription
                        ]
                    );

                    break;
                }

                /* ========================= */
                /* PAYMENT FAILED */
                /* ========================= */

                case "invoice.payment_failed": {

                    const invoice =
                        event.data.object;

                    console.log(
                        "❌ PAYMENT FAILED:",
                        invoice.id
                    );

                    await db.run(
                        `
                        UPDATE users
                        SET subscription_status = 'past_due'
                        WHERE subscription_id = ?
                        `,
                        [
                            invoice.subscription
                        ]
                    );

                    break;
                }

                /* ========================= */
                /* SUBSCRIPTION DELETED */
                /* ========================= */

                case "customer.subscription.deleted": {

                    const subscription =
                        event.data.object;

                    console.log(
                        "🚫 SUBSCRIPTION DELETED:",
                        subscription.id
                    );

                    /*
                    IMPORTANT :

                    On conserve le plan PRO.

                    On marque uniquement l'abonnement
                    comme annulé.
                    */

                    await db.run(
                        `
                        UPDATE users
                        SET subscription_status = 'cancelled'
                        WHERE subscription_id = ?
                        `,
                        [
                            subscription.id
                        ]
                    );

                    console.log(
                        "✅ Subscription cancelled but plan preserved"
                    );

                    break;
                }

                /* ========================= */
                /* DEFAULT */
                /* ========================= */

                default:

                    console.log(
                        "ℹ️ UNHANDLED EVENT:",
                        event.type
                    );

                    break;
            }

            /* ========================= */
            /* SAVE EVENT */
            /* ========================= */

            await saveEvent(event.id);

            console.log(
                "✅ EVENT SAVED:",
                event.id
            );

            /* ========================= */
            /* CLEAN OLD EVENTS */
            /* ========================= */

            await db.run(
                `
                DELETE
                FROM stripe_events
                WHERE created_at < datetime(
                    'now',
                    '-30 day'
                )
                `
            );

            return res.json({
                received: true
            });

        } catch (error) {

            console.error(
                "🔥 WEBHOOK ERROR:"
            );

            console.error(error);

            console.error(
                "🔥 MESSAGE:",
                error.message
            );

            return res
                .status(500)
                .json({
                    error: "Webhook failed"
                });
        }
    };
