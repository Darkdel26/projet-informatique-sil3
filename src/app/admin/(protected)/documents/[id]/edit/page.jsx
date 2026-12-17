"use client";

import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";

import AdminNavbar from "@/components/AdminNavbar";
import StudentSelect from "@/components/StudentSelect";

import {
    ArrowLeft,
    FilePenLine,
    GraduationCap,
    CalendarDays,
    Building2,
    Award,
    Hash,
    CheckCircle2,
    AlertCircle,
    Save,
    RotateCcw,
} from "lucide-react";

// Étudiants fictifs
const students = [
    {
        id: 1,
        matricule: "DC-2022-001",
        nom: "Dupont",
        prenom: "Jean",
        email: "jean.dupont@gmail.com",
    },
    {
        id: 2,
        matricule: "DC-2022-002",
        nom: "Koffi",
        prenom: "Marie",
        email: "marie.koffi@gmail.com",
    },
    {
        id: 3,
        matricule: "DC-2023-003",
        nom: "Mensah",
        prenom: "Paul",
        email: "paul.mensah@gmail.com",
    },
    {
        id: 4,
        matricule: "DC-2023-004",
        nom: "Adje",
        prenom: "Sarah",
        email: "sarah.adje@gmail.com",
    },
    {
        id: 5,
        matricule: "DC-2022-005",
        nom: "Houngbédji",
        prenom: "David",
        email: "david.h@gmail.com",
    },
];

// Documents fictifs
const initialDocuments = [
    {
        id: 1,
        id_etudiant: 1,
        etablissement: "Université d'Abomey-Calavi",
        formation: "Licence en informatique",
        note: 15.5,
        mention: "Bien",
        debut_formation: "2022-09-15",
        fin_formation: "2025-07-20",
        date_emission: "2025-08-10",
        code: "DIP-2025-001",
    },
    {
        id: 2,
        id_etudiant: 2,
        etablissement: "Université de Parakou",
        formation: "Licence en gestion",
        note: 13,
        mention: "Assez bien",
        debut_formation: "2022-10-01",
        fin_formation: "2025-07-15",
        date_emission: "2025-08-12",
        code: "DIP-2025-002",
    },
];

const getMention = (note) => {
    if (note === "" || note === null) return "";

    const value = Number(note);

    if (!Number.isFinite(value) || value < 0 || value > 20) {
        return "";
    }

    if (value < 10) return "Ajourné";
    if (value < 12) return "Passable";
    if (value < 14) return "Assez bien";
    if (value < 16) return "Bien";
    if (value <= 18) return "Très bien";

    return "Excellent";
};

const mentions = [
    "Ajourné",
    "Passable",
    "Assez bien",
    "Bien",
    "Très bien",
    "Excellent",
];


