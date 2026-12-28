import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const PROJECTS = [
    {
        id: "harini-store",
        no: "01",
        title: "Harini Store",
        category: "E-Commerce",
        year: "2026",
        kanji: "店",
        description: "Full-stack online store built around curated product collections, fast category filtering, and a smooth cart experience.",
        highlights: [
            "Dynamic catalogue search, variant pricing and category filters",
            "End-to-end cart state and clean responsive checkout flow",
        ],
        stack: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
        live: "https://hs-store-ten.vercel.app/",
        image: "/assets/harini-store.webp",
    },
    {
        id: "forge-athletics",
        no: "02",
        title: "Forge Athletics",
        category: "Fitness Brand",
        year: "2025",
        kanji: "力",
        description: "High-energy fitness and strength club website structured to showcase coaching programs and membership tiers.",
        highlights: [
            "Scroll-choreographed hero sections powered by Motion and GSAP",
            "Interactive program breakdowns and membership comparisons",
        ],
        stack: ["React", "Tailwind CSS", "Motion", "GSAP"],
        live: "https://forge-athletics-gym.netlify.app/",
        image: "/assets/gym-app.webp",
    },
    {
        id: "boltzhead",
        no: "03",
        title: "Boltzhead",
        category: "Creative Landing",
        year: "2025",
        kanji: "雷",
        description: "Bold collage-driven creative brand experience combining layered editorial typography with kinetic scroll motion.",
        highlights: [
            "Custom split-screen visual storytelling and parallax depth",
            "Tuned 60fps micro-interactions built cleanly on Vite",
        ],
        stack: ["React", "Tailwind CSS", "GSAP", "Vite"],
        live: "https://boltz-head.netlify.app/",
        image: "/assets/boltz-collage.webp",
    },
    {
        id: "portfolio-v1",
        no: "04",
        title: "Portfolio V1",
        category: "Personal Site",
        year: "2025",
        kanji: "始",
        description: "My first interactive developer portfolio, structured around modular project showcases and fluid section transitions.",
        highlights: [
            "Modular section architecture with responsive navigation",
            "Interactive project previews paired with subtle entrance motion",
        ],
        stack: ["React", "Tailwind CSS", "Motion", "Vite"],
        live: "https://kumar-react-dev.netlify.app/",
        image: "/assets/portfolio-v1.webp",
    },
    {
        id: "disney-clone",
        no: "05",
        title: "Disney Clone",
        category: "Streaming App",
        year: "2025",
        kanji: "映",
        description: "Movie streaming interface inspired by modern OTT hubs, featuring studio collections, trailers, and instant discovery.",
        highlights: [
            "Studio brand carousels backed by live TMDB metadata",
            "Responsive media detail views with trailer playback",
        ],
        stack: ["React", "Tailwind CSS", "TMDB API", "Vite"],
        live: "https://newdisney.netlify.app/",
        image: "/assets/movie-app.webp",
    },
    {
        id: "ai-app",
        no: "06",
        title: "AI App",
        category: "AI Workspace",
        year: "2026",
        kanji: "智",
        description: "Focused AI web workspace engineered for structured prompting, clean multi-turn threads, and rapid responses.",
        highlights: [
            "Distraction-free conversation canvas with prompt templates",
            "Lightweight Node & Express API orchestration",
        ],
        stack: ["React", "Node.js", "Express", "AI API"],
        image: "/assets/ai-app.webp",
    },
];

const ALSO_EXPLORE = [
    { no: "一", title: "Portfolio V2", url: "https://kumar-reactdev.netlify.app/index.html" },
    { no: "二", title: "Vishal UX", url: "https://vishal-ux.netlify.app/" },
    { no: "三", title: "DeepSeek V2", url: "https://deep-seek-v2-785c.vercel.app/" },
    { no: "四", title: "Harini Verse V1", url: "https://harini-verse-v1.vercel.app/" },
    { no: "五", title: "GSAP Portfolio", url: "https://portfolio-gsap-kumar.netlify.app/" },
    { no: "六", title: "CRM Admin", url: "https://crm-admin-new.netlify.app/" },
];

const PANEL_ANGLES = [12, -12, 12, -12];
const VIEWPORT = { once: true, amount: 0.15 };

const FOCUS_RING =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5131A]";

