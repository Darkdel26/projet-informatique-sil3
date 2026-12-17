
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import AdminNavbar from "@/components/AdminNavbar";

import {
    User,
    Mail,
    Phone,
    Hash,
    Lock,
    Eye,
    EyeOff,
    ArrowLeft,
    Save,
    UserPlus,
} from "lucide-react";

export default function CreateStudentPage() {
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [form, setForm] = useState({
        nom: "",
        prenom: "",
        email: "",
        matricule: "",
        contact: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.password.length < 8) {
            toast.error("Le mot de passe doit contenir au moins 8 caractères.");
            return;
        }

        if (form.password !== form.confirmPassword) {
            toast.error("Les mots de passe ne correspondent pas.");
            return;
        }

        setLoading(true);

        try {
            // À remplacer par ton appel API
            // Exemple :
            // await axios.post("/api/etudiants", {
            //     nom: form.nom,
            //     prenom: form.prenom,
            //     email: form.email,
            //     matricule: form.matricule,
            //     contact: form.contact,
            //     password: form.password,
            // });

            await new Promise((resolve) => setTimeout(resolve, 800));

            toast.success("Étudiant enregistré avec succès.");

            router.push("/admin/etudiants");
        } catch (error) {
            console.error(error);
            toast.error("Une erreur est survenue lors de l'enregistrement.");
        } finally {
            setLoading(false);
        }
    };


    function FormField({
        label,
        name,
        value,
        onChange,
        icon: Icon,
        type = "text",
        placeholder,
        required = true,
        children,
    }) {
        return (
            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    {label}
                </label>

                <div className="relative">
                    <Icon
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type={type}
                        name={name}
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        required={required}
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-12 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-50"
                    />

                    {children}
                </div>
            </div>
        );
    }


    return (
        <main className="min-h-screen bg-slate-50">
            <AdminNavbar />

            <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">

                {/* En-tête */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <button
                        onClick={() => router.push("/admin/etudiants")}
                        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-teal-700"
                    >
                        <ArrowLeft size={17} />
                        Retour aux étudiants
                    </button>

                    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-700">
                        Administration
                    </p>

                    <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                        Enregistrer un étudiant
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Renseignez les informations pour créer un compte étudiant.
                    </p>
                </motion.div>

                {/* Formulaire */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                    <div className="border-b border-slate-100 bg-slate-50/70 p-5 sm:p-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                                <UserPlus size={22} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-800">
                                    Informations de l'étudiant
                                </h2>
                                <p className="mt-1 text-xs text-slate-400">
                                    Tous les champs obligatoires doivent être remplis.
                                </p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-5 sm:p-7">

                        {/* Informations personnelles */}
                        <div className="mb-7">
                            <h3 className="mb-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                                Informations personnelles
                            </h3>

                            <div className="grid gap-5 sm:grid-cols-2">

                                <FormField
                                    label="Nom"
                                    name="nom"
                                    value={form.nom}
                                    onChange={handleChange}
                                    icon={User}
                                    placeholder="Ex : Dupont"
                                />

                                <FormField
                                    label="Prénom"
                                    name="prenom"
                                    value={form.prenom}
                                    onChange={handleChange}
                                    icon={User}
                                    placeholder="Ex : Jean"
                                />

                                <FormField
                                    label="Adresse email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    icon={Mail}
                                    type="email"
                                    placeholder="Ex : jean@gmail.com"
                                />

                                <FormField
                                    label="Contact"
                                    name="contact"
                                    value={form.contact}
                                    onChange={handleChange}
                                    icon={Phone}
                                    type="tel"
                                    placeholder="Ex : +229 97000000"
                                />

                            </div>
                        </div>

                        {/* Informations académiques */}
                        <div className="mb-7 border-t border-slate-100 pt-7">
                            <h3 className="mb-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                                Informations académiques
                            </h3>

                            <FormField
                                label="Matricule"
                                name="matricule"
                                value={form.matricule}
                                onChange={handleChange}
                                icon={Hash}
                                placeholder="Ex : ETU-2026-001"
                            />
                        </div>

                        {/* Sécurité */}
                        <div className="mb-7 border-t border-slate-100 pt-7">
                            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                                Sécurité du compte
                            </h3>

                            <p className="mb-5 text-xs text-slate-400">
                                Définissez un mot de passe pour permettre à l'étudiant de se connecter.
                            </p>

                            <div className="grid gap-5 sm:grid-cols-2">

                                <FormField
                                    label="Mot de passe"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    icon={Lock}
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Minimum 8 caractères"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-700"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </FormField>

                                <FormField
                                    label="Confirmer le mot de passe"
                                    name="confirmPassword"
                                    value={form.confirmPassword}
                                    onChange={handleChange}
                                    icon={Lock}
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Répéter le mot de passe"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-700"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </FormField>

                            </div>
                        </div>

                        {/* Boutons */}
                        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">

                            <button
                                type="button"
                                onClick={() => router.push("/admin/etudiants")}
                                disabled={loading}
                                className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                            >
                                Annuler
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Save size={17} />
                                {loading ? "Enregistrement..." : "Enregistrer l'étudiant"}
                            </button>

                        </div>
                    </form>
                </motion.div>
            </div>
        </main>
    );
}
