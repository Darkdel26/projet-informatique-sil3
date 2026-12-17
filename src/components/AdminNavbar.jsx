
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    GraduationCap,
    Home,
    FileText,
    Users,
    LogOut,
    Menu,
    X,
} from "lucide-react";
import { useState } from "react";

const navLinks = [
    {
        label: "Accueil",
        href: "/admin",
        icon: Home,
    },
    {
        label: "Documents",
        href: "/admin/documents",
        icon: FileText,
    },
    {
        label: "Étudiants",
        href: "/admin/etudiants",
        icon: Users,
    },
];

export default function AdminNavbar() {
    const pathname = usePathname();
    const [mobileMenu, setMobileMenu] = useState(false);

    return (
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl">

            <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">

                {/* Logo */}
                <Link href="/admin" className="flex items-center gap-3">

                    <div className="rounded-xl bg-teal-700 p-2.5 text-white">
                        <GraduationCap size={25} />
                    </div>

                    <span className="text-lg font-extrabold tracking-tight text-slate-900">
                        DiplomaCheck
                    </span>

                </Link>

                {/* Desktop navigation */}
                <nav className="hidden items-center gap-2 md:flex">

                    {navLinks.map((link) => {
                        const Icon = link.icon;

                        const active = pathname === link.href;

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                                    active
                                        ? "bg-teal-50 text-teal-700"
                                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                }`}
                            >
                                <Icon size={17} />
                                {link.label}
                            </Link>
                        );
                    })}

                </nav>

                {/* Logout */}
                <Link
                    href="/login"
                    className="hidden items-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 md:flex"
                >
                    <LogOut size={17} />
                    Déconnexion
                </Link>

                {/* Mobile menu button */}
                <button
                    onClick={() => setMobileMenu(!mobileMenu)}
                    className="rounded-xl bg-slate-100 p-2.5 text-slate-700 md:hidden"
                    aria-label="Ouvrir le menu"
                >
                    {mobileMenu ? <X size={21} /> : <Menu size={21} />}
                </button>

            </div>

            {/* Mobile navigation */}
            {mobileMenu && (
                <div className="border-t border-slate-100 bg-white p-4 md:hidden">

                    <nav className="flex flex-col gap-2">

                        {navLinks.map((link) => {
                            const Icon = link.icon;

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenu(false)}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${
                                        pathname === link.href
                                            ? "bg-teal-50 text-teal-700"
                                            : "text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    <Icon size={18} />
                                    {link.label}
                                </Link>
                            );
                        })}

                        <Link
                            href="/login"
                            onClick={() => setMobileMenu(false)}
                            className="mt-2 flex items-center gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
                        >
                            <LogOut size={18} />
                            Déconnexion
                        </Link>

                    </nav>
                </div>
            )}

        </header>
    );
}