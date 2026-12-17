
"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import {
    Search,
    ChevronDown,
    UserRound,
    Check,
    X,
} from "lucide-react";

export default function StudentSelect({
    students,
    value,
    onChange,
}) {
    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);

    const containerRef = useRef(null);

    const selectedStudent = students.find(
        (student) => student.id === value
    );

    const filteredStudents = useMemo(() => {
        const query = search.toLowerCase().trim();

        return students.filter((student) =>
            [
                student.matricule,
                student.nom,
                student.prenom,
                student.email,
            ].some((item) =>
                String(item || "").toLowerCase().includes(query)
            )
        );
    }, [students, search]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    const handleSelect = (student) => {
        onChange(student.id);
        setSearch("");
        setOpen(false);
    };

    return (
        <div ref={containerRef} className="relative">

            <label className="mb-2 block text-sm font-semibold text-slate-700">
                Étudiant <span className="text-red-500">*</span>
            </label>

            <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`flex h-12 w-full items-center justify-between rounded-xl border bg-white px-4 text-left text-sm outline-none transition ${
                    open
                        ? "border-teal-600 ring-4 ring-teal-50"
                        : "border-slate-200 hover:border-slate-300"
                }`}
            >
                {selectedStudent ? (
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
                            <UserRound size={17} />
                        </div>

                        <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-800">
                                {selectedStudent.prenom} {selectedStudent.nom}
                            </p>
                            <p className="text-xs text-slate-400">
                                {selectedStudent.matricule}
                            </p>
                        </div>
                    </div>
                ) : (
                    <span className="text-slate-400">
                        Sélectionner un étudiant
                    </span>
                )}

                <ChevronDown
                    size={18}
                    className={`shrink-0 text-slate-400 transition ${
                        open ? "rotate-180" : ""
                    }`}
                />
            </button>

            {open && (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">

                    {/* Search */}
                    <div className="border-b border-slate-100 p-3">
                        <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3">
                            <Search size={17} className="text-slate-400" />

                            <input
                                autoFocus
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Matricule, nom, email..."
                                className="h-10 w-full bg-transparent text-sm outline-none"
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    aria-label="Effacer la recherche"
                                >
                                    <X size={15} className="text-slate-400" />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Students */}
                    <div className="max-h-64 overflow-y-auto p-2">

                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => (
                                <button
                                    type="button"
                                    key={student.id}
                                    onClick={() => handleSelect(student)}
                                    className={`flex w-full items-center justify-between rounded-lg p-3 text-left transition hover:bg-teal-50 ${
                                        value === student.id
                                            ? "bg-teal-50"
                                            : ""
                                    }`}
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                                            <UserRound size={17} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-slate-800">
                                                {student.prenom} {student.nom}
                                            </p>

                                            <p className="truncate text-xs text-slate-400">
                                                {student.matricule} · {student.email}
                                            </p>
                                        </div>
                                    </div>

                                    {value === student.id && (
                                        <Check
                                            size={18}
                                            className="shrink-0 text-teal-700"
                                        />
                                    )}
                                </button>
                            ))
                        ) : (
                            <p className="px-3 py-8 text-center text-sm text-slate-400">
                                Aucun étudiant trouvé.
                            </p>
                        )}

                    </div>

                    <div className="border-t border-slate-100 px-4 py-2">
                        <p className="text-xs text-slate-400">
                            {filteredStudents.length} étudiant(s) trouvé(s)
                        </p>
                    </div>

                </div>
            )}
        </div>
    );
}
