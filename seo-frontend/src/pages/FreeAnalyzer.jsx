import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { analyzeKeywordFree } from "../services/api";

const FREE_LIMIT = 5;

// Récupération sécurisée du compteur
function getInitialUsedCount() {
    try {
        const saved = Number(
            localStorage.getItem("free_search_count") || 0
        );

        if (!Number.isFinite(saved)) return 0;

        return Math.min(FREE_LIMIT, Math.max(0, saved));
    } catch {
        return 0;
    }
}

export default function FreeAnalyzer() {
    const navigate = useNavigate();
    const { lang = "fr" } = useParams();

    const [keyword, setKeyword] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Compteur réactif : mise à jour immédiate de l'interface
    const [used, setUsed] = useState(getInitialUsedCount);

    const remaining = Math.max(0, FREE_LIMIT - used);
    const limitReached = used >= FREE_LIMIT;

    // Enregistrement du compteur
    const updateUsedCount = (count) => {
        const safeCount = Math.min(
            FREE_LIMIT,
            Math.max(0, count)
        );

        try {
            localStorage.setItem(
                "free_search_count",
                String(safeCount)
            );
        } catch (storageError) {
            console.error(
                "Erreur sauvegarde compteur :",
                storageError
            );
        }

        setUsed(safeCount);
    };

    // ANALYSE DU MOT-CLÉ
    const handleAnalyze = async (event) => {
        event?.preventDefault();

        const cleanKeyword = keyword.trim();

        if (loading) return;

        if (!cleanKeyword) {
            setError("Veuillez saisir un mot-clé à analyser.");
            return;
        }

        if (limitReached) {
            setError(
                "Vous avez utilisé vos 5 analyses gratuites. Créez un compte gratuit pour continuer."
            );
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const data = await analyzeKeywordFree(cleanKeyword);

            setResult(data);

            // Incrémentation immédiate après une analyse réussie
            updateUsedCount(used + 1);

        } catch (err) {
            console.error("FREE ANALYZE ERROR:", err);

            if (
                err?.message === "FREE_LIMIT_REACHED" ||
                err?.data?.error === "FREE_LIMIT_REACHED" ||
                err?.status === 429
            ) {
                updateUsedCount(FREE_LIMIT);

                setError(
                    "Vous avez atteint la limite de 5 analyses gratuites. Créez un compte pour accéder à votre espace personnel et continuer."
                );
            } else {
                setError(
                    err?.message ||
                    "Une erreur est survenue pendant l'analyse. Veuillez réessayer."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">

            {/* HERO */}
            <section
                className="
                    bg-gradient-to-r
                    from-indigo-600
                    via-blue-600
                    to-purple-600
                    text-white
                    py-24
                    px-6
                "
            >
                <div className="max-w-6xl mx-auto text-center">

                    <div
                        className="
                            inline-flex
                            items-center
                            bg-white/20
                            backdrop-blur
                            px-5
                            py-2
                            rounded-full
                            mb-6
                            font-semibold
                        "
                    >
                        ✨ Commencez gratuitement en quelques instants
                    </div>

                    <h1
                        className="
                            text-4xl
                            md:text-6xl
                            font-black
                            mb-6
                            leading-tight
                        "
                    >
                        Offrez une vitrine professionnelle à votre entreprise
                        <br />
                        avec Referencia SEO
                    </h1>

                    <p
                        className="
                            text-xl
                            text-indigo-100
                            max-w-3xl
                            mx-auto
                            mb-10
                        "
                    >
                        Vous êtes artisan, commerçant ou indépendant ? Présentez votre entreprise dans notre annuaire professionnel grâce à une fiche métier, et découvrez des outils simples pour travailler votre visibilité en ligne. Pas besoin d'être un expert en informatique.
                    </p>

                    <div
                        className="
                            flex
                            flex-col
                            md:flex-row
                            justify-center
                            gap-4
                        "
                    >
                        <button
                            type="button"
                            onClick={() =>
                                document
                                    .getElementById("fiche-metier")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                            className="
                                bg-white
                                text-indigo-600
                                px-8
                                py-4
                                rounded-2xl
                                font-bold
                                text-lg
                                hover:scale-105
                                transition
                            "
                        >
                            🏢 Découvrir la fiche métier
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                navigate(`/${lang}/register`)
                            }
                            className="
                                border-2
                                border-white
                                px-8
                                py-4
                                rounded-2xl
                                font-bold
                                text-lg
                                hover:bg-white
                                hover:text-indigo-600
                                transition
                            "
                        >
                            Créer mon compte gratuitement
                        </button>
                    </div>

                    <p className="mt-6 text-indigo-200">
                        Inscription gratuite • Fiche métier et outils avancés avec PRO
                    </p>

                </div>
            </section>

            {/* AVANTAGES */}
            <section className="max-w-6xl mx-auto px-6 -mt-12">

                <div className="grid md:grid-cols-3 gap-6">

                    <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                        <div className="text-5xl mb-3">🔎</div>

                        <h3 className="text-2xl font-black">
                            Votre vitrine professionnelle
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Présentez votre entreprise et vos services dans l'annuaire professionnel avec PRO
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                        <div className="text-5xl mb-3">📊</div>

                        <h3 className="text-2xl font-black">
                            Fiche métier
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Une page dédiée pour présenter votre activité, vos prestations et vos coordonnées
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                        <div className="text-5xl mb-3">🎁</div>

                        <h3 className="text-2xl font-black">
                            Démarrage simple
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Créez votre compte et découvrez votre espace personnel
                        </p>
                    </div>

                </div>

            </section>

            {/* ANALYSEUR */}
            <section
                id="analyzer"
                className="py-16 px-6 scroll-mt-10"
            >
                <div
                    className="
                        max-w-4xl
                        mx-auto
                        bg-white
                        rounded-3xl
                        shadow-xl
                        p-6
                        md:p-8
                    "
                >

                    <h2 className="text-3xl font-black text-center mb-3">
                        Vous souhaitez aussi découvrir le potentiel de votre référencement ?
                    </h2>

                    <p className="text-center text-gray-500 mb-8">
                        L'analyseur SEO est à votre disposition si vous souhaitez approfondir un sujet. Vous pouvez simplement saisir une activité ou un service pour consulter les données disponibles.
                    </p>

                    <form onSubmit={handleAnalyze}>

                        <div className="flex flex-col md:flex-row gap-4 mb-6">

                            <label
                                htmlFor="keyword-input"
                                className="sr-only"
                            >
                                Votre activité ou votre mot-clé
                            </label>

                            <input
                                id="keyword-input"
                                type="text"
                                value={keyword}
                                onChange={(e) =>
                                    setKeyword(e.target.value)
                                }
                                placeholder="Ex. : plombier à Paris"
                                maxLength={150}
                                disabled={loading}
                                className="
                                    flex-1
                                    border-2
                                    border-gray-200
                                    rounded-2xl
                                    px-5
                                    py-4
                                    text-lg
                                    focus:outline-none
                                    focus:border-indigo-500
                                    disabled:bg-gray-100
                                "
                            />

                            <button
                                type="submit"
                                disabled={loading || limitReached}
                                className="
                                    bg-indigo-600
                                    hover:bg-indigo-700
                                    text-white
                                    px-8
                                    py-4
                                    rounded-2xl
                                    font-bold
                                    transition
                                    disabled:opacity-50
                                    disabled:cursor-not-allowed
                                "
                            >
                                {loading
                                    ? "⏳ Analyse..."
                                    : limitReached
                                        ? "🔒 Limite atteinte"
                                        : "🚀 Analyser"
                                }
                            </button>

                        </div>

                    </form>

                    {/* COMPTEUR */}
                    <div className="mb-6">

                        <div className="flex justify-between text-sm mb-2">
                            <span>Essais gratuits</span>

                            <span className="font-bold">
                                {used}/{FREE_LIMIT}
                            </span>
                        </div>

                        <div
                            className="h-3 bg-gray-200 rounded-full overflow-hidden"
                            role="progressbar"
                            aria-valuenow={used}
                            aria-valuemin={0}
                            aria-valuemax={FREE_LIMIT}
                            aria-label="Analyses gratuites utilisées"
                        >
                            <div
                                className="
                                    h-full
                                    bg-indigo-600
                                    transition-all
                                "
                                style={{
                                    width: `${(used / FREE_LIMIT) * 100}%`
                                }}
                            />
                        </div>

                        <p className="text-sm text-gray-500 mt-3">
                            {remaining > 0
                                ? `Il vous reste ${remaining} analyse(s) gratuite(s) pour découvrir l'outil.`
                                : "Vos 5 analyses gratuites ont été utilisées."
                            }
                        </p>

                    </div>

                    {/* ERREUR */}
                    {error && (
                        <div
                            role="alert"
                            className="
                                bg-red-50
                                border
                                border-red-200
                                text-red-600
                                p-4
                                rounded-2xl
                                mb-4
                            "
                        >
                            {error}
                        </div>
                    )}

                    {/* LIMITE ATTEINTE */}
                    {limitReached && (
                        <div
                            className="
                                bg-indigo-50
                                border
                                border-indigo-200
                                rounded-2xl
                                p-5
                                flex
                                flex-col
                                md:flex-row
                                items-start
                                md:items-center
                                justify-between
                                gap-4
                            "
                        >

                            <div>
                                <h3 className="font-bold text-indigo-700 mb-1">
                                    Continuez avec votre espace personnel
                                </h3>

                                <p className="text-sm text-indigo-600">
                                    Inscrivez-vous gratuitement pour accéder à votre espace personnel et découvrir les solutions proposées par Referencia SEO pour votre entreprise.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate(`/${lang}/register`)
                                }
                                className="
                                    bg-indigo-600
                                    hover:bg-indigo-700
                                    text-white
                                    px-6
                                    py-3
                                    rounded-xl
                                    font-bold
                                    whitespace-nowrap
                                "
                            >
                                Créer mon compte gratuit
                            </button>

                        </div>
                    )}

                </div>
            </section>

            {/* RÉSULTATS */}
            {result && (
                <section className="px-6 pb-16">

                    <div className="max-w-6xl mx-auto">

                        <div className="text-center mb-10">

                            <h2 className="text-4xl font-black mb-4">
                                🎯 Résultat de votre analyse
                            </h2>

                            <p className="text-gray-500">
                                Voici les données SEO de votre mot-clé.
                            </p>

                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
                                <div className="text-5xl mb-4">🎯</div>

                                <h3 className="text-gray-500 mb-2">
                                    Score SEO
                                </h3>

                                <div className="text-5xl font-black text-indigo-600">
                                    {result.scoreFinal ?? result.score ?? 0}
                                </div>
                            </div>

                            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
                                <div className="text-5xl mb-4">📊</div>

                                <h3 className="text-gray-500 mb-2">
                                    Volume
                                </h3>

                                <div className="text-5xl font-black text-green-600">
                                    {result.volume ?? 0}
                                </div>
                            </div>

                            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
                                <div className="text-5xl mb-4">💰</div>

                                <h3 className="text-gray-500 mb-2">
                                    CPC
                                </h3>

                                <div className="text-5xl font-black text-amber-600">
                                    {result.cpc ?? 0}
                                </div>
                            </div>

                            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
                                <div className="text-5xl mb-4">⚔️</div>

                                <h3 className="text-gray-500 mb-2">
                                    Difficulté
                                </h3>

                                <div className="text-5xl font-black text-red-600">
                                    {result.competition ?? result.difficulty ?? 0}
                                </div>
                            </div>

                        </div>

                    </div>

                </section>
            )}

            {/* CONTENU SEO : EXPLICATION DE L'ANALYSE */}
            <section className="py-20 px-6 bg-white">

                <div className="max-w-5xl mx-auto">

                    <div className="text-center mb-12">

                        <span
                            className="
                                inline-block
                                bg-indigo-100
                                text-indigo-700
                                px-4
                                py-2
                                rounded-full
                                text-sm
                                font-semibold
                                mb-5
                            "
                        >
                            Guide SEO gratuit
                        </span>

                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
                            Une présence en ligne plus simple pour votre entreprise
                        </h2>

                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            Vous n'avez pas besoin de connaître le référencement ou de maîtriser l'informatique pour commencer. Referencia SEO vous aide à présenter votre activité et à découvrir des solutions pour développer votre visibilité.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-10">

                        <div className="bg-gray-50 rounded-3xl p-8">

                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                🏢 Présentez votre activité
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Avec la formule PRO, publiez une fiche métier dans l'annuaire professionnel pour présenter votre entreprise, vos prestations, vos coordonnées et votre savoir-faire.
                            </p>

                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8">

                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                📍 Développez votre présence locale
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Mettez en avant votre activité et facilitez sa découverte par les internautes qui recherchent un professionnel dans votre domaine.
                            </p>

                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8">

                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                ✨ Une utilisation accessible
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Une interface pensée pour vous accompagner. Pas besoin d'être un spécialiste du numérique : commencez par créer votre compte et renseigner les informations de votre entreprise.
                            </p>

                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8">

                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                📈 Des outils pour aller plus loin
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Retrouvez des fonctionnalités d'analyse SEO et des outils complémentaires pour mieux comprendre et travailler votre présence sur Google, à votre rythme.
                            </p>

                        </div>

                    </div>

                    <div className="text-center mt-12">

                        <button
                            type="button"
                            onClick={() =>
                                navigate(`/${lang}/register`)
                            }
                            className="
                                bg-indigo-600
                                hover:bg-indigo-700
                                text-white
                                px-8
                                py-4
                                rounded-2xl
                                font-bold
                                transition
                            "
                        >
                            Créer mon compte gratuitement
                        </button>

                    </div>

                </div>

            </section>

            {/* FAQ SEO */}
            <section className="py-20 px-6 bg-gray-50">

                <div className="max-w-4xl mx-auto">

                    <div className="text-center mb-12">

                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                            Questions fréquentes sur Referencia SEO
                        </h2>

                        <p className="text-gray-600 text-lg">
                            Découvrez comment commencer simplement et présenter votre activité en ligne.
                        </p>

                    </div>

                    <div className="space-y-5">

                        <article className="bg-white rounded-2xl p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Faut-il connaître le référencement pour utiliser Referencia SEO ?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Non. Referencia SEO a été pensé pour être accessible aux professionnels, même sans connaissances techniques. Vous pouvez commencer par créer votre compte et présenter votre entreprise.
                            </p>

                        </article>

                        <article className="bg-white rounded-2xl p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                À quoi sert une fiche métier ?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                La fiche métier est incluse dans la formule PRO. Elle vous permet de présenter votre entreprise, vos services et vos coordonnées dans l'annuaire professionnel Referencia SEO.
                            </p>

                        </article>

                        <article className="bg-white rounded-2xl p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Comment commencer avec Referencia SEO ?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                C'est simple : créez votre compte, accédez à votre espace personnel et renseignez les informations de votre entreprise pour préparer votre présence en ligne.
                            </p>

                        </article>

                        <article className="bg-white rounded-2xl p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                L'inscription est-elle compliquée ?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Non. L'inscription se fait en quelques étapes. Vous n'avez pas besoin de connaissances informatiques particulières pour commencer.
                            </p>

                        </article>

                    </div>

                </div>

            </section>

            {/* VERSION PRO */}
            <section className="py-20 px-6 bg-white">

                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-14">

                        <h2 className="text-4xl md:text-5xl font-black mb-4">
                            Commencez gratuitement. Développez votre présence avec PRO.
                        </h2>

                        <p className="text-gray-500 text-lg">
                            Créez votre compte gratuitement, puis choisissez PRO pour publier votre fiche métier et accéder aux outils SEO avancés.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-8">

                        <div className="border rounded-3xl p-8">

                            <h3 className="text-3xl font-black mb-6">
                                Gratuit
                            </h3>

                            <ul className="space-y-4 text-gray-600">
                                <li>✅ Création d'un compte gratuit</li>
                                <li>✅ Accès à votre espace personnel</li>
                                <li>✅ Découverte de Referencia SEO</li>
                                <li>✅ 5 analyses SEO gratuites sans inscription</li>
                            </ul>

                        </div>

                        <div
                            id="fiche-metier"
                            className="
                                bg-gradient-to-r
                                from-indigo-600
                                to-purple-600
                                text-white
                                rounded-3xl
                                p-8
                            "
                        >

                            <h3 className="text-3xl font-black mb-3">
                                PRO
                            </h3>

                            <p className="mb-3 text-indigo-100">
                                Votre fiche métier dans l'annuaire professionnel, avec des outils pour travailler votre visibilité.
                            </p>

                            <p className="text-3xl font-black mb-6">
                                19 € <span className="text-base font-medium text-indigo-100">/ mois</span>
                            </p>

                            <ul className="space-y-4">
                                <li>✅ Jusqu'à 120 analyses SEO par mois</li>
                                <li>✅ Historique complet et tableau de bord</li>
                                <li>✅ Publication de votre fiche métier dans l'annuaire professionnel</li>
                                <li>✅ Outils SEO avancés</li>
                                <li>✅ Fonctionnalités IA SEO</li>
                            </ul>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate(`/${lang}/register`)
                                }
                                className="
                                    mt-8
                                    bg-white
                                    text-indigo-600
                                    px-8
                                    py-4
                                    rounded-2xl
                                    font-bold
                                "
                            >
                                Découvrir PRO
                            </button>

                        </div>

                    </div>

                </div>

            </section>

            {/* CTA FINAL */}
            <section
                className="
                    py-24
                    px-6
                    bg-gradient-to-r
                    from-indigo-600
                    via-blue-600
                    to-purple-600
                    text-white
                "
            >

                <div className="max-w-5xl mx-auto text-center">

                    <h2 className="text-4xl md:text-5xl font-black mb-6">
                        Votre entreprise mérite sa vitrine professionnelle
                    </h2>

                    <p className="text-xl mb-10 text-indigo-100">
                        Créez gratuitement votre compte, découvrez la plateforme et choisissez PRO lorsque vous souhaitez publier votre fiche métier dans notre annuaire professionnel.
                    </p>

                    <div
                        className="
                            flex
                            flex-col
                            md:flex-row
                            justify-center
                            gap-4
                        "
                    >

                        <button
                            type="button"
                            onClick={() =>
                                navigate(`/${lang}/register`)
                            }
                            className="
                                bg-white
                                text-indigo-600
                                px-8
                                py-4
                                rounded-2xl
                                font-bold
                            "
                        >
                            🚀 Créer mon compte gratuitement
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                navigate(`/${lang}/login`)
                            }
                            className="
                                border-2
                                border-white
                                px-8
                                py-4
                                rounded-2xl
                                font-bold
                            "
                        >
                            🔑 Connexion
                        </button>

                    </div>

                </div>

            </section>

        </div>
    );
}
