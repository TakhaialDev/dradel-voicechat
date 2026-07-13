import { Geist } from "next/font/google";
import { Cairo } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;

const geist = Geist({
    subsets: ["latin"],
    variable: "--font-geist-sans",
    display: "swap",
});

const cairo = Cairo({
    subsets: ["latin", "arabic"],
    variable: "--font-cairo",
    display: "swap",
});

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-cormorant",
    display: "swap",
});

export const metadata = {
    title: "Dr. Adel Quttainah — Voice Assistant",
    description: "Speak with Dr. Adel Quttainah's AI voice assistant. World-class cosmetic surgery expertise.",
    icons: {
        icon: "/favicon.png",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${geist.variable} ${cairo.variable} ${cormorant.variable} font-sans`}>
                <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
