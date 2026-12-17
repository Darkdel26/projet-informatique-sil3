"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
    GraduationCap,
    ShieldCheck,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
} from "lucide-react";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        // Connexion API à intégrer
        console.log({ email, password });
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-8">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md"
            >

                {/* Login card */}
                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">

                    {/* Heading */}
                    <div className="mb-9 text-center">

                        <Link href="/" className="mb-10 flex items-center justify-center gap-3">
                            <div className="rounded-xl bg-teal-700 p-2.5 text-white">
                                <GraduationCap size={27} />
                            </div>

                            <span className="text-xl font-extrabold tracking-tight text-slate-900">
                                DocVerify
                            </span>
                        </Link>

                        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                            Bienvenue !
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Connectez-vous à votre espace sécurisé.
                        </p>

                    </div>

                    {/* Form */}
                    <form onSubmit={handleLogin} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Adresse e-mail
                            </label>

                            <div className="flex h-13 items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-teal-600 focus-within:ring-4 focus-within:ring-teal-50">

                                <Mail size={19} className="shrink-0 text-slate-400" />

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="exemple@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    autoComplete="email"
                                    className="h-full w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Mot de passe
                            </label>

                            <div className="flex h-13 items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-teal-600 focus-within:ring-4 focus-within:ring-teal-50">

                                <Lock size={19} className="shrink-0 text-slate-400" />

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Votre mot de passe"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    autoComplete="current-password"
                                    className="h-full w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="shrink-0 text-slate-400 transition hover:text-teal-700"
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>

                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="group flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-teal-700 text-sm font-semibold text-white transition hover:bg-teal-800"
                        >
                            Se connecter

                            <ArrowRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </button>

                    </form>

                </div>

            </motion.div>

        </main>
    );
}