import { useCallback, useEffect, useRef, useState } from "react";
import {
    AnimatePresence,
    motion,
    useInView,
    useIsPresent,
    useMotionValue,
    useReducedMotion,
    useSpring,
} from "motion/react";

const GITHUB_URL = "https://github.com/";

// Placeholder project data — replace with your real projects and screenshots in public/projects/.
const PROJECTS = [
    {
        id: "shopsphere",
        no: "壱",
        title: "ShopSphere",
        category: "E-commerce platform",
        year: "2025",
        description: "Full-featured MERN store with cart, payments and an admin dashboard.",
        stack: ["MongoDB", "Express", "React", "Node.js"],
        live: "https://example.com",
        code: "https://github.com/",
        image: "/projects/project-1.png",
    },
    {
        id: "taskflow",
        no: "弐",
        title: "TaskFlow",
        category: "Productivity app",
        year: "2025",
        description: "Realtime task board with drag-and-drop, roles and notifications.",
        stack: ["React", "Node.js", "Socket.io", "MongoDB"],
        live: "https://example.com",
        code: "https://github.com/",
        image: "/projects/project-2.png",
    },
    {
        id: "devconnect",
        no: "参",
        title: "DevConnect",
        category: "Social platform",
        year: "2024",
        description: "Developer network with profiles, posts and live chat.",
        stack: ["React", "Express", "JWT", "MongoDB"],
        live: "https://example.com",
        code: "https://github.com/",
        image: "/projects/project-3.png",
    },
    {
        id: "stockwatch",
        no: "四",
        title: "StockWatch",
        category: "Analytics dashboard",
        year: "2024",
        description: "Market dashboard with live charts and smart alerts.",
        stack: ["React", "Node.js", "REST", "Chart.js"],
        live: "https://example.com",
        code: "https://github.com/",
        image: "/projects/project-4.png",
    },
];

const AUTOPLAY_MS = 5000;

const FOCUS_RING =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8101A]";

const WIPE_NEXT_CLOSED = "polygon(118% 0%, 118% 0%, 100% 100%, 100% 100%)";
const WIPE_NEXT_OPEN = "polygon(0% 0%, 118% 0%, 100% 100%, -18% 100%)";

const WIPE_PREV_CLOSED = "polygon(0% 0%, 0% 0%, -18% 100%, -18% 100%)";
const WIPE_PREV_OPEN = "polygon(0% 0%, 118% 0%, 100% 100%, 0% 100%)";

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

            {/* Three dots */}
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

            {/* Grey bars and one crimson block */}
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

function StageImage({ project, failed, onError }) {
    if (failed) {
        return <BrowserMockup title={project.title} kanji={project.no} />;
    }

    return (
        <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            width={1600}
            height={1000}
            decoding="async"
            draggable="false"
            onError={onError}
            className="block h-full w-full object-cover"
        />
    );
}

function StageSlide({
    project,
    direction,
    failed,
    onError,
    revealed,
    isInitial,
    reducedMotion,
    parallaxX,
    parallaxY,
}) {
    const isPresent = useIsPresent();

    if (reducedMotion) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ zIndex: isPresent ? 20 : 10 }}
                className="absolute inset-0 overflow-hidden will-change-transform"
            >
                <StageImage project={project} failed={failed} onError={onError} />
            </motion.div>
        );
    }

    const closedPoly = direction >= 0 ? WIPE_NEXT_CLOSED : WIPE_PREV_CLOSED;
    const openPoly = direction >= 0 ? WIPE_NEXT_OPEN : WIPE_PREV_OPEN;
    const exitX = direction >= 0 ? "-6%" : "6%";

    return (
        <motion.div
            custom={direction}
            initial={{ clipPath: closedPoly }}
            animate={revealed ? { clipPath: openPoly } : { clipPath: closedPoly }}
            exit={{
                x: exitX,
                opacity: 0,
                transition: { duration: 0.6, ease: "easeOut" },
            }}
            transition={{
                duration: 0.6,
                delay: isInitial ? 0.4 : 0,
                ease: [0.7, 0, 0.2, 1],
            }}
            style={{ zIndex: isPresent ? 20 : 10 }}
            className="absolute inset-0 overflow-hidden will-change-[clip-path,transform]"
        >
            <motion.div
                style={{ x: parallaxX, y: parallaxY }}
                className="h-full w-full will-change-transform"
            >
                <motion.div
                    initial={{ scale: 1 }}
                    animate={revealed ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="h-full w-full will-change-transform"
                >
                    <StageImage project={project} failed={failed} onError={onError} />
                </motion.div>
            </motion.div>
        </motion.div>
    );
}

