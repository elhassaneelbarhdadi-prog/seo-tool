import { useNavigate, useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";

export default function Home() {
    const navigate = useNavigate();
    const { lang = "fr" } = useParams();

    // Domaine canonique : sans www
    const canonicalUrl = `https://referenciaseo.com/${lang}/`;

    return (
        <div className="min-h-screen bg-white">

            {/* SEO */}
            <Helmet>
                <html lang={lang} />

                <title>
                    Referencia SEO | Annuaire professionnel et visibilité en ligne
                </title>

                <meta
                    name="description"
                    content="Développez la visibilité de votre entreprise avec Referencia SEO. Présentez vos services dans notre annuaire professionnel et utilisez nos outils SEO pour améliorer votre présence en ligne."
                />

                <meta name="robots" content="index, follow" />

                <link rel="canonical" href={canonicalUrl} />

                <meta
                    property="og:title"
                    content="Annuaire professionnel et visibilité en ligne | Referencia SEO"
                />

                <meta
                    property="og:description"
                    content="Présentez votre entreprise dans notre annuaire professionnel et découvrez nos outils SEO pour développer votre visibilité en ligne."
                />

                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonicalUrl} />
                <meta property="og:site_name" content="ReferenciaSEO" />
            </Helmet>

            {/* HERO : VISIBILITÉ DES ENTREPRISES */}
            <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-24 px-6 text-center">

                <div className="max-w-5xl mx-auto">

                    <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                        🚀 Faites connaître votre entreprise et développez votre visibilité en ligne.
                    </h1>

                    <p className="max-w-3xl mx-auto text-xl text-indigo-100 mb-10">
                        Présentez votre entreprise dans notre annuaire professionnel,
                        faites découvrir vos services à de nouveaux clients et développez
                        votre présence sur Internet grâce aux outils SEO de Referencia SEO.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">

                        <Link
                            to={`/${lang}/referencer-mon-entreprise`}
                            className="bg-black text-white px-8 py-4 rounded-xl text-lg font-semibold hover:scale-105 transition text-center"
                        >
                            🚀 Référencer mon entreprise
                        </Link>

                        <Link
                            to={`/${lang}/free-analyzer`}
                            className="bg-white text-indigo-700 px-8 py-4 rounded-xl text-lg font-semibold hover:scale-105 transition text-center"
                        >
                            🔎 Tester gratuitement
                        </Link>

                    </div>

                    <p className="mt-6 text-indigo-200">
                        🎁 5 recherches gratuites pour découvrir nos outils SEO
                    </p>

                </div>
            </section>

            {/* AVANTAGES DE L'OUTIL */}
            <section className="py-16 px-6">

                <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 text-center">

                    <div>
                        <h3 className="text-4xl font-bold text-indigo-600">
                            5
                        </h3>
                        <p className="text-gray-600 mt-2">
                            analyses SEO gratuites
                        </p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold text-indigo-600">
                            SEO
                        </h3>
                        <p className="text-gray-600 mt-2">
                            analyse de mots-clés et concurrence
                        </p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold text-indigo-600">
                            Local
                        </h3>
                        <p className="text-gray-600 mt-2">
                            opportunités pour votre activité
                        </p>
                    </div>

                </div>

            </section>

            {/* PROBLÈME SEO */}
            <section className="bg-gray-50 py-20 px-6 text-center">

                <div className="max-w-4xl mx-auto">

                    <h2 className="text-3xl md:text-4xl font-bold mb-10">
                        Trouvez les bonnes opportunités pour votre référencement
                    </h2>

                    <div className="space-y-4 text-lg md:text-xl text-gray-700">
                        <p>❌ Des mots-clés trop concurrentiels</p>
                        <p>❌ Des recherches qui attirent peu de clients</p>
                        <p>❌ Des opportunités SEO difficiles à identifier</p>
                    </div>

                    <p className="mt-10 text-lg text-gray-600">
                        ReferenciaSEO vous aide à étudier les mots-clés,
                        à analyser la concurrence et à identifier des pistes
                        pour améliorer votre stratégie de référencement.
                    </p>

                </div>
            </section>

            {/* FONCTIONNALITÉS */}
            <section className="py-20 px-6">

                <div className="max-w-6xl mx-auto">

                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
                        Découvrez les fonctionnalités de Referencia SEO
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 text-lg text-gray-700">

                        <ul className="space-y-6">
                            <li>✅ Analyse de mots-clés</li>
                            <li>✅ Recherche d'opportunités SEO</li>
                            <li>✅ Estimation du potentiel de trafic</li>
                        </ul>

                        <ul className="space-y-6">
                            <li>✅ Suggestions de mots-clés</li>
                            <li>✅ Analyse de la concurrence</li>
                            <li>✅ Outils pour préparer votre stratégie SEO</li>
                        </ul>

                    </div>

                    <div className="text-center mt-10">
                        <button
                            onClick={() => navigate(`/${lang}/free-analyzer`)}
                            className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition"
                        >
                            Essayer l'outil SEO gratuitement
                        </button>
                    </div>

                </div>
            </section>
            {/* ANALYSE DE MOTS-CLÉS */}
            <section className="bg-white py-20 px-6">

                <div className="max-w-5xl mx-auto">

                    <div className="text-center mb-12">

                        <span className="inline-block bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                            Outil SEO gratuit
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Comment analyser gratuitement les mots-clés de votre site ?
                        </h2>

                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            L'analyse de mots-clés est une étape essentielle
                            pour améliorer le référencement naturel d'un site web.
                            Elle permet de comprendre les recherches des internautes
                            et d'identifier les expressions pertinentes pour votre activité.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-10 items-center">

                        <div className="space-y-6 text-lg text-gray-700">

                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    🔎 Trouvez les bons mots-clés
                                </h3>
                                <p>
                                    Identifiez les expressions recherchées par
                                    les internautes pour mieux orienter vos
                                    contenus et votre stratégie SEO.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    📊 Étudiez la concurrence
                                </h3>
                                <p>
                                    Examinez les opportunités de référencement
                                    et recherchez des mots-clés adaptés à votre
                                    activité et à votre marché.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    🚀 Développez votre visibilité
                                </h3>
                                <p>
                                    Utilisez les informations obtenues pour
                                    améliorer vos contenus et construire une
                                    stratégie de référencement plus pertinente.
                                </p>
                            </div>

                        </div>

                        <div className="bg-indigo-50 rounded-3xl p-8 md:p-10 text-center">

                            <div className="text-5xl mb-5">
                                📈
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                Essayez notre analyseur SEO gratuit
                            </h3>

                            <p className="text-gray-600 mb-8">
                                Avec ReferenciaSEO, commencez à analyser
                                vos mots-clés grâce à vos 5 premières
                                analyses gratuites.
                            </p>

                            <button
                                onClick={() => navigate(`/${lang}/free-analyzer`)}
                                className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition w-full"
                            >
                                Analyser mes mots-clés gratuitement
                            </button>

                        </div>

                    </div>

                </div>
            </section>

            {/* ANNUAIRE PROFESSIONNEL */}
            <section className="bg-indigo-50 py-20 px-6">

                <div className="max-w-6xl mx-auto">

                    <div className="text-center max-w-4xl mx-auto mb-12">

                        <span className="inline-block bg-white text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                            Annuaire professionnel
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Développez la visibilité de votre entreprise ou commerce sur Google
                        </h2>

                        <p className="text-lg text-gray-600">
                            Vous êtes commerçant, artisan, indépendant ou chef
                            d'entreprise ? Présentez votre activité sur Referencia SEO
                            et permettez à de nouveaux clients de découvrir vos
                            services sur Internet.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mb-12">

                        <div className="bg-white p-7 rounded-2xl shadow-sm">
                            <div className="text-3xl mb-4">🏪</div>

                            <h3 className="text-xl font-bold mb-3">
                                Présentez votre activité
                            </h3>

                            <p className="text-gray-600">
                                Mettez en avant votre entreprise, vos services
                                et votre savoir-faire dans notre annuaire professionnel.
                            </p>
                        </div>

                        <div className="bg-white p-7 rounded-2xl shadow-sm">
                            <div className="text-3xl mb-4">📍</div>

                            <h3 className="text-xl font-bold mb-3">
                                Valorisez votre présence locale
                            </h3>

                            <p className="text-gray-600">
                                Aidez les internautes à découvrir votre activité
                                et à trouver les informations utiles sur votre entreprise.
                            </p>
                        </div>

                        <div className="bg-white p-7 rounded-2xl shadow-sm">
                            <div className="text-3xl mb-4">📣</div>

                            <h3 className="text-xl font-bold mb-3">
                                Faites connaître vos services
                            </h3>

                            <p className="text-gray-600">
                                Présentez clairement vos prestations pour faciliter
                                la découverte de votre entreprise par de futurs clients.
                            </p>
                        </div>

                    </div>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">

                        <Link
                            to={`/${lang}/annuaire`}
                            className="bg-white border border-indigo-600 text-indigo-700 px-7 py-4 rounded-xl font-semibold text-center hover:bg-indigo-100 transition"
                        >
                            🔎 Découvrir l'annuaire
                        </Link>

                        <Link
                            to={`/${lang}/referencer-mon-entreprise`}
                            className="bg-indigo-600 text-white px-7 py-4 rounded-xl font-semibold text-center hover:bg-indigo-700 transition"
                        >
                            🚀 Référencer mon entreprise
                        </Link>

                    </div>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        Le référencement dans notre annuaire est un service payant.
                        Une inscription ne garantit pas une position particulière
                        dans les résultats de Google.
                    </p>

                </div>
            </section>

            {/* APPEL À L'ACTION FINAL */}
            <section className="bg-black text-white py-20 px-6 text-center">

                <div className="max-w-4xl mx-auto">

                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Développez votre visibilité avec Referencia SEO
                    </h2>

                    <p className="text-gray-300 text-lg mb-10">
                        Testez notre outil SEO avec 5 analyses gratuites ou
                        découvrez comment présenter votre entreprise dans
                        notre annuaire professionnel.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">

                        <button
                            onClick={() => navigate(`/${lang}/free-analyzer`)}
                            className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition"
                        >
                            🚀 Tester gratuitement
                        </button>

                        <Link
                            to={`/${lang}/referencer-mon-entreprise`}
                            className="bg-white text-gray-900 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 transition"
                        >
                            Référencer mon entreprise
                        </Link>

                    </div>

                </div>

            </section>

        </div>
    );
}