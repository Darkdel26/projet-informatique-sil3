"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";

import AdminNavbar from "@/components/AdminNavbar";

import {
    Plus, Search, LayoutGrid, List, ChevronDown,
    ChevronLeft, ChevronRight, FileText, GraduationCap,
    CalendarDays, Building2, User, Mail, Phone, Award,
    Pencil, Trash2, Download, QrCode, Eye, X, Hash,
} from "lucide-react";

// ---------------------------------------------
// DONNÉES
// ---------------------------------------------

const ITEMS_PER_PAGE = 6;

const initialDocuments = [
    {
        id: 1,
        code: "DIP-2025-001",
        etablissement: "Université d'Abomey-Calavi",
        formation: "Licence en informatique",
        debut_formation: "2022-09-15",
        fin_formation: "2025-07-20",
        note: 15.5,
        mention: "Bien",
        date_emission: "2025-08-10",
        url_qrcode: "https://placehold.co/200x200/png?text=QR+001",
        url_pdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        etudiant: {
            matricule: "ETU-2022-001",
            nom: "Dupont",
            prenom: "Jean",
            email: "jean.dupont@gmail.com",
            contact: "+229 97000001",
        },
    },
    {
        id: 2,
        code: "DIP-2025-002",
        etablissement: "Université de Parakou",
        formation: "Licence en gestion",
        debut_formation: "2022-10-01",
        fin_formation: "2025-07-15",
        note: 13,
        mention: "Assez bien",
        date_emission: "2025-08-12",
        url_qrcode: "https://placehold.co/200x200/png?text=QR+002",
        url_pdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        etudiant: {
            matricule: "ETU-2022-002",
            nom: "Koffi",
            prenom: "Marie",
            email: "marie.koffi@gmail.com",
            contact: "+229 97000002",
        },
    },
    {
        id: 3,
        code: "DIP-2025-003",
        etablissement: "Institut National de Technologie",
        formation: "Master en cybersécurité",
        debut_formation: "2023-09-10",
        fin_formation: "2025-07-25",
        note: 17.5,
        mention: "Très bien",
        date_emission: "2025-08-15",
        url_qrcode: "https://placehold.co/200x200/png?text=QR+003",
        url_pdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        etudiant: {
            matricule: "ETU-2023-003",
            nom: "Mensah",
            prenom: "Paul",
            email: "paul.mensah@gmail.com",
            contact: "+229 97000003",
        },
    },
    {
        id: 4,
        code: "DIP-2024-004",
        etablissement: "Université d'Abomey-Calavi",
        formation: "Licence en droit",
        debut_formation: "2021-10-01",
        fin_formation: "2024-07-20",
        note: 11,
        mention: "Passable",
        date_emission: "2024-08-10",
        url_qrcode: "https://placehold.co/200x200/png?text=QR+004",
        url_pdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        etudiant: {
            matricule: "ETU-2021-004",
            nom: "Adje",
            prenom: "Sarah",
            email: "sarah.adje@gmail.com",
            contact: "+229 97000004",
        },
    },
    {
        id: 5,
        code: "DIP-2025-005",
        etablissement: "École Supérieure de Commerce",
        formation: "Master en marketing digital",
        debut_formation: "2023-10-01",
        fin_formation: "2025-07-30",
        note: 18.5,
        mention: "Excellent",
        date_emission: "2025-09-01",
        url_qrcode: "https://placehold.co/200x200/png?text=QR+005",
        url_pdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        etudiant: {
            matricule: "ETU-2023-005",
            nom: "Houngbédji",
            prenom: "David",
            email: "david.h@gmail.com",
            contact: "+229 97000005",
        },
    },
    {
        id: 6,
        code: "DIP-2024-006",
        etablissement: "Université de Parakou",
        formation: "Licence en comptabilité",
        debut_formation: "2021-09-15",
        fin_formation: "2024-07-15",
        note: 9.5,
        mention: "Ajourné",
        date_emission: "2024-08-20",
        url_qrcode: "https://placehold.co/200x200/png?text=QR+006",
        url_pdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        etudiant: {
            matricule: "ETU-2021-006",
            nom: "Ahouandjinou",
            prenom: "Marc",
            email: "marc.a@gmail.com",
            contact: "+229 97000006",
        },
    },
    {
        id: 7,
        code: "DIP-2025-007",
        etablissement: "Institut National de Technologie",
        formation: "Licence en réseaux informatiques",
        debut_formation: "2022-09-10",
        fin_formation: "2025-07-20",
        note: 14.5,
        mention: "Bien",
        date_emission: "2025-08-25",
        url_qrcode: "https://placehold.co/200x200/png?text=QR+007",
        url_pdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        etudiant: {
            matricule: "ETU-2022-007",
            nom: "Soglo",
            prenom: "Alice",
            email: "alice.soglo@gmail.com",
            contact: "+229 97000007",
        },
    },
    {
        id: 8,
        code: "DIP-2025-008",
        etablissement: "Université d'Abomey-Calavi",
        formation: "Master en finance",
        debut_formation: "2023-09-15",
        fin_formation: "2025-07-20",
        note: 16,
        mention: "Très bien",
        date_emission: "2025-09-05",
        url_qrcode: "https://placehold.co/200x200/png?text=QR+008",
        url_pdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        etudiant: {
            matricule: "ETU-2023-008",
            nom: "Tossou",
            prenom: "Pauline",
            email: "pauline.t@gmail.com",
            contact: "+229 97000008",
        },
    },
];

