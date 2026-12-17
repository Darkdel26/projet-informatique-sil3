"use client";

import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import {
    ScanQrCode,
    X,
    Camera,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";

export default function QrScanner({ onScan }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const scannerRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        let cancelled = false;
        let scanner;

        const startScanner = async () => {
            setIsLoading(true);
            setError("");

            try {
                const qr = new Html5Qrcode("qr-reader");
                scanner = qr;
                scannerRef.current = qr;

                await qr.start(
                    { facingMode: "environment" },
                    {
                        fps: 10,
                        qrbox: {
                            width: 250,
                            height: 250,
                        },
                        aspectRatio: 1,
                    },
                    async (decodedText) => {
                        if (cancelled) return;

                        cancelled = true;

                        try {
                            await qr.stop();
                            qr.clear();
                        } catch (err) {
                            console.error(err);
                        }

                        scannerRef.current = null;
                        setIsOpen(false);
                        onScan?.(decodedText);
                    },
                    () => {}
                );

                if (!cancelled) {
                    setIsLoading(false);
                }
            } catch (err) {
                if (!cancelled) {
                    setIsLoading(false);
                    setError(
                        "Impossible d'accéder à la caméra. Vérifiez les autorisations de votre navigateur."
                    );
                }
            }
        };

        startScanner();

        return () => {
            cancelled = true;

            if (scanner) {
                const cleanup = async () => {
                    try {
                        if (scanner.isScanning) {
                            await scanner.stop();
                        }

                        scanner.clear();
                    } catch (err) {
                        // Le scanner est déjà arrêté.
                    }
                };

                cleanup();
            }

            scannerRef.current = null;
        };
    }, [isOpen, onScan]);

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="mt-5 flex h-13 w-full items-center justify-center gap-3 rounded-xl border border-teal-700 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
            >
                Scanner mon QR Code
                <ScanQrCode size={19} />
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">

                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

                        <div className="mb-5 flex items-center justify-between">

                            <div>
                                <h3 className="text-lg font-bold">
                                    Scanner un QR Code
                                </h3>

                                <p className="mt-1 text-xs text-slate-500">
                                    Positionnez le QR Code devant la caméra.
                                </p>
                            </div>

                            <button
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                                aria-label="Fermer le scanner"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        <div className="relative overflow-hidden rounded-xl bg-slate-950">

                            <div id="qr-reader" className="w-full" />

                            {isLoading && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-white">
                                    <Camera size={35} className="mb-3" />
                                    <p className="text-sm">
                                        Initialisation de la caméra...
                                    </p>
                                </div>
                            )}

                        </div>

                        {error && (
                            <div className="mt-4 flex gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                                <AlertCircle size={20} className="shrink-0" />
                                <p>{error}</p>
                            </div>
                        )}

                        <p className="mt-4 text-center text-xs text-slate-400">
                            Assurez-vous que le QR Code est bien visible
                            et suffisamment éclairé.
                        </p>

                    </div>
                </div>
            )}
        </>
    );
}