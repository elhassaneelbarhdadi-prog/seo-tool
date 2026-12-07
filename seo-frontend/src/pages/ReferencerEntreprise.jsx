

import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";

export default function ReferencerEntreprise() {
    const { lang = "fr" } = useParams();

    const title =
        "Référencer votre entreprise | Annuaire professionnel Referencia SEO";

    const description =
        "Faites connaître votre entreprise grâce à Referencia SEO. Présentez vos services dans notre annuaire professionnel et développez votre visibilité en ligne dès 19 € par mois.";

    const canonical =
        `https://referenciaseo.com/${lang}/referencer-mon-entreprise`;

    const benefits = [
        {
            icon: "📢",
            title: "Faites connaître votre entreprise",
            text: "Présentez votre commerce, vos prestations et votre savoir-faire afin de permettre à de nouveaux clients potentiels de découvrir votre activité."
        },
        {
            icon: "📍",
            title: "Travaillez votre visibilité locale",
            text: "Mettez en avant votre ville, votre secteur d'activité et vos services pour renforcer votre présence en ligne."
        },
        {
            icon: "🔎",
            title: "Développez votre présence en ligne",
            text: "Ajoutez une présence professionnelle à votre stratégie numérique et découvrez les outils SEO proposés par Referencia SEO."
        }
    ];

    const professions = [
        {
            icon: "🛍️",
            name: "Commerçants",
            text: "Boutiques et magasins"
        },
        {
            icon: "🔧",
            name: "Artisans",
            text: "Garages et métiers du bâtiment"
        },
        {
            icon: "🍽️",
            name: "Restaurants",
            text: "Restaurants, cafés et commerces de bouche"
        },
        {
            icon: "💼",
            name: "Indépendants",
            text: "Conseil et services professionnels"
        }
    ];

    const steps = [
        {
            number: "1",
            title: "Choisissez votre offre",
            text: "Profitez de notre formule à 19 € par mois ou 190 € par an."
        },
        {
            number: "2",
            title: "Créez votre compte",
            text: "Inscrivez-vous pour accéder à votre espace professionnel."
        },
        {
            number: "3",
            title: "Présentez votre activité",
            text: "Renseignez les informations de votre entreprise et vos services."
        },
        {
            number: "4",
            title: "Développez votre présence",
            text: "Faites découvrir votre entreprise grâce à votre fiche professionnelle."
        }
    ];

    const faqs = [
        {
            question: "Comment faire connaître mon entreprise sur Internet ?",
            answer: "Vous pouvez présenter votre activité dans un annuaire professionnel, développer votre site Internet et travailler votre référencement naturel et local. Referencia SEO propose un annuaire et des outils SEO pour accompagner votre présence en ligne."
        },
        {
            question: "Quels professionnels peuvent rejoindre l'annuaire ?",
            answer: "Les commerçants, artisans, indépendants, prestataires de services, restaurants et entreprises de tous secteurs peuvent présenter leur activité dans notre annuaire professionnel."
        },
        {
            question: "Combien coûte l'inscription à l'annuaire ?",
            answer: "Referencia SEO propose une formule unique à 19 € par mois ou 190 € par an. L'annuaire professionnel et les fonctionnalités SEO incluses sont accessibles avec cet abonnement."
        },
        {
            question: "Que comprend l'abonnement Referencia SEO Pro ?",
            answer: "L'abonnement comprend une fiche entreprise dans l'annuaire professionnel ainsi que l'accès aux outils SEO inclus dans Referencia SEO, notamment l'analyse de mots-clés et les fonctionnalités de référencement disponibles."
        },
        {
            question: "Que se passe-t-il si je résilie mon abonnement ?",
            answer: "Votre fiche reste publiée pendant la période déjà payée. À la fin de votre abonnement, elle est désactivée. Vos informations peuvent être conservées pour faciliter une éventuelle réactivation."
        },
        {
            question: "L'annuaire garantit-il une première place sur Google ?",
            answer: "Non. Le référencement dépend de nombreux facteurs. Une fiche dans un annuaire peut compléter votre présence en ligne, mais elle ne garantit ni l'indexation ni une position particulière dans les résultats de Google."
        },
        {
            question: "Où consulter les entreprises référencées ?",
            answer: "Vous pouvez parcourir les fiches professionnelles disponibles depuis notre annuaire Referencia SEO."
        }
    ];

    return (
        <>
            <Helmet>
                <html lang={lang} />
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href={canonical} />

                <meta property="og:type" content="website" />
                <meta property="og:locale" content={lang} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={canonical} />
                <meta property="og:site_name" content="Referencia SEO" />
            </Helmet>

            <main className="bg-gray-50 text-gray-900">

                {/* HERO */}
                <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                    <div className="max-w-6xl mx-auto px-6 py-20 lg:py-28">

                        <div className="max-w-4xl mx-auto text-center">

                            <span className="inline-block mb-6 px-4 py-2 bg-white/15 rounded-full font-semibold text-sm">
                                🚀 Annuaire professionnel et visibilité en ligne
                            </span>

                            <h1 className="text-4xl lg:text-6xl font-black leading-tight mb-7">
                                Faites connaître votre entreprise et attirez de nouveaux clients
                            </h1>

                            <p className="text-xl text-indigo-100 leading-relaxed mb-10 max-w-3xl mx-auto">
                                Présentez votre activité dans notre annuaire professionnel,
                                mettez en avant vos services et donnez aux internautes
                                une nouvelle possibilité de découvrir votre entreprise.
                                Développez votre présence sur Internet avec Referencia SEO.
                            </p>

                            <div className="flex flex-col sm:flex-row justify-center gap-4">

                                <Link
                                    to={`/${lang}/pricing`}
                                    className="bg-black hover:bg-gray-900 text-white px-8 py-4 rounded-xl font-bold text-lg transition text-center"
                                >
                                    🚀 Référencer mon entreprise
                                </Link>

                                <Link
                                    to={`/${lang}/annuaire`}
                                    className="bg-white text-indigo-700 hover:bg-indigo-50 px-8 py-4 rounded-xl font-bold text-lg transition text-center"
                                >
                                    🔎 Découvrir l'annuaire
                                </Link>

                            </div>

                            <p className="text-sm text-indigo-100 mt-6">
                                Pour les commerçants, artisans, indépendants et entreprises de tous secteurs.
                            </p>

                        </div>
                    </div>
                </section>

                {/* BENEFICES */}
                <section className="py-20">
                    <div className="max-w-6xl mx-auto px-6">

                        <div className="text-center mb-12">
                            <h2 className="text-3xl lg:text-4xl font-black mb-5">
                                Faites la promotion de votre activité sur Internet
                            </h2>

                            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                                Votre entreprise mérite d'être connue. Un annuaire
                                professionnel vous offre une possibilité supplémentaire
                                de présenter votre activité aux internautes et de faire
                                découvrir vos services.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-7">

                            {benefits.map((item) => (
                                <article
                                    key={item.title}
                                    className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition"
                                >
                                    <div className="text-4xl mb-5">
                                        {item.icon}
                                    </div>

                                    <h3 className="text-xl font-bold mb-4">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {item.text}
                                    </p>
                                </article>
                            ))}

                        </div>
                    </div>
                </section>

                {/* EXEMPLE FICHE ENTREPRISE */}
                <section className="bg-white py-20">
                    <div className="max-w-6xl mx-auto px-6">

                        <div className="text-center mb-12">
                            <span className="inline-block bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                                Votre future fiche professionnelle
                            </span>

                            <h2 className="text-3xl lg:text-4xl font-black mb-5">
                                Découvrez comment votre entreprise sera présentée
                            </h2>

                            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                                Une fiche professionnelle pour présenter votre activité,
                                vos services et les informations utiles à vos futurs clients.
                            </p>
                        </div>

                        <div className="max-w-3xl mx-auto bg-gray-50 border border-gray-200 rounded-3xl overflow-hidden shadow-sm">

                            <div className="bg-indigo-100 p-8 text-center">
                                <div className="text-5xl mb-4">🏢</div>

                                <span className="text-xs uppercase tracking-wider font-bold text-indigo-700">
                                    Exemple de fiche entreprise
                                </span>

                                <h3 className="text-2xl font-black mt-3">
                                    Votre entreprise
                                </h3>

                                <p className="text-gray-600 mt-2">
                                    Votre activité · Votre ville
                                </p>
                            </div>

                            <div className="p-8">

                                <h4 className="font-bold text-lg mb-3">
                                    Présentation de votre activité
                                </h4>

                                <p className="text-gray-600 leading-relaxed mb-7">
                                    Présentez votre entreprise, votre savoir-faire,
                                    vos prestations et les services que vous proposez.
                                    Donnez aux internautes les informations nécessaires
                                    pour mieux connaître votre activité.
                                </p>

                                <div className="grid sm:grid-cols-2 gap-4">

                                    <div className="bg-white rounded-xl border p-4">
                                        <span className="text-xl">📍</span>
                                        <p className="font-semibold mt-2">
                                            Localisation
                                        </p>
                                        <p className="text-gray-500 text-sm">
                                            Votre ville et votre secteur
                                        </p>
                                    </div>

                                    <div className="bg-white rounded-xl border p-4">
                                        <span className="text-xl">🛠️</span>
                                        <p className="font-semibold mt-2">
                                            Vos services
                                        </p>
                                        <p className="text-gray-500 text-sm">
                                            Vos prestations et spécialités
                                        </p>
                                    </div>

                                    <div className="bg-white rounded-xl border p-4">
                                        <span className="text-xl">📞</span>
                                        <p className="font-semibold mt-2">
                                            Coordonnées
                                        </p>
                                        <p className="text-gray-500 text-sm">
                                            Vos informations de contact
                                        </p>
                                    </div>

                                    <div className="bg-white rounded-xl border p-4">
                                        <span className="text-xl">🌐</span>
                                        <p className="font-semibold mt-2">
                                            Site Internet
                                        </p>
                                        <p className="text-gray-500 text-sm">
                                            Le lien vers votre site web
                                        </p>
                                    </div>

                                </div>

                                <p className="text-xs text-gray-400 mt-6 text-center">
                                    Présentation illustrative. Les éléments affichés
                                    dépendent des informations renseignées et des
                                    fonctionnalités disponibles.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* PROFESSIONS */}
                <section className="py-20">
                    <div className="max-w-6xl mx-auto px-6">

                        <div className="text-center mb-12">
                            <h2 className="text-3xl lg:text-4xl font-black mb-5">
                                Un annuaire pour tous les professionnels
                            </h2>

                            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                                Quel que soit votre métier, présentez votre entreprise
                                et vos services dans notre annuaire professionnel.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

                            {professions.map((item) => (
                                <article
                                    key={item.name}
                                    className="bg-white border border-gray-100 rounded-2xl p-7 text-center shadow-sm"
                                >
                                    <div className="text-4xl mb-4">
                                        {item.icon}
                                    </div>

                                    <h3 className="font-bold text-lg mb-2">
                                        {item.name}
                                    </h3>

                                    <p className="text-gray-600 text-sm">
                                        {item.text}
                                    </p>
                                </article>
                            ))}

                        </div>
                    </div>
                </section>

                {/* ETAPES */}
                <section className="bg-white py-20">
                    <div className="max-w-6xl mx-auto px-6">

                        <div className="text-center mb-12">
                            <h2 className="text-3xl lg:text-4xl font-black mb-5">
                                Comment référencer votre entreprise ?
                            </h2>

                            <p className="text-gray-600 text-lg">
                                Suivez quelques étapes pour développer votre présence
                                sur Referencia SEO.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-4 gap-8">

                            {steps.map((step) => (
                                <article
                                    key={step.number}
                                    className="text-center"
                                >
                                    <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-2xl font-black">
                                        {step.number}
                                    </div>

                                    <h3 className="font-bold text-lg mb-3">
                                        {step.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {step.text}
                                    </p>
                                </article>
                            ))}

                        </div>
                    </div>
                </section>

                {/* SEO LOCAL */}
                <section className="py-20">
                    <div className="max-w-5xl mx-auto px-6">

                        <div className="bg-indigo-50 rounded-3xl p-8 lg:p-12">

                            <h2 className="text-3xl font-black mb-6">
                                Annuaire professionnel et référencement local
                            </h2>

                            <p className="text-gray-700 text-lg leading-relaxed mb-5">
                                Le référencement local aide les internautes à trouver
                                des entreprises proposant des produits ou des services
                                dans leur secteur géographique.
                            </p>

                            <p className="text-gray-700 text-lg leading-relaxed mb-5">
                                Avec Referencia SEO, vous pouvez présenter votre activité
                                dans notre annuaire professionnel. Votre fiche permet
                                aux internautes de découvrir votre entreprise, vos
                                prestations et les informations que vous partagez.
                            </p>

                            <p className="text-gray-700 text-lg leading-relaxed">
                                Une présence supplémentaire sur Internet peut compléter
                                votre stratégie de communication et vous donner une
                                nouvelle occasion de faire connaître votre activité.
                            </p>

                            <div className="mt-8">
                                <Link
                                    to={`/${lang}/annuaire`}
                                    className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-4 rounded-xl font-bold transition"
                                >
                                    Explorer l'annuaire →
                                </Link>
                            </div>

                        </div>
                    </div>
                </section>

                {/* TARIFS */}
                <section className="bg-white py-20">
                    <div className="max-w-6xl mx-auto px-6">

                        <div className="text-center mb-12">
                            <span className="inline-block bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                                Une formule unique
                            </span>

                            <h2 className="text-3xl lg:text-4xl font-black mb-5">
                                Tout pour développer votre visibilité
                            </h2>

                            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                                Un seul abonnement pour accéder à l'annuaire professionnel
                                et aux fonctionnalités SEO incluses dans Referencia SEO.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-7 max-w-4xl mx-auto">

                            <article className="border border-gray-200 rounded-3xl p-8 shadow-sm">

                                <h3 className="text-xl font-bold mb-3">
                                    Abonnement mensuel
                                </h3>

                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="text-5xl font-black text-indigo-700">
                                        19 €
                                    </span>
                                    <span className="text-gray-500">
                                        / mois
                                    </span>
                                </div>

                                <p className="text-gray-500 mb-7">
                                    Paiement mensuel, sans engagement.
                                </p>

                                <Link
                                    to={`/${lang}/pricing`}
                                    className="block text-center bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold transition"
                                >
                                    Choisir l'offre mensuelle
                                </Link>

                            </article>

                            <article className="border-2 border-indigo-600 rounded-3xl p-8 shadow-md relative">

                                <span className="inline-block bg-indigo-600 text-white text-xs font-bold px-3 py-2 rounded-full mb-4">
                                    2 MOIS OFFERTS
                                </span>

                                <h3 className="text-xl font-bold mb-3">
                                    Abonnement annuel
                                </h3>

                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="text-5xl font-black text-indigo-700">
                                        190 €
                                    </span>
                                    <span className="text-gray-500">
                                        / an
                                    </span>
                                </div>

                                <p className="text-gray-500 mb-7">
                                    Soit 15,83 € par mois.
                                </p>

                                <Link
                                    to={`/${lang}/pricing`}
                                    className="block text-center bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold transition"
                                >
                                    Choisir l'offre annuelle
                                </Link>

                            </article>

                        </div>

                        <div className="max-w-3xl mx-auto mt-10 bg-gray-50 rounded-2xl p-7">

                            <h3 className="text-xl font-bold mb-5 text-center">
                                Votre abonnement comprend
                            </h3>

                            <div className="grid sm:grid-cols-2 gap-4 text-gray-700">

                                <p>✅ Fiche dans l'annuaire professionnel</p>
                                <p>✅ Présentation de votre entreprise</p>
                                <p>✅ Mise en avant de vos services</p>
                                <p>✅ Analyse de mots-clés</p>
                                <p>✅ Analyse de la concurrence</p>
                                <p>✅ Fonctionnalités SEO et IA incluses</p>

                            </div>

                            <p className="text-xs text-gray-500 mt-6">
                                Les fonctionnalités disponibles dépendent des
                                services effectivement proposés dans votre abonnement.
                                Consultez les conditions de l'offre avant de souscrire.
                            </p>

                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="bg-gray-900 text-white py-20">
                    <div className="max-w-4xl mx-auto px-6 text-center">

                        <h2 className="text-3xl lg:text-4xl font-black mb-6">
                            Votre entreprise mérite d'être connue !
                        </h2>

                        <p className="text-gray-300 text-lg mb-9">
                            Présentez votre activité dans notre annuaire professionnel,
                            valorisez vos services et donnez à de nouveaux clients
                            potentiels l'occasion de découvrir votre entreprise.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4">

                            <Link
                                to={`/${lang}/pricing`}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition"
                            >
                                🚀 Référencer mon entreprise
                            </Link>

                            <Link
                                to={`/${lang}/annuaire`}
                                className="border border-gray-500 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 transition"
                            >
                                Voir l'annuaire
                            </Link>

                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="bg-white py-20">
                    <div className="max-w-4xl mx-auto px-6">

                        <h2 className="text-3xl font-black text-center mb-12">
                            Questions fréquentes sur l'annuaire professionnel
                        </h2>

                        <div className="space-y-8">

                            {faqs.map((faq) => (
                                <article
                                    key={faq.question}
                                    className="border-b border-gray-100 pb-6"
                                >
                                    <h3 className="font-bold text-lg mb-3">
                                        {faq.question}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </article>
                            ))}

                        </div>

                        <div className="text-center mt-12">
                            <Link
                                to={`/${lang}/contact`}
                                className="text-indigo-700 font-semibold hover:underline"
                            >
                                Une autre question ? Contactez-nous.
                            </Link>
                        </div>

                    </div>
                </section>

            </main>
        </>
    );
}
