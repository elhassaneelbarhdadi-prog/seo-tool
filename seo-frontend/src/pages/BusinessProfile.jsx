import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { request } from "../services/api";

export default function BusinessProfile() {
    const navigate = useNavigate();
    const { lang: currentLang = "fr" } = useParams();

    const [form, setForm] = useState({
        name: "",
        keyword: "",
        city: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const isValid = () => (
        form.name.trim() &&
        form.keyword.trim() &&
        form.city.trim()
    );

    const goAnnuaire = () => {
        navigate(`/${currentLang}/dashboard/annuaire`);
    };

    const handleSubmit = async () => {
        setError("");
        setSuccess("");

        if (!isValid()) {
            setError("Veuillez remplir tous les champs obligatoires.");
            return;
        }

        setLoading(true);

        try {
            const data = await request("/business-profile", {
                method: "POST",
                body: JSON.stringify({
                    name: form.name.trim(),
                    keyword: form.keyword.trim(),
                    city: form.city.trim(),
                    description: form.description.trim()
                })
            });

            if (data?.alreadyExists) {
                setError("⚠️ Vous avez déjà une fiche entreprise.");
                setTimeout(goAnnuaire, 1500);
                return;
            }

            setSuccess("✅ Votre fiche entreprise a été créée avec succès.");

            setForm({
                name: "",
                keyword: "",
                city: "",
                description: ""
            });

            setTimeout(goAnnuaire, 1200);

        } catch (err) {
            console.error("CREATE PROFILE ERROR:", err);

            if (
                err?.message?.includes("upgrade") ||
                err?.status === 403
            ) {
                navigate(`/${currentLang}/dashboard/pricing`);
                return;
            }

            setError(err?.message || "❌ Une erreur est survenue.");

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            {/* HERO */}
            <div className="text-center mb-12">
                <div className="text-6xl mb-4" aria-hidden="true">🚀</div>

                <h1 className="text-4xl md:text-5xl font-black mb-4">
                    Créez votre fiche professionnelle
                </h1>

                <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                    Présentez votre entreprise, vos services et votre savoir-faire
                    dans l’annuaire professionnel Referencia SEO. Une façon simple
                    de permettre aux internautes de découvrir votre activité.
                </p>
            </div>

            {/* FORMULAIRE */}
            <div className="bg-white rounded-3xl shadow-xl border p-6 md:p-8">
                {error && (
                    <div role="alert" className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-2xl mb-6">
                        {error}
                    </div>
                )}

                {success && (
                    <div role="status" className="bg-green-50 border border-green-200 text-green-600 p-4 rounded-2xl mb-6">
                        {success}
                    </div>
                )}

                <div className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block mb-2 font-semibold">
                            Nom de l’entreprise *
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Ex. : Garage Dupont"
                            required
                            maxLength={150}
                            disabled={loading}
                            className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-blue-500 disabled:bg-gray-100"
                        />
                    </div>

                    <div>
                        <label htmlFor="keyword" className="block mb-2 font-semibold">
                            Votre activité principale *
                        </label>
                        <input
                            id="keyword"
                            name="keyword"
                            type="text"
                            value={form.keyword}
                            onChange={handleChange}
                            placeholder="Ex. : réparation automobile"
                            required
                            maxLength={150}
                            disabled={loading}
                            className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-blue-500 disabled:bg-gray-100"
                        />
                        <p className="text-sm text-gray-500 mt-2">
                            Indiquez simplement le métier ou le service que vous proposez.
                        </p>
                    </div>

                    <div>
                        <label htmlFor="city" className="block mb-2 font-semibold">
                            Ville *
                        </label>
                        <input
                            id="city"
                            name="city"
                            type="text"
                            value={form.city}
                            onChange={handleChange}
                            placeholder="Ex. : Guesnain"
                            required
                            maxLength={100}
                            disabled={loading}
                            className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-blue-500 disabled:bg-gray-100"
                        />
                    </div>

                    <div>
                        <label htmlFor="description" className="block mb-2 font-semibold">
                            Présentez votre entreprise
                            <span className="font-normal text-gray-400"> (facultatif)</span>
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            rows={5}
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Décrivez votre activité..."
                            maxLength={1500}
                            disabled={loading}
                            aria-describedby="description-help description-count"
                            className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 resize-y focus:outline-none focus:border-blue-500 disabled:bg-gray-100"
                        />
                        <p id="description-help" className="text-sm text-gray-500 mt-2 leading-relaxed">
                            Présentez simplement votre métier, vos services, votre expérience
                            et les villes dans lesquelles vous intervenez. Écrivez avec vos
                            propres mots : pas besoin de connaître le SEO.
                        </p>
                        <div id="description-count" className="text-right text-sm text-gray-400 mt-2" aria-live="polite">
                            {form.description.length}/1500 caractères
                        </div>
                    </div>

                    {/* INFORMATION PRO */}
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-5">
                        <p className="font-semibold mb-2 text-gray-900">
                            🔒 Publication incluse dans l’abonnement PRO
                        </p>
                        <p className="text-gray-700 text-sm leading-relaxed">
                            Avec PRO, vous pouvez publier votre fiche dans l’annuaire
                            professionnel Referencia SEO. Les internautes pourront consulter
                            la présentation de votre entreprise et découvrir les services
                            que vous proposez.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold text-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "⏳ Publication en cours..." : "🚀 Publier ma fiche"}
                    </button>

                    <p className="text-center text-xs text-gray-400">
                        Les champs marqués d’un * sont obligatoires.
                    </p>
                </div>
            </div>
        </div>
    );
}
