
"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

import {
    GraduationCap,
    Home,
    LogOut,
    Search,
    LayoutGrid,
    List,
    FileText,
    Download,
    Eye,
    CalendarDays,
    UserRound,
    X,
    BookOpen,
    ArrowUpRight,
    FileDown,
} from "lucide-react";

const diplomas = [
    {
        id: 1,
        title: "Licence en Informatique",
        holder: "Jean Dupont",
        reference: "DIP-2026-001",
        date: "12 Mars 2026",
        file: "https://loremfile.dev/pdf/sample.pdf",
    },
    {
        id: 2,
        title: "Master en Gestion",
        holder: "Marie Koffi",
        reference: "DIP-2026-002",
        date: "18 Mars 2026",
        file: "https://assets.testfiles.dev/documents/sample-document.pdf",
    },
    {
        id: 3,
        title: "Licence en Droit",
        holder: "Paul Mensah",
        reference: "DIP-2026-003",
        date: "25 Mars 2026",
        file: "https://pdftoolskit.org/samples/sample-1-page.pdf",
    },
    {
        id: 4,
        title: "Master en Informatique",
        holder: "Sarah Adje",
        reference: "DIP-2026-004",
        date: "02 Avril 2026",
        file: "https://pdftoolskit.org/samples/sample-10-pages.pdf",
    },
    {
        id: 5,
        title: "Licence en Comptabilité",
        holder: "David Houngbédji",
        reference: "DIP-2026-005",
        date: "10 Avril 2026",
        file: "https://loremfile.dev/pdf/sample.pdf",
    },
    {
        id: 6,
        title: "Master en Marketing",
        holder: "Alice Soglo",
        reference: "DIP-2026-006",
        date: "15 Avril 2026",
        file: "https://assets.testfiles.dev/documents/sample-document.pdf",
    },
];


function Navbar() {
    return (
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
            <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">

                <Link href="/" className="flex items-center gap-3">
                    <div className="rounded-xl bg-teal-700 p-2.5 text-white">
                        <GraduationCap size={25} />
                    </div>

                    <span className="text-lg font-extrabold tracking-tight text-slate-900">
                        DiplomaCheck
                    </span>
                </Link>

                <nav className="flex items-center gap-3 sm:gap-6">

                    <Link
                        href="/"
                        className="flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-teal-700"
                    >
                        <Home size={17} />
                        <span className="hidden sm:inline">Accueil</span>
                    </Link>

                    <div className="h-6 w-px bg-slate-200" />

                    <Link
                        href="/login"
                        className="flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-100 sm:px-4 sm:text-sm"
                    >
                        <LogOut size={17} />
                        Déconnexion
                    </Link>

                </nav>
            </div>
        </header>
    );
}


function DiplomaToolbar({
    search,
    setSearch,
    view,
    setView,
    count,
}) {
    return (
        <>
            <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                {/* Search */}
                <div className="flex h-12 w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition focus-within:border-teal-600 focus-within:ring-4 focus-within:ring-teal-50 sm:max-w-lg">

                    <Search size={19} className="shrink-0 text-slate-400" />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Rechercher un diplôme..."
                        className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                    />

                    {search && (
                        <button
                            onClick={() => setSearch("")}
                            className="text-slate-400 hover:text-slate-700"
                        >
                            <X size={17} />
                        </button>
                    )}
                </div>

                {/* View options */}
                <div className="flex items-center justify-between gap-4">

                    <span className="text-xs text-slate-500">
                        {count} résultat(s)
                    </span>

                    <div className="flex items-center rounded-xl border border-slate-200 bg-white p-1">

                        <button
                            onClick={() => setView("grid")}
                            aria-label="Vue grille"
                            aria-pressed={view === "grid"}
                            className={`rounded-lg p-2.5 transition ${
                                view === "grid"
                                    ? "bg-teal-50 text-teal-700"
                                    : "text-slate-400 hover:text-slate-700"
                            }`}
                        >
                            <LayoutGrid size={19} />
                        </button>

                        <button
                            onClick={() => setView("list")}
                            aria-label="Vue liste"
                            aria-pressed={view === "list"}
                            className={`rounded-lg p-2.5 transition ${
                                view === "list"
                                    ? "bg-teal-50 text-teal-700"
                                    : "text-slate-400 hover:text-slate-700"
                            }`}
                        >
                            <List size={19} />
                        </button>

                    </div>
                </div>
            </div>
        </>
    );
}


