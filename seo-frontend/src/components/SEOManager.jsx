


import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Domaine canonique officiel : sans www
const BASE_URL = "https://referenciaseo.com";

const SUPPORTED_LANGS = ["fr", "en", "es", "de"];

// Métadonnées des pages françaises
const SEO_PAGES = {
    "/fr/free-analyzer": {
        title: "Analyse de mots-clés gratuite | Outil SEO ReferenciaSEO",
        description:
            "Analysez gratuitement vos mots-clés, étudiez leur potentiel et découvrez des opportunités pour améliorer votre référencement sur Google."
    },

    "/fr/annuaire": {
        title: "Annuaire professionnel | Référencez votre entreprise",
        description:
            "Découvrez notre annuaire professionnel et améliorez la visibilité de votre entreprise, commerce ou activité sur Internet."
    },

    "/fr/referencer-mon-entreprise": {
        title: "Référencer son entreprise | Annuaire ReferenciaSEO",
        description:
            "Référencez votre entreprise dans notre annuaire professionnel et développez votre visibilité locale sur Google."
    },

    "/fr/referencement-local": {
        title: "Référencement local | Améliorez votre visibilité Google",
        description:
            "Découvrez comment améliorer le référencement local de votre entreprise et attirer davantage de clients dans votre région."
    },

    "/fr/pricing": {
        title: "Tarifs et abonnements SEO | ReferenciaSEO",
        description:
            "Découvrez les offres ReferenciaSEO et choisissez les outils adaptés à votre stratégie de référencement naturel."
    },

    "/fr/contact": {
        title: "Contact | ReferenciaSEO",
        description:
            "Contactez l'équipe ReferenciaSEO pour toute question concernant nos outils SEO et notre annuaire professionnel."
    }
};

// Métadonnées par défaut selon la langue
const DEFAULT_SEO = {
    fr: {
        title: "ReferenciaSEO | Outil SEO et annuaire professionnel",
        description:
            "Analysez vos mots-clés et développez la visibilité de votre entreprise avec ReferenciaSEO."
    },

    en: {
        title: "ReferenciaSEO | SEO Tools and Business Directory",
        description:
            "Analyze keywords, discover SEO opportunities and improve your business visibility online with ReferenciaSEO."
    },

    es: {
        title: "ReferenciaSEO | Herramientas SEO y directorio empresarial",
        description:
            "Analiza palabras clave y mejora la visibilidad online de tu empresa con ReferenciaSEO."
    },

    de: {
        title: "ReferenciaSEO | SEO-Tools und Firmenverzeichnis",
        description:
            "Analysieren Sie Keywords und verbessern Sie die Online-Sichtbarkeit Ihres Unternehmens mit ReferenciaSEO."
    }
};

// Création ou mise à jour des balises Meta
function setMeta(name, content, property = false) {
    const attribute = property ? "property" : "name";

    let element = document.head.querySelector(
        `meta[${attribute}="${name}"]`
    );

    if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
    }

    element.setAttribute("content", content);
}

// Gestion de l'URL canonique
function setCanonical(url) {
    let canonical = document.head.querySelector(
        'link[rel="canonical"]'
    );

    if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
    }

    canonical.href = url;
}

// Nom d'entreprise depuis le slug
function getBusinessName(slug) {
    try {
        return decodeURIComponent(slug)
            .replace(/-/g, " ")
            .replace(/\b\w/g, letter => letter.toUpperCase());
    } catch {
        return slug.replace(/-/g, " ");
    }
}

export default function SEOManager() {
    const location = useLocation();

    useEffect(() => {

        // Nettoyage du chemin
        const pathname =
            location.pathname.replace(/\/+$/, "") || "/";

        // Détection de la langue
        const lang = pathname.split("/")[1];

        const currentLang = SUPPORTED_LANGS.includes(lang)
            ? lang
            : "fr";

        document.documentElement.lang = currentLang;

        // URL canonique sans paramètres de tracking
        const canonicalUrl = `${BASE_URL}${pathname}`;

        // Page d'accueil : métadonnées gérées par Home.jsx
        const isHomePage = /^\/(fr|en|es|de)$/.test(pathname);

        if (isHomePage) {
            return;
        }

        // Pages privées : aucune indexation
        const isPrivatePage =
            /\/(login|register)(\/|$)/.test(pathname) ||
            /\/dashboard(\/|$)/.test(pathname);

        if (isPrivatePage) {

            document.title = "Espace membre | ReferenciaSEO";

            setMeta(
                "description",
                "Accédez à votre espace personnel ReferenciaSEO."
            );

            setMeta("robots", "noindex, follow");

            setCanonical(canonicalUrl);

            return;
        }

        let seo = SEO_PAGES[pathname];

        // Fiches individuelles de l'annuaire
        const isBusinessPage =
            /^\/(fr|en|es|de)\/annuaire\/[^/]+$/.test(pathname);

        if (!seo && isBusinessPage) {

            const slug = pathname.split("/").pop();

            const businessName = getBusinessName(slug);

            seo = {
                title: `${businessName} | Annuaire professionnel ReferenciaSEO`,
                description:
                    `Découvrez la fiche de ${businessName} dans l'annuaire professionnel ReferenciaSEO.`
            };
        }

        // Métadonnées par défaut
        if (!seo) {
            seo = DEFAULT_SEO[currentLang];
        }

        // Titre et description
        document.title = seo.title;

        setMeta("description", seo.description);

        // Indexation des pages publiques
        setMeta("robots", "index, follow");

        // Open Graph
        setMeta("og:title", seo.title, true);

        setMeta(
            "og:description",
            seo.description,
            true
        );

        setMeta("og:type", "website", true);

        setMeta(
            "og:site_name",
            "ReferenciaSEO",
            true
        );

        setMeta(
            "og:url",
            canonicalUrl,
            true
        );

        // Canonique définitive
        setCanonical(canonicalUrl);

    }, [location.pathname]);

    return null;
}
