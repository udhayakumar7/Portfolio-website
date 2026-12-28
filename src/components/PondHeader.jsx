import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LEAF_SRC = "/assets/maple-leave-single.png";
const STRIP_COUNT = 14;
const MAX_LEAVES = 5;

const DEFAULT_NOTES = {
    about: "Discipline in architecture, craft in every shipped detail.",
    projects: "Selected full-stack builds forged for speed and scale.",
    experience: "Four years of production engineering, one quiet record.",
    contact: "Let's start a conversation worth building.",
};

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const WATER_BG = [
    "radial-gradient(ellipse 52% 74% at 24% 58%, rgba(124,135,147,0.17), transparent 72%)",
    "linear-gradient(to bottom, rgba(247,242,232,0) 0%, rgba(197,202,208,0.28) 30%, rgba(160,170,178,0.38) 70%, rgba(247,242,232,0) 100%)",
].join(", ");

const WATER_MASK =
    "linear-gradient(to right, transparent, #000 5%, #000 95%, transparent), linear-gradient(to bottom, transparent, #000 18%, #000 78%, transparent)";

const SHEEN_STREAKS = [
    { top: "28%", left: "10%", width: "34%", fromX: -12, toX: 16, dur: 10.5, delay: -2.2 },
    { top: "52%", left: "34%", width: "42%", fromX: 14, toX: -14, dur: 13.5, delay: -6.0 },
    { top: "74%", left: "22%", width: "30%", fromX: -10, toX: 14, dur: 15.8, delay: -9.4 },
];

const STRIP_DURATIONS = [3.1, 3.6, 4.2, 3.3, 3.9, 4.6, 3.0, 3.8, 4.4, 3.4, 4.1, 3.5, 4.5, 3.2];

