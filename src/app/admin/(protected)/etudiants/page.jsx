
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

import AdminNavbar from "@/components/AdminNavbar";

import {
    Plus,
    Search,
    User,
    Mail,
    Phone,
    Hash,
    Pencil,
    Trash2,
    ChevronLeft,
    ChevronRight,
    X,
    Users,
} from "lucide-react";

// Données fictives
const initialStudents = [
    {
        id: 1,
        nom: "Dupont",
        prenom: "Jean",
        email: "jean.dupont@gmail.com",
        matricule: "ETU-2022-001",
        contact: "+229 97000001",
    },
    {
        id: 2,
        nom: "Koffi",
        prenom: "Marie",
        email: "marie.koffi@gmail.com",
        matricule: "ETU-2022-002",
        contact: "+229 97000002",
    },
    {
        id: 3,
        nom: "Mensah",
        prenom: "Paul",
        email: "paul.mensah@gmail.com",
        matricule: "ETU-2023-003",
        contact: "+229 97000003",
    },
    {
        id: 4,
        nom: "Adje",
        prenom: "Sarah",
        email: "sarah.adje@gmail.com",
        matricule: "ETU-2021-004",
        contact: "+229 97000004",
    },
    {
        id: 5,
        nom: "Houngbédji",
        prenom: "David",
        email: "david.h@gmail.com",
        matricule: "ETU-2023-005",
        contact: "+229 97000005",
    },
    {
        id: 6,
        nom: "Ahouandjinou",
        prenom: "Marc",
        email: "marc.a@gmail.com",
        matricule: "ETU-2021-006",
        contact: "+229 97000006",
    },
    {
        id: 7,
        nom: "Soglo",
        prenom: "Alice",
        email: "alice.soglo@gmail.com",
        matricule: "ETU-2022-007",
        contact: "+229 97000007",
    },
    {
        id: 8,
        nom: "Tossou",
        prenom: "Pauline",
        email: "pauline.t@gmail.com",
        matricule: "ETU-2023-008",
        contact: "+229 97000008",
    },
];

const ITEMS_PER_PAGE = 6;

// Recherche dans les informations de l'étudiant
const matchesSearch = (student, query) =>
    [
        student.nom,
        student.prenom,
        student.email,
        student.matricule,
        student.contact,
    ].some((value) =>
        value.toLowerCase().includes(query)
    );


function StudentRow({ student, onDelete }) {
    const router = useRouter();

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col gap-4 border-b border-slate-100 p-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between"
        >
            {/* Informations étudiant */}
            <div className="flex min-w-0 flex-1 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <User size={21} />
                </div>

                <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-slate-800">
                        {student.prenom} {student.nom}
                    </h3>

                    <p className="mt-1 truncate text-xs text-slate-400">
                        {student.matricule}
                    </p>
                </div>
            </div>

            {/* Email */}
            <div className="flex min-w-0 flex-1 items-center gap-2 text-sm text-slate-500">
                <Mail size={16} className="shrink-0 text-slate-400" />
                <span className="truncate">{student.email}</span>
            </div>

            {/* Contact */}
            <div className="flex items-center gap-2 text-sm text-slate-500 sm:w-40">
                <Phone size={16} className="shrink-0 text-slate-400" />
                <span>{student.contact}</span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:justify-end">
                <button
                    type="button"
                    onClick={() =>
                        router.push(`/admin/etudiants/${student.id}/edit`)
                    }
                    title="Modifier"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
                >
                    <Pencil size={16} />
                </button>

                <button
                    type="button"
                    onClick={() => onDelete(student)}
                    title="Supprimer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </motion.div>
    );
}