// ---------------------------------------------
// FONCTIONS UTILITAIRES
// ---------------------------------------------

const formatDate = (date) =>
    date
        ? new Date(`${date}T00:00:00`).toLocaleDateString("fr-FR", {
              day: "2-digit",
              month: "long",
              year: "numeric",
          })
        : "Non renseignée";

const mentionColors = {
    "Ajourné": "bg-red-50 text-red-600",
    "Passable": "bg-orange-50 text-orange-600",
    "Assez bien": "bg-blue-50 text-blue-600",
    "Bien": "bg-teal-50 text-teal-700",
    "Très bien": "bg-purple-50 text-purple-700",
    "Excellent": "bg-emerald-50 text-emerald-700",
};


// ---------------------------------------------
// CARTE STATISTIQUE
// ---------------------------------------------

function StatCard({ title, value, icon: Icon, color = "teal" }) {
    const colors = {
        teal: "bg-teal-50 text-teal-700",
        purple: "bg-purple-50 text-purple-600",
        orange: "bg-orange-50 text-orange-600",
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-xs text-slate-400">{title}</p>
                    <p className="mt-2 text-2xl font-extrabold text-slate-900">
                        {value}
                    </p>
                </div>

                <div className={`rounded-xl p-3 ${colors[color]}`}>
                    <Icon size={22} />
                </div>
            </div>
        </div>
    );
}

// ---------------------------------------------
// INFORMATIONS DÉTAILLÉES
// ---------------------------------------------

function DetailItem({ icon: Icon, label, value }) {
    return (
        <div className="flex min-w-0 items-start gap-3">
            <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                <Icon size={16} />
            </div>

            <div className="min-w-0">
                <p className="text-xs text-slate-400">{label}</p>
                <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                    {value || "Non renseigné"}
                </p>
            </div>
        </div>
    );
}

// ---------------------------------------------
// DÉTAILS DU DIPLÔME
// ---------------------------------------------

