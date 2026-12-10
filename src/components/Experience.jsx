import { useId, useRef, useState } from "react";
import {
    motion,
    useInView,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";

const EXPERIENCE = [
    {
        start: 2022,
        end: 2026, // use "Present" label for the last station if end is the current year or later
        position: "MERN Developer",
        location: "Madurai, Tamil Nadu, IN",
        company: "Technogenesis Software Solutions",
        website: "www.technogenesis.in",
        url: "https://www.technogenesis.in",
        milestones: { 2022: "Started", 2026: "Present" },
    },
];

const VIEWPORT = { once: true, margin: "-15%" };

const FOCUS_RING =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1E1E]";

function ToriiIcon({ active }) {
    return (
        <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 22"
            fill="none"
            className={`transition-colors duration-300 ${active ? "text-[#E8101A]" : "text-[#1E1E1E]/40"
                }`}
        >
            <path d="M1 3.5Q12 6.5 23 3.5L22 6Q12 8.5 2 6Z" fill="currentColor" />
            <rect x="4" y="9" width="16" height="2" rx="0.5" fill="currentColor" />
            <rect x="11" y="6" width="2" height="3.5" fill="currentColor" />
            <polygon points="6.5,6.5 8.5,6.5 7.8,21 5.5,21" fill="currentColor" />
            <polygon points="15.5,6.5 17.5,6.5 18.5,21 16.2,21" fill="currentColor" />
        </svg>
    );
}

function KasaMarker({ reducedMotion }) {
    return (
        <motion.div
            aria-hidden="true"
            animate={reducedMotion ? undefined : { y: [0, -3, 0] }}
            transition={
                reducedMotion
                    ? { duration: 0 }
                    : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
            }
            className="pointer-events-none flex flex-col items-center will-change-transform"
        >
            <svg width="28" height="18" viewBox="0 0 28 18" fill="none">
                {/* Conical straw hat silhouette */}
                <path
                    d="M14 1.5L27 11.5Q14 13.5 1 11.5Z"
                    fill="#1E1E1E"
                    stroke="#1E1E1E"
                    strokeWidth="1"
                    strokeLinejoin="round"
                />
                {/* Subtle woven rib lines */}
                <path
                    d="M14 2L9 11.5M14 2L19 11.5"
                    stroke="#EFE9DB"
                    strokeOpacity="0.35"
                    strokeWidth="0.8"
                />
                {/* Tiny crimson chin cord */}
                <path
                    d="M10.5 12Q14 17 17.5 12"
                    stroke="#E8101A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    fill="none"
                />
            </svg>
        </motion.div>
    );
}

function ScrollRod({ isTop = false }) {
    return (
        <div aria-hidden="true" className="relative z-20 flex items-center">
            {isTop && (
                <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 flex -translate-x-1/2 flex-col items-center">
                    <div className="h-3 w-[2px] bg-[#E8101A]" />
                    <div className="h-2 w-2 rounded-full bg-[#B80F14]" />
                    <div className="flex gap-[1.5px]">
                        <span className="block h-4 w-[1.5px] rounded-full bg-[#E8101A]" />
                        <span className="block h-5 w-[1.5px] rounded-full bg-[#B80F14]" />
                        <span className="block h-4 w-[1.5px] rounded-full bg-[#E8101A]" />
                    </div>
                </div>
            )}
            <span className="h-[14px] w-[14px] shrink-0 rounded-full bg-[#1E1E1E] shadow-xs" />
            <div className="h-[10px] w-full rounded-full bg-[#1E1E1E]" />
            <span className="h-[14px] w-[14px] shrink-0 rounded-full bg-[#1E1E1E] shadow-xs" />
        </div>
    );
}

function MaskValue({ children, delay = 0, inView, reducedMotion }) {
    return (
        <span className="block overflow-hidden">
            <motion.span
                className="block will-change-transform"
                initial={reducedMotion ? false : { y: "100%" }}
                animate={reducedMotion || inView ? { y: "0%" } : { y: "100%" }}
                transition={
                    reducedMotion
                        ? { duration: 0 }
                        : { duration: 0.8, delay, ease: "easeOut" }
                }
            >
                {children}
            </motion.span>
        </span>
    );
}

