"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Sun, Moon, MessageSquare } from "lucide-react";
import PhoneCalling from "@/components/PhoneCalling";

const CHAT_URL = process.env.NEXT_PUBLIC_CHAT_AGENT_URL || "https://chat-dradel.takhaial.com/";

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: ((i * 137.5) % 100).toFixed(1),
    y: ((i * 93.7) % 100).toFixed(1),
    size: ((i % 2) + 1).toFixed(0),
    dur: (((i * 7) % 14) + 12).toFixed(0),
    delay: ((i * 3.3) % 10).toFixed(1),
}));

function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    if (!mounted) return <div className="h-9 w-9" />;
    return (
        <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="flex h-9 w-9 items-center justify-center rounded-full transition-all"
            style={{
                border: "1px solid var(--border)",
                background: "var(--card)",
                color: "var(--foreground)",
            }}
            aria-label="Toggle theme"
        >
            {resolvedTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>
    );
}

function BackgroundEffects({ isDark }) {
    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            {isDark ? (
                <>
                    {/* Top gold radial */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                "radial-gradient(ellipse 70% 45% at 50% -5%, rgba(248,193,58,0.09), transparent)",
                        }}
                    />
                    {/* Corner blobs */}
                    <div style={{
                        position: "absolute", left: "-8rem", top: "-8rem",
                        width: "22rem", height: "22rem", borderRadius: "50%",
                        background: "rgba(248,193,58,0.05)", filter: "blur(100px)",
                    }} />
                    <div style={{
                        position: "absolute", right: "-6rem", bottom: 0,
                        width: "18rem", height: "18rem", borderRadius: "50%",
                        background: "rgba(193,155,65,0.07)", filter: "blur(90px)",
                    }} />
                    {/* Gold shimmer particles */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        {PARTICLES.map((p) => (
                            <span
                                key={p.id}
                                className="particle absolute"
                                style={{
                                    left: `${p.x}%`, top: `${p.y}%`,
                                    width: `${p.size}px`, height: `${p.size}px`,
                                    background: "rgba(248,193,58,0.4)",
                                    animationDuration: `${p.dur}s`,
                                    animationDelay: `${p.delay}s`,
                                }}
                            />
                        ))}
                    </div>
                </>
            ) : (
                <>
                    <div style={{
                        position: "absolute", right: "-8rem", top: "-8rem",
                        width: "26rem", height: "26rem", borderRadius: "50%",
                        background: "rgba(248,193,58,0.18)", filter: "blur(120px)",
                    }} />
                    <div style={{
                        position: "absolute", left: "-6rem", bottom: 0,
                        width: "20rem", height: "20rem", borderRadius: "50%",
                        background: "rgba(193,155,65,0.15)", filter: "blur(100px)",
                    }} />
                </>
            )}
        </div>
    );
}

export default function Page() {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const isDark = !mounted || resolvedTheme === "dark";

    return (
        <div
            className="relative min-h-screen overflow-hidden"
            style={{ background: "var(--background)" }}
        >
            <BackgroundEffects isDark={isDark} />

            {/* Header */}
            <header
                className="relative z-20 flex h-14 shrink-0 items-center justify-between px-4"
                style={{
                    borderBottom: "1px solid var(--border)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    backgroundColor: isDark ? "rgba(2,2,1,0.85)" : "rgba(250,248,244,0.85)",
                }}
            >
                {/* Chat link */}
                <a
                    href={CHAT_URL}
                    className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-all"
                    style={{
                        border: "1px solid var(--border)",
                        background: "var(--card)",
                        color: "var(--foreground)",
                    }}
                    title="Switch to Chat Agent"
                >
                    <MessageSquare size={15} style={{ color: "var(--primary)" }} />
                    <span className="hidden sm:inline">Chat Agent</span>
                </a>

                {/* Logo — absolutely centered */}
                {mounted && (
                    <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
                        <Image
                            src="/logo.png"
                            alt="Dr. Adel Quttainah"
                            width={36}
                            height={36}
                            className="h-9 w-9 rounded-full object-cover"
                            priority
                        />
                        <span
                            className="hidden sm:block text-sm font-semibold tracking-wide"
                            style={{ fontFamily: "var(--font-cormorant)", color: "var(--foreground)" }}
                        >
                            Dr. Adel Quttainah
                        </span>
                    </div>
                )}

                <ThemeToggle />
            </header>

            {/* Main content */}
            <main className="relative z-10 flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-4 py-8">
                <div className="w-full max-w-md">
                    {/* Title */}
                    <div className="text-center mb-7">
                        <p
                            className="text-xs font-bold tracking-[0.3em] uppercase mb-2"
                            style={{ color: "var(--primary)" }}
                        >
                            Voice Assistant
                        </p>
                        <h1
                            className="text-3xl sm:text-4xl font-light tracking-tight mb-1"
                            style={{ fontFamily: "var(--font-cormorant)", color: "var(--foreground)" }}
                        >
                            Dr. Adel Quttainah
                        </h1>
                        <div
                            className="mx-auto my-3 h-px w-16"
                            style={{ background: "linear-gradient(90deg, transparent, var(--primary), transparent)" }}
                        />
                        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                            Excellence, Elegance &amp; Artistry in Aesthetic Surgery
                        </p>
                    </div>

                    {/* Glassmorphism card — no overflow-hidden so logo is never clipped */}
                    <div
                        className="rounded-3xl shadow-2xl"
                        style={{
                            border: "1px solid var(--border)",
                            background: isDark
                                ? "rgba(10,8,2,0.75)"
                                : "rgba(255,252,245,0.85)",
                            backdropFilter: "blur(20px)",
                            WebkitBackdropFilter: "blur(20px)",
                            boxShadow: isDark
                                ? "0 0 60px rgba(248,193,58,0.07), 0 25px 50px rgba(0,0,0,0.6)"
                                : "0 25px 50px rgba(0,0,0,0.12)",
                        }}
                    >
                        {/* Thin gold top accent line */}
                        <div
                            className="h-px w-full rounded-t-3xl"
                            style={{ background: "linear-gradient(90deg, transparent 0%, var(--primary) 50%, transparent 100%)" }}
                        />
                        <PhoneCalling chatUrl={CHAT_URL} />
                    </div>

                    <p
                        className="mt-5 text-center text-xs"
                        style={{ color: "var(--muted-foreground)", opacity: 0.5 }}
                    >
                        Powered by{" "}
                        <span style={{ color: "var(--foreground)", opacity: 1 }} className="font-semibold">
                            Takhaial AI
                        </span>
                    </p>
                </div>
            </main>
        </div>
    );
}
