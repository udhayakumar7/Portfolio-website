import { useEffect, useRef, useState } from "react";
import {
    animate,
    motion,
    useAnimationFrame,
    useInView,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useTransform,
} from "motion/react";

// Placeholder copy & numbers — replace with your real projects, metrics and stack details.
const PRINCIPLES = [
    {
        num: "01",
        title: "Architect before I code",
        desc: "Data model, API contract and failure modes first, so the build stays simple.",
        outcome: "Fewer rewrites",
    },
    {
        num: "02",
        title: "Ship in small, safe steps",
        desc: "Feature branches, code review, CI checks and staged releases, so every deploy is boring.",
        outcome: "Releases without drama",
    },
    {
        num: "03",
        title: "Own it after launch",
        desc: "Monitoring, performance budgets and clear documentation, so the team can move without me.",
        outcome: "Handover in days, not weeks",
    },
];

// Placeholder metrics — replace with real numbers from your production work.
const IMPACT = [
    {
        value: 4,
        suffix: "+",
        label: "YEARS IN PRODUCTION",
        note: "Building and running real MERN apps.",
    },
    {
        value: 15,
        suffix: "+",
        label: "PROJECTS DELIVERED",
        note: "From first sketch to live deployment.",
    },
    {
        value: 95,
        suffix: "+",
        label: "LIGHTHOUSE SCORE",
        note: "Performance treated as a feature.",
    },
    {
        value: 40,
        suffix: "%",
        label: "FASTER API RESPONSES",
        note: "After query and index optimisation.",
    },
];

const IMPACT_NOTE = "Real numbers from real projects.";

const STACK = [
    {
        layer: "Frontend",
        kanji: "面",
        primary: ["React", "Next.js", "Tailwind CSS", "Motion", "GSAP"],
        secondary: ["TypeScript", "Redux", "Vite"],
    },
    {
        layer: "Backend",
        kanji: "裏",
        primary: ["Node.js", "Express", "REST"],
        secondary: ["GraphQL", "JWT", "WebSockets"],
    },
    {
        layer: "Data",
        kanji: "蔵",
        primary: ["MongoDB"],
        secondary: ["Mongoose", "Redis", "PostgreSQL"],
    },
    {
        layer: "Delivery",
        kanji: "道",
        primary: ["Git", "GitHub Actions", "Docker"],
        secondary: ["Nginx", "AWS", "Vercel"],
    },
];

const AVAILABILITY = {
    text: "Open to full-time roles and select freelance projects.",
    ctaLabel: "See my experience",
    ctaHref: "#experience",
};

const VIEWPORT = { once: true, margin: "-12%" };

const FOCUS_RING =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1E1E]";

