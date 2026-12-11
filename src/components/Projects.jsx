import { useEffect, useId, useRef, useState } from "react";
import {
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";

const GITHUB_URL = "https://github.com/udhayakumar7";

// Featured projects (rows 1-2 of the 3x3 grid) — edit copy, stacks, or URLs here.
const PROJECTS = [
    {
        id: "boltzhead",
        no: "壱",
        title: "Boltzhead",
        category: "Creative landing page",
        year: "2025",
        description: "Bold collage-driven creative brand landing page with kinetic motion.",
        stack: ["React", "Tailwind CSS", "GSAP", "Vite"],
        live: "https://boltz-head.netlify.app/",
        image: "/assets/boltz-collage.webp",
    },
    {
        id: "portfolio-v1",
        no: "弐",
        title: "Portfolio V1",
        category: "Personal portfolio",
        year: "2025",
        description: "First interactive developer portfolio built on modular React sections.",
        stack: ["React", "Tailwind CSS", "Motion", "Vite"],
        live: "https://kumar-react-dev.netlify.app/",
        image: "/assets/portfolio-v1.webp",
    },
    {
        id: "disney-clone",
        no: "参",
        title: "Disney Clone",
        category: "Movie streaming app",
        year: "2025",
        description: "Streaming web app with curated brand hubs, trailers and fast search.",
        stack: ["React", "Tailwind CSS", "TMDB API", "Vite"],
        live: "https://newdisney.netlify.app/",
        image: "/assets/movie-app.webp",
    },
    {
        id: "forge-athletics",
        no: "四",
        title: "Forge Athletics",
        category: "Gym / fitness website",
        year: "2025",
        description: "High-energy fitness brand site highlighting programs and training tiers.",
        stack: ["React", "Tailwind CSS", "Motion", "GSAP"],
        live: "https://forge-athletics-gym.netlify.app/",
        image: "/assets/gym-app.webp",
    },
    {
        id: "harini-store",
        no: "五",
        title: "Harini Store",
        category: "E-commerce store",
        year: "2026",
        description: "Modern online storefront with clean collections, filters and cart.",
        stack: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
        live: "https://hs-store-ten.vercel.app/",
        image: "/assets/harini-store.webp",
    },
    {
        id: "ai-app",
        no: "六",
        title: "AI App",
        category: "AI web app",
        year: "2026",
        description: "Focused AI workspace crafted for streamlined prompts and quick replies.",
        stack: ["React", "Node.js", "Express", "AI API"],
        image: "/assets/ai-app.webp",
    },
];

// Row 3 compact exploration links (2 per column cell on desktop)
const EXPLORE_LINKS = [
    { no: "七", title: "Portfolio V2", url: "https://kumar-reactdev.netlify.app/index.html" },
    { no: "八", title: "Vishal UX", url: "https://vishal-ux.netlify.app/" },
    { no: "九", title: "DeepSeek V2 Clone", url: "https://deep-seek-v2-785c.vercel.app/" },
    { no: "十", title: "Harini Verse V1", url: "https://harini-verse-v1.vercel.app/" },
    { no: "十一", title: "GSAP Portfolio", url: "https://portfolio-gsap-kumar.netlify.app/" },
    { no: "十二", title: "CRM Admin", url: "https://crm-admin-new.netlify.app/" },
];

const EXPLORE_GROUPS = [
    EXPLORE_LINKS.slice(0, 2),
    EXPLORE_LINKS.slice(2, 4),
    EXPLORE_LINKS.slice(4, 6),
];

const FOCUS_RING =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8101A]";

const WIPE_CLOSED = "polygon(118% 0%, 118% 0%, 100% 100%, 100% 100%)";
const WIPE_OPEN = "polygon(0% 0%, 118% 0%, 100% 100%, -18% 100%)";