function DocumentDetails({ document: doc }) {
    const student = doc.etudiant;

    const sections = [
        {
            title: "Informations de l'étudiant",
            items: [
                [User, "Nom complet", `${student.prenom} ${student.nom}`],
                [Hash, "Matricule", student.matricule],
                [Mail, "Adresse email", student.email],
                [Phone, "Contact", student.contact],
            ],
        },
        {
            title: "Informations académiques",
            items: [
                [Building2, "Établissement", doc.etablissement],
                [GraduationCap, "Formation", doc.formation],
                [CalendarDays, "Début de formation", formatDate(doc.debut_formation)],
                [CalendarDays, "Fin de formation", formatDate(doc.fin_formation)],
                [Award, "Note", `${doc.note}/20`],
                [Award, "Mention", doc.mention],
            ],
        },
    ];

    return (
        <div className="border-t border-slate-100 bg-slate-50/70 p-5 sm:p-6">
            <div className="grid gap-6 lg:grid-cols-2">
                {sections.map((section) => (
                    <div key={section.title}>
                        <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                            {section.title}
                        </h3>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {section.items.map(([Icon, label, value]) => (
                                <DetailItem
                                    key={label}
                                    icon={Icon}
                                    label={label}
                                    value={value}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Documents associés
                </h3>

                <div className="flex flex-wrap gap-3">
                    <a
                        href={doc.url_pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-link"
                    >
                        <FileText size={17} />
                        Consulter le PDF
                        <Eye size={15} />
                    </a>

                    <a
                        href={doc.url_pdf}
                        download={`diplome-${doc.code}.pdf`}
                        className="action-link"
                    >
                        <Download size={17} />
                        Télécharger
                    </a>

                    <a
                        href={doc.url_qrcode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-link"
                    >
                        <QrCode size={17} />
                        Voir le QR code
                    </a>
                </div>
            </div>
        </div>
    );
}


// ---------------------------------------------
// CARTE DU DIPLÔME
// ---------------------------------------------

function DocumentCard({
    document: doc,
    expanded,
    onToggle,
    onEdit,
    onDelete,
    viewMode,
}) {
    const student = doc.etudiant;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
        >
            <div className={`p-5 ${viewMode === "list" ? "sm:flex sm:items-center sm:justify-between sm:gap-5" : ""}`}>
                <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                                <FileText size={21} />
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-slate-900">
                                    {doc.code}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                    {formatDate(doc.date_emission)}
                                </p>
                            </div>
                        </div>

                        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${mentionColors[doc.mention] || "bg-slate-100 text-slate-600"}`}>
                            {doc.mention}
                        </span>
                    </div>

                    <div className="mt-5">
                        <h3 className="font-bold text-slate-800">
                            {student.prenom} {student.nom}
                        </h3>

                        <p className="mt-1 text-xs text-slate-400">
                            {student.matricule}
                        </p>
                    </div>

                    <div className="mt-4 space-y-2 text-sm text-slate-500">
                        <p className="flex items-center gap-2">
                            <GraduationCap size={16} />
                            {doc.formation}
                        </p>

                        <p className="flex items-center gap-2">
                            <Building2 size={16} />
                            {doc.etablissement}
                        </p>
                    </div>
                </div>

                <div className={`mt-5 flex items-center justify-between border-t border-slate-100 pt-4 ${viewMode === "list" ? "sm:mt-0 sm:w-auto sm:shrink-0 sm:border-0 sm:pt-0" : ""}`}>
                    <button
                        onClick={onToggle}
                        className="flex items-center gap-2 text-xs font-semibold text-teal-700"
                    >
                        {expanded ? "Masquer les détails" : "Voir les détails"}

                        <ChevronDown
                            size={16}
                            className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                        />
                    </button>

                    <div className="flex gap-1">
                        <button
                            onClick={onEdit}
                            title="Modifier"
                            className="rounded-lg p-2 text-slate-400 hover:bg-teal-50 hover:text-teal-700"
                        >
                            <Pencil size={16} />
                        </button>

                        <button
                            onClick={onDelete}
                            title="Supprimer"
                            className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence initial={false}>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                    >
                        <DocumentDetails document={doc} />
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}


// ---------------------------------------------
// MODALE DE SUPPRESSION
// ---------------------------------------------

function DeleteModal({
    document: doc,
    onClose,
    onConfirm,
    deleting,
}) {
    return (
        <AnimatePresence>
            {doc && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => !deleting && onClose()}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
                    >
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                            <Trash2 size={23} />
                        </div>

                        <h2 className="text-lg font-bold text-slate-900">
                            Supprimer ce diplôme ?
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Voulez-vous vraiment supprimer le document{" "}
                            <strong className="text-slate-700">
                                {doc.code}
                            </strong>
                            ? Cette action est irréversible.
                        </p>

                        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                onClick={onClose}
                                disabled={deleting}
                                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                            >
                                Annuler
                            </button>

                            <button
                                onClick={onConfirm}
                                disabled={deleting}
                                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                            >
                                <Trash2 size={16} />
                                {deleting ? "Suppression..." : "Supprimer"}
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}


// ---------------------------------------------
// PAGE PRINCIPALE
// ---------------------------------------------

export default function DocumentsPage() {
    const router = useRouter();

    const [documents, setDocuments] = useState(initialDocuments);
    const [search, setSearch] = useState("");
    const [viewMode, setViewMode] = useState("grid");
    const [expandedId, setExpandedId] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [documentToDelete, setDocumentToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    // RECHERCHE
    const filteredDocuments = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return documents;

        return documents.filter((doc) =>
            [
                doc.code,
                doc.etablissement,
                doc.formation,
                doc.mention,
                ...Object.values(doc.etudiant),
            ].some((value) =>
                String(value ?? "").toLowerCase().includes(query)
            )
        );
    }, [documents, search]);

    // PAGINATION
    const totalPages = Math.ceil(
        filteredDocuments.length / ITEMS_PER_PAGE
    );

    const paginatedDocuments = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;

        return filteredDocuments.slice(
            start,
            start + ITEMS_PER_PAGE
        );
    }, [filteredDocuments, currentPage]);

    // STATISTIQUES
    const stats = useMemo(() => [
        {
            title: "Total des diplômes",
            value: documents.length,
            icon: FileText,
            color: "teal",
        },
        {
            title: "Mentions Très bien et Excellent",
            value: documents.filter((doc) =>
                ["Très bien", "Excellent"].includes(doc.mention)
            ).length,
            icon: Award,
            color: "purple",
        },
        {
            title: "Établissements représentés",
            value: new Set(
                documents.map((doc) => doc.etablissement)
            ).size,
            icon: Building2,
            color: "orange",
        },
    ], [documents]);

    // ACTIONS
    const handleSearch = (value) => {
        setSearch(value);
        setCurrentPage(1);
        setExpandedId(null);
    };

    const handlePageChange = (page) => {
        setCurrentPage(
            Math.max(1, Math.min(page, totalPages))
        );

        setExpandedId(null);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const handleEdit = (doc) => {
        router.push(`/admin/documents/${doc.id}/edit`);
    };

    // SUPPRESSION
    const handleDelete = async () => {
        if (!documentToDelete || deleting) return;

        setDeleting(true);

        try {
            // Simulation de suppression
            await new Promise((resolve) =>
                setTimeout(resolve, 500)
            );

            const deletedId = documentToDelete.id;

            const remaining = filteredDocuments.length - 1;

            const nextPage = Math.max(
                1,
                Math.ceil(remaining / ITEMS_PER_PAGE)
            );

            setDocuments((prev) =>
                prev.filter((doc) => doc.id !== deletedId)
            );

            setExpandedId(null);
            setCurrentPage((page) => Math.min(page, nextPage));
            setDocumentToDelete(null);

            toast.success("Diplôme supprimé avec succès.");

        } catch (error) {
            console.error(error);
            toast.error("Impossible de supprimer ce diplôme.");

        } finally {
            setDeleting(false);
        }
    };


    return (
        <main className="min-h-screen bg-slate-50">
            <AdminNavbar />

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* EN-TÊTE */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
                >
                    <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-700">
                            Administration
                        </p>

                        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                            Gestion des diplômes
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Consultez et gérez les diplômes délivrés aux étudiants.
                        </p>
                    </div>

                    <button
                        onClick={() => router.push("/admin/documents/create")}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
                    >
                        <Plus size={18} />
                        Nouveau diplôme
                    </button>
                </motion.div>

                {/* STATISTIQUES */}
                <div className="mb-7 grid gap-4 sm:grid-cols-3">
                    {stats.map((stat) => (
                        <StatCard key={stat.title} {...stat} />
                    ))}
                </div>

                {/* RECHERCHE ET AFFICHAGE */}
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                        <div className="relative w-full lg:max-w-md">
                            <Search
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                placeholder="Rechercher un diplôme, un étudiant..."
                                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-50"
                            />

                            {search && (
                                <button
                                    onClick={() => handleSearch("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <p className="text-xs text-slate-500">
                                <strong className="text-slate-800">
                                    {filteredDocuments.length}
                                </strong>{" "}
                                document(s) trouvé(s)
                            </p>

                            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
                                {[
                                    ["grid", LayoutGrid],
                                    ["list", List],
                                ].map(([mode, Icon]) => (
                                    <button
                                        key={mode}
                                        onClick={() => setViewMode(mode)}
                                        title={`Affichage ${mode === "grid" ? "en grille" : "en liste"}`}
                                        className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                                            viewMode === mode
                                                ? "bg-white text-teal-700 shadow-sm"
                                                : "text-slate-400 hover:text-slate-700"
                                        }`}
                                    >
                                        <Icon size={17} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* DOCUMENTS */}
                <AnimatePresence mode="wait">
                    {paginatedDocuments.length > 0 ? (
                        <motion.div
                            key={`${viewMode}-${currentPage}-${search}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className={
                                viewMode === "grid"
                                    ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
                                    : "flex flex-col gap-3"
                            }
                        >
                            {paginatedDocuments.map((doc) => (
                                <DocumentCard
                                    key={doc.id}
                                    document={doc}
                                    viewMode={viewMode}
                                    expanded={expandedId === doc.id}
                                    onToggle={() =>
                                        setExpandedId((prev) =>
                                            prev === doc.id ? null : doc.id
                                        )
                                    }
                                    onEdit={() => handleEdit(doc)}
                                    onDelete={() => setDocumentToDelete(doc)}
                                />
                            ))}
                        </motion.div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
                            <FileText
                                size={30}
                                className="mx-auto mb-4 text-slate-400"
                            />

                            <h3 className="font-bold text-slate-800">
                                Aucun document trouvé
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Aucun diplôme ne correspond à votre recherche.
                            </p>

                            <button
                                onClick={() => handleSearch("")}
                                className="mt-5 text-sm font-semibold text-teal-700"
                            >
                                Réinitialiser la recherche
                            </button>
                        </div>
                    )}
                </AnimatePresence>

                {/* PAGINATION */}
                {filteredDocuments.length > 0 && (
                    <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row">

                        <p className="text-xs text-slate-500">
                            Affichage de{" "}
                            <strong>
                                {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                            </strong>
                            {" "}à{" "}
                            <strong>
                                {Math.min(
                                    currentPage * ITEMS_PER_PAGE,
                                    filteredDocuments.length
                                )}
                            </strong>
                            {" "}sur{" "}
                            <strong>{filteredDocuments.length}</strong>
                        </p>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            {Array.from(
                                { length: totalPages },
                                (_, i) => i + 1
                            ).map((page) => (
                                <button
                                    key={page}
                                    onClick={() => handlePageChange(page)}
                                    className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold ${
                                        currentPage === page
                                            ? "bg-teal-700 text-white"
                                            : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* MODALE DE SUPPRESSION */}
            <DeleteModal
                document={documentToDelete}
                onClose={() => setDocumentToDelete(null)}
                onConfirm={handleDelete}
                deleting={deleting}
            />
        </main>
    );
}