function ReflectionLines({ jp, title }) {
    return (
        <div className="flex flex-col items-start justify-center gap-[5px] text-left">
            <span className="font-['Shippori_Mincho',serif] text-[58px] font-bold leading-none text-[#1E1E1E] sm:text-[68px] md:text-[86px]">
                {jp}
            </span>
            <span
                className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[15px] font-bold uppercase leading-none tracking-[0.26em] text-[#E8101A] sm:text-[18px] md:text-[22px] md:tracking-[0.34em]"
                style={{ mixBlendMode: "multiply" }}
            >
                {title}
            </span>
        </div>
    );
}

export default function PondHeader({ id, jp, title, note, className = "", children }) {
    const rootRef = useRef(null);
    const bandRef = useRef(null);
    const waterRef = useRef(null);
    const wordsRef = useRef(null);
    const noteRef = useRef(null);
    const fxLayerRef = useRef(null);

    const singleLineNote = note ?? DEFAULT_NOTES[id] ?? "";

    const [reducedMotion, setReducedMotion] = useState(() =>
        typeof window !== "undefined"
            ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
            : false
    );

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const onChange = (e) => setReducedMotion(e.matches);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);

    useEffect(() => {
        const root = rootRef.current;
        const band = bandRef.current;
        const water = waterRef.current;
        const words = wordsRef.current;
        const noteEl = noteRef.current;
        const fxLayer = fxLayerRef.current;
        if (!root || !band || !water || !words || !fxLayer) return;

        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            let activeLeaves = 0;
            let isVisible = false;
            let spawnCall = null;

            const ctx = gsap.context(() => {
                // 1. Scroll-scrubbed entrance (bloom water pool, rise reflection & right note on scroll)
                gsap.fromTo(
                    water,
                    { opacity: 0, scaleX: 0.94 },
                    {
                        opacity: 1,
                        scaleX: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: band,
                            start: "top 95%",
                            end: "top 55%",
                            scrub: 1,
                        },
                    }
                );

                gsap.fromTo(
                    words,
                    { y: 28, opacity: 0 },
                    {
                        y: 0,
                        opacity: 0.88,
                        ease: "none",
                        scrollTrigger: {
                            trigger: band,
                            start: "top 95%",
                            end: "top 55%",
                            scrub: 1,
                        },
                    }
                );

                if (noteEl) {
                    gsap.fromTo(
                        noteEl,
                        { y: 22, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: band,
                                start: "top 95%",
                                end: "top 55%",
                                scrub: 1,
                            },
                        }
                    );
                }

                // Subtle scroll parallax depth on leaves & ripples layer
                gsap.fromTo(
                    fxLayer,
                    { y: 8 },
                    {
                        y: -8,
                        ease: "none",
                        scrollTrigger: {
                            trigger: band,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1.2,
                        },
                    }
                );

                // 2. Soft water sheen streaks behind the words
                gsap.utils.toArray("[data-pond-sheen]").forEach((el) => {
                    gsap.fromTo(
                        el,
                        { xPercent: parseFloat(el.dataset.fromX) },
                        {
                            xPercent: parseFloat(el.dataset.toX),
                            duration: parseFloat(el.dataset.dur),
                            delay: parseFloat(el.dataset.delay),
                            ease: "sine.inOut",
                            yoyo: true,
                            repeat: -1,
                        }
                    );
                });

                // 3. 14 reflection strips: idle ripple + scroll-scrubbed wave across slices
                const stripBoostEls = gsap.utils.toArray("[data-pond-strip-boost]");
                gsap.utils.toArray("[data-pond-strip]").forEach((el, i) => {
                    const amp = 1.3 + (i / (STRIP_COUNT - 1)) * 0.9;
                    const dur = STRIP_DURATIONS[i % STRIP_DURATIONS.length];
                    gsap.fromTo(
                        el,
                        { x: -amp },
                        {
                            x: amp,
                            duration: dur,
                            delay: -(i * 0.47 + 0.25),
                            ease: "sine.inOut",
                            yoyo: true,
                            repeat: -1,
                        }
                    );
                });

                gsap.utils.toArray("[data-pond-strip-scroll]").forEach((el, i) => {
                    const wave = Math.sin(i * 0.75) * (1.2 + (i / (STRIP_COUNT - 1)) * 1.4);
                    gsap.fromTo(
                        el,
                        { x: -wave },
                        {
                            x: wave,
                            ease: "none",
                            scrollTrigger: {
                                trigger: band,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 0.8,
                            },
                        }
                    );
                });

                // Tiny delayed wobble boost on the 3 strips closest to the waterline when a leaf lands
                const boostNearestStrips = (dir) => {
                    const targetIndices = [10, 11, 12];
                    ctx.add(() => {
                        targetIndices.forEach((idx, offset) => {
                            const boostEl = stripBoostEls[idx];
                            if (!boostEl) return;
                            const baseAmp = 1.4 + (idx / (STRIP_COUNT - 1)) * 1.0;
                            const extraAmp = baseAmp * 0.8;
                            const tl = gsap.timeline({ delay: 0.1 + offset * 0.06 });
                            tl.to(boostEl, {
                                x: extraAmp * dir,
                                duration: 0.25,
                                ease: "sine.out",
                            })
                                .to(boostEl, {
                                    x: -extraAmp * 0.7 * dir,
                                    duration: 0.35,
                                    ease: "sine.inOut",
                                })
                                .to(boostEl, {
                                    x: extraAmp * 0.35 * dir,
                                    duration: 0.3,
                                    ease: "sine.inOut",
                                })
                                .to(boostEl, {
                                    x: 0,
                                    duration: 0.35,
                                    ease: "sine.out",
                                });
                        });
                    });
                };

                // 4. Falling maple leaves + slow ink-tinted water ripples
                const spawnRipples = (x, y) => {
                    ctx.add(() => {
                        for (let r = 0; r < 3; r++) {
                            const ring = document.createElement("div");
                            ring.className = "pointer-events-none absolute rounded-full will-change-transform";
                            ring.style.left = `${x}px`;
                            ring.style.top = `${y}px`;
                            ring.style.width = "9px";
                            ring.style.height = "9px";
                            ring.style.border =
                                r === 2
                                    ? "1px solid rgba(232, 16, 26, 0.28)"
                                    : "1px solid rgba(30, 30, 30, 0.22)";
                            ring.style.boxShadow = "0 0 6px rgba(255, 252, 245, 0.5)";
                            fxLayer.appendChild(ring);

                            gsap.fromTo(
                                ring,
                                { xPercent: -50, yPercent: -50, scaleX: 1, scaleY: 0.35, opacity: 0.8 },
                                {
                                    scaleX: 11,
                                    scaleY: 3.8,
                                    opacity: 0,
                                    duration: 2.3,
                                    delay: r * 0.44,
                                    ease: "power1.out",
                                    onComplete: () => ring.remove(),
                                }
                            );
                        }
                    });
                };

                const spawnLeaf = () => {
                    if (!isVisible || activeLeaves >= MAX_LEAVES) return;

                    const bandW = band.clientWidth;
                    const bandH = band.clientHeight;
                    if (!bandW || !bandH) return;

                    activeLeaves += 1;

                    const isDesktop = bandW >= 768;
                    const size = isDesktop
                        ? gsap.utils.random(30, 48)
                        : gsap.utils.random(24, 34);
                    const xRatio =
                        Math.random() < 0.55
                            ? gsap.utils.random(0.08, 0.44)
                            : gsap.utils.random(0.45, 0.9);
                    const startX = bandW * xRatio;
                    const waterlineY = bandH * 0.86;
                    const fallDur = gsap.utils.random(2.4, 3.6);
                    const swayAmp = gsap.utils.random(14, 22);
                    const swayDir = Math.random() < 0.5 ? -1 : 1;
                    const floatDrift = gsap.utils.random(-12, 12);

                    const leafWrap = document.createElement("div");
                    leafWrap.className = "pointer-events-none absolute left-0 top-0 will-change-transform";

                    const leafImg = document.createElement("img");
                    leafImg.src = LEAF_SRC;
                    leafImg.alt = "";
                    leafImg.draggable = false;
                    leafImg.className = "block pointer-events-none will-change-transform";
                    leafImg.style.width = `${size}px`;
                    leafImg.style.height = "auto";

                    leafWrap.appendChild(leafImg);
                    fxLayer.appendChild(leafWrap);

                    ctx.add(() => {
                        gsap.set(leafWrap, { x: startX - size / 2, y: -40, opacity: 1 });
                        gsap.set(leafImg, {
                            x: -swayAmp * swayDir,
                            rotation: -35 * swayDir,
                            scaleX: 1,
                            scaleY: 1,
                            transformOrigin: "50% 50%",
                        });

                        const swayTween = gsap.to(leafImg, {
                            x: swayAmp * swayDir,
                            rotation: 35 * swayDir,
                            scaleX: 0.55,
                            duration: gsap.utils.random(1.1, 1.6),
                            ease: "sine.inOut",
                            yoyo: true,
                            repeat: -1,
                        });

                        const tl = gsap.timeline({
                            onComplete: () => {
                                swayTween.kill();
                                leafWrap.remove();
                                activeLeaves = Math.max(0, activeLeaves - 1);
                            },
                        });

                        tl.to(leafWrap, {
                            y: waterlineY - size * 0.4,
                            duration: fallDur,
                            ease: "none",
                            onComplete: () => {
                                swayTween.kill();
                                const impactX =
                                    Number(gsap.getProperty(leafWrap, "x")) +
                                    Number(gsap.getProperty(leafImg, "x")) +
                                    size / 2;
                                spawnRipples(impactX, waterlineY);
                                boostNearestStrips(swayDir);
                            },
                        })
                            .to(leafImg, {
                                scaleY: 0.45,
                                scaleX: 1,
                                rotation: 0,
                                duration: 0.25,
                                ease: "power2.out",
                            })
                            .to(leafWrap, {
                                x: `+=${floatDrift}`,
                                duration: 1.2,
                                ease: "sine.inOut",
                            })
                            .to(leafWrap, {
                                opacity: 0,
                                duration: 0.6,
                                ease: "power1.out",
                            });
                    });
                };

                const scheduleNextLeaf = (immediate = false) => {
                    if (!isVisible) return;
                    if (spawnCall) {
                        spawnCall.kill();
                        spawnCall = null;
                    }
                    const delay = immediate ? 0.3 : gsap.utils.random(1.4, 2.6);
                    spawnCall = gsap.delayedCall(delay, () => {
                        spawnCall = null;
                        spawnLeaf();
                        scheduleNextLeaf(false);
                    });
                };

                ScrollTrigger.create({
                    trigger: band,
                    start: "top bottom",
                    end: "bottom top",
                    onToggle: (self) => {
                        isVisible = self.isActive;
                        if (isVisible) {
                            scheduleNextLeaf(activeLeaves === 0);
                        } else if (spawnCall) {
                            spawnCall.kill();
                            spawnCall = null;
                        }
                    },
                });
            }, rootRef);

            return () => {
                isVisible = false;
                if (spawnCall) spawnCall.kill();
                ctx.revert();
                fxLayer.innerHTML = "";
            };
        });

        return () => mm.revert();
    }, []);

    return (
        <section
            id={id}
            ref={rootRef}
            className={`scroll-mt-20 overflow-x-clip bg-[#F7F2E8] pb-4 pt-12 md:pt-14 ${className}`}
        >
            <h2 className="sr-only">{title}</h2>

            {/* Full-viewport-width pond band (no opacity/mask on the wrapper itself) */}
            <div
                ref={bandRef}
                className="relative left-1/2 h-[176px] w-screen -translate-x-1/2 overflow-hidden md:h-[216px]"
            >
                {/* (a) Soft-edged water layer melting into the cream paper on all four sides */}
                <div
                    ref={waterRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0"
                    style={{
                        background: WATER_BG,
                        maskImage: WATER_MASK,
                        maskComposite: "intersect",
                        WebkitMaskImage: WATER_MASK,
                        WebkitMaskComposite: "source-in",
                    }}
                >
                    {/* Static paper-grain texture */}
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                            backgroundImage: GRAIN_SVG,
                            opacity: 0.05,
                            mixBlendMode: "multiply",
                        }}
                    />

                    {/* Soft water sheen streaks behind the words */}
                    {SHEEN_STREAKS.map((streak, i) => (
                        <div
                            key={i}
                            data-pond-sheen
                            data-from-x={streak.fromX}
                            data-to-x={streak.toX}
                            data-dur={streak.dur}
                            data-delay={streak.delay}
                            className="pointer-events-none absolute h-[2px] will-change-transform"
                            style={{
                                top: streak.top,
                                left: streak.left,
                                width: streak.width,
                                opacity: 0.35,
                                filter: "blur(0.6px)",
                                background:
                                    "linear-gradient(to right, transparent, rgba(255, 252, 245, 0.7), transparent)",
                            }}
                        />
                    ))}
                </div>

                {/* (b) Content row aligned inside max-w-[1440px]: rippling reflection left, single-line note right */}
                <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col items-start justify-center gap-1.5 px-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-10 lg:px-16 xl:px-20">
                    {/* Left rippling reflection (0.88 opacity on the group so overlapping strips never double-paint) */}
                    <div
                        ref={wordsRef}
                        aria-hidden="true"
                        className="pointer-events-none relative shrink-0 select-none will-change-transform"
                        style={{ opacity: 0.88 }}
                    >
                        {/* Invisible sizing clone so container hugs the left-aligned reflection bounds */}
                        <div className="invisible">
                            <ReflectionLines jp={jp} title={title} />
                        </div>

                        {reducedMotion ? (
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-start">
                                <ReflectionLines jp={jp} title={title} />
                            </div>
                        ) : (
                            <>
                                {Array.from({ length: STRIP_COUNT }).map((_, i) => {
                                    const topPct = i * (100 / STRIP_COUNT);
                                    const bottomPct = Math.max(
                                        0,
                                        100 - (i + 1) * (100 / STRIP_COUNT) - 0.15
                                    );
                                    return (
                                        <div
                                            key={i}
                                            data-pond-strip
                                            className="pointer-events-none absolute -inset-x-3 inset-y-0 flex items-center justify-start px-3 will-change-transform"
                                            style={{
                                                clipPath: `inset(${topPct.toFixed(3)}% 0 ${bottomPct.toFixed(3)}% 0)`,
                                                backfaceVisibility: "hidden",
                                                transform: "translateZ(0)",
                                            }}
                                        >
                                            <div
                                                data-pond-strip-scroll
                                                className="pointer-events-none will-change-transform"
                                            >
                                                <div
                                                    data-pond-strip-boost
                                                    className="pointer-events-none will-change-transform"
                                                >
                                                    <ReflectionLines jp={jp} title={title} />
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}

                                {/* Faint mirrored reflection under the words (hidden under reduced motion) */}
                                <div className="pointer-events-none absolute inset-0 flex items-center justify-start">
                                    <div className="relative flex flex-col items-start">
                                        <div className="invisible">
                                            <ReflectionLines jp={jp} title={title} />
                                        </div>
                                        <div
                                            className="pointer-events-none absolute left-0 top-full mt-1 w-max"
                                            style={{
                                                opacity: 0.12,
                                                filter: "blur(2px)",
                                                maskImage: "linear-gradient(to bottom, #000, transparent 70%)",
                                                WebkitMaskImage:
                                                    "linear-gradient(to bottom, #000, transparent 70%)",
                                            }}
                                        >
                                            <div style={{ transform: "scaleY(-1)" }}>
                                                <ReflectionLines jp={jp} title={title} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Right single-line editorial note */}
                    {singleLineNote && (
                        <div
                            ref={noteRef}
                            className="pointer-events-none flex items-center gap-3 text-left sm:justify-end sm:text-right will-change-transform"
                        >
                            <span
                                aria-hidden="true"
                                className="hidden h-px w-6 shrink-0 bg-[#E8101A]/75 sm:block"
                            />
                            <p className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[12px] leading-snug tracking-[0.04em] text-[#4A4A4C] sm:max-w-[300px] sm:text-[13px] md:max-w-none md:text-[15px] lg:whitespace-nowrap">
                                {singleLineNote}
                            </p>
                        </div>
                    )}
                </div>

                {/* (c) Dynamic falling maple leaves & ripple rings */}
                <div
                    ref={fxLayerRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                />
            </div>

            {children}
        </section>
    );
}