export default function EditDocumentPage() {
    const router = useRouter();
    const params = useParams();

    const documentId = Number(params.id);

    const document = initialDocuments.find(
        (doc) => doc.id === documentId
    );

    const [form, setForm] = useState(() => {
        if (!document) return {};

        return {
            ...document,
            id_etudiant: String(document.id_etudiant),
            note: String(document.note),
        };
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [mentionManuallyChanged, setMentionManuallyChanged] =
        useState(false);

    const selectedStudent = students.find(
        (student) => student.id === Number(form.id_etudiant)
    );

    const suggestedMention = useMemo(
        () => getMention(form.note),
        [form.note]
    );

    if (!document) {
        return (
            <main className="min-h-screen bg-slate-50">
                <AdminNavbar />

                <div className="mx-auto max-w-3xl px-5 py-24 text-center">
                    <h1 className="text-2xl font-bold text-slate-900">
                        Document introuvable
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Ce diplôme n'existe pas ou n'est plus disponible.
                    </p>

                    <button
                        onClick={() => router.push("/admin/documents")}
                        className="mt-6 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white"
                    >
                        Retour aux documents
                    </button>
                </div>
            </main>
        );
    }

        const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: name === "note"
                ? value
                : value,
            ...(name === "note"
                ? { mention: getMention(value) }
                : {}),
        }));

        if (name === "note") {
            setMentionManuallyChanged(false);
        }

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    // Modification manuelle de la mention
    const handleMentionChange = (e) => {
        setForm((prev) => ({
            ...prev,
            mention: e.target.value,
        }));

        setMentionManuallyChanged(true);
    };

    // Modification de l'étudiant
    const handleStudentChange = (id) => {
        setForm((prev) => ({
            ...prev,
            id_etudiant: String(id),
        }));

        setErrors((prev) => ({
            ...prev,
            id_etudiant: "",
        }));
    };

        const validateForm = () => {
        const newErrors = {};

        if (!form.id_etudiant) {
            newErrors.id_etudiant =
                "Veuillez sélectionner un étudiant.";
        }

        if (!form.etablissement?.trim()) {
            newErrors.etablissement =
                "L'établissement est obligatoire.";
        }

        if (!form.formation?.trim()) {
            newErrors.formation =
                "La formation est obligatoire.";
        }

        if (
            form.note === "" ||
            !Number.isFinite(Number(form.note)) ||
            Number(form.note) < 0 ||
            Number(form.note) > 20
        ) {
            newErrors.note =
                "La note doit être comprise entre 0 et 20.";
        }

        if (!mentions.includes(form.mention)) {
            newErrors.mention =
                "Veuillez sélectionner une mention valide.";
        }

        if (!form.debut_formation) {
            newErrors.debut_formation =
                "La date de début est obligatoire.";
        }

        if (!form.fin_formation) {
            newErrors.fin_formation =
                "La date de fin est obligatoire.";
        }

        if (
            form.debut_formation &&
            form.fin_formation &&
            form.fin_formation < form.debut_formation
        ) {
            newErrors.fin_formation =
                "La date de fin doit être postérieure au début.";
        }

        if (!form.date_emission) {
            newErrors.date_emission =
                "La date d'émission est obligatoire.";
        }

        if (
            form.fin_formation &&
            form.date_emission &&
            form.date_emission < form.fin_formation
        ) {
            newErrors.date_emission =
                "La date d'émission doit être postérieure à la fin.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

        const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);

        try {
            const updatedDocument = {
                ...form,
                id: documentId,
                id_etudiant: Number(form.id_etudiant),
                note: Number(form.note),
            };

            console.log("Document modifié :", updatedDocument);

            await new Promise((resolve) =>
                setTimeout(resolve, 800)
            );

            alert("Document modifié avec succès (mode démonstration).");

            router.push("/admin/documents");

        } catch (error) {
            console.error(error);
            alert("Une erreur est survenue.");
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setForm({
            ...document,
            id_etudiant: String(document.id_etudiant),
            note: String(document.note),
        });

        setErrors({});
        setMentionManuallyChanged(false);
    };

        return (
        <main className="min-h-screen bg-slate-50">

            <AdminNavbar />

            <div className="mx-auto max-w-5xl px-5 py-9 lg:px-8">

                <button
                    type="button"
                    onClick={() => router.back()}
                    className="mb-6 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-teal-700"
                >
                    <ArrowLeft size={17} />
                    Retour aux documents
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="mb-3 inline-flex rounded-xl bg-teal-50 p-3 text-teal-700">
                        <FilePenLine size={25} />
                    </div>

                    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-700">
                        Administration
                    </p>

                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                        Modifier le diplôme
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Modifiez les informations du document.
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                        <Hash size={14} className="text-teal-700" />

                        <span className="text-xs font-semibold text-slate-600">
                            {document.code}
                        </span>
                    </div>
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >
                                        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                                <GraduationCap size={21} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-900">
                                    Informations de l'étudiant
                                </h2>

                                <p className="text-xs text-slate-400">
                                    Modifiez le bénéficiaire du diplôme.
                                </p>
                            </div>
                        </div>

                        <StudentSelect
                            students={students}
                            value={Number(form.id_etudiant) || ""}
                            onChange={handleStudentChange}
                        />

                        {errors.id_etudiant && (
                            <ErrorMessage message={errors.id_etudiant} />
                        )}

                        {selectedStudent && (
                            <div className="mt-4 rounded-xl border border-teal-100 bg-teal-50/60 p-4">

                                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-teal-700">
                                    Étudiant sélectionné
                                </p>

                                <div className="grid gap-3 sm:grid-cols-3">

                                    <StudentInfo
                                        label="Nom complet"
                                        value={`${selectedStudent.prenom} ${selectedStudent.nom}`}
                                    />

                                    <StudentInfo
                                        label="Matricule"
                                        value={selectedStudent.matricule}
                                    />

                                    <StudentInfo
                                        label="Email"
                                        value={selectedStudent.email}
                                    />

                                </div>
                            </div>
                        )}

                    </section>
                                        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-xl bg-purple-50 p-2.5 text-purple-600">
                                <Award size={21} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-900">
                                    Informations du diplôme
                                </h2>

                                <p className="text-xs text-slate-400">
                                    Modifiez les informations académiques.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <FormField
                                label="Établissement"
                                icon={Building2}
                                error={errors.etablissement}
                            >
                                <input
                                    name="etablissement"
                                    value={form.etablissement}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </FormField>

                            <FormField
                                label="Formation"
                                icon={GraduationCap}
                                error={errors.formation}
                            >
                                <input
                                    name="formation"
                                    value={form.formation}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </FormField>

                            <FormField
                                label="Note obtenue"
                                icon={Hash}
                                error={errors.note}
                            >
                                <div className="relative">
                                    <input
                                        type="number"
                                        name="note"
                                        value={form.note}
                                        onChange={handleChange}
                                        min="0"
                                        max="20"
                                        step="0.01"
                                        className={`${inputClass} pr-14`}
                                    />

                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                                        / 20
                                    </span>
                                </div>
                            </FormField>

                            <FormField
                                label="Mention"
                                icon={Award}
                                error={errors.mention}
                            >
                                <select
                                    name="mention"
                                    value={form.mention}
                                    onChange={handleMentionChange}
                                    className={inputClass}
                                >
                                    <option value="">
                                        Sélectionner une mention
                                    </option>

                                    {mentions.map((mention) => (
                                        <option
                                            key={mention}
                                            value={mention}
                                        >
                                            {mention}
                                        </option>
                                    ))}
                                </select>

                                {suggestedMention && (
                                    <p className="mt-2 flex items-center gap-1.5 text-xs text-teal-700">
                                        <CheckCircle2 size={14} />

                                        Suggestion automatique : {suggestedMention}

                                        {mentionManuallyChanged && (
                                            <span className="text-slate-400">
                                                (personnalisée)
                                            </span>
                                        )}
                                    </p>
                                )}
                            </FormField>

                        </div>

                    </section>
                                        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-xl bg-orange-50 p-2.5 text-orange-600">
                                <CalendarDays size={21} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-900">
                                    Dates de formation et d'émission
                                </h2>

                                <p className="text-xs text-slate-400">
                                    Modifiez les différentes dates.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <FormField
                                label="Début de formation"
                                error={errors.debut_formation}
                            >
                                <input
                                    type="date"
                                    name="debut_formation"
                                    value={form.debut_formation}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </FormField>

                            <FormField
                                label="Fin de formation"
                                error={errors.fin_formation}
                            >
                                <input
                                    type="date"
                                    name="fin_formation"
                                    value={form.fin_formation}
                                    min={form.debut_formation || undefined}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </FormField>

                            <FormField
                                label="Date d'émission"
                                error={errors.date_emission}
                            >
                                <input
                                    type="date"
                                    name="date_emission"
                                    value={form.date_emission}
                                    min={form.fin_formation || undefined}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </FormField>

                        </div>

                    </section>
                                        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                        <button
                            type="button"
                            onClick={resetForm}
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                        >
                            <RotateCcw size={17} />
                            Réinitialiser
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                    Enregistrement...
                                </>
                            ) : (
                                <>
                                    <Save size={17} />
                                    Enregistrer les modifications
                                </>
                            )}
                        </button>

                    </div>

                </motion.form>

            </div>

        </main>
    );
}

const inputClass =
    "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-50";

function FormField({ label, icon: Icon, error, children }) {
    return (
        <div className="min-w-0">

            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                {Icon && (
                    <Icon size={15} className="text-slate-400" />
                )}

                {label}

                <span className="text-red-500">*</span>
            </label>

            {children}

            {error && <ErrorMessage message={error} />}

        </div>
    );
}

function ErrorMessage({ message }) {
    return (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-red-600">
            <AlertCircle size={14} />
            {message}
        </p>
    );
}

function StudentInfo({ label, value }) {
    return (
        <div className="min-w-0">
            <p className="mb-1 text-[11px] text-slate-500">
                {label}
            </p>

            <p className="break-words text-sm font-semibold text-slate-800">
                {value}
            </p>
        </div>
    );
}