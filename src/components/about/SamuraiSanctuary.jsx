import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_ASSETS } from "../../data/aboutData";
import { useInViewport } from "../../hooks/useAboutAnimations";

gsap.registerPlugin(ScrollTrigger);

const DRIFT_LEAVES = [
    { left: "66%", top: "24%", size: 18, driftX: -54, driftY: 165, dur: 9.5, delay: 0.2, rot: 190 },
    { left: "78%", top: "30%", size: 22, driftX: -72, driftY: 195, dur: 11.2, delay: 3.1, rot: -165 },
];

const INCENSE_PUFFS = [
    { size: 16, dx: -10, dur: 6.2, delay: 0 },
    { size: 20, dx: 12, dur: 7.4, delay: 1.7 },
    { size: 24, dx: -8, dur: 8.2, delay: 3.5 },
    { size: 18, dx: 9, dur: 6.9, delay: 4.8 },
];

const PAPER_GRAIN_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function SamuraiSanctuary() {
    const stageRef = useRef(null);
    const frameMaskRef = useRef(null);
    const ensoOuterRef = useRef(null);
    const ensoInnerRef = useRef(null);

    // Depth parallax wrapper refs (driven strictly by GSAP quickTo)
    const mountainDepthRef = useRef(null);
    const dragonDepthRef = useRef(null);
    const samuraiDepthRef = useRef(null);
    const mapleDepthRef = useRef(null);

    const prefersReducedMotion = Boolean(useReducedMotion());
    const inViewport = useInViewport(stageRef, "120px");
    const [awakened, setAwakened] = useState(false);
    const [failed, setFailed] = useState({});

    const smokeId = `sanctuary-smoke-${useId().replace(/:/g, "")}`;

    const markFailed = (key) => {
        setFailed((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
    };

    // 1. Entrance brush-mask reveal & Enso ink-circle draw via GSAP ScrollTrigger
    useEffect(() => {
        const root = stageRef.current;
        const mask = frameMaskRef.current;
        if (!root || !mask) return;

        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                gsap.fromTo(
                    mask,
                    { clipPath: "inset(0 0 100% 0)", opacity: 0.35 },
                    {
                        clipPath: "inset(0 0 0% 0)",
                        opacity: 1,
                        duration: 1.25,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: root,
                            start: "top 86%",
                            once: true,
                        },
                    }
                );

                [ensoOuterRef.current, ensoInnerRef.current].forEach((pathEl, idx) => {
                    if (!pathEl) return;
                    const len = pathEl.getTotalLength();
                    gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
                    gsap.to(pathEl, {
                        strokeDashoffset: 0,
                        duration: 1.35,
                        delay: 0.25 + idx * 0.14,
                        ease: "power2.inOut",
                        scrollTrigger: {
                            trigger: root,
                            start: "top 84%",
                            once: true,
                        },
                    });
                });
            }, stageRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    // 2. Smooth 3D layer parallax on pointer move (desktop fine pointers, paused off-screen)
    useEffect(() => {
        const root = stageRef.current;
        if (!root || prefersReducedMotion || !inViewport) return;

        const targets = [
            { el: mountainDepthRef.current, mx: -8, my: -5 },
            { el: dragonDepthRef.current, mx: -14, my: -9 },
            { el: samuraiDepthRef.current, mx: 6, my: 4 },
            { el: mapleDepthRef.current, mx: 15, my: 10 },
        ].filter((t) => t.el);

        const quickSetters = targets.map((t) => ({
            ...t,
            x: gsap.quickTo(t.el, "x", { duration: 0.9, ease: "power2.out" }),
            y: gsap.quickTo(t.el, "y", { duration: 0.9, ease: "power2.out" }),
        }));

        const onPointerMove = (e) => {
            if (e.pointerType !== "mouse") return;
            const rect = root.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            quickSetters.forEach((s) => {
                s.x(nx * s.mx);
                s.y(ny * s.my);
            });
        };

        const onPointerLeave = () => {
            quickSetters.forEach((s) => {
                s.x(0);
                s.y(0);
            });
        };

        root.addEventListener("pointermove", onPointerMove, { passive: true });
        root.addEventListener("pointerleave", onPointerLeave);

        return () => {
            root.removeEventListener("pointermove", onPointerMove);
            root.removeEventListener("pointerleave", onPointerLeave);
        };
    }, [inViewport, prefersReducedMotion]);

    const isAwake = prefersReducedMotion || awakened;

    return (
        <div ref={stageRef} className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
            {/* Top Kakejiku Hanging Scroll Rod */}
            <div aria-hidden="true" className="relative z-30 flex items-center">
                <span className="h-[12px] w-[12px] shrink-0 rounded-full bg-[#1E1E1E]" />
                <div className="h-[8px] w-full rounded-full bg-[#1E1E1E]" />
                <span className="h-[12px] w-[12px] shrink-0 rounded-full bg-[#1E1E1E]" />
            </div>

            {/* Interactive Scroll Artwork Viewport */}
            <div
                ref={frameMaskRef}
                role="button"
                tabIndex={0}
                aria-pressed={awakened}
                aria-label="Interactive samurai ink artwork. Hover or press Enter to awaken the dragon aura."
                onMouseEnter={() => setAwakened(true)}
                onMouseLeave={() => setAwakened(false)}
                onFocus={() => setAwakened(true)}
                onBlur={() => setAwakened(false)}
                onClick={() => setAwakened((prev) => !prev)}
                className="group relative -my-0.5 aspect-[4/4.85] w-full cursor-pointer overflow-hidden border-x border-[#1E1E1E]/35 bg-[#EFE9DB] select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1E1E] will-change-[clip-path,opacity]"
            >
                {/* Static subtle washi grain overlay */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-30 opacity-[0.06] mix-blend-multiply"
                    style={{ backgroundImage: PAPER_GRAIN_BG }}
                />

                {/* Double inner hairline border */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[8px] z-30 border border-[#1E1E1E]/20"
                />

                {/* Depth 1: Distant Misty Mountains + Sun Wash */}
                <div
                    ref={mountainDepthRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 z-0 will-change-transform"
                >
                    {/* Soft Crimson Dawn Disc */}
                    <motion.div
                        animate={
                            prefersReducedMotion
                                ? undefined
                                : { scale: isAwake ? 1.12 : [1, 1.04, 1], opacity: isAwake ? 0.3 : 0.18 }
                        }
                        transition={
                            isAwake || prefersReducedMotion
                                ? { duration: 0.65, ease: "easeOut" }
                                : { duration: 6, repeat: Infinity, ease: "easeInOut" }
                        }
                        className="absolute left-1/2 top-[34%] h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                        style={{
                            background:
                                "radial-gradient(circle, rgba(232,16,26,0.9) 0%, rgba(232,16,26,0.28) 54%, transparent 72%)",
                        }}
                    />

                    {/* Sumi Mountain Silhouette */}
                    {!failed.far && (
                        <img
                            src={ABOUT_ASSETS.landscapeFar}
                            alt=""
                            draggable="false"
                            onError={() => markFailed("far")}
                            className="h-full w-full object-cover object-center opacity-40 mix-blend-multiply"
                            style={{
                                maskImage:
                                    "linear-gradient(to bottom, transparent 6%, black 34%, black 75%, transparent 100%)",
                                WebkitMaskImage:
                                    "linear-gradient(to bottom, transparent 6%, black 34%, black 75%, transparent 100%)",
                            }}
                        />
                    )}
                </div>

                {/* Sumi-e Hand-brushed Enso Circle framing the Samurai */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 320 320"
                    className="pointer-events-none absolute left-1/2 top-[43%] z-10 w-[76%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
                >
                    <path
                        ref={ensoOuterRef}
                        d="M 274 114 A 122 122 0 1 1 218 52"
                        fill="none"
                        stroke="#1E1E1E"
                        strokeOpacity="0.68"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                    />
                    <path
                        ref={ensoInnerRef}
                        d="M 271 122 A 116 116 0 1 1 224 62"
                        fill="none"
                        stroke="#E8101A"
                        strokeOpacity="0.45"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />
                </svg>

                {/* Depth 2: Mystical Dragon Aura rising behind Samurai */}
                {!failed.dragon && (
                    <div
                        ref={dragonDepthRef}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-[-10%] top-[2%] z-10 h-[78%] will-change-transform"
                    >
                        <motion.img
                            src={ABOUT_ASSETS.dragonAura}
                            alt=""
                            draggable="false"
                            onError={() => markFailed("dragon")}
                            animate={{
                                opacity: isAwake ? 0.42 : 0.14,
                                scale: isAwake ? 1.04 : 0.98,
                                y: isAwake ? -6 : 0,
                            }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full w-full object-contain mix-blend-multiply"
                            style={{
                                maskImage:
                                    "radial-gradient(ellipse 68% 72% at 50% 48%, black 36%, transparent 96%)",
                                WebkitMaskImage:
                                    "radial-gradient(ellipse 68% 72% at 50% 48%, black 36%, transparent 96%)",
                            }}
                        />
                    </div>
                )}

                {/* Depth 3: Seated Rock + Meditating Samurai (med1 -> med2 crossfade on awaken) */}
                <div
                    ref={samuraiDepthRef}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[72%] flex-col items-center justify-end will-change-transform"
                >
                    {/* Meditation Rock base */}
                    {!failed.rock && (
                        <img
                            src={ABOUT_ASSETS.meditationRock}
                            alt=""
                            aria-hidden="true"
                            draggable="false"
                            onError={() => markFailed("rock")}
                            className="pointer-events-none absolute -bottom-[10%] left-1/2 z-0 w-[94%] -translate-x-1/2 object-contain opacity-95"
                            style={{
                                maskImage:
                                    "linear-gradient(to bottom, black 55%, transparent 98%)",
                                WebkitMaskImage:
                                    "linear-gradient(to bottom, black 55%, transparent 98%)",
                            }}
                        />
                    )}

                    {/* Incense Smoke next to Samurai */}
                    {!prefersReducedMotion && inViewport && (
                        <div aria-hidden="true" className="absolute bottom-[21%] left-[19%] z-20">
                            <svg className="h-0 w-0 overflow-hidden">
                                <defs>
                                    <filter id={smokeId} x="-40%" y="-40%" width="180%" height="180%">
                                        <feTurbulence
                                            type="fractalNoise"
                                            baseFrequency="0.014 0.022"
                                            numOctaves="2"
                                            result="noise"
                                        >
                                            <animate
                                                attributeName="baseFrequency"
                                                values="0.014 0.022;0.020 0.032;0.014 0.022"
                                                dur="9s"
                                                repeatCount="indefinite"
                                            />
                                        </feTurbulence>
                                        <feDisplacementMap in="SourceGraphic" in2="noise" scale="16" />
                                    </filter>
                                </defs>
                            </svg>

                            <div className="relative h-6 w-[2px] -rotate-6 bg-[#1E1E1E]">
                                <span className="absolute -top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#E8101A]" />
                            </div>

                            <div
                                style={{ filter: `url(#${smokeId})` }}
                                className="absolute bottom-6 -left-5 h-36 w-12"
                            >
                                {INCENSE_PUFFS.map((puff, idx) => (
                                    <motion.span
                                        key={idx}
                                        style={{
                                            width: puff.size,
                                            height: puff.size,
                                            background:
                                                "radial-gradient(circle, rgba(30,30,30,0.28) 0%, transparent 72%)",
                                        }}
                                        className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full blur-[4px] will-change-transform"
                                        initial={{ opacity: 0, y: 0, x: 0, scale: 0.6 }}
                                        animate={{
                                            y: [0, -130],
                                            x: [0, puff.dx, -puff.dx * 0.6, puff.dx * 0.4],
                                            scale: [0.6, 1.85],
                                            opacity: [0, 0.55, 0],
                                        }}
                                        transition={{
                                            duration: puff.dur,
                                            delay: puff.delay,
                                            repeat: Infinity,
                                            ease: "easeOut",
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Aligned med1.png -> med2.png Samurai Stack with idle breathing */}
                    <motion.div
                        animate={
                            prefersReducedMotion || !inViewport
                                ? undefined
                                : { y: [0, -2.5, 0], scaleY: [1, 1.012, 1] }
                        }
                        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                        style={{ transformOrigin: "50% 100%" }}
                        className="relative z-10 mb-[14%] h-[68%] w-[68%] will-change-transform"
                    >
                        {!failed.med1 && (
                            <motion.img
                                src={ABOUT_ASSETS.portraitFallback}
                                alt=""
                                draggable="false"
                                onError={() => markFailed("med1")}
                                animate={{ opacity: isAwake ? 0 : 1 }}
                                transition={{ duration: 0.75, ease: "easeInOut" }}
                                className="absolute inset-0 h-full w-full object-contain object-bottom"
                            />
                        )}
                        {!failed.med2 && (
                            <motion.img
                                src={ABOUT_ASSETS.medOpen}
                                alt=""
                                draggable="false"
                                onError={() => markFailed("med2")}
                                animate={{ opacity: isAwake ? 1 : 0 }}
                                transition={{ duration: 0.75, ease: "easeInOut" }}
                                className="absolute inset-0 h-full w-full object-contain object-bottom"
                            />
                        )}
                    </motion.div>
                </div>

                {/* Depth 4: Swaying Overhanging Maple Branch + Drifting Single Leaves */}
                <div
                    ref={mapleDepthRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-30 will-change-transform"
                >
                    {!failed.branch && (
                        <motion.img
                            src={ABOUT_ASSETS.mapleBranch}
                            alt=""
                            draggable="false"
                            onError={() => markFailed("branch")}
                            animate={
                                prefersReducedMotion || !inViewport
                                    ? undefined
                                    : { rotate: [-1.2, 1.4, -1.2], x: [2, -3, 2] }
                            }
                            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                            style={{ transformOrigin: "100% 0%" }}
                            className="absolute -right-[8%] -top-[6%] w-[58%] opacity-95 will-change-transform"
                        />
                    )}

                    {!prefersReducedMotion &&
                        inViewport &&
                        !failed.leaf &&
                        DRIFT_LEAVES.map((leaf, idx) => (
                            <motion.img
                                key={idx}
                                src={ABOUT_ASSETS.mapleSingle}
                                alt=""
                                draggable="false"
                                onError={() => markFailed("leaf")}
                                style={{
                                    left: leaf.left,
                                    top: leaf.top,
                                    width: leaf.size,
                                    height: "auto",
                                }}
                                initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                                animate={{
                                    opacity: [0, 0.85, 0.75, 0],
                                    x: [0, -14, 8, leaf.driftX],
                                    y: [0, leaf.driftY * 0.4, leaf.driftY * 0.75, leaf.driftY],
                                    rotate: [0, leaf.rot],
                                }}
                                transition={{
                                    duration: leaf.dur,
                                    delay: leaf.delay,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute will-change-transform"
                            />
                        ))}
                </div>

                {/* Japanese Vertical Seal & State Indicator (always readable) */}
                <div className="pointer-events-none absolute left-5 top-5 z-30 flex items-center gap-2.5">
                    <span className="flex h-7 w-7 -rotate-3 items-center justify-center bg-[#E8101A] font-['Shippori_Mincho',serif] text-xs font-bold text-[#F7F2E8]">
                        匠
                    </span>
                    <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[10px] font-medium uppercase tracking-[0.22em] text-[#1E1E1E]/80">
                        {isAwake ? "覚 · Awakened" : "静 · Hover to awaken"}
                    </span>
                </div>

                {/* Bottom Misty Paper Fade */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#EFE9DB] via-[#EFE9DB]/55 to-transparent"
                />
            </div>

            {/* Bottom Hanging Scroll Rod */}
            <div aria-hidden="true" className="relative z-30 flex items-center">
                <span className="h-[12px] w-[12px] shrink-0 rounded-full bg-[#1E1E1E]" />
                <div className="h-[8px] w-full rounded-full bg-[#1E1E1E]" />
                <span className="h-[12px] w-[12px] shrink-0 rounded-full bg-[#1E1E1E]" />
            </div>
        </div>
    );
}
