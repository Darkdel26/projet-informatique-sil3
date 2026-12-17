"use client";

import { useActionState, useEffect, useState } from "react";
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
import { creerEtudiant } from "@/server-action/etudiant";

// Composant déclaré à l'extérieur
function FormField({
    label,
    name,
    value,
    onChange,
    icon: Icon,
    type = "text",
    placeholder,
    required = true,
    error,
    disabled = false,
    children,
}) {
    return (
        <div>
            <label
                htmlFor={name}
                className="mb-2 block text-sm font-semibold text-slate-700"
            >
                {label}
            </label>

            <div className="relative">
                <Icon
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                    id={name}
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${name}-error` : undefined}
                    className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-12 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        error
                            ? "border-red-400 focus:border-red-500 focus:ring-red-50"
                            : "border-slate-200 focus:border-teal-600 focus:ring-teal-50"
                    }`}
                />

                {children}
            </div>

            {error && (
                <p
                    id={`${name}-error`}
                    className="mt-1.5 text-xs font-medium text-red-500"
                >
                    {error}
                </p>
            )}
        </div>
    );
}

const initialState = {
    success: false,
    message: "",
    errors: {},
};

const initialForm = {
    nom: "",
    prenom: "",
    email: "",
    matricule: "",
    contact: "",
    password: "",
    confirmPassword: "",
};

export default function CreateStudentPage() {
    const router = useRouter();

    const [state, formAction, pending] = useActionState(
        creerEtudiant,
        initialState
    );

    const [form, setForm] = useState(initialForm);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const errors = state.errors || {};

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    useEffect(() => {
        if (!state.message) return;

        if (state.success) {
            toast.success(state.message);
            setForm(initialForm);
            router.push("/admin/etudiants");
        } else {
            toast.error(state.message);

            setForm((prev) => ({
                ...prev,
                password: "",
                confirmPassword: "",
            }));

            setShowPassword(false);
            setShowConfirmPassword(false);
        }
    }, [state, router]);

    return (
        <main className="min-h-screen bg-slate-50">
            <AdminNavbar />

            <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <button
                        type="button"
                        onClick={() => router.push("/admin/etudiants")}
                        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-teal-700"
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

                    <form action={formAction} className="p-5 sm:p-7">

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
                                    error={errors.nom?.[0]}
                                    disabled={pending}
                                />

                                <FormField
                                    label="Prénom"
                                    name="prenom"
                                    value={form.prenom}
                                    onChange={handleChange}
                                    icon={User}
                                    placeholder="Ex : Jean"
                                    error={errors.prenom?.[0]}
                                    disabled={pending}
                                />

                                <FormField
                                    label="Adresse email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    icon={Mail}
                                    type="email"
                                    placeholder="Ex : jean@gmail.com"
                                    error={errors.email?.[0]}
                                    disabled={pending}
                                />

                                <FormField
                                    label="Contact"
                                    name="contact"
                                    value={form.contact}
                                    onChange={handleChange}
                                    icon={Phone}
                                    type="tel"
                                    placeholder="Ex : +229 97000000"
                                    error={errors.contact?.[0]}
                                    disabled={pending}
                                />
                            </div>
                        </div>

                        {/* Matricule */}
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
                                error={errors.matricule?.[0]}
                                disabled={pending}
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
                                    error={errors.password?.[0]}
                                    disabled={pending}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-700"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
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
                                    error={errors.confirmPassword?.[0]}
                                    disabled={pending}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-700"
                                    >
                                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </FormField>
                            </div>
                        </div>

                        {/* Erreur générale */}
                        {state.message && !state.success && (
                            <div
                                role="alert"
                                className="mb-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
                            >
                                {state.message}
                            </div>
                        )}

                        {/* Boutons */}
                        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => router.push("/admin/etudiants")}
                                disabled={pending}
                                className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                            >
                                Annuler
                            </button>

                            <button
                                type="submit"
                                disabled={pending}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {pending ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                        Enregistrement...
                                    </>
                                ) : (
                                    <>
                                        <Save size={17} />
                                        Enregistrer l'étudiant
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </main>
    );
}