function DiplomaCard({ diploma, view, onPreview }) {

    return (
        <motion.div
            layout
            className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:border-teal-200 hover:shadow-lg ${
                view === "list"
                    ? "flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                    : ""
            }`}
        >

            {/* Document illustration */}
            <div
                className={`relative flex items-center justify-center overflow-hidden bg-slate-50 ${
                    view === "grid"
                        ? "h-44"
                        : "h-24 w-24 shrink-0 rounded-xl"
                }`}
            >

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#ccfbf1_0%,_transparent_70%)]" />

                <div className="relative flex h-28 w-20 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white shadow-md transition group-hover:scale-105">

                    <div className="absolute top-0 h-1 w-full rounded-t-lg bg-teal-700" />

                    <FileText size={38} className="text-red-500" />

                    <span className="mt-2 text-[9px] font-bold text-slate-400">
                        DOCUMENT PDF
                    </span>
                </div>

                <span className="absolute right-3 top-3 rounded-md bg-red-50 px-2 py-1 text-[10px] font-bold text-red-600">
                    PDF
                </span>

            </div>

            {/* Document information */}
            <div className={`min-w-0 flex-1 ${view === "grid" ? "p-5" : ""}`}>

                <h3 className="truncate text-sm font-bold text-slate-800">
                    {diploma.title}
                </h3>

                <div className="mt-3 space-y-2">

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <UserRound size={14} />
                        {diploma.holder}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <CalendarDays size={14} />
                        {diploma.date}
                    </div>

                </div>

                <div className="mt-4 rounded-lg bg-slate-50 px-3 py-2">
                    <p className="text-[10px] text-slate-400">
                        Référence
                    </p>

                    <p className="mt-1 text-xs font-semibold text-slate-700">
                        {diploma.reference}
                    </p>
                </div>

                {/* Actions */}
                <div className="mt-4 flex gap-2">

                    <button
                        onClick={onPreview}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-teal-600 hover:text-teal-700"
                    >
                        <Eye size={15} />
                        Consulter
                    </button>

                    <a
                        href={diploma.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-teal-700 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-800"
                    >
                        <Download size={15} />
                        Télécharger
                    </a>

                </div>

            </div>

        </motion.div>
    );
}


function PdfPreview({ diploma, onClose }) {
    if (!diploma) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6"
                onClick={onClose}
            >

                <motion.div
                    initial={{ scale: 0.95, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.95, y: 20 }}
                    className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white"
                    onClick={(e) => e.stopPropagation()}
                >

                    {/* Modal header */}
                    <div className="flex items-center justify-between gap-3 border-b border-slate-200 p-4">

                        <div className="min-w-0">
                            <h3 className="truncate text-sm font-bold text-slate-900">
                                {diploma.title}
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                                {diploma.reference}
                            </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">

                            <a
                                href={diploma.file}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                            >
                                <Download size={15} />
                                <span className="hidden sm:inline">
                                    Télécharger
                                </span>
                            </a>

                            <button
                                onClick={onClose}
                                className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                                aria-label="Fermer"
                            >
                                <X size={19} />
                            </button>

                        </div>
                    </div>

                    {/* PDF viewer */}
                    <iframe
                        src={diploma.file}
                        title={diploma.title}
                        className="h-full w-full flex-1 bg-slate-100"
                    />

                </motion.div>

            </motion.div>
        </AnimatePresence>
    );
}


export default function DashboardPage() {
    const [search, setSearch] = useState("");
    const [view, setView] = useState("grid");
    const [selectedDiploma, setSelectedDiploma] = useState(null);

    const filteredDiplomas = useMemo(() => {
        const value = search.toLowerCase().trim();

        return diplomas.filter((diploma) =>
            diploma.title.toLowerCase().includes(value) ||
            diploma.holder.toLowerCase().includes(value) ||
            diploma.reference.toLowerCase().includes(value)
        );
    }, [search]);

    return (
        <main className="min-h-screen bg-slate-50">

            {/* Navbar */}
            <Navbar />

            <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-9"
                >
                    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-700">
                        Espace documentaire
                    </p>

                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                        Mes diplômes
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Consultez et téléchargez vos diplômes en toute simplicité.
                    </p>
                </motion.div>

                {/* Statistics */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-8 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:max-w-xs"
                >
                    <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                        <BookOpen size={25} />
                    </div>

                    <div>
                        <p className="text-2xl font-extrabold text-slate-900">
                            {diplomas.length}
                        </p>

                        <p className="text-xs text-slate-500">
                            Diplômes disponibles
                        </p>
                    </div>
                </motion.div>

                {/* Search and view controls */}
                <DiplomaToolbar
                    search={search}
                    setSearch={setSearch}
                    view={view}
                    setView={setView}
                    count={filteredDiplomas.length}
                />

                {/* Results title */}
                <div className="mb-5">
                    <h2 className="text-sm font-bold text-slate-800">
                        Tous les diplômes
                    </h2>
                </div>

                {/* Diplomas list */}
                <AnimatePresence mode="wait">

                    {filteredDiplomas.length > 0 ? (

                        <motion.div
                            key={view}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className={
                                view === "grid"
                                    ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                                    : "flex flex-col gap-3"
                            }
                        >

                            {filteredDiplomas.map((diploma) => (
                                <DiplomaCard
                                    key={diploma.id}
                                    diploma={diploma}
                                    view={view}
                                    onPreview={() => setSelectedDiploma(diploma)}
                                />
                            ))}

                        </motion.div>

                    ) : (

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center"
                        >
                            <div className="mb-4 rounded-2xl bg-slate-100 p-4 text-slate-400">
                                <Search size={30} />
                            </div>

                            <h3 className="font-bold text-slate-800">
                                Aucun diplôme trouvé
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Essayez avec un autre mot-clé.
                            </p>
                        </motion.div>

                    )}

                </AnimatePresence>

            </div>

            {/* PDF Preview */}
            {selectedDiploma && (
                <PdfPreview
                    diploma={selectedDiploma}
                    onClose={() => setSelectedDiploma(null)}
                />
            )}

        </main>
    );
}
