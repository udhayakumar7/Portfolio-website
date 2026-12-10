import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BAND_A_BG = [
    "radial-gradient(ellipse 24% 46% at 14% 58%, rgba(255,252,245,0.95), rgba(255,252,245,0) 72%)",
    "radial-gradient(ellipse 22% 40% at 38% 42%, rgba(197,202,208,0.34), rgba(197,202,208,0) 70%)",
    "radial-gradient(ellipse 28% 48% at 62% 62%, rgba(255,252,245,0.92), rgba(255,252,245,0) 72%)",
    "radial-gradient(ellipse 20% 38% at 86% 46%, rgba(255,252,245,0.85), rgba(255,252,245,0) 70%)",
].join(",");

const BAND_B_BG = [
    "radial-gradient(ellipse 26% 44% at 22% 48%, rgba(255,252,245,0.9), rgba(255,252,245,0) 70%)",
    "radial-gradient(ellipse 20% 36% at 50% 60%, rgba(197,202,208,0.32), rgba(197,202,208,0) 68%)",
    "radial-gradient(ellipse 24% 46% at 76% 44%, rgba(255,252,245,0.88), rgba(255,252,245,0) 72%)",
    "radial-gradient(ellipse 18% 34% at 95% 58%, rgba(255,252,245,0.8), rgba(255,252,245,0) 70%)",
].join(",");

const BAND_C_BG = [
    "radial-gradient(ellipse 22% 48% at 10% 54%, rgba(255,252,245,0.88), rgba(255,252,245,0) 70%)",
    "radial-gradient(ellipse 26% 42% at 34% 64%, rgba(255,252,245,0.85), rgba(255,252,245,0) 72%)",
    "radial-gradient(ellipse 22% 40% at 68% 48%, rgba(197,202,208,0.38), rgba(197,202,208,0) 70%)",
    "radial-gradient(ellipse 20% 44% at 90% 60%, rgba(255,252,245,0.9), rgba(255,252,245,0) 72%)",
].join(",");

const SMOKE_BANDS = [
    { bg: BAND_A_BG, className: "top-[14%] h-[70%]", opacity: 0.75, dir: -1, dur: 60 },
    { bg: BAND_B_BG, className: "top-[22%] h-[55%]", opacity: 0.55, dir: 1, dur: 85 },
    { bg: BAND_C_BG, className: "top-[30%] h-[40%]", opacity: 0.45, dir: -1, dur: 45, blur: true },
];

export default function SmokeDivider() {
    const wrapperRef = useRef(null);
    const smokeRef = useRef(null);
    const wispRef = useRef(null);
    const filterId = `smoke-wisp-${useId().replace(/:/g, "")}`;

    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;

        // Match --next-bg to the actual background color of the following section
        const nextSection = wrapper.nextElementSibling;
        if (nextSection) {
            const bg = getComputedStyle(nextSection).backgroundColor;
            if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
                wrapper.style.setProperty("--next-bg", bg);
            }
        }

        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                // Seamless horizontal drift for each smoke band
                gsap.utils.toArray("[data-smoke-band]").forEach((el) => {
                    const dir = parseFloat(el.dataset.dir);
                    gsap.fromTo(
                        el,
                        { xPercent: dir < 0 ? 0 : -50 },
                        {
                            xPercent: dir < 0 ? -50 : 0,
                            duration: parseFloat(el.dataset.dur),
                            ease: "none",
                            repeat: -1,
                        }
                    );
                });

                // Slow horizontal translation of the wispy SVG turbulence layer
                if (wispRef.current) {
                    gsap.fromTo(
                        wispRef.current,
                        { xPercent: 0 },
                        {
                            xPercent: -25,
                            duration: 90,
                            ease: "none",
                            repeat: -1,
                        }
                    );
                }

                // Rise and thicken smoke as the divider scrolls to viewport center
                if (smokeRef.current) {
                    gsap.fromTo(
                        smokeRef.current,
                        { yPercent: 12, opacity: 0.7 },
                        {
                            yPercent: -8,
                            opacity: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: wrapper,
                                start: "top bottom",
                                end: "top center",
                                scrub: 1.2,
                            },
                        }
                    );
                }
            }, wrapperRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    return (
        <div
            ref={wrapperRef}
            aria-hidden="true"
            className="pointer-events-none relative z-30 h-0"
            style={{ "--next-bg": "#F7F2E8" }}
        >
            <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
                <defs>
                    <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.008 0.02"
                            numOctaves={3}
                            seed={7}
                            result="noise"
                        />
                        <feColorMatrix
                            type="matrix"
                            values="0 0 0 0 1  0 0 0 0 0.988  0 0 0 0 0.961  0 0 0 0.6 -0.18"
                        />
                    </filter>
                </defs>
            </svg>

            <div
                className="pointer-events-none absolute left-0 w-full overflow-x-clip"
                style={{
                    height: "clamp(260px, 40vh, 460px)",
                    top: "clamp(-230px, -20vh, -130px)",
                }}
            >
                {/* 1. Base gradient: transparent top -> solid --next-bg by the seam & lower half */}
                <div
                    className="pointer-events-none absolute inset-x-0 top-0 -bottom-[2px]"
                    style={{
                        background:
                            "linear-gradient(to bottom, transparent 0%, rgba(247, 242, 232, 0.35) 28%, var(--next-bg, #F7F2E8) 49%, var(--next-bg, #F7F2E8) 100%)",
                    }}
                />

                {/* 2 & 3. Animated smoke layers (rise + thicken on scroll) */}
                <div ref={smokeRef} className="pointer-events-none absolute inset-0 will-change-transform">
                    {SMOKE_BANDS.map((band, i) => (
                        <div
                            key={i}
                            data-smoke-band
                            data-dir={band.dir}
                            data-dur={band.dur}
                            className={`pointer-events-none absolute left-0 w-[200%] will-change-transform ${band.className}`}
                            style={{
                                opacity: band.opacity,
                                backgroundImage: band.bg,
                                backgroundSize: "50% 100%",
                                backgroundRepeat: "repeat-x",
                                filter: band.blur ? "blur(6px)" : undefined,
                            }}
                        />
                    ))}

                    {/* Wispy fractalNoise layer, statically filtered and translated slowly */}
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                            maskImage:
                                "linear-gradient(to bottom, transparent 0%, black 22%, black 75%, transparent 100%)",
                            WebkitMaskImage:
                                "linear-gradient(to bottom, transparent 0%, black 22%, black 75%, transparent 100%)",
                        }}
                    >
                        <div
                            ref={wispRef}
                            className="pointer-events-none absolute inset-y-0 left-0 w-[200%] bg-[#FFFCF5] will-change-transform"
                            style={{
                                opacity: 0.25,
                                filter: `url(#${filterId})`,
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