function ByobuScreen({ project, index, hovered, reducedMotion }) {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <div className="flex aspect-[16/10] w-full items-center justify-center rounded-[4px] border-[3px] border-[#1A1716] bg-[#F6F2E8] p-6 text-center shadow-sm">
                <span className="font-['Shippori_Mincho',serif] text-2xl font-bold text-[#1A1716]/60">
                    {project.title}
                </span>
            </div>
        );
    }

    return (
        <div className="relative mx-auto w-full max-w-[660px]">
            {/* 4-panel folding screen (byobu) */}
            <div
                className="grid aspect-[16/10] w-full grid-cols-4 gap-[2px] sm:gap-[3px]"
                style={{ perspective: "1400px" }}
            >
                {PANEL_ANGLES.map((angle, panelIdx) => {
                    const targetRotateY = reducedMotion || hovered ? 0 : angle;
                    const isShaded = !reducedMotion && !hovered && panelIdx % 2 === 1;

                    return (
                        <div
                            key={panelIdx}
                            className="relative h-full w-full overflow-hidden rounded-[2px] border-[3px] border-[#1A1716] bg-[#1A1716] shadow-[0_8px_18px_rgba(26,23,22,0.14)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:border-[4px]"
                            style={{
                                transform: `rotateY(${targetRotateY}deg)`,
                                transformOrigin: "center center",
                            }}
                        >
                            {/* Subtle panel shade so folded leaves catch depth before flattening */}
                            <div
                                className={`relative h-full w-full overflow-hidden transition-opacity duration-500 ${
                                    isShaded ? "opacity-90" : "opacity-100"
                                }`}
                            >
                                <img
                                    src={project.image}
                                    alt={panelIdx === 0 ? `Screenshot of ${project.title}` : ""}
                                    aria-hidden={panelIdx === 0 ? undefined : "true"}
                                    width={1600}
                                    height={1000}
                                    loading={index === 0 ? "eager" : "lazy"}
                                    decoding="async"
                                    draggable="false"
                                    onError={() => setFailed(true)}
                                    style={{
                                        width: "400%",
                                        maxWidth: "none",
                                        height: "100%",
                                        left: `${-panelIdx * 100}%`,
                                    }}
                                    className="pointer-events-none absolute top-0 block object-cover"
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Soft shadow underneath the folding screen */}
            <div
                aria-hidden="true"
                className="mx-auto mt-3 h-3 w-[86%] rounded-full bg-[#1A1716]/18 blur-[10px]"
            />
        </div>
    );
}

function ProjectRow({ project, index, reducedMotion }) {
    const [rowHovered, setRowHovered] = useState(false);
    const reverse = index % 2 === 1;

    return (
        <motion.article
            onMouseEnter={() => setRowHovered(true)}
            onMouseLeave={() => setRowHovered(false)}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={
                reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            }
            className={`group/row grid grid-cols-1 items-stretch gap-6 lg:gap-8 ${
                reverse ? "lg:grid-cols-[65fr_35fr]" : "lg:grid-cols-[35fr_65fr]"
            }`}
        >
            {/* Text card (35% desktop; below screen on mobile) */}
            <div
                className={`order-2 flex flex-col justify-between rounded-[28px] border border-[#1A1716]/12 bg-[#FBF9F4] p-7 transition-colors duration-300 group-hover/row:border-[#E5131A]/30 sm:p-9 ${
                    reverse ? "lg:order-2" : "lg:order-1"
                }`}
            >
                <div>
                    {/* Index + "Design + Code" with thin rule + category · year */}
                    <div className="flex items-center gap-2.5">
                        <span
                            aria-hidden="true"
                            className="inline-block h-2 w-2 shrink-0 bg-[#E5131A]"
                        />
                        <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1716]/80">
                            Design + Code
                        </span>
                        <span aria-hidden="true" className="h-px flex-1 bg-[#1A1716]/15" />
                        <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-semibold uppercase tracking-[0.18em] text-[#E5131A]">
                            {project.year}
                        </span>
                    </div>

                    {/* Category label & large serif title */}
                    <p className="mt-5 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.22em] text-[#E5131A]">
                        {project.category}
                    </p>
                    <h3 className="mt-1.5 font-['Shippori_Mincho',serif] text-[clamp(28px,2.8vw,38px)] font-bold leading-[1.15] text-[#1A1716]">
                        {project.title}
                    </h3>

                    {/* Detailed description */}
                    <p className="mt-3 font-['Zen_Kaku_Gothic_New',sans-serif] text-base leading-relaxed text-[#1A1716]/80">
                        {project.description}
                    </p>

                    {/* Key highlights */}
                    <ul className="mt-4 space-y-2">
                        {project.highlights.map((point) => (
                            <li
                                key={point}
                                className="flex items-start gap-2.5 font-['Zen_Kaku_Gothic_New',sans-serif] text-sm leading-snug text-[#1A1716]/75"
                            >
                                <span
                                    aria-hidden="true"
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E5131A]"
                                />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>

                    {/* Tech tags in one soft pill */}
                    <div className="mt-5">
                        <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-[#EFE9DB] px-4 py-1.5 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium text-[#1A1716]">
                            {project.stack.map((tech, idx) => (
                                <span key={tech} className="inline-flex items-center">
                                    {idx > 0 && (
                                        <span aria-hidden="true" className="mr-2 text-[#E5131A]">
                                            ·
                                        </span>
                                    )}
                                    {tech}
                                </span>
                            ))}
                        </span>
                    </div>
                </div>

                <div>
                    {/* Divider */}
                    <div aria-hidden="true" className="my-6 h-px w-full bg-[#1A1716]/12" />

                    {/* Bottom link or Coming soon */}
                    {project.live ? (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit live site for ${project.title}, opens in a new tab`}
                            className={`group/btn flex min-h-[44px] items-center justify-between gap-4 font-['Zen_Kaku_Gothic_New',sans-serif] text-base font-medium text-[#1A1716] transition-colors duration-200 hover:text-[#E5131A] ${FOCUS_RING}`}
                        >
                            <span>Visit live site</span>
                            <span
                                aria-hidden="true"
                                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#1A1716] text-base text-[#F6F2E8] transition-colors duration-300 group-hover/btn:bg-[#E5131A] group-hover/row:bg-[#E5131A]"
                            >
                                ↗
                            </span>
                        </a>
                    ) : (
                        <div className="flex min-h-[44px] items-center justify-between gap-4">
                            <span className="inline-flex items-center gap-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-base font-medium text-[#1A1716]/75">
                                <span
                                    aria-hidden="true"
                                    className="h-2 w-2 rounded-full bg-[#E5131A]"
                                />
                                Coming soon
                            </span>
                            <span
                                aria-hidden="true"
                                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#1A1716]/20 font-['Shippori_Mincho',serif] text-sm font-bold text-[#1A1716]/55"
                            >
                                未
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Display panel (65% desktop; top on mobile): warm sand parchment + top-left index + top-right kanji + byobu screen */}
            <div
                className={`order-1 relative flex items-center justify-center overflow-hidden rounded-[28px] border border-[#1A1716]/10 bg-[#ECE5D5] px-5 py-10 sm:px-10 sm:py-12 lg:px-12 ${
                    reverse ? "lg:order-1" : "lg:order-2"
                }`}
            >
                {/* Crisp theme red numeral accent in top-left */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-6 top-5 z-0 select-none font-['Shippori_Mincho',serif] text-sm font-bold tracking-[0.2em] text-[#E5131A] sm:left-8 sm:top-6"
                >
                    {project.no}
                </span>

                {/* Very faint ink kanji watermark in top-right corner */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-4 z-0 select-none font-['Shippori_Mincho',serif] text-[100px] font-bold leading-none text-[#1A1716]/[0.06] sm:right-8 sm:top-5 sm:text-[132px]"
                >
                    {project.kanji}
                </span>

                <div className="relative z-10 w-full">
                    <ByobuScreen
                        project={project}
                        index={index}
                        hovered={rowHovered}
                        reducedMotion={reducedMotion}
                    />
                </div>
            </div>
        </motion.article>
    );
}

export default function Projects() {
    const prefersReducedMotion = Boolean(useReducedMotion());

    return (
        <section
            aria-label="Projects"
            className="overflow-x-clip bg-[#F6F2E8] pb-24 pt-6 text-[#1A1716]"
        >
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
                {/* 6 alternating rows */}
                <div className="flex flex-col gap-10 lg:gap-12">
                    {PROJECTS.map((project, index) => (
                        <ProjectRow
                            key={project.id}
                            project={project}
                            index={index}
                            reducedMotion={prefersReducedMotion}
                        />
                    ))}
                </div>

                {/* Also explore links */}
                <div className="mt-16 border-t border-[#1A1716]/15 pt-10">
                    <p className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-semibold uppercase tracking-[0.22em] text-[#1A1716]/65">
                        Also explore
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                        {ALSO_EXPLORE.map((item) => (
                            <li key={item.url}>
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${item.title}, opens in a new tab`}
                                    className={`group flex min-h-[44px] items-center justify-between border-b border-[#1A1716]/10 py-2.5 font-['Zen_Kaku_Gothic_New',sans-serif] text-base font-medium text-[#1A1716] transition-colors duration-200 hover:border-[#E5131A] hover:text-[#E5131A] ${FOCUS_RING}`}
                                >
                                    <span className="flex items-center gap-3">
                                        <span className="font-['Shippori_Mincho',serif] text-sm font-bold text-[#E5131A]">
                                            {item.no}
                                        </span>
                                        <span>{item.title}</span>
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    >
                                        ↗
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