function BrowserMockup({ title, kanji }) {
    return (
        <svg
            viewBox="0 0 640 400"
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label={`Preview mockup of ${title}`}
            className="block h-full w-full select-none bg-[#F7F2E8]"
        >
            <rect x="0" y="0" width="640" height="400" fill="#F7F2E8" />
            <rect x="0" y="0" width="640" height="36" fill="#EFE9DB" />
            <line x1="0" y1="36" x2="640" y2="36" stroke="#1E1E1E" strokeOpacity="0.15" />

            {/* Three window dots */}
            <circle cx="24" cy="18" r="5" fill="#E8101A" />
            <circle cx="42" cy="18" r="5" fill="#1E1E1E" fillOpacity="0.45" />
            <circle cx="60" cy="18" r="5" fill="#1E1E1E" fillOpacity="0.25" />

            {/* Address bar */}
            <rect x="96" y="10" width="240" height="16" rx="2" fill="#1E1E1E" fillOpacity="0.08" />

            {/* Project kanji at 10% opacity */}
            <text
                x="512"
                y="316"
                textAnchor="middle"
                fill="#1E1E1E"
                fillOpacity="0.1"
                fontSize="220"
                fontWeight="700"
                style={{ fontFamily: '"Shippori Mincho", serif' }}
            >
                {kanji}
            </text>

            {/* Wireframe bars */}
            <rect x="44" y="72" width="144" height="14" rx="2" fill="#E8101A" />
            <rect x="44" y="104" width="320" height="20" rx="2" fill="#1E1E1E" fillOpacity="0.78" />
            <rect x="44" y="138" width="250" height="14" rx="2" fill="#4A4A4C" fillOpacity="0.45" />
            <rect x="44" y="164" width="212" height="14" rx="2" fill="#4A4A4C" fillOpacity="0.3" />

            <rect
                x="44"
                y="214"
                width="260"
                height="132"
                rx="2"
                fill="#EFE9DB"
                stroke="#1E1E1E"
                strokeOpacity="0.15"
            />
            <rect
                x="324"
                y="214"
                width="260"
                height="132"
                rx="2"
                fill="#EFE9DB"
                stroke="#1E1E1E"
                strokeOpacity="0.15"
            />
            <rect x="64" y="238" width="112" height="10" rx="2" fill="#4A4A4C" fillOpacity="0.55" />
            <rect x="64" y="260" width="164" height="10" rx="2" fill="#4A4A4C" fillOpacity="0.35" />
            <rect x="344" y="238" width="96" height="10" rx="2" fill="#E8101A" fillOpacity="0.9" />
            <rect x="344" y="260" width="152" height="10" rx="2" fill="#4A4A4C" fillOpacity="0.35" />
        </svg>
    );
}

function MaskLine({ children, show, delay = 0, reducedMotion, className = "" }) {
    if (reducedMotion) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: show ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className={className}
            >
                {children}
            </motion.div>
        );
    }

    return (
        <span className={`block overflow-hidden pb-0.5 -mb-0.5 ${className}`}>
            <motion.span
                className="block will-change-transform"
                initial={{ y: "110%" }}
                animate={{ y: show ? "0%" : "110%" }}
                transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
            >
                {children}
            </motion.span>
        </span>
    );
}