function ExperienceScroll({ role, reducedMotion }) {
    const roleRef = useRef(null);
    const scrollInView = useInView(roleRef, VIEWPORT);
    const uid = useId().replace(/:/g, "");
    const grainId = `exp-grain-${uid}`;

    const years = Array.from(
        { length: role.end - role.start + 1 },
        (_, idx) => role.start + idx
    );
    const durationYears = role.end - role.start;
    const isPresent = role.end >= new Date().getFullYear();

    const [activeIndex, setActiveIndex] = useState(reducedMotion ? years.length - 1 : 0);

    const { scrollYProgress: parallaxProgress } = useScroll({
        target: roleRef,
        offset: ["start end", "end start"],
    });
    const paperY = useTransform(parallaxProgress, [0, 1], [16, -16]);

    const { scrollYProgress: journeyRaw } = useScroll({
        target: roleRef,
        offset: ["start 78%", "end 62%"],
    });
    const journeySpring = useSpring(journeyRaw, { stiffness: 80, damping: 20 });
    const progressWidth = useTransform(journeySpring, [0, 1], ["0%", "100%"]);
    const markerLeft = useTransform(journeySpring, [0, 1], ["0%", "100%"]);

    useMotionValueEvent(journeySpring, "change", (latest) => {
        if (reducedMotion || years.length <= 1) return;
        const clamped = Math.max(0, Math.min(1, latest));
        const idx = Math.floor(clamped * (years.length - 1) + 0.04);
        setActiveIndex((prev) => (prev === idx ? prev : idx));
    });

    const effectiveActiveIndex = reducedMotion ? years.length - 1 : activeIndex;

    const ledgerRows = [
        {
            jp: "役職",
            en: "POSITION",
            content: (
                <span className="font-['Tsushima','Zen_Kaku_Gothic_New',sans-serif] text-[clamp(26px,3vw,40px)] font-bold leading-tight tracking-[0.02em] text-[#1E1E1E]">
                    {role.position}
                </span>
            ),
        },
        {
            jp: "会社",
            en: "COMPANY",
            content: (
                <span className="font-['Shippori_Mincho',serif] text-[22px] font-semibold leading-snug text-[#1E1E1E]">
                    {role.company}
                </span>
            ),
        },
        {
            jp: "所在地",
            en: "LOCATION",
            content: (
                <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[17px] text-[#4A4A4C]">
                    {role.location}
                </span>
            ),
        },
        {
            jp: "公式",
            en: "WEBSITE",
            content: (
                <a
                    href={role.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Technogenesis website, opens in a new tab"
                    className={`group/link relative inline-flex items-center gap-1.5 pb-0.5 font-['Zen_Kaku_Gothic_New',sans-serif] text-[17px] text-[#E8101A] transition-colors duration-200 hover:text-[#B80F14] ${FOCUS_RING}`}
                >
                    <span>{role.website}</span>
                    <span
                        aria-hidden="true"
                        className="inline-block text-sm transition-transform duration-200 ease-out group-hover/link:-translate-y-[3px] group-hover/link:translate-x-[3px]"
                    >
                        ↗
                    </span>
                    <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E8101A] transition-transform duration-300 ease-out group-hover/link:scale-x-100"
                    />
                </a>
            ),
        },
    ];

    return (
        <div ref={roleRef} className="w-full">
            {/* Hanging scroll */}
            <div className="relative">
                {/* Top rod (static, no parallax) */}
                <ScrollRod isTop />

                {/* Clip viewport between the rods so paper parallax never leaves a gap */}
                <div className="relative z-10 -my-1 overflow-hidden">
                    <motion.div
                        style={{ y: reducedMotion ? 0 : paperY }}
                        className="relative will-change-transform"
                    >
                        {/* Unrolling paper */}
                        <motion.div
                            initial={
                                reducedMotion ? false : { clipPath: "inset(0 100% 0 0)" }
                            }
                            animate={
                                reducedMotion || scrollInView
                                    ? { clipPath: "inset(0 0% 0 0)" }
                                    : { clipPath: "inset(0 100% 0 0)" }
                            }
                            transition={
                                reducedMotion
                                    ? { duration: 0 }
                                    : { duration: 1.4, ease: [0.65, 0, 0.35, 1] }
                            }
                            className="relative bg-[#EFE9DB] px-6 py-10 md:px-12 md:py-12 lg:min-h-[440px] lg:px-[64px] lg:py-[56px]"
                        >
                            {/* Faint static SVG paper grain */}
                            <svg
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]"
                                style={{ mixBlendMode: "multiply" }}
                            >
                                <filter id={grainId}>
                                    <feTurbulence
                                        type="fractalNoise"
                                        baseFrequency="0.8"
                                        numOctaves={2}
                                        stitchTiles="stitch"
                                    />
                                </filter>
                                <rect width="100%" height="100%" filter={`url(#${grainId})`} />
                            </svg>

                            {/* Inner double-line frame */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 border border-[#1E1E1E]/60"
                            >
                                <div className="absolute inset-[8px] border border-[#1E1E1E]/20" />
                            </div>

                            {/* 12-column scroll layout: 3 zones aligned on same top line */}
                            <div className="relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
                                {/* ZONE 1, left (4/12): THE YEARS */}
                                <div className="relative lg:col-span-4">
                                    {/* Faint huge background kanji 勤 */}
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute -left-2 -top-4 select-none font-['Shippori_Mincho',serif] text-[180px] font-bold leading-none text-[#1E1E1E]/[0.05] lg:text-[260px]"
                                    >
                                        勤
                                    </span>

                                    <div className="relative z-10">
                                        <div className="flex items-center gap-3">
                                            <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.28em] text-[#E8101A]">
                                                SERVICE RECORD
                                            </span>
                                            <span className="font-['Shippori_Mincho',serif] text-[13px] text-[#4A4A4C]">
                                                勤務記録
                                            </span>
                                        </div>

                                        <div className="mt-6 flex flex-col items-start">
                                            <span className="font-['Shippori_Mincho',serif] text-[clamp(64px,8vw,120px)] font-bold leading-[0.95] text-[#1E1E1E]">
                                                {role.start}
                                            </span>

                                            <div className="my-3 flex items-center gap-4 pl-5">
                                                <svg
                                                    aria-hidden="true"
                                                    width="12"
                                                    height="64"
                                                    viewBox="0 0 12 64"
                                                    fill="none"
                                                    className="overflow-visible"
                                                >
                                                    <motion.path
                                                        d="M 6 2 Q 8 18 5 32 T 6 62"
                                                        stroke="#E8101A"
                                                        strokeWidth="3"
                                                        strokeLinecap="round"
                                                        fill="none"
                                                        initial={
                                                            reducedMotion
                                                                ? false
                                                                : { pathLength: 0 }
                                                        }
                                                        animate={
                                                            reducedMotion || scrollInView
                                                                ? { pathLength: 1 }
                                                                : { pathLength: 0 }
                                                        }
                                                        transition={
                                                            reducedMotion
                                                                ? { duration: 0 }
                                                                : {
                                                                    duration: 1.2,
                                                                    delay: 1.2,
                                                                    ease: "easeOut",
                                                                }
                                                        }
                                                    />
                                                </svg>

                                                <motion.span
                                                    initial={
                                                        reducedMotion ? false : { opacity: 0 }
                                                    }
                                                    animate={
                                                        reducedMotion || scrollInView
                                                            ? { opacity: 1 }
                                                            : { opacity: 0 }
                                                    }
                                                    transition={
                                                        reducedMotion
                                                            ? { duration: 0 }
                                                            : {
                                                                duration: 0.7,
                                                                delay: 1.5,
                                                                ease: "easeOut",
                                                            }
                                                    }
                                                    className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.25em] text-[#4A4A4C]"
                                                >
                                                    {durationYears}{" "}
                                                    {durationYears === 1 ? "YEAR" : "YEARS"}
                                                </motion.span>
                                            </div>

                                            <span className="font-['Shippori_Mincho',serif] text-[clamp(64px,8vw,120px)] font-bold leading-[0.95] text-[#1E1E1E]">
                                                {role.end}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* ZONE 2, center (5/12): THE LEDGER */}
                                <dl className="divide-y divide-[#1E1E1E]/15 border-y border-[#1E1E1E]/15 lg:col-span-5">
                                    {ledgerRows.map((row, idx) => (
                                        <div
                                            key={row.en}
                                            className="group relative py-5 pl-3 transition-colors duration-200"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-y-3 left-0 w-[2px] origin-top scale-y-0 bg-[#E8101A] transition-transform duration-300 ease-out group-hover:scale-y-100"
                                            />
                                            <motion.div
                                                whileHover={reducedMotion ? undefined : { x: 8 }}
                                                transition={{ duration: 0.25, ease: "easeOut" }}
                                                className="grid grid-cols-1 gap-2 sm:grid-cols-[110px_1fr] sm:items-baseline sm:gap-5"
                                            >
                                                <dt className="flex flex-col">
                                                    <span className="font-['Shippori_Mincho',serif] text-sm font-semibold text-[#4A4A4C]">
                                                        {row.jp}
                                                    </span>
                                                    <span className="mt-0.5 font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.25em] text-[#E8101A]">
                                                        {row.en}
                                                    </span>
                                                </dt>
                                                <dd className="min-w-0">
                                                    <MaskValue
                                                        delay={0.9 + idx * 0.14}
                                                        inView={scrollInView}
                                                        reducedMotion={reducedMotion}
                                                    >
                                                        {row.content}
                                                    </MaskValue>
                                                </dd>
                                            </motion.div>
                                        </div>
                                    ))}
                                </dl>

                                {/* ZONE 3, right (3/12): THE SEAL & INSCRIPTION */}
                                <div className="flex items-start justify-start gap-6 lg:col-span-3 lg:justify-end">
                                    {/* Hanko seal */}
                                    <motion.div
                                        aria-hidden="true"
                                        initial={
                                            reducedMotion
                                                ? false
                                                : { scale: 1.8, opacity: 0, rotate: -4, x: 0 }
                                        }
                                        animate={
                                            reducedMotion
                                                ? { scale: 1, opacity: 0.95, rotate: -4, x: 0 }
                                                : scrollInView
                                                    ? {
                                                        scale: 1,
                                                        opacity: 0.95,
                                                        rotate: -4,
                                                        x: [0, 0, -2, 2, 0],
                                                    }
                                                    : { scale: 1.8, opacity: 0, rotate: -4, x: 0 }
                                        }
                                        transition={
                                            reducedMotion
                                                ? { duration: 0 }
                                                : {
                                                    scale: {
                                                        duration: 0.5,
                                                        delay: 2.1,
                                                        ease: "backIn",
                                                    },
                                                    opacity: {
                                                        duration: 0.5,
                                                        delay: 2.1,
                                                        ease: "backIn",
                                                    },
                                                    x: {
                                                        duration: 0.2,
                                                        delay: 2.6,
                                                        times: [0, 0.01, 0.35, 0.7, 1],
                                                        ease: "easeInOut",
                                                    },
                                                }
                                        }
                                        className="relative flex h-[120px] w-[120px] shrink-0 select-none flex-col items-center justify-center bg-[#E8101A] text-white will-change-transform"
                                    >
                                        <span className="pointer-events-none absolute inset-[6px] border border-[#F7F2E8]/50" />
                                        <span className="font-['Shippori_Mincho',serif] text-[64px] font-bold leading-none">
                                            勤
                                        </span>
                                        <span className="mt-1 font-['Zen_Kaku_Gothic_New',sans-serif] text-[8px] font-medium uppercase tracking-[0.2em] text-white">
                                            TECHNOGENESIS
                                        </span>
                                    </motion.div>

                                    {/* Vertical Japanese inscription */}
                                    <motion.p
                                        initial={reducedMotion ? false : { opacity: 0 }}
                                        animate={
                                            reducedMotion || scrollInView
                                                ? { opacity: 1 }
                                                : { opacity: 0 }
                                        }
                                        transition={
                                            reducedMotion
                                                ? { duration: 0 }
                                                : { duration: 0.6, delay: 2.1, ease: "easeOut" }
                                        }
                                        className="select-none font-['Shippori_Mincho',serif] text-xl font-semibold tracking-[0.3em] text-[#1E1E1E]/70 [writing-mode:vertical-rl]"
                                    >
                                        MERNスタック開発者
                                    </motion.p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Travelling vertical roller matching left-to-right clip reveal */}
                        {!reducedMotion && (
                            <motion.div
                                aria-hidden="true"
                                initial={{ x: "-100%", opacity: 1 }}
                                animate={
                                    scrollInView
                                        ? { x: "0%", opacity: [1, 1, 0] }
                                        : { x: "-100%", opacity: 1 }
                                }
                                transition={{
                                    x: { duration: 1.4, ease: [0.65, 0, 0.35, 1] },
                                    opacity: {
                                        duration: 1.45,
                                        times: [0, 0.92, 1],
                                        ease: "easeOut",
                                    },
                                }}
                                className="pointer-events-none absolute inset-0 z-20 will-change-transform"
                            >
                                <div
                                    className="absolute inset-y-0 right-0 w-[14px] translate-x-1/2"
                                    style={{
                                        background:
                                            "linear-gradient(to right, #1E1E1E 0%, #4A4A4C 45%, #1E1E1E 100%)",
                                    }}
                                />
                            </motion.div>
                        )}
                    </motion.div>
                </div>

                {/* Bottom rod (static, no parallax) */}
                <ScrollRod />
            </div>

            {/* THE JOURNEY PATH */}
            <div className="mt-[56px] px-4 sm:px-10">
                <div className="relative pt-8">
                    {/* Horizontal path track (1px charcoal at 30%) */}
                    <div className="relative h-px w-full bg-[#1E1E1E]/30">
                        {/* Crimson progress line (2px) */}
                        <motion.div
                            aria-hidden="true"
                            style={{
                                width: reducedMotion ? "100%" : progressWidth,
                                top: "-0.5px",
                            }}
                            className="absolute left-0 h-[2px] bg-[#E8101A]"
                        />

                        {/* Kasa marker riding on top of progress line end */}
                        <motion.div
                            style={{ left: reducedMotion ? "100%" : markerLeft }}
                            className="pointer-events-none absolute -top-[22px] z-20 -translate-x-1/2"
                        >
                            <KasaMarker reducedMotion={reducedMotion} />
                        </motion.div>

                        {/* Year stations */}
                        {years.map((year, idx) => {
                            const pct =
                                years.length > 1 ? (idx / (years.length - 1)) * 100 : 0;
                            const isPassed = idx <= effectiveActiveIndex;
                            const isLast = idx === years.length - 1;
                            const milestoneNote =
                                isLast && isPresent
                                    ? "PRESENT"
                                    : role.milestones?.[year];

                            return (
                                <div
                                    key={year}
                                    style={{ left: `${pct}%` }}
                                    className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
                                >
                                    <motion.div
                                        animate={
                                            !reducedMotion && isPassed
                                                ? { scale: [1, 1.25, 1] }
                                                : { scale: 1 }
                                        }
                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                        className="-mt-[11px] bg-[#F7F2E8] px-1"
                                    >
                                        <ToriiIcon active={isPassed} />
                                    </motion.div>

                                    <div className="mt-2.5 flex flex-col items-center text-center">
                                        <span
                                            className={`font-['Shippori_Mincho',serif] text-lg font-bold leading-none transition-colors duration-300 ${isPassed
                                                ? "text-[#E8101A]"
                                                : "text-[#1E1E1E]"
                                                }`}
                                        >
                                            {year}
                                        </span>

                                        {milestoneNote && (
                                            <span className="mt-1.5 whitespace-nowrap font-['Zen_Kaku_Gothic_New',sans-serif] text-[10px] uppercase tracking-[0.15em] text-[#4A4A4C] sm:text-xs">
                                                {milestoneNote}
                                            </span>
                                        )}

                                        {/* Pulsing red dot when marker reaches last station */}
                                        {isLast && isPassed && (
                                            <motion.span
                                                aria-hidden="true"
                                                animate={
                                                    reducedMotion
                                                        ? undefined
                                                        : {
                                                            scale: [1, 1.6, 1],
                                                            opacity: [1, 0.3, 1],
                                                        }
                                                }
                                                transition={
                                                    reducedMotion
                                                        ? { duration: 0 }
                                                        : {
                                                            duration: 2,
                                                            repeat: Infinity,
                                                            ease: "easeInOut",
                                                        }
                                                }
                                                className="mt-2 inline-block h-2 w-2 rounded-full bg-[#E8101A]"
                                            />
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Spacer for station labels positioned below the path */}
                    <div className="h-16" aria-hidden="true" />
                </div>
            </div>
        </div>
    );
}

export default function Experience() {
    const prefersReducedMotion = Boolean(useReducedMotion());

    return (
        <section className="overflow-x-clip bg-[#F7F2E8] pb-[120px] pt-6">
            <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-20 px-6 sm:px-10 lg:px-16 xl:px-20">
                {EXPERIENCE.map((role) => (
                    <ExperienceScroll
                        key={`${role.company}-${role.start}`}
                        role={role}
                        reducedMotion={prefersReducedMotion}
                    />
                ))}
            </div>
        </section>
    );
}
