
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_BASE } from "../config";

export default function Pricing() {
    const navigate = useNavigate();
    const { lang } = useParams();

    const currentLang = lang || "fr";

    const [plans, setPlans] = useState({});
    const [isYearly, setIsYearly] = useState(false);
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
                    setError("Impossible de charger les offres pour le moment.");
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

            const billing = isYearly ? "yearly" : "monthly";

            const res = await fetch(`${API_BASE}/stripe/checkout`, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + token
                },

                body: JSON.stringify({
                    plan: planKey,
                    billing: billing
                })
            });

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

                setError("Un abonnement est déjà actif sur votre compte.");
                return;
            }

            if (!res.ok) {
                setError(data?.error || "Erreur lors de la création du paiement.");
                return;
            }

            if (!data?.url) {
                setError("Impossible de récupérer le lien de paiement.");
                return;
            }

            window.location.href = data.url;

        } catch (err) {
            console.error("CHECKOUT ERROR:", err);

            setError("Une erreur est survenue. Veuillez réessayer.");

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

            const res = await fetch(`${API_BASE}/stripe/portal`, {
                method: "POST",

                headers: {
                    Authorization: "Bearer " + token
                }
            });

            const data = await res.json();

            if (!res.ok || !data?.url) {
                setError("Impossible d'ouvrir la gestion de votre abonnement.");
                return;
            }

            window.location.href = data.url;

        } catch (err) {
            console.error("PORTAL ERROR:", err);
            setError("Erreur lors de l'ouverture du portail Stripe.");
        }
    };

    /* ========================= */
    /* CALCUL DES PRIX */
    /* ========================= */

    const getPrice = (plan, key) => {
        const base = Number(plan?.price) || 0;

        if (!isYearly || key === "FREE") {
            return base;
        }

        if (key === "PRO") {
            return 190;
        }

        return base * 12;
    };

    const getSavings = (plan, key) => {
        if (key !== "PRO") return 0;

        const base = Number(plan?.price) || 0;

        return (base * 12) - 190;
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

            <div className="flex justify-center items-center gap-4 mb-12">

                <span className={!isYearly ? "font-semibold" : "text-gray-400"}>
                    Mensuel
                </span>

                <button
                    type="button"
                    onClick={() => setIsYearly((value) => !value)}
                    aria-label="Changer la périodicité de facturation"
                    className="w-14 h-7 bg-gray-200 rounded-full relative"
                >
                    <div
                        className={`w-6 h-6 bg-purple-600 rounded-full absolute top-0.5 transition ${isYearly ? "left-7" : "left-0.5"
                            }`}
                    />
                </button>

                <span className={isYearly ? "font-semibold" : "text-gray-400"}>
                    Annuel
                </span>

                {isYearly && (
                    <span className="text-green-600 text-sm font-medium">
                        -16,7 %
                    </span>
                )}

            </div>

            {/* CARTES DES OFFRES */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {visiblePlans.map(([key, plan]) => {

                    const price = getPrice(plan, key);
                    const savings = getSavings(plan, key);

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

                            {/* DESCRIPTION COMMERCIALE */}

                            <p className="text-gray-500 text-sm leading-relaxed mb-6">
                                {key === "FREE"
                                    ? "Découvrez les outils Referencia SEO et commencez à analyser votre visibilité gratuitement."
                                    : "Une solution accessible pour les auto-entrepreneurs, artisans, commerçants et petites entreprises qui souhaitent se faire connaître sur Internet."
                                }
                            </p>

                            {/* PRIX */}

                            <div className="text-4xl font-bold mb-2">
                                {price}€

                                <span className="text-sm font-normal text-gray-500">
                                    {key === "FREE"
                                        ? ""
                                        : isYearly
                                            ? " / an"
                                            : " / mois"
                                    }
                                </span>
                            </div>

                            {isYearly && key === "PRO" && (
                                <>
                                    <div className="text-sm text-gray-400 line-through">
                                        {Number(plan.price) * 12}€ / an
                                    </div>

                                    <div className="text-green-600 text-sm font-medium mb-4">
                                        Économisez {savings}€ par an
                                    </div>
                                </>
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
                                            : "Choisir PRO"
                                }
                            </button>

                            {key === "PRO" && (
                                <p className="text-xs text-gray-400 text-center mt-4">
                                    Sans engagement annuel obligatoire pour la formule mensuelle.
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