function ProjectCard({ project, index, hasFinePointer, reducedMotion }) {
    const cardRef = useRef(null);
    const inView = useInView(cardRef, { once: true, amount: 0.15 });
    const [failed, setFailed] = useState(false);
    const [hovered, setHovered] = useState(false);

    const staggerDelay = (index % 3) * 0.08 + Math.floor(index / 3) * 0.08;

    // 3D tilt + opposite image parallax (fine pointers only)
    const rawTiltX = useMotionValue(0);
    const rawTiltY = useMotionValue(0);
    const rawImgX = useMotionValue(0);
    const rawImgY = useMotionValue(0);

    const springCfg = { stiffness: 160, damping: 22 };
    const tiltX = useSpring(rawTiltX, springCfg);
    const tiltY = useSpring(rawTiltY, springCfg);
    const imgX = useSpring(rawImgX, springCfg);
    const imgY = useSpring(rawImgY, springCfg);

    const canAnimateHover = hasFinePointer && !reducedMotion;

    const handlePointerMove = (e) => {
        if (!canAnimateHover || e.pointerType === "touch" || !cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        rawTiltX.set(-ny * 4);
        rawTiltY.set(nx * 4);
        rawImgX.set(-nx * 6);
        rawImgY.set(-ny * 6);
    };

    const handlePointerEnter = (e) => {
        if (e.pointerType === "touch") return;
        setHovered(true);
    };

    const handlePointerLeave = () => {
        setHovered(false);
        rawTiltX.set(0);
        rawTiltY.set(0);
        rawImgX.set(0);
        rawImgY.set(0);
    };

    const cardContent = (
        <motion.div
            animate={
                !reducedMotion && inView
                    ? { x: [0, -2, 2, 0] }
                    : { x: 0 }
            }
            transition={{ duration: 0.2, delay: staggerDelay + 0.72, ease: "easeInOut" }}
            className={`relative z-10 flex h-full flex-col bg-[#EFE9DB] p-[12px] transition-shadow duration-300 ${
                hovered && canAnimateHover ? "shadow-[0_16px_36px_rgba(30,30,30,0.1)]" : ""
            }`}
        >
            {/* Outer 1px charcoal/60 & inner inset 6px charcoal/20 frame */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 border border-[#1E1E1E]/60"
            >
                <div className="absolute inset-[6px] border border-[#1E1E1E]/20" />
            </div>

            {/* Top & bottom 6px charcoal scroll rods */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[6px] bg-[#1E1E1E]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[6px] bg-[#1E1E1E]"
            />

            {/* Bottom 2px crimson line that draws left-to-right on hover */}
            <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ scaleX: hovered && canAnimateHover ? 1 : 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-[#E8101A]"
            />

            {/* Image area (aspect-[16/10]) */}
            <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-[#F7F2E8]">
                <motion.div
                    initial={
                        reducedMotion
                            ? { opacity: 0 }
                            : { clipPath: WIPE_CLOSED }
                    }
                    animate={
                        reducedMotion
                            ? { opacity: inView ? 1 : 0 }
                            : { clipPath: inView ? WIPE_OPEN : WIPE_CLOSED }
                    }
                    transition={
                        reducedMotion
                            ? { duration: 0.3 }
                            : {
                                  duration: 0.7,
                                  delay: staggerDelay,
                                  ease: [0.7, 0, 0.2, 1],
                              }
                    }
                    className="h-full w-full will-change-[clip-path]"
                >
                    <motion.div
                        style={canAnimateHover ? { x: imgX, y: imgY } : undefined}
                        className="h-full w-full"
                    >
                        {failed ? (
                            <BrowserMockup title={project.title} kanji={project.no} />
                        ) : (
                            <img
                                src={project.image}
                                alt={`Screenshot of ${project.title}`}
                                width={1600}
                                height={1000}
                                loading="lazy"
                                decoding="async"
                                draggable="false"
                                onError={() => setFailed(true)}
                                className={`block h-full w-full object-cover transition-[transform,filter] duration-700 ease-out ${
                                    hovered && canAnimateHover
                                        ? "scale-[1.06] [filter:grayscale(0)_sepia(0)]"
                                        : "scale-100 [filter:grayscale(0.35)_sepia(0.08)]"
                                }`}
                            />
                        )}
                    </motion.div>
                </motion.div>

                {/* 2px crimson katana blade sweeping across the slanted clip edge */}
                {!reducedMotion && inView && (
                    <motion.div
                        aria-hidden="true"
                        initial={{ x: "100%", opacity: 1 }}
                        animate={{ x: "-18%", opacity: [1, 1, 0] }}
                        transition={{
                            x: { duration: 0.7, delay: staggerDelay, ease: [0.7, 0, 0.2, 1] },
                            opacity: {
                                duration: 0.7,
                                delay: staggerDelay,
                                times: [0, 0.85, 1],
                                ease: "easeOut",
                            },
                        }}
                        className="pointer-events-none absolute inset-0 z-20 will-change-transform"
                    >
                        <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="h-full w-full overflow-visible"
                            style={{ filter: "drop-shadow(0 0 6px rgba(232, 16, 26, 0.6))" }}
                        >
                            <line
                                x1="18"
                                y1="0"
                                x2="0"
                                y2="100"
                                stroke="#E8101A"
                                strokeWidth="2"
                                vectorEffect="non-scaling-stroke"
                            />
                        </svg>
                    </motion.div>
                )}

                {/* Hanko seal 匠 */}
                <motion.div
                    aria-hidden="true"
                    initial={
                        reducedMotion
                            ? { opacity: 0, scale: 1, rotate: -5 }
                            : { opacity: 0, scale: 1.8, rotate: -5 }
                    }
                    animate={
                        inView
                            ? { opacity: 0.95, scale: 1, rotate: -5 }
                            : reducedMotion
                              ? { opacity: 0, scale: 1, rotate: -5 }
                              : { opacity: 0, scale: 1.8, rotate: -5 }
                    }
                    transition={
                        reducedMotion
                            ? { duration: 0.3 }
                            : {
                                  duration: 0.35,
                                  delay: staggerDelay + 0.42,
                                  ease: "backIn",
                              }
                    }
                    className="pointer-events-none absolute right-2.5 top-2.5 z-30 grid h-10 w-10 select-none place-items-center bg-[#E8101A] font-['Shippori_Mincho',serif] text-base font-bold text-white will-change-transform"
                >
                    匠
                </motion.div>
            </div>

            {/* Card copy */}
            <div className="relative z-10 flex flex-1 flex-col px-2.5 pb-3 pt-4">
                {/* Kanji number + category · year */}
                <MaskLine show={inView} delay={staggerDelay + 0.18} reducedMotion={reducedMotion}>
                    <div className="flex items-center gap-2.5">
                        <span
                            aria-hidden="true"
                            className="font-['Shippori_Mincho',serif] text-[26px] font-bold leading-none transition-colors duration-300"
                            style={{
                                color: hovered && canAnimateHover ? "#E8101A" : "transparent",
                                WebkitTextStroke: "1.2px #E8101A",
                            }}
                        >
                            {project.no}
                        </span>
                        <p className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] uppercase tracking-[0.25em]">
                            <span className="text-[#E8101A]">{project.category}</span>
                            <span aria-hidden="true" className="mx-1.5 text-[#E8101A]">
                                ·
                            </span>
                            <span className="text-[#4A4A4C]">{project.year}</span>
                        </p>
                    </div>
                </MaskLine>

                {/* Title */}
                <MaskLine
                    show={inView}
                    delay={staggerDelay + 0.25}
                    reducedMotion={reducedMotion}
                    className="mt-2.5"
                >
                    <h3 className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xl font-bold leading-snug text-[#1E1E1E]">
                        {project.title}
                    </h3>
                </MaskLine>

                {/* Description */}
                <MaskLine
                    show={inView}
                    delay={staggerDelay + 0.32}
                    reducedMotion={reducedMotion}
                    className="mt-2"
                >
                    <p className="font-['Zen_Kaku_Gothic_New',sans-serif] text-sm leading-relaxed text-[#4A4A4C]">
                        {project.description}
                    </p>
                </MaskLine>

                {/* Stack with crimson middle dots */}
                <MaskLine
                    show={inView}
                    delay={staggerDelay + 0.39}
                    reducedMotion={reducedMotion}
                    className="mt-3.5"
                >
                    <ul className="flex flex-wrap items-center gap-x-2 gap-y-1 font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] uppercase tracking-[0.15em] text-[#4A4A4C]">
                        {project.stack.map((tech, ti) => (
                            <li key={tech} className="inline-flex items-center">
                                {ti > 0 && (
                                    <span aria-hidden="true" className="mr-2 text-[#E8101A]">
                                        ·
                                    </span>
                                )}
                                <span>{tech}</span>
                            </li>
                        ))}
                    </ul>
                </MaskLine>

                {/* Bottom link label or Coming soon tag */}
                <MaskLine
                    show={inView}
                    delay={staggerDelay + 0.45}
                    reducedMotion={reducedMotion}
                    className="mt-auto pt-4"
                >
                    {project.live ? (
                        <span className="relative inline-flex items-center gap-1.5 pb-1 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.18em] text-[#1E1E1E] transition-colors duration-200 group-hover/card:text-[#E8101A]">
                            <span>Live site</span>
                            <span
                                aria-hidden="true"
                                className="inline-block transition-transform duration-200 ease-out group-hover/card:-translate-y-[3px] group-hover/card:translate-x-[3px]"
                            >
                                ↗
                            </span>
                            <span
                                aria-hidden="true"
                                className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E8101A] transition-transform duration-300 ease-out group-hover/card:scale-x-100"
                            />
                        </span>
                    ) : (
                        <span className="inline-flex items-center font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.18em] text-[#4A4A4C]">
                            Coming soon · Preview only
                        </span>
                    )}
                </MaskLine>
            </div>
        </motion.div>
    );

    return (
        <div
            ref={cardRef}
            className="relative flex flex-col"
            style={{ perspective: 900 }}
        >
            {/* Huge faint kanji peeking behind bottom-right corner */}
            <motion.span
                aria-hidden="true"
                initial={false}
                animate={
                    reducedMotion
                        ? { opacity: 0.06, y: 0 }
                        : {
                              opacity: hovered && canAnimateHover ? 0.1 : 0.06,
                              y: hovered && canAnimateHover ? -8 : 0,
                          }
                }
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="pointer-events-none absolute -bottom-5 right-2 z-0 select-none font-['Shippori_Mincho',serif] text-[128px] font-bold leading-none text-[#1E1E1E] lg:text-[148px]"
            >
                {project.no}
            </motion.span>

            {project.live ? (
                <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title}, opens in a new tab`}
                    onPointerEnter={handlePointerEnter}
                    onPointerMove={handlePointerMove}
                    onPointerLeave={handlePointerLeave}
                    whileHover={canAnimateHover ? { y: -6 } : undefined}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    style={
                        canAnimateHover
                            ? { rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }
                            : undefined
                    }
                    className={`group/card relative z-10 block h-full min-h-[44px] ${FOCUS_RING}`}
                >
                    {cardContent}
                </motion.a>
            ) : (
                <motion.article
                    aria-label={`${project.title} preview`}
                    onPointerEnter={handlePointerEnter}
                    onPointerMove={handlePointerMove}
                    onPointerLeave={handlePointerLeave}
                    whileHover={canAnimateHover ? { y: -6 } : undefined}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    style={
                        canAnimateHover
                            ? { rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }
                            : undefined
                    }
                    className="group/card relative z-10 block h-full"
                >
                    {cardContent}
                </motion.article>
            )}
        </div>
    );
}

export default function Projects() {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const sectionRef = useRef(null);
    const exploreRef = useRef(null);
    const headingId = useId();

    const headerInView = useInView(sectionRef, { once: true, amount: 0.05 });
    const exploreInView = useInView(exploreRef, { once: true, amount: 0.15 });

    const [hasFinePointer, setHasFinePointer] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
        const update = () => setHasFinePointer(mq.matches);
        const rafId = window.requestAnimationFrame(update);
        mq.addEventListener("change", update);
        return () => {
            window.cancelAnimationFrame(rafId);
            mq.removeEventListener("change", update);
        };
    }, []);

    // Subtle section scroll progress line
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end end"],
    });
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
    const progressOrigin = useTransform(smoothProgress, [0, 1], [0, 1]);

    return (
        <section
            ref={sectionRef}
            aria-labelledby={headingId}
            className="relative overflow-x-clip bg-[#F7F2E8] pb-[96px] pt-6"
        >
            {/* Subtle section scroll indicator on left edge */}
            {!prefersReducedMotion && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[96px] left-2 top-6 hidden w-[2px] bg-[#1E1E1E]/10 xl:block"
                >
                    <motion.div
                        style={{ scaleY: progressOrigin, transformOrigin: "top" }}
                        className="h-full w-full bg-[#E8101A]/70"
                    />
                </div>
            )}

            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
                {/* Compact section header */}
                <header>
                    <MaskLine show={headerInView} delay={0} reducedMotion={prefersReducedMotion}>
                        <p className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.26em] text-[#E8101A]">
                            作品 · Selected Work
                        </p>
                    </MaskLine>

                    <MaskLine
                        show={headerInView}
                        delay={0.08}
                        reducedMotion={prefersReducedMotion}
                        className="mt-2"
                    >
                        <h2
                            id={headingId}
                            className="font-['Shippori_Mincho',serif] text-[clamp(30px,3.6vw,48px)] font-bold leading-[1.1] text-[#1E1E1E]"
                        >
                            Projects
                        </h2>
                    </MaskLine>

                    <MaskLine
                        show={headerInView}
                        delay={0.16}
                        reducedMotion={prefersReducedMotion}
                        className="mt-2.5"
                    >
                        <p className="max-w-xl font-['Zen_Kaku_Gothic_New',sans-serif] text-sm text-[#4A4A4C] md:text-[15px]">
                            Six featured web builds balancing craft, speed and clarity.
                        </p>
                    </MaskLine>

                    {/* Animated hairline under header */}
                    <motion.div
                        aria-hidden="true"
                        initial={prefersReducedMotion ? false : { scaleX: 0 }}
                        animate={
                            prefersReducedMotion || headerInView ? { scaleX: 1 } : { scaleX: 0 }
                        }
                        transition={
                            prefersReducedMotion
                                ? { duration: 0 }
                                : { duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
                        }
                        style={{ transformOrigin: "left" }}
                        className="mt-6 h-px w-full bg-[#1E1E1E]/15"
                    />
                </header>

                {/* 3x3 Grid: Rows 1-2 = 6 Project Cards | Row 3 = 3 compact Also explore cells */}
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {PROJECTS.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            hasFinePointer={hasFinePointer}
                            reducedMotion={prefersReducedMotion}
                        />
                    ))}

                    {/* Row 3: 3 compact cells (2 links each) */}
                    {EXPLORE_GROUPS.map((pair, cellIndex) => (
                        <motion.div
                            key={pair[0].no}
                            ref={cellIndex === 0 ? exploreRef : undefined}
                            initial={
                                prefersReducedMotion
                                    ? false
                                    : { opacity: 0, y: 14 }
                            }
                            animate={
                                prefersReducedMotion || exploreInView
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: 14 }
                            }
                            transition={
                                prefersReducedMotion
                                    ? { duration: 0.3 }
                                    : {
                                          duration: 0.5,
                                          delay: 0.1 + cellIndex * 0.08,
                                          ease: [0.22, 1, 0.36, 1],
                                      }
                            }
                            className="border-t border-[#1E1E1E]/15 pt-3"
                        >
                            {cellIndex === 0 ? (
                                <p className="mb-1.5 flex h-5 items-center font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.22em] text-[#4A4A4C]">
                                    Also explore
                                </p>
                            ) : (
                                <div aria-hidden="true" className="mb-1.5 hidden h-5 lg:block" />
                            )}

                            <ul className="divide-y divide-[#1E1E1E]/10">
                                {pair.map((item) => (
                                    <li key={item.url}>
                                        <a
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${item.title}, opens in a new tab`}
                                            className={`group/exp relative flex min-h-[44px] w-full items-center gap-3 py-1.5 font-['Zen_Kaku_Gothic_New',sans-serif] text-sm font-medium text-[#1E1E1E] transition-colors duration-200 hover:text-[#E8101A] ${FOCUS_RING}`}
                                        >
                                            <span className="w-6 shrink-0 font-['Shippori_Mincho',serif] text-xs font-bold text-[#E8101A]">
                                                {item.no}
                                            </span>
                                            <span className="transition-transform duration-200 ease-out group-hover/exp:translate-x-1">
                                                {item.title}
                                            </span>
                                            <span
                                                aria-hidden="true"
                                                className="ml-auto inline-block transition-transform duration-200 ease-out group-hover/exp:-translate-y-[3px] group-hover/exp:translate-x-[3px]"
                                            >
                                                ↗
                                            </span>
                                            <span
                                                aria-hidden="true"
                                                className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E8101A] transition-transform duration-300 ease-out group-hover/exp:scale-x-100"
                                            />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Below the grid: right-aligned GitHub link */}
                <div className="mt-6 flex justify-end">
                    <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="More work on GitHub, opens in a new tab"
                        className={`group/gh relative inline-flex min-h-[44px] items-center gap-2 py-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.22em] text-[#1E1E1E] transition-colors duration-200 hover:text-[#E8101A] ${FOCUS_RING}`}
                    >
                        <span>More work on GitHub</span>
                        <span
                            aria-hidden="true"
                            className="inline-block transition-transform duration-200 ease-out group-hover/gh:-translate-y-[3px] group-hover/gh:translate-x-[3px]"
                        >
                            ↗
                        </span>
                        <span
                            aria-hidden="true"
                            className="absolute bottom-2 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E8101A] transition-transform duration-300 ease-out group-hover/gh:scale-x-100"
                        />
                    </a>
                </div>
            </div>
        </section>
    );
}