function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    return (
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-5 py-5 sm:flex-row">
            <p className="text-xs text-slate-500">
                Page <strong>{currentPage}</strong> sur{" "}
                <strong>{totalPages}</strong>
            </p>

            <div className="flex items-center gap-2">
                <button
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                >
                    <ChevronLeft size={18} />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                        <button
                            key={page}
                            onClick={() => onPageChange(page)}
                            className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition ${
                                currentPage === page
                                    ? "bg-teal-700 text-white"
                                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                            }`}
                        >
                            {page}
                        </button>
                    )
                )}

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                >
                    <ChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}


export default function StudentsPage() {
    const router = useRouter();

    const [students, setStudents] = useState(initialStudents);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [studentToDelete, setStudentToDelete] = useState(null);

    // Recherche
    const filteredStudents = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return students;

        return students.filter((student) =>
            matchesSearch(student, query)
        );
    }, [students, search]);

    // Pagination
    const totalPages = Math.ceil(
        filteredStudents.length / ITEMS_PER_PAGE
    );

    const paginatedStudents = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;

        return filteredStudents.slice(
            start,
            start + ITEMS_PER_PAGE
        );
    }, [filteredStudents, currentPage]);

    // Recherche
    const handleSearch = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    // Changement de page
    const changePage = (page) => {
        setCurrentPage(page);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Suppression
    const handleDelete = () => {
        if (!studentToDelete) return;

        const remaining = students.filter(
            (student) => student.id !== studentToDelete.id
        );

        setStudents(remaining);

        const remainingFiltered = remaining.filter((student) =>
            matchesSearch(student, search.trim().toLowerCase())
        );

        const nextTotalPages = Math.ceil(
            remainingFiltered.length / ITEMS_PER_PAGE
        );

        setCurrentPage((page) =>
            Math.min(page, Math.max(1, nextTotalPages))
        );

        setStudentToDelete(null);

        toast.success("Étudiant supprimé avec succès.");
    };

    return (
        <main className="min-h-screen bg-slate-50">
            <AdminNavbar />

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* En-tête */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
                >
                    <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-700">
                            Administration
                        </p>

                        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                            Gestion des étudiants
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Consultez et gérez les étudiants inscrits.
                        </p>
                    </div>

                    <button
                        onClick={() =>
                            router.push("/admin/etudiants/create")
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
                    >
                        <Plus size={18} />
                        Nouvel étudiant
                    </button>
                </motion.div>

                {/* Statistique */}
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-medium text-slate-400">
                                Total des étudiants
                            </p>

                            <p className="mt-2 text-2xl font-extrabold text-slate-900">
                                {students.length}
                            </p>
                        </div>

                        <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                            <Users size={23} />
                        </div>
                    </div>
                </div>

                {/* Barre de recherche */}
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="relative w-full">
                        <Search
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) =>
                                handleSearch(e.target.value)
                            }
                            placeholder="Rechercher par nom, prénom, email, matricule ou contact..."
                            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-11 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-50"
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

                    <p className="mt-3 text-xs text-slate-500">
                        <strong className="text-slate-800">
                            {filteredStudents.length}
                        </strong>{" "}
                        étudiant(s) trouvé(s)
                    </p>
                </div>

                {/* Liste des étudiants */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    {/* En-tête du tableau */}
                    <div className="hidden items-center gap-4 border-b border-slate-100 bg-slate-50 px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 lg:flex">
                        <div className="flex-1">Étudiant</div>
                        <div className="flex-1">Adresse email</div>
                        <div className="w-40">Contact</div>
                        <div className="w-24 text-center">Actions</div>
                    </div>

                    <AnimatePresence mode="popLayout">
                        {paginatedStudents.length > 0 ? (
                            paginatedStudents.map((student) => (
                                <StudentRow
                                    key={student.id}
                                    student={student}
                                    onDelete={setStudentToDelete}
                                />
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="px-5 py-16 text-center"
                            >
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                                    <Users size={27} />
                                </div>

                                <h3 className="font-bold text-slate-800">
                                    Aucun étudiant trouvé
                                </h3>

                                <p className="mt-2 text-sm text-slate-500">
                                    Aucun étudiant ne correspond à votre recherche.
                                </p>

                                <button
                                    onClick={() => handleSearch("")}
                                    className="mt-5 text-sm font-semibold text-teal-700 hover:text-teal-800"
                                >
                                    Réinitialiser la recherche
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Pagination */}
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={changePage}
                    />
                </div>
            </div>
                {/* Modal de suppression */}
                <AnimatePresence>
                    {studentToDelete && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setStudentToDelete(null)}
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
                                    Supprimer cet étudiant ?
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Voulez-vous vraiment supprimer l'étudiant{" "}
                                    <strong className="text-slate-800">
                                        {studentToDelete.prenom} {studentToDelete.nom}
                                    </strong>
                                    ? Cette action est irréversible.
                                </p>

                                <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                                    <button
                                        onClick={() => setStudentToDelete(null)}
                                        className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                                    >
                                        Annuler
                                    </button>

                                    <button
                                        onClick={handleDelete}
                                        className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
                                    >
                                        <Trash2 size={16} />
                                        Oui, supprimer
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
        </main>
    );
}