function Hairline({ reducedMotion, className = "" }) {
    return (
        <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={VIEWPORT}
            transition={reducedMotion ? { duration: 0 } : { duration: 1, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
            className={`h-px w-full bg-[#1E1E1E]/15 ${className}`}
        />
    );
}

function ImpactCounter({ value, suffix, label, note, inView, reducedMotion }) {
    const [display, setDisplay] = useState(reducedMotion ? value : 0);

    useEffect(() => {
        if (reducedMotion || !inView) return;

        const controls = animate(0, value, {
            duration: 1.8,
            ease: "easeOut",
            onUpdate: (latest) => setDisplay(Math.round(latest)),
        });

        return () => controls.stop();
    }, [inView, reducedMotion, value]);

    return (
        <div className="flex flex-col">
            <span
                className="font-['Shippori_Mincho',serif] font-bold leading-none text-[#1E1E1E] transition-colors duration-250 group-hover:text-[#E8101A]"
                style={{ fontSize: "clamp(44px, 5vw, 64px)" }}
            >
                {reducedMotion ? value : display}
                <span className="text-[0.55em] text-[#E8101A]">{suffix}</span>
            </span>
            <span className="mt-4 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.2em] text-[#1E1E1E]">
                {label}
            </span>
            <p className="mt-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-sm leading-relaxed text-[#4A4A4C]">
                {note}
            </p>
        </div>
    );
}

function MaskLine({ children, delay = 0, reducedMotion, className = "" }) {
    return (
        <span className={`block overflow-hidden pb-1 -mb-1 ${className}`}>
            <motion.span
                className="block"
                initial={reducedMotion ? false : { y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={VIEWPORT}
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

function StackSeparator({ kanji, layer }) {
    return (
        <span aria-hidden="true" className="mx-6 inline-flex items-center gap-3 align-middle">
            <svg
                width="12"
                height="12"
                viewBox="0 0 16 16"
                fill="none"
                className="inline-block shrink-0 text-[#E8101A]"
            >
                <path d="M8 1L10 6L15 8L10 10L8 15L6 10L1 8L6 6L8 1Z" fill="currentColor" />
            </svg>
            <span className="inline-flex items-center gap-1.5 border border-[#1E1E1E]/15 bg-[#EFE9DB]/80 px-2.5 py-1">
                <span className="font-['Shippori_Mincho',serif] text-xs font-bold text-[#E8101A]">
                    {kanji}
                </span>
                <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4A4C]">
                    {layer}
                </span>
            </span>
        </span>
    );
}

function AllStackStream() {
    return (
        <span className="inline-flex items-center whitespace-nowrap">
            {STACK.map((row) => (
                <span key={row.layer} className="inline-flex items-center">
                    <StackSeparator kanji={row.kanji} layer={row.layer} />
                    {row.primary.map((tool, ti) => (
                        <span key={tool} className="inline-flex items-center">
                            {ti > 0 && (
                                <span aria-hidden="true" className="mx-3 text-[#E8101A]">
                                    ·
                                </span>
                            )}
                            <span className="text-[#1E1E1E]">{tool}</span>
                        </span>
                    ))}
                    {row.secondary.map((tool) => (
                        <span key={tool} className="inline-flex items-center">
                            <span aria-hidden="true" className="mx-3 text-[#E8101A]">
                                ·
                            </span>
                            <span className="text-[#4A4A4C]">{tool}</span>
                        </span>
                    ))}
                </span>
            ))}
        </span>
    );
}

function StackMarquee({ reducedMotion }) {
    const [hovered, setHovered] = useState(false);
    const xPct = useMotionValue(0);
    const speedRef = useRef(1);
    const basePctPerSec = 50 / 38; // calm ~38s per full cycle across all layers

    useAnimationFrame((_, delta) => {
        if (reducedMotion) return;
        const target = hovered ? 0.12 : 1;
        speedRef.current += (target - speedRef.current) * 0.08;
        const clampedDelta = Math.min(delta, 50);
        const step = -basePctPerSec * (clampedDelta / 1000) * speedRef.current;
        let next = xPct.get() + step;
        if (next <= -50) next += 50;
        xPct.set(next);
    });

    const x = useTransform(xPct, (v) => `${v}%`);

    if (reducedMotion) {
        return (
            <dl className="mt-6 divide-y divide-[#1E1E1E]/15 border-y border-[#1E1E1E]/15">
                {STACK.map((row) => (
                    <div
                        key={row.layer}
                        className="grid grid-cols-1 gap-2 py-5 lg:grid-cols-12 lg:items-baseline lg:gap-12"
                    >
                        <dt className="flex items-center justify-between lg:col-span-3">
                            <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.25em] text-[#E8101A]">
                                {row.layer}
                            </span>
                            <span
                                aria-hidden="true"
                                className="font-['Shippori_Mincho',serif] text-lg text-[#4A4A4C]"
                            >
                                {row.kanji}
                            </span>
                        </dt>
                        <dd
                            className="font-['Shippori_Mincho',serif] font-semibold leading-snug lg:col-span-9"
                            style={{ fontSize: "clamp(20px, 2.2vw, 28px)" }}
                        >
                            {row.primary.map((tool, ti) => (
                                <span key={tool}>
                                    {ti > 0 && (
                                        <span aria-hidden="true" className="mx-2 text-[#E8101A]">
                                            ·
                                        </span>
                                    )}
                                    <span className="text-[#1E1E1E]">{tool}</span>
                                </span>
                            ))}
                            {row.secondary.map((tool) => (
                                <span key={tool}>
                                    <span aria-hidden="true" className="mx-2 text-[#E8101A]">
                                        ·
                                    </span>
                                    <span className="text-[#4A4A4C]">{tool}</span>
                                </span>
                            ))}
                        </dd>
                    </div>
                ))}
            </dl>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.7, ease: "easeOut" }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="mt-6 border-y border-[#1E1E1E]/15 py-7 transition-colors duration-250 hover:bg-[#EFE9DB]/60"
        >
            <div
                className="overflow-hidden"
                style={{
                    maskImage:
                        "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
                    WebkitMaskImage:
                        "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
                }}
            >
                <motion.div
                    style={{ x, fontSize: "clamp(22px, 2.5vw, 30px)" }}
                    className="flex w-max font-['Shippori_Mincho',serif] font-semibold leading-snug will-change-transform"
                >
                    <div className="flex shrink-0 items-center">
                        <AllStackStream />
                    </div>
                    <div aria-hidden="true" className="flex shrink-0 items-center">
                        <AllStackStream />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

export default function About() {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const sectionRef = useRef(null);
    const impactRef = useRef(null);

    const impactInView = useInView(impactRef, { once: true, margin: "-12%" });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });
    const ensoRotate = useTransform(scrollYProgress, [0, 1], [0, 35]);

    return (
        <section
            ref={sectionRef}
            className="overflow-x-clip bg-[#F7F2E8] pb-[110px] pt-6"
        >
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
                {/* ROW 1: 12-column grid (left 3/12 ink seal, right 9/12 editorial copy) */}
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
                    {/* LEFT: Enso ink seal block */}
                    <div className="flex flex-col items-center lg:col-span-3">
                        <div className="relative flex h-[150px] w-[150px] items-center justify-center lg:h-[200px] lg:w-[200px]">
                            <motion.svg
                                aria-hidden="true"
                                viewBox="0 0 200 200"
                                style={{ rotate: prefersReducedMotion ? 0 : ensoRotate }}
                                className="h-full w-full will-change-transform"
                            >
                                <motion.path
                                    d="M 172.3 70.8 A 78 78 0 1 1 136.6 31.1"
                                    fill="none"
                                    stroke="#1E1E1E"
                                    strokeWidth="6"
                                    strokeLinecap="round"
                                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                                    whileInView={{ pathLength: 1 }}
                                    viewport={VIEWPORT}
                                    transition={
                                        prefersReducedMotion
                                            ? { duration: 0 }
                                            : { duration: 1.4, ease: [0.65, 0, 0.35, 1] }
                                    }
                                />
                                <motion.path
                                    d="M 172.4 73.5 A 76 76 0 1 1 137.7 34.9"
                                    fill="none"
                                    stroke="#1E1E1E"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    opacity="0.45"
                                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                                    whileInView={{ pathLength: 1 }}
                                    viewport={VIEWPORT}
                                    transition={
                                        prefersReducedMotion
                                            ? { duration: 0 }
                                            : { duration: 1.4, delay: 0.1, ease: [0.65, 0, 0.35, 1] }
                                    }
                                />
                            </motion.svg>

                            <motion.span
                                aria-hidden="true"
                                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={VIEWPORT}
                                transition={
                                    prefersReducedMotion
                                        ? { duration: 0 }
                                        : { duration: 0.8, delay: 0.9, ease: "easeOut" }
                                }
                                className="pointer-events-none absolute select-none font-['Shippori_Mincho',serif] text-[72px] font-bold leading-none text-[#1E1E1E] lg:text-[96px]"
                            >
                                侍
                            </motion.span>
                        </div>

                        {/* Small red hanko seal */}
                        <motion.div
                            aria-hidden="true"
                            initial={
                                prefersReducedMotion
                                    ? false
                                    : { scale: 1.7, opacity: 0, rotate: -5 }
                            }
                            whileInView={{ scale: 1, opacity: 0.95, rotate: -5 }}
                            viewport={VIEWPORT}
                            transition={
                                prefersReducedMotion
                                    ? { duration: 0 }
                                    : { duration: 0.45, delay: 1.4, ease: "backIn" }
                            }
                            className="mt-4 grid h-10 w-10 select-none place-items-center bg-[#E8101A] font-['Shippori_Mincho',serif] text-lg font-bold text-white"
                        >
                            匠
                        </motion.div>
                    </div>

                    {/* RIGHT: Editorial text column */}
                    <div className="text-left lg:col-span-9">
                        {/* Label with inline growing crimson line */}
                        <div className="flex items-center gap-4">
                            <motion.span
                                aria-hidden="true"
                                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={VIEWPORT}
                                transition={
                                    prefersReducedMotion
                                        ? { duration: 0 }
                                        : { duration: 0.7, delay: 0.3, ease: "easeOut" }
                                }
                                style={{ transformOrigin: "left" }}
                                className="inline-block h-[2px] w-10 shrink-0 bg-[#E8101A]"
                            />
                            <MaskLine delay={0.3} reducedMotion={prefersReducedMotion}>
                                <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.3em] text-[#E8101A]">
                                    THE WAY OF THE DEVELOPER
                                </span>
                            </MaskLine>
                        </div>

                        {/* Two-line heading on md+ */}
                        <h3
                            className="mt-5 font-['Tsushima','Zen_Kaku_Gothic_New',sans-serif] font-bold leading-[1.18] tracking-[0.02em] text-[#1E1E1E]"
                            style={{ fontSize: "clamp(28px, 3.6vw, 46px)" }}
                        >
                            <MaskLine
                                delay={0.42}
                                reducedMotion={prefersReducedMotion}
                                className="md:whitespace-nowrap"
                            >
                                Code with the <span className="text-[#E8101A]">discipline</span>
                            </MaskLine>
                            <MaskLine
                                delay={0.54}
                                reducedMotion={prefersReducedMotion}
                                className="md:whitespace-nowrap"
                            >
                                of a swordsman.
                            </MaskLine>
                        </h3>

                        {/* Short paragraph */}
                        <div className="mt-5 max-w-[34rem] font-['Zen_Kaku_Gothic_New',sans-serif] text-[17px] leading-[1.8] text-[#4A4A4C]">
                            <MaskLine delay={0.66} reducedMotion={prefersReducedMotion}>
                                I&apos;m Kumar, a MERN stack developer from India. I build fast, clean web apps, sharpened by years of practice and finished with care.
                            </MaskLine>
                        </div>

                        {/* Buttons row */}
                        <div className="mt-7 flex flex-wrap items-center gap-7">
                            <motion.a
                                href="#contact"
                                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                                className={`inline-flex items-center justify-center rounded-[2px] bg-[#E8101A] px-7 py-3 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.22em] text-white transition-colors duration-200 hover:bg-[#B80F14] ${FOCUS_RING}`}
                            >
                                Let&apos;s talk
                            </motion.a>

                            <motion.a
                                href="/assets/Kumar_Software_Engineer_4yrs.pdf"
                                download="Kumar_Software_Engineer_4yrs.pdf"
                                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                                className={`group relative pb-1 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.22em] text-[#1E1E1E] ${FOCUS_RING}`}
                            >
                                <span>Resume</span>
                                <span
                                    aria-hidden="true"
                                    className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E8101A] transition-transform duration-300 ease-out group-hover:scale-x-100"
                                />
                            </motion.a>
                        </div>
                    </div>
                </div>

                {/* BLOCK A: HOW I WORK */}
                <div className="mt-24">
                    <Hairline reducedMotion={prefersReducedMotion} />

                    <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
                        {/* Left (sticky on lg+) */}
                        <div className="lg:sticky lg:top-[120px] lg:col-span-4">
                            <div className="flex items-center gap-4">
                                <span
                                    aria-hidden="true"
                                    className="inline-block h-[2px] w-10 shrink-0 bg-[#E8101A]"
                                />
                                <span className="font-['Tsushima','Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.3em] text-[#E8101A]">
                                    HOW I WORK
                                </span>
                            </div>

                            <h3
                                className="mt-4 font-['Tsushima','Zen_Kaku_Gothic_New',sans-serif] font-bold leading-[1.18] tracking-[0.02em] text-[#1E1E1E]"
                                style={{ fontSize: "clamp(26px, 3vw, 38px)" }}
                            >
                                <span className="block">Built to last,</span>
                                <span className="block">shipped to ship.</span>
                            </h3>

                            <p className="mt-4 max-w-[26rem] font-['Zen_Kaku_Gothic_New',sans-serif] text-[15px] leading-relaxed text-[#4A4A4C]">
                                Good software is decisions, not just code. These are the ones I make every time.
                            </p>

                            <span
                                aria-hidden="true"
                                className="mt-8 hidden select-none font-['Shippori_Mincho',serif] text-[140px] font-bold leading-none text-[#1E1E1E]/[0.06] [writing-mode:vertical-rl] lg:block"
                            >
                                道
                            </span>
                        </div>

                        {/* Right: 3 numbered rows */}
                        <div className="divide-y divide-[#1E1E1E]/15 border-y border-[#1E1E1E]/15 lg:col-span-8">
                            {PRINCIPLES.map((item, i) => (
                                <motion.div
                                    key={item.num}
                                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={VIEWPORT}
                                    transition={
                                        prefersReducedMotion
                                            ? { duration: 0 }
                                            : { duration: 0.7, delay: i * 0.14, ease: "easeOut" }
                                    }
                                    className="group relative py-8 pl-4"
                                >
                                    {/* Left-edge crimson line on hover */}
                                    <span
                                        aria-hidden="true"
                                        className="absolute inset-y-4 left-0 w-[2px] origin-top scale-y-0 bg-[#E8101A] transition-transform duration-300 ease-out group-hover:scale-y-100"
                                    />

                                    <motion.div
                                        whileHover={prefersReducedMotion ? undefined : { x: 10 }}
                                        transition={{ duration: 0.3, ease: "easeOut" }}
                                        className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-4 sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-x-7"
                                    >
                                        <span className="pt-1 font-['Shippori_Mincho',serif] text-[22px] font-bold leading-none text-[#4A4A4C] transition-colors duration-250 group-hover:text-[#E8101A]">
                                            {item.num}
                                        </span>

                                        <div>
                                            <h4 className="font-['Shippori_Mincho',serif] text-2xl font-bold leading-snug text-[#1E1E1E]">
                                                {item.title}
                                            </h4>
                                            <p className="mt-2 max-w-[34rem] font-['Zen_Kaku_Gothic_New',sans-serif] text-[15px] leading-relaxed text-[#4A4A4C]">
                                                {item.desc}
                                            </p>
                                            {/* Result on mobile (< 640px) */}
                                            <div className="mt-3 sm:hidden">
                                                <span className="block font-['Zen_Kaku_Gothic_New',sans-serif] text-[10px] font-medium uppercase tracking-[0.22em] text-[#E8101A]">
                                                    OUTCOME
                                                </span>
                                                <span className="mt-0.5 block font-['Zen_Kaku_Gothic_New',sans-serif] text-sm text-[#4A4A4C]">
                                                    {item.outcome}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Result right-aligned on >= 640px */}
                                        <div className="hidden text-right sm:block sm:max-w-[170px]">
                                            <span className="block font-['Zen_Kaku_Gothic_New',sans-serif] text-[10px] font-medium uppercase tracking-[0.22em] text-[#E8101A]">
                                                OUTCOME
                                            </span>
                                            <span className="mt-1 block font-['Zen_Kaku_Gothic_New',sans-serif] text-sm text-[#4A4A4C]">
                                                {item.outcome}
                                            </span>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* BLOCK B: SELECTED IMPACT */}
                <div className="mt-24">
                    <Hairline reducedMotion={prefersReducedMotion} />

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <span
                                aria-hidden="true"
                                className="inline-block h-[2px] w-10 shrink-0 bg-[#E8101A]"
                            />
                            <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.3em] text-[#E8101A]">
                                SELECTED IMPACT
                            </span>
                        </div>

                        <p className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[13px] text-[#4A4A4C]">
                            {IMPACT_NOTE}
                        </p>
                    </div>

                    <div
                        ref={impactRef}
                        className="mt-8 grid grid-cols-2 border-y border-[#1E1E1E]/15 lg:grid-cols-4"
                    >
                        {IMPACT.map((item, i) => (
                            <div
                                key={item.label}
                                className={`group relative px-5 py-7 text-left sm:px-7 sm:py-8 ${i % 2 === 1 ? "border-l border-[#1E1E1E]/15" : ""
                                    } ${i >= 2 ? "border-t border-[#1E1E1E]/15 lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:border-[#1E1E1E]/15" : ""
                                    }`}
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#E8101A] transition-transform duration-300 ease-out group-hover:scale-x-100"
                                />
                                <ImpactCounter
                                    value={item.value}
                                    suffix={item.suffix}
                                    label={item.label}
                                    note={item.note}
                                    inView={impactInView}
                                    reducedMotion={prefersReducedMotion}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* BLOCK C: STACK BY LAYER */}
                <div className="mt-24">
                    <Hairline reducedMotion={prefersReducedMotion} />

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <span
                                aria-hidden="true"
                                className="inline-block h-[2px] w-10 shrink-0 bg-[#E8101A]"
                            />
                            <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.3em] text-[#E8101A]">
                                STACK BY LAYER
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.18em] text-[#4A4A4C]">
                            {STACK.map((row, i) => (
                                <span key={row.layer} className="inline-flex items-center gap-1.5">
                                    {i > 0 && (
                                        <span aria-hidden="true" className="mr-2.5 text-[#E8101A]">
                                            ·
                                        </span>
                                    )}
                                    <span>{row.layer}</span>
                                    <span
                                        aria-hidden="true"
                                        className="font-['Shippori_Mincho',serif] text-sm text-[#1E1E1E]"
                                    >
                                        {row.kanji}
                                    </span>
                                </span>
                            ))}
                        </div>
                    </div>

                    <StackMarquee reducedMotion={prefersReducedMotion} />
                </div>

                {/* BLOCK D: AVAILABILITY STRIP */}
                <div className="mt-[72px] flex flex-wrap items-center justify-between gap-6 border-t border-[#1E1E1E]/15 py-7">
                    <div className="flex items-center gap-3.5">
                        <motion.span
                            aria-hidden="true"
                            animate={
                                prefersReducedMotion
                                    ? undefined
                                    : { scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }
                            }
                            transition={
                                prefersReducedMotion
                                    ? { duration: 0 }
                                    : { duration: 2, repeat: Infinity, ease: "easeInOut" }
                            }
                            className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#E8101A]"
                        />
                        <p className="font-['Zen_Kaku_Gothic_New',sans-serif] text-base text-[#1E1E1E]">
                            {AVAILABILITY.text}
                        </p>
                    </div>

                    <a
                        href={AVAILABILITY.ctaHref}
                        className={`group relative inline-flex items-center gap-2 pb-1 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.22em] text-[#1E1E1E] transition-colors duration-200 hover:text-[#E8101A] ${FOCUS_RING}`}
                    >
                        <span>{AVAILABILITY.ctaLabel}</span>
                        <span
                            aria-hidden="true"
                            className="inline-block transition-transform duration-250 ease-out group-hover:translate-y-1"
                        >
                            ↓
                        </span>
                        <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E8101A] transition-transform duration-300 ease-out group-hover:scale-x-100"
                        />
                    </a>
                </div>
            </div>
        </section>
    );
}
