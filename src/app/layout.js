import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
    variable: "--font-poppins",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
    display: "swap",
});

export const metadata = {
    title: "DocVerify | Vérification des diplômes",
    description:"Vérifiez facilement et en toute sécurité l'authenticité de vos diplômes grâce à un code unique ou un QR Code",
};

export default function RootLayout({ children }) {
    return (
        <html
            lang="fr"
            className={`${poppins.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col font-sans">
                {children}
                <Toaster
                    position="top-center"
                    reverseOrder={false}
                    toastOptions={{
                        duration: 3000,
                        style: {
                            borderRadius: "12px",
                            fontSize: "14px",
                        },
                        success: {
                            iconTheme: {
                                primary: "#0d9488",
                                secondary: "#fff",
                            },
                        },
                    }}
                />
            </body>
        </html>
    );
}
