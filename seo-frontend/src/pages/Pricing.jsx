

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_BASE } from "../config";

export default function Pricing() {
    const navigate = useNavigate();
    const { lang } = useParams();

    const currentLang = lang || "fr";

    const [plans, setPlans] = useState({});
    const [billing, setBilling] = useState("quarterly");
    const [loadingPlan, setLoadingPlan] = useState(null);

    const [hasSubscription, setHasSubscription] = useState(false);
    const [userPlan, setUserPlan] = useState("FREE");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    /* ========================= */
    /* CHARGEMENT DES OFFRES */
    /* ========================= */

    useEffect(() => {
        let isMounted = true;

        const load = async () => {
            try {
                const token = localStorage.getItem("token");

                const [plansRes, userRes] = await Promise.all([
                    fetch(`${API_BASE}/plans`),

                    token
                        ? fetch(`${API_BASE}/auth/me`, {
                            headers: {
                                Authorization: "Bearer " + token
                            }
                        })
                        : Promise.resolve(null)
                ]);

                if (!plansRes.ok) {
                    throw new Error("Impossible de charger les offres.");
                }

                const plansData = await plansRes.json();

                if (isMounted) {
                    setPlans(plansData || {});
                }

                if (userRes && userRes.ok) {
                    const userData = await userRes.json();

                    if (isMounted && userData?.plan) {
                        setUserPlan(userData.plan);

                        setHasSubscription(
                            userData.plan !== "FREE"
                        );
                    }
                }

            } catch (err) {
                console.error("LOAD ERROR:", err);

                if (isMounted) {
                    setError(
                        "Impossible de charger les offres pour le moment."
                    );
                }

            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        load();

        return () => {
            isMounted = false;
        };

    }, []);

    /* ========================= */
    /* PRIX DES FORMULES */
    /* ========================= */

    const billingOptions = {
        monthly: {
            price: 19,
            label: "19 € / mois",
            description: "Paiement mensuel",
            savings: 0
        },

        quarterly: {
            price: 50,
            label: "50 € / 3 mois",
            description: "Soit 16,67 € par mois",
            savings: 7
        },

        yearly: {
            price: 190,
            label: "190 € / an",
            description: "Soit 15,83 € par mois",
            savings: 38
        }
    };

    const selectedBilling = billingOptions[billing];

    /* ========================= */
    /* PAIEMENT STRIPE */
    /* ========================= */

    const handleCheckout = async (planKey) => {
        if (loadingPlan) return;

        setLoadingPlan(planKey);
        setError("");

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate(`/${currentLang}/login`);
                return;
            }

            const res = await fetch(
                `${API_BASE}/stripe/checkout`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + token
                    },

                    body: JSON.stringify({
                        plan: planKey,
                        billing: billing
                    })
                }
            );

            const data = await res.json().catch(() => null);

            if (res.status === 401) {
                navigate(`/${currentLang}/login`);
                return;
            }

            if (res.status === 403) {
                if (data?.redirectToPortal) {
                    await openPortal();
                    return;
                }

                setError(
                    "Un abonnement est déjà actif sur votre compte."
                );
                return;
            }

            if (!res.ok) {
                setError(
                    data?.error ||
                    "Erreur lors de la création du paiement."
                );
                return;
            }

            if (!data?.url) {
                setError(
                    "Impossible de récupérer le lien de paiement."
                );
                return;
            }

            window.location.href = data.url;

        } catch (err) {
            console.error("CHECKOUT ERROR:", err);

            setError(
                "Une erreur est survenue. Veuillez réessayer."
            );

        } finally {
            setLoadingPlan(null);
        }
    };

    /* ========================= */
    /* GESTION ABONNEMENT */
    /* ========================= */

    const openPortal = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate(`/${currentLang}/login`);
                return;
            }

            const res = await fetch(
                `${API_BASE}/stripe/portal`,
                {
                    method: "POST",

                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            const data = await res.json();

            if (!res.ok || !data?.url) {
                setError(
                    "Impossible d'ouvrir la gestion de votre abonnement."
                );
                return;
            }

            window.location.href = data.url;

        } catch (err) {
            console.error("PORTAL ERROR:", err);

            setError(
                "Erreur lors de l'ouverture du portail Stripe."
            );
        }
    };

    /* ========================= */
    /* CHARGEMENT */
    /* ========================= */

    if (loading) {
        return (
            <div className="p-10 text-center text-gray-500">
                ⏳ Chargement des offres...
            </div>
        );
    }

    /* ========================= */
    /* OFFRES AFFICHÉES */
    /* ========================= */

    const visiblePlans = Object.entries(plans).filter(
        ([key]) => ["FREE", "PRO"].includes(key)
    );

    /* ========================= */
    /* AFFICHAGE */
    /* ========================= */

    return (
        <div className="max-w-6xl mx-auto px-6 py-16">

            {/* INTRODUCTION */}

            <div className="text-center mb-12">

                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Faites connaître votre entreprise sur Google
                </h1>

                <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-4">
                    Vous êtes auto-entrepreneur, artisan, commerçant ou indépendant ?
                    Donnez plus de visibilité à votre activité grâce à Referencia SEO.
                </p>

                <p className="text-gray-500 max-w-3xl mx-auto">
                    Analysez vos mots-clés, présentez vos services dans notre annuaire
                    professionnel et aidez vos futurs clients à découvrir votre entreprise.
                </p>

            </div>

            {error && (
                <p className="text-red-500 text-center mb-6">
                    {error}
                </p>
            )}

            {/* CHOIX DE FACTURATION */}

            <div className="mb-12">

                <h2 className="text-center text-xl font-bold mb-6">
                    Choisissez votre formule PRO
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">

                    <button
                        type="button"
                        onClick={() => setBilling("monthly")}
                        className={`p-5 rounded-xl border-2 transition ${billing === "monthly"
                            ? "border-indigo-600 bg-indigo-50"
                            : "border-gray-200 bg-white hover:border-indigo-300"
                            }`}
                    >
                        <span className="block font-bold text-lg">
                            Mensuel
                        </span>

                        <span className="block text-2xl font-black mt-2">
                            19 €
                        </span>

                        <span className="block text-sm text-gray-500 mt-1">
                            Par mois
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setBilling("quarterly")}
                        className={`relative p-5 rounded-xl border-2 transition ${billing === "quarterly"
                            ? "border-indigo-600 bg-indigo-50"
                            : "border-gray-200 bg-white hover:border-indigo-300"
                            }`}
                    >
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                            RECOMMANDÉ
                        </span>

                        <span className="block font-bold text-lg">
                            Trimestriel
                        </span>

                        <span className="block text-2xl font-black mt-2">
                            50 €
                        </span>

                        <span className="block text-sm text-gray-500 mt-1">
                            Tous les 3 mois
                        </span>

                        <span className="block text-xs text-green-700 font-semibold mt-2">
                            Économisez 7 €
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setBilling("yearly")}
                        className={`p-5 rounded-xl border-2 transition ${billing === "yearly"
                            ? "border-indigo-600 bg-indigo-50"
                            : "border-gray-200 bg-white hover:border-indigo-300"
                            }`}
                    >
                        <span className="block font-bold text-lg">
                            Annuel
                        </span>

                        <span className="block text-2xl font-black mt-2">
                            190 €
                        </span>

                        <span className="block text-sm text-gray-500 mt-1">
                            Par an
                        </span>

                        <span className="block text-xs text-green-700 font-semibold mt-2">
                            Économisez 38 €
                        </span>
                    </button>

                </div>

                <p className="text-center text-sm text-gray-500 mt-5">
                    Renouvellement automatique selon la formule choisie.
                    Résiliation possible à tout moment.
                </p>

            </div>

            {/* CARTES DES OFFRES */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {visiblePlans.map(([key]) => {

                    const isCurrent = userPlan === key;

                    return (
                        <div
                            key={key}
                            className={`relative rounded-2xl p-8 transition hover:scale-[1.02] bg-white ${key === "PRO"
                                ? "border-2 border-purple-500 shadow-xl"
                                : "border border-gray-200 shadow-sm"
                                }`}
                        >

                            {/* BADGE PRO */}

                            {key === "PRO" && (
                                <div className="absolute -top-3 left-6 bg-purple-600 text-white text-xs px-4 py-1 rounded-full">
                                    🔥 Pour développer votre activité
                                </div>
                            )}

                            {/* BADGE PLAN ACTUEL */}

                            {isCurrent && (
                                <div className="absolute -top-3 right-6 bg-green-500 text-white text-xs px-4 py-1 rounded-full">
                                    Plan actuel
                                </div>
                            )}

                            <h2 className="text-2xl font-bold mb-3">
                                {key === "FREE" ? "Découverte" : "PRO"}
                            </h2>

                            {/* DESCRIPTION */}

                            <p className="text-gray-500 text-sm leading-relaxed mb-6">
                                {key === "FREE"
                                    ? "Découvrez les outils Referencia SEO et commencez à analyser votre visibilité gratuitement."
                                    : "Une solution accessible pour les auto-entrepreneurs, artisans, commerçants et petites entreprises qui souhaitent se faire connaître sur Internet."
                                }
                            </p>

                            {/* PRIX */}

                            <div className="text-4xl font-bold mb-2">

                                {key === "FREE"
                                    ? "0 €"
                                    : `${selectedBilling.price} €`
                                }

                                {key === "PRO" && (
                                    <span className="text-sm font-normal text-gray-500">
                                        {billing === "monthly"
                                            ? " / mois"
                                            : billing === "quarterly"
                                                ? " / 3 mois"
                                                : " / an"
                                        }
                                    </span>
                                )}

                            </div>

                            {key === "PRO" && (
                                <p className="text-sm text-gray-500 mb-6">
                                    {selectedBilling.description}
                                </p>
                            )}

                            {/* AVANTAGES */}

                            <ul className="space-y-3 text-gray-600 mb-8 text-sm">

                                {key === "FREE" ? (
                                    <>
                                        <li>✓ 5 recherches de mots-clés par mois</li>
                                        <li>✓ Découverte de l'analyse SEO</li>
                                        <li>✓ Historique basique</li>
                                        <li>✓ Consultation de l'annuaire professionnel</li>
                                    </>
                                ) : (
                                    <>
                                        <li>✓ 120 recherches de mots-clés par mois</li>
                                        <li>✓ Analyses SEO avancées</li>
                                        <li>✓ Suggestions pour améliorer vos contenus</li>
                                        <li>✓ Export de vos résultats au format CSV</li>
                                        <li>✓ Accès à l'annuaire professionnel</li>
                                        <li>✓ Création d'une fiche pour présenter votre entreprise</li>
                                        <li>✓ Présentation de vos services et de votre activité</li>
                                        <li>✓ Une occasion supplémentaire d'être découvert par de nouveaux clients</li>
                                    </>
                                )}

                            </ul>

                            {/* BOUTON */}

                            <button
                                type="button"
                                onClick={() => handleCheckout(key)}
                                disabled={
                                    isCurrent ||
                                    key === "FREE" ||
                                    loadingPlan === key
                                }
                                className={`w-full py-4 rounded-xl font-semibold transition ${key === "PRO"
                                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                                    : "bg-gray-200 text-gray-700"
                                    } disabled:opacity-50`}
                            >
                                {isCurrent
                                    ? "Plan actuel"
                                    : loadingPlan === key
                                        ? "⏳ Chargement..."
                                        : key === "FREE"
                                            ? "Formule gratuite"
                                            : `Choisir PRO – ${selectedBilling.price} €`
                                }
                            </button>

                            {key === "PRO" && (
                                <p className="text-xs text-gray-400 text-center mt-4">
                                    Abonnement renouvelé automatiquement.
                                    Vous pouvez demander sa résiliation à tout moment.
                                </p>
                            )}

                        </div>
                    );
                })}

            </div>

            {/* GESTION DE L'ABONNEMENT */}

            <div className="mt-12 text-center">

                {hasSubscription ? (
                    <button
                        type="button"
                        onClick={openPortal}
                        className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
                    >
                        💳 Gérer mon abonnement
                    </button>
                ) : (
                    <p className="text-gray-400 text-sm">
                        Vous pouvez commencer gratuitement et passer à PRO lorsque vous le souhaitez.
                    </p>
                )}

            </div>

            {/* MESSAGE DE CONFIANCE */}

            <div className="mt-16 text-center max-w-3xl mx-auto">

                <h3 className="text-xl font-bold mb-3">
                    Votre activité mérite d'être connue
                </h3>

                <p className="text-gray-500 leading-relaxed">
                    Referencia SEO accompagne les petites entreprises dans leur
                    visibilité en ligne. Présentez votre savoir-faire, vos services
                    et votre activité pour faciliter votre découverte par de futurs clients.
                    Le référencement dépend également de nombreux facteurs externes :
                    aucune position précise sur Google n'est garantie.
                </p>

            </div>

        </div>
    );
}
