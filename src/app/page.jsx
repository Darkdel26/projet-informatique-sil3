"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
    GraduationCap,
    ShieldCheck,
    ScanQrCode,
    ArrowRight,
    LockKeyhole,
    Search,
    KeyRound,
    CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";
import QrScanner from "@/components/QrScanner";

export default function Home() {
    const [code, setCode] = useState("");
    const [message, setMessage] = useState("");

    const handleVerify = (e) => {
        e.preventDefault();

        if (!code.trim()) {
            toast.error("Veuillez saisir un code de vérification.");
            return;
        }

        toast.loading("Code soumis. Vérification en attente.");
    };

    const handleQrScan = (decodedText) => {
        console.log("QR Code détecté :", decodedText);

        // Ici, on pourra lancer la vérification du diplôme.
    };

    return (
        <main className="min-h-screen bg-slate-50 px-5 py-7 text-slate-900 md:py-10">

            <div className="mx-auto max-w-5xl">

                {/* Navbar */}
                {/* <nav className="flex items-center justify-between">

                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-teal-700 p-2.5 text-white">
                            <GraduationCap size={25} />
                        </div>

                        <span className="text-lg font-extrabold tracking-tight md:text-xl">
                            DocVerify
                        </span>
                    </div>

                    <div className="hidden items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-700 sm:flex">
                        <LockKeyhole size={14} />
                        Plateforme sécurisée
                    </div>

                </nav> */}

                {/* Hero */}
                <section className="mx-auto mb-14 mt-20 max-w-2xl text-center md:mt-24">

                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl bg-teal-100 text-teal-700"
                    >
                        <GraduationCap size={42} />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-teal-700">
                            Bienvenue sur
                        </p>

                        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
                            DocVerify
                        </h1>

                        <h2 className="mt-5 text-xl font-bold text-teal-700 md:text-2xl">
                            Vérifier l'authenticité des diplômes
                        </h2>

                        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-500 md:text-base">
                            Une solution simple, rapide et sécurisée pour
                            vérifier l'authenticité de vos diplômes grâce
                            à un code unique ou un QR Code.
                        </p>
                    </motion.div>

                </section>

                {/* Verification cards */}
                <section className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">

                    {/* Code verification */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
                    >

                        <div className="mb-8 flex items-center gap-4">

                            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                                <KeyRound size={23} />
                            </div>

                            <div>
                                <h3 className="font-bold">
                                    Vérification par code
                                </h3>

                                <p className="mt-1 text-xs text-slate-400">
                                    Saisissez votre code unique
                                </p>
                            </div>

                        </div>

                        <form onSubmit={handleVerify}>

                            <label
                                htmlFor="code"
                                className="mb-2 block text-sm font-semibold"
                            >
                                Code du diplôme
                            </label>

                            <div className="flex h-13 items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-teal-600 focus-within:ring-4 focus-within:ring-teal-50">

                                <Search size={19} className="text-slate-400" />

                                <input
                                    id="code"
                                    type="text"
                                    placeholder="Ex : DIP-2026-XXXXX"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    className="h-full w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                                />

                            </div>

                            <button
                                type="submit"
                                className="mt-5 flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-teal-700 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
                            >
                                Vérifier mon diplôme
                                <ArrowRight size={18} />
                            </button>

                        </form>

                        {message && (
                            <p className="mt-4 text-xs text-teal-700">
                                {message}
                            </p>
                        )}

                    </motion.div>

                    {/* QR Code */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
                    >

                        <div className="mb-8 flex items-center gap-4">

                            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                                <ScanQrCode size={23} />
                            </div>

                            <div>
                                <h3 className="font-bold">
                                    Scanner un QR Code
                                </h3>

                                <p className="mt-1 text-xs text-slate-400">
                                    Vérification par caméra
                                </p>
                            </div>

                        </div>

                        <div className="flex h-36 items-center justify-center rounded-xl border border-dashed border-teal-200 bg-teal-50/60 text-teal-700">
                            <motion.div
                                animate={{ scale: [1, 1.06, 1] }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                            >
                                <ScanQrCode size={65} strokeWidth={1.3} />
                            </motion.div>
                        </div>

                        <p className="mt-4 text-center text-xs leading-6 text-slate-500">
                            Scannez le QR Code présent sur votre diplôme
                            pour accéder directement aux informations
                            de vérification.
                        </p>

                        <QrScanner onScan={handleQrScan} />

                    </motion.div>

                </section>

                {/* Footer */}
                <footer className="mt-16 text-center">

                    <div className="mb-4 flex items-center justify-center gap-2 text-xs font-semibold text-teal-700">
                        <CheckCircle2 size={16} />
                        Vérification simple et sécurisée
                    </div>

                    <p className="text-xs text-slate-400">
                        © 2026 DiplomaCheck. Tous droits réservés.
                    </p>

                </footer>

            </div>
        </main>
    );
}