function DetailMaskLine({ children, delay = 0, revealed, reducedMotion, className = "" }) {
    return (
        <span className={`block overflow-hidden pb-0.5 -mb-0.5 ${className}`}>
            <motion.span
                className="block will-change-transform"
                initial={reducedMotion ? false : { y: "110%" }}
                animate={reducedMotion || revealed ? { y: "0%" } : { y: "110%" }}
                exit={
                    reducedMotion
                        ? { opacity: 0 }
                        : { y: "-110%", transition: { duration: 0.35, ease: "easeIn" } }
                }
                transition={
                    reducedMotion
                        ? { duration: 0 }
                        : { duration: 0.6, delay, ease: "easeOut" }
                }
            >
                {children}
            </motion.span>
        </span>
    );
}

export default function Projects() {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const sectionRef = useRef(null);
    const stageRef = useRef(null);

    const inView = useInView(sectionRef, { once: true, amount: 0.05 });
    const isSectionVisible = useInView(sectionRef, { amount: 0.2 });
    const [forceRevealed, setForceRevealed] = useState(
        () => typeof window !== "undefined" && window.location.hash === "#projects"
    );
    const revealed = inView || forceRevealed;

    const [slide, setSlide] = useState({ index: 0, direction: 1, swapCount: 0, isAuto: false });
    const activeIndex = slide.index;
    const direction = slide.direction;
    const swapCount = slide.swapCount;
    const isAutoChange = slide.isAuto;
    const slideRef = useRef(slide);

    const [failedImages, setFailedImages] = useState({});
    const [stageHovered, setStageHovered] = useState(false);
    const [sectionFocused, setSectionFocused] = useState(false);

    const [hasFinePointer, setHasFinePointer] = useState(false);

    const lockTimerRef = useRef(null);
    const isLockedRef = useRef(false);
    const queuedIndexRef = useRef(null);

    // Mouse parallax inside stage (fine pointers only)
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const parallaxX = useSpring(rawX, { stiffness: 120, damping: 20 });
    const parallaxY = useSpring(rawY, { stiffness: 120, damping: 20 });

    // Reliable reveal: inView, already visible on mount/load/hashchange, or 2000ms fallback
    useEffect(() => {
        const checkPosition = () => {
            if (window.location.hash === "#projects") {
                setForceRevealed(true);
                return;
            }
            const el = sectionRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                setForceRevealed(true);
            }
        };

        const rafId = window.requestAnimationFrame(checkPosition);
        window.addEventListener("load", checkPosition);
        window.addEventListener("hashchange", checkPosition);

        const safetyTimer = window.setTimeout(() => {
            setForceRevealed(true);
        }, 2000);

        return () => {
            window.cancelAnimationFrame(rafId);
            window.removeEventListener("load", checkPosition);
            window.removeEventListener("hashchange", checkPosition);
            window.clearTimeout(safetyTimer);
        };
    }, []);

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

    useEffect(() => {
        return () => {
            if (lockTimerRef.current) {
                window.clearTimeout(lockTimerRef.current);
            }
            isLockedRef.current = false;
            queuedIndexRef.current = null;
        };
    }, []);

    useEffect(() => {
        slideRef.current = slide;
    }, [slide]);

    const commitSelection = useCallback((nextIndex, dir, auto = false) => {
        setSlide((prev) => ({
            index: nextIndex,
            direction: dir,
            swapCount: prev.swapCount + 1,
            isAuto: auto,
        }));
    }, []);

    const navigateTo = useCallback(
        (targetIndex, dirOverride = null, allowQueue = false, auto = false) => {
            const normalized =
                ((targetIndex % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;

            if (isLockedRef.current) {
                if (allowQueue) {
                    queuedIndexRef.current = normalized;
                }
                return;
            }

            const current = slideRef.current.index;
            if (normalized === current) return;

            const dir = dirOverride !== null ? dirOverride : normalized > current ? 1 : -1;
            commitSelection(normalized, dir, auto);

            isLockedRef.current = true;
            if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
            lockTimerRef.current = window.setTimeout(() => {
                isLockedRef.current = false;
                const queued = queuedIndexRef.current;
                queuedIndexRef.current = null;
                if (queued !== null && queued !== normalized) {
                    commitSelection(queued, queued > normalized ? 1 : -1, false);
                }
            }, 450);
        },
        [commitSelection]
    );

    const goNext = useCallback(() => {
        navigateTo((activeIndex + 1) % PROJECTS.length, 1, false, false);
    }, [activeIndex, navigateTo]);

    const goPrev = useCallback(() => {
        navigateTo((activeIndex - 1 + PROJECTS.length) % PROJECTS.length, -1, false, false);
    }, [activeIndex, navigateTo]);

    // Auto-advance slides with katana-cut transition while visible (pauses on hover, focus, or reduced motion)
    useEffect(() => {
        if (
            prefersReducedMotion ||
            !revealed ||
            !isSectionVisible ||
            stageHovered ||
            sectionFocused
        ) {
            return;
        }

        const timer = window.setTimeout(() => {
            navigateTo((activeIndex + 1) % PROJECTS.length, 1, false, true);
        }, AUTOPLAY_MS);

        return () => window.clearTimeout(timer);
    }, [
        activeIndex,
        isSectionVisible,
        navigateTo,
        prefersReducedMotion,
        revealed,
        sectionFocused,
        stageHovered,
    ]);

    // ArrowLeft / ArrowRight when pointer is over the stage
    useEffect(() => {
        if (!stageHovered) return;
        const onKeyDown = (e) => {
            if (e.key === "ArrowRight") {
                e.preventDefault();
                goNext();
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                goPrev();
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [goNext, goPrev, stageHovered]);

    const handleSectionKeyDown = (e) => {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            goNext();
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goPrev();
        }
    };

    const handleStagePointerMove = (e) => {
        if (!hasFinePointer || prefersReducedMotion || e.pointerType === "touch" || !stageRef.current) {
            return;
        }
        const rect = stageRef.current.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        rawX.set(-nx * 10);
        rawY.set(-ny * 10);
    };

    const handleStagePointerLeave = () => {
        setStageHovered(false);
        rawX.set(0);
        rawY.set(0);
    };

    const markImageFailed = (id) => {
        setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    };

    const activeProject = PROJECTS[activeIndex];
    const nextProject = PROJECTS[(activeIndex + 1) % PROJECTS.length];
    const isInitialSwap = swapCount === 0;
    const baseDelay = isInitialSwap ? 0.3 : 0.25;
    const progressPct = `${((activeIndex + 1) / PROJECTS.length) * 100}%`;

    return (
        <section
            ref={sectionRef}
            data-projects-ready={revealed ? "true" : undefined}
            onKeyDown={handleSectionKeyDown}
            onFocus={() => setSectionFocused(true)}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                    setSectionFocused(false);
                }
            }}
            className="min-h-[640px] overflow-x-clip bg-[#F7F2E8] pb-[96px] pt-6 lg:min-h-[560px]"
        >
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
                {/* Screen reader slide change announcement (manual changes only) */}
                <p aria-live={isAutoChange ? "off" : "polite"} className="sr-only">
                    Project {activeIndex + 1} of {PROJECTS.length}: {activeProject.title}
                </p>

                {/* Main grid: mobile order = Stage (1) -> Pager (2) -> Details (3); desktop = Stage (cols 1-7) + Details (cols 8-12) -> Pager (cols 1-12) */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-[56px] lg:gap-y-0">
                    {/* STAGE FRAME (Left cols 1-7 on desktop, 1st on mobile) */}
                    <div
                        role="region"
                        aria-roledescription="carousel"
                        aria-label="Projects"
                        className="relative order-1 lg:order-1 lg:col-span-7"
                    >
                        {/* Huge faint number kanji behind bottom-right corner of frame */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-6 right-2 z-0 overflow-hidden"
                        >
                            <AnimatePresence mode="sync">
                                <motion.span
                                    key={activeProject.no}
                                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{
                                        duration: prefersReducedMotion ? 0 : 0.4,
                                        ease: "easeOut",
                                    }}
                                    className="block select-none font-['Shippori_Mincho',serif] text-[150px] font-bold leading-none text-[#1E1E1E]/[0.06] lg:text-[220px]"
                                >
                                    {activeProject.no}
                                </motion.span>
                            </AnimatePresence>
                        </div>

                        {/* Frame with subtle shake after hanko stamp */}
                        <motion.div
                            key={`frame-shake-${swapCount}`}
                            animate={
                                !prefersReducedMotion && revealed && swapCount > 0
                                    ? { x: [0, -2, 2, 0] }
                                    : { x: 0 }
                            }
                            transition={{ duration: 0.2, delay: 0.75, ease: "easeInOut" }}
                            className="relative z-10 bg-[#EFE9DB] p-[14px]"
                        >
                            {/* Outer 1px charcoal border (60%) & inner 1px border (20%, inset 6px) */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 z-30 border border-[#1E1E1E]/60"
                            >
                                <div className="absolute inset-[6px] border border-[#1E1E1E]/20" />
                            </div>

                            {/* Top & bottom 6px charcoal scroll rods */}
                            <motion.div
                                aria-hidden="true"
                                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                                animate={
                                    prefersReducedMotion || revealed ? { scaleX: 1 } : { scaleX: 0 }
                                }
                                transition={
                                    prefersReducedMotion
                                        ? { duration: 0 }
                                        : { duration: 0.8, ease: "easeOut" }
                                }
                                style={{ transformOrigin: "left" }}
                                className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[6px] bg-[#1E1E1E]"
                            />
                            <motion.div
                                aria-hidden="true"
                                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                                animate={
                                    prefersReducedMotion || revealed ? { scaleX: 1 } : { scaleX: 0 }
                                }
                                transition={
                                    prefersReducedMotion
                                        ? { duration: 0 }
                                        : { duration: 0.8, ease: "easeOut" }
                                }
                                style={{ transformOrigin: "left" }}
                                className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[6px] bg-[#1E1E1E]"
                            />

                            {/* Stage 16:10 image area (max-height 420px on desktop, touch-action pan-y) */}
                            <motion.div
                                ref={stageRef}
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`${activeIndex + 1} of ${PROJECTS.length}`}
                                onPointerEnter={() => setStageHovered(true)}
                                onPointerMove={handleStagePointerMove}
                                onPointerLeave={handleStagePointerLeave}
                                drag={prefersReducedMotion ? false : "x"}
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.16}
                                dragSnapToOrigin
                                onDragEnd={(_, info) => {
                                    if (info.offset.x <= -60) goNext();
                                    else if (info.offset.x >= 60) goPrev();
                                }}
                                style={{ touchAction: "pan-y" }}
                                className="relative z-10 aspect-[16/10] max-h-[420px] w-full overflow-hidden bg-[#F7F2E8]"
                            >
                                <AnimatePresence mode="sync" custom={direction}>
                                    <StageSlide
                                        key={activeProject.id}
                                        project={activeProject}
                                        direction={direction}
                                        failed={Boolean(failedImages[activeProject.id])}
                                        onError={() => markImageFailed(activeProject.id)}
                                        revealed={revealed}
                                        isInitial={isInitialSwap}
                                        reducedMotion={prefersReducedMotion}
                                        parallaxX={
                                            hasFinePointer && !prefersReducedMotion ? parallaxX : 0
                                        }
                                        parallaxY={
                                            hasFinePointer && !prefersReducedMotion ? parallaxY : 0
                                        }
                                    />
                                </AnimatePresence>

                                {/* 2px crimson blade cut line travelling along slanted leading edge */}
                                {!prefersReducedMotion && revealed && (
                                    <motion.div
                                        key={`blade-${activeProject.id}-${swapCount}`}
                                        aria-hidden="true"
                                        initial={{
                                            x: direction >= 0 ? "100%" : "-18%",
                                            opacity: 1,
                                        }}
                                        animate={{
                                            x: direction >= 0 ? "-18%" : "100%",
                                            opacity: [1, 1, 0],
                                        }}
                                        transition={{
                                            x: {
                                                duration: 0.6,
                                                delay: isInitialSwap ? 0.4 : 0,
                                                ease: [0.7, 0, 0.2, 1],
                                            },
                                            opacity: {
                                                duration: 0.6,
                                                delay: isInitialSwap ? 0.4 : 0,
                                                times: [0, 0.85, 1],
                                                ease: "easeOut",
                                            },
                                        }}
                                        className="pointer-events-none absolute inset-0 z-30 will-change-transform"
                                    >
                                        <svg
                                            viewBox="0 0 100 100"
                                            preserveAspectRatio="none"
                                            className="h-full w-full overflow-visible"
                                            style={{
                                                filter: "drop-shadow(0 0 6px rgba(232, 16, 26, 0.6))",
                                            }}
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

                                {/* Red hanko seal 匠 in top-right corner of image area */}
                                <motion.div
                                    key={`seal-${activeProject.id}-${swapCount}`}
                                    aria-hidden="true"
                                    initial={
                                        prefersReducedMotion
                                            ? { scale: 1, opacity: 0.95, rotate: -5 }
                                            : { scale: 1.8, opacity: 0, rotate: -5 }
                                    }
                                    animate={
                                        prefersReducedMotion || revealed
                                            ? { scale: 1, opacity: 0.95, rotate: -5 }
                                            : { scale: 1.8, opacity: 0, rotate: -5 }
                                    }
                                    transition={
                                        prefersReducedMotion
                                            ? { duration: 0 }
                                            : {
                                                  duration: 0.35,
                                                  delay: 0.4,
                                                  ease: "backIn",
                                              }
                                    }
                                    className="pointer-events-none absolute right-3 top-3 z-40 grid h-10 w-10 select-none place-items-center bg-[#E8101A] font-['Shippori_Mincho',serif] text-lg font-bold text-white will-change-transform"
                                >
                                    匠
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* PROJECT DETAILS (Right cols 8-12 on desktop, 3rd on mobile) */}
                    <div className="order-3 lg:order-2 lg:col-span-5">
                        {/* 1. Page counter: vertical roll kanji + "/ 四" */}
                        <div className="flex items-baseline gap-2.5">
                            <div className="relative h-[62px] w-[62px] overflow-hidden">
                                <AnimatePresence mode="sync" custom={direction}>
                                    <motion.span
                                        key={activeProject.no}
                                        initial={
                                            prefersReducedMotion
                                                ? { opacity: 0 }
                                                : { y: direction >= 0 ? "100%" : "-100%" }
                                        }
                                        animate={{ y: "0%", opacity: 1 }}
                                        exit={
                                            prefersReducedMotion
                                                ? { opacity: 0 }
                                                : {
                                                      y: direction >= 0 ? "-100%" : "100%",
                                                      opacity: 0,
                                                  }
                                        }
                                        transition={
                                            prefersReducedMotion
                                                ? { duration: 0.3 }
                                                : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                                        }
                                        className="absolute inset-0 flex items-center font-['Shippori_Mincho',serif] text-[56px] font-bold leading-none will-change-transform"
                                        style={{
                                            color: "transparent",
                                            WebkitTextStroke: "1.5px #E8101A",
                                        }}
                                    >
                                        {activeProject.no}
                                    </motion.span>
                                </AnimatePresence>
                            </div>
                            <span className="font-['Shippori_Mincho',serif] text-xl font-semibold text-[#4A4A4C]">
                                / 四
                            </span>
                        </div>

                        {/* Mask-rise details keyed per project inside stable AnimatePresence */}
                        <div className="relative mt-4">
                            <AnimatePresence mode="popLayout">
                                <motion.div
                                    key={activeProject.id}
                                    exit={{ opacity: 0, transition: { duration: 0.28 } }}
                                >
                                    {/* 2. Category and year */}
                                    <DetailMaskLine
                                        delay={baseDelay}
                                        revealed={revealed}
                                        reducedMotion={prefersReducedMotion}
                                    >
                                        <p className="font-['Tsushima','Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.25em]">
                                            <span className="text-[#E8101A]">
                                                {activeProject.category}
                                            </span>
                                            <span
                                                aria-hidden="true"
                                                className="mx-2 text-[#E8101A]"
                                            >
                                                ·
                                            </span>
                                            <span className="text-[#4A4A4C]">
                                                {activeProject.year}
                                            </span>
                                        </p>
                                    </DetailMaskLine>

                                    {/* 3. Title */}
                                    <h3 className="mt-3 font-['Tsushima','Zen_Kaku_Gothic_New',sans-serif] text-[clamp(28px,7vw,36px)] font-bold leading-[1.12] tracking-[0.02em] text-[#1E1E1E] lg:text-[clamp(34px,3.6vw,52px)]">
                                        <DetailMaskLine
                                            delay={baseDelay + 0.07}
                                            revealed={revealed}
                                            reducedMotion={prefersReducedMotion}
                                        >
                                            {activeProject.title}
                                        </DetailMaskLine>
                                    </h3>

                                    {/* 4. Description */}
                                    <div className="mt-4 max-w-[28rem] font-['Zen_Kaku_Gothic_New',sans-serif] text-[17px] leading-[1.7] text-[#4A4A4C]">
                                        <DetailMaskLine
                                            delay={baseDelay + 0.14}
                                            revealed={revealed}
                                            reducedMotion={prefersReducedMotion}
                                        >
                                            {activeProject.description}
                                        </DetailMaskLine>
                                    </div>

                                    {/* 5. Stack as plain text with crimson middle dots */}
                                    <DetailMaskLine
                                        delay={baseDelay + 0.21}
                                        revealed={revealed}
                                        reducedMotion={prefersReducedMotion}
                                        className="mt-5"
                                    >
                                        <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-['Zen_Kaku_Gothic_New',sans-serif] text-[13px] uppercase tracking-[0.15em] text-[#4A4A4C]">
                                            {activeProject.stack.map((tech, ti) => (
                                                <li key={tech} className="inline-flex items-center">
                                                    {ti > 0 && (
                                                        <span
                                                            aria-hidden="true"
                                                            className="mr-2.5 text-[#E8101A]"
                                                        >
                                                            ·
                                                        </span>
                                                    )}
                                                    <span>{tech}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </DetailMaskLine>

                                    {/* 6. Action links */}
                                    <DetailMaskLine
                                        delay={baseDelay + 0.28}
                                        revealed={revealed}
                                        reducedMotion={prefersReducedMotion}
                                        className="mt-7"
                                    >
                                        <div className="flex flex-wrap items-center gap-6">
                                            <motion.a
                                                href={activeProject.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${activeProject.title} live site, opens in a new tab`}
                                                whileHover={
                                                    prefersReducedMotion ? undefined : { y: -2 }
                                                }
                                                whileTap={
                                                    prefersReducedMotion
                                                        ? undefined
                                                        : { scale: 0.97 }
                                                }
                                                className={`group/live inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#E8101A] px-6 py-3 font-['Zen_Kaku_Gothic_New',sans-serif] text-[13px] font-medium uppercase tracking-[0.15em] text-white transition-colors duration-200 hover:bg-[#B80F14] ${FOCUS_RING}`}
                                            >
                                                <span>Live site</span>
                                                <span
                                                    aria-hidden="true"
                                                    className="inline-block transition-transform duration-200 ease-out group-hover/live:-translate-y-[3px] group-hover/live:translate-x-[3px]"
                                                >
                                                    ↗
                                                </span>
                                            </motion.a>

                                            <motion.a
                                                href={activeProject.code}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${activeProject.title} source code, opens in a new tab`}
                                                whileHover={
                                                    prefersReducedMotion ? undefined : { y: -2 }
                                                }
                                                whileTap={
                                                    prefersReducedMotion
                                                        ? undefined
                                                        : { scale: 0.97 }
                                                }
                                                className={`group/code relative inline-flex min-h-[44px] items-center gap-2 py-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-[13px] font-medium uppercase tracking-[0.15em] text-[#1E1E1E] ${FOCUS_RING}`}
                                            >
                                                <span>Source</span>
                                                <span
                                                    aria-hidden="true"
                                                    className="inline-block transition-transform duration-200 ease-out group-hover/code:-translate-y-[3px] group-hover/code:translate-x-[3px]"
                                                >
                                                    ↗
                                                </span>
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute bottom-2 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E8101A] transition-transform duration-300 ease-out group-hover/code:scale-x-100"
                                                />
                                            </motion.a>
                                        </div>
                                    </DetailMaskLine>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* PAGER ROW (Below stage+details on desktop cols 1-12, 2nd on mobile) */}
                    <div className="order-2 lg:order-3 lg:col-span-12 lg:mt-10">
                        {/* Top hairline */}
                        <motion.div
                            aria-hidden="true"
                            initial={prefersReducedMotion ? false : { scaleX: 0 }}
                            animate={
                                prefersReducedMotion || revealed ? { scaleX: 1 } : { scaleX: 0 }
                            }
                            transition={
                                prefersReducedMotion
                                    ? { duration: 0 }
                                    : { duration: 1, ease: "easeOut" }
                            }
                            style={{ transformOrigin: "left" }}
                            className="h-px w-full bg-[#1E1E1E]/15"
                        />

                        <div className="flex items-center justify-between gap-4 pt-5">
                            {/* Left: Prev & Next round buttons */}
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={goPrev}
                                    aria-label="Previous project"
                                    className={`grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#1E1E1E] bg-transparent text-base text-[#1E1E1E] transition-colors duration-250 hover:border-[#E8101A] hover:bg-[#E8101A] hover:text-white lg:h-12 lg:w-12 ${FOCUS_RING}`}
                                >
                                    <span aria-hidden="true">←</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={goNext}
                                    aria-label="Next project"
                                    className={`grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#1E1E1E] bg-transparent text-base text-[#1E1E1E] transition-colors duration-250 hover:border-[#E8101A] hover:bg-[#E8101A] hover:text-white lg:h-12 lg:w-12 ${FOCUS_RING}`}
                                >
                                    <span aria-hidden="true">→</span>
                                </button>
                            </div>

                            {/* Center: 4 kanji markers + progress line underneath */}
                            <div className="flex flex-col items-center">
                                <div className="flex items-center gap-5 sm:gap-7">
                                    {PROJECTS.map((project, index) => {
                                        const isActive = activeIndex === index;
                                        return (
                                            <motion.button
                                                key={project.id}
                                                type="button"
                                                onClick={() => navigateTo(index, null, true)}
                                                aria-label={`Go to project ${index + 1}, ${project.title}`}
                                                aria-current={isActive ? "true" : undefined}
                                                initial={
                                                    prefersReducedMotion
                                                        ? false
                                                        : { opacity: 0, y: 10 }
                                                }
                                                animate={
                                                    prefersReducedMotion || revealed
                                                        ? { opacity: 1, y: 0 }
                                                        : { opacity: 0, y: 10 }
                                                }
                                                transition={
                                                    prefersReducedMotion
                                                        ? { duration: 0 }
                                                        : {
                                                              duration: 0.5,
                                                              delay: index * 0.08,
                                                              ease: "easeOut",
                                                          }
                                                }
                                                className={`relative min-h-[44px] min-w-[32px] cursor-pointer px-1 font-['Shippori_Mincho',serif] text-[22px] font-bold transition-colors duration-200 ${
                                                    isActive
                                                        ? "text-[#1E1E1E]"
                                                        : "text-[#1E1E1E]/40 hover:text-[#1E1E1E]/75"
                                                } ${FOCUS_RING}`}
                                            >
                                                <span>{project.no}</span>
                                                {isActive && (
                                                    <motion.span
                                                        layoutId="projects-active-marker-line"
                                                        transition={
                                                            prefersReducedMotion
                                                                ? { duration: 0 }
                                                                : {
                                                                      type: "spring",
                                                                      stiffness: 260,
                                                                      damping: 26,
                                                                  }
                                                        }
                                                        className="absolute inset-x-0 bottom-1.5 h-[2px] bg-[#E8101A]"
                                                    />
                                                )}
                                            </motion.button>
                                        );
                                    })}
                                </div>

                                {/* Progress bar filling 25%, 50%, 75%, 100% */}
                                <div
                                    aria-hidden="true"
                                    className="mt-1 h-[2px] w-full overflow-hidden bg-[#1E1E1E]/15"
                                >
                                    <motion.div
                                        initial={false}
                                        animate={{ width: progressPct }}
                                        transition={
                                            prefersReducedMotion
                                                ? { duration: 0 }
                                                : { type: "spring", stiffness: 160, damping: 24 }
                                        }
                                        className="h-full bg-[#E8101A]"
                                    />
                                </div>
                            </div>

                            {/* Right: Next project preview label (desktop only) */}
                            <button
                                type="button"
                                onClick={goNext}
                                className={`group/next hidden cursor-pointer flex-col items-end text-right lg:flex ${FOCUS_RING}`}
                            >
                                <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] uppercase tracking-[0.25em] text-[#4A4A4C]">
                                    Next
                                </span>
                                <span className="mt-0.5 font-['Shippori_Mincho',serif] text-base font-semibold text-[#1E1E1E] transition-colors duration-200 group-hover/next:text-[#E8101A]">
                                    {nextProject.title}{" "}
                                    <span
                                        aria-hidden="true"
                                        className="inline-block transition-transform duration-200 group-hover/next:translate-x-1"
                                    >
                                        →
                                    </span>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Below everything: right-aligned GitHub link */}
                <div className="mt-8 flex justify-end">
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
