"use client";

import Image from "next/image";

/**
 * Circular logo avatar for the voice call UI.
 * Gold pulse rings appear when isCalling is true.
 * The .brand-logo-call class is kept for GSAP targeting.
 */
const DrAdelLogo = ({ isCalling = false }) => {
    return (
        <div className="brand-logo-call flex flex-col items-center w-full relative">
            {/* Pulse rings during active call */}
            {isCalling && (
                <>
                    <span
                        className="orb-ring absolute"
                        style={{
                            width: "13rem", height: "13rem",
                            background: "rgba(248,193,58,0.10)",
                            animationDelay: "0s",
                            top: "50%", left: "50%",
                            transform: "translate(-50%, -50%)",
                        }}
                    />
                    <span
                        className="orb-ring absolute"
                        style={{
                            width: "10.5rem", height: "10.5rem",
                            background: "rgba(248,193,58,0.16)",
                            animationDelay: "0.7s",
                            top: "50%", left: "50%",
                            transform: "translate(-50%, -50%)",
                        }}
                    />
                </>
            )}

            {/* Avatar circle */}
            <div
                className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden shadow-2xl"
                style={{
                    border: "2px solid rgba(248,193,58,0.4)",
                    boxShadow: "0 0 40px rgba(248,193,58,0.15), 0 20px 60px rgba(0,0,0,0.5)",
                }}
            >
                <Image
                    priority
                    loading="eager"
                    src="/adel-bubble.png"
                    alt="Dr. Adel Quttainah"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover object-center"
                />
            </div>
        </div>
    );
};

export default DrAdelLogo;
