import { useRef, useState } from "react";
import {
    motion,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
    useTransform,
} from "motion/react";
import { TOOLBOX_SECTION_DATA } from "../../data/aboutData";
import { useInViewport } from "../../hooks/useAboutAnimations";
import PondHeader from "../PondHeader";
import { DrawingDivider, SectionContainer } from "../common/EditorialPrimitives";

/**
 * Matches the Japanese sumi-e seal separator from the Home About marquee.
 */
function SamuraiSeparator({ kanji, label }) {
    return (
        <span aria-hidden="true" className="mx-6 inline-flex items-center gap-3.5 align-middle sm:mx-8">
            <svg
                width="12"
                height="12"
                viewBox="0 0 16 16"
                fill="none"
                className="inline-block shrink-0 text-[#E8101A]"
            >
                <path d="M8 1L10 6L15 8L10 10L8 15L6 10L1 8L6 6L8 1Z" fill="currentColor" />
            </svg>
            <span className="inline-flex items-center gap-2 border border-[#1E1E1E]/20 bg-[#EFE9DB] px-2.5 py-1 shadow-[inset_0_0_0_1px_rgba(30,30,30,0.06)]">
                <span className="font-['Shippori_Mincho',serif] text-xs font-bold text-[#E8101A]">
                    {kanji}
                </span>
                <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[10px] font-medium uppercase tracking-[0.22em] text-[#4A4A4C]">
                    {label}
                </span>
            </span>
        </span>
    );
}

function ThemedMarqueeStream({ row }) {
    return (
        <span className="inline-flex items-center whitespace-nowrap">
            <SamuraiSeparator kanji={row.kanji} label={row.label} />
            {row.items.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center">
                    {idx > 0 && (
                        <span aria-hidden="true" className="mx-4 text-base text-[#E8101A] sm:mx-6">
                            ·
                        </span>
                    )}
                    <span className="font-['Shippori_Mincho',serif] text-[clamp(24px,2.8vw,36px)] font-bold tracking-[-0.01em] text-[#1E1E1E] transition-colors duration-200 hover:text-[#E8101A]">
                        {tech}
                    </span>
                </span>
            ))}
        </span>
    );
}

function ThemedMarqueeRow({ row, reducedMotion, inViewport }) {
    const [paused, setPaused] = useState(false);
    const isReverse = row.direction === "right";
    const xPct = useMotionValue(isReverse ? -50 : 0);
    const velocityRef = useRef(1);
    const basePctPerSec = 50 / row.duration;

    useAnimationFrame((_, delta) => {
        if (reducedMotion || !inViewport) return;

        // Smooth ease to full stop on hover/focus
        const target = paused ? 0 : 1;
        velocityRef.current += (target - velocityRef.current) * 0.12;
        if (velocityRef.current < 0.002) return;

        const clampedDelta = Math.min(delta, 50);
        const step = basePctPerSec * (clampedDelta / 1000) * velocityRef.current;

        if (isReverse) {
            let next = xPct.get() + step;
            if (next >= 0) next -= 50;
            xPct.set(next);
        } else {
            let next = xPct.get() - step;
            if (next <= -50) next += 50;
            xPct.set(next);
        }
    });

    const x = useTransform(xPct, (v) => `${v}%`);

    if (reducedMotion) {
        return (
            <div className="py-6">
                <DrawingDivider className="mb-5" />
                <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-baseline">
                    <div className="flex items-center gap-2.5 md:col-span-3">
                        <span className="inline-flex h-6 w-6 items-center justify-center border border-[#E8101A]/60 bg-[#EFE9DB] font-['Shippori_Mincho',serif] text-xs font-bold text-[#E8101A]">
                            {row.kanji}
                        </span>
                        <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.26em] text-[#4A4A4C]">
                            {row.label}
                        </span>
                    </div>
                    <p className="font-['Shippori_Mincho',serif] text-[clamp(20px,2.4vw,30px)] font-bold leading-snug text-[#1E1E1E] md:col-span-9">
                        {row.items.map((tech, idx) => (
                            <span key={tech}>
                                {idx > 0 && (
                                    <span aria-hidden="true" className="mx-3 text-[#E8101A]">
                                        ·
                                    </span>
                                )}
                                <span>{tech}</span>
                            </span>
                        ))}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="group relative border-t border-[#1E1E1E]/15 py-6 transition-colors duration-300 hover:bg-[#EFE9DB]/55 sm:py-7"
        >
            {/* Row Theme Header Stamp */}
            <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2.5">
                    <span
                        aria-hidden="true"
                        className="inline-flex h-6 w-6 items-center justify-center border border-[#E8101A]/70 bg-[#EFE9DB] font-['Shippori_Mincho',serif] text-xs font-bold text-[#E8101A]"
                    >
                        {row.kanji}
                    </span>
                    <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.26em] text-[#4A4A4C]">
                        {row.label}
                    </span>
                </div>

                <span
                    aria-hidden="true"
                    className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[10px] uppercase tracking-[0.2em] text-[#4A4A4C]/70"
                >
                    {paused ? "Paused" : isReverse ? "→" : "←"}
                </span>
            </div>

            {/* Sumi side-fade mask matching Home StackMarquee */}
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
                    style={{ x }}
                    className="flex w-max items-center leading-tight will-change-transform"
                >
                    <div className="flex shrink-0 items-center">
                        <ThemedMarqueeStream row={row} />
                    </div>
                    <div aria-hidden="true" className="flex shrink-0 items-center">
                        <ThemedMarqueeStream row={row} />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default function ToolboxSection() {
    const sectionRef = useRef(null);
    const prefersReducedMotion = Boolean(useReducedMotion());
    const inViewport = useInViewport(sectionRef, "120px");

    return (
        <div ref={sectionRef} className="bg-[#F7F2E8]">
            {/* Reused Home PondHeader */}
            <PondHeader {...TOOLBOX_SECTION_DATA.pond} />

            <section aria-label="My toolbox" className="pb-20 pt-2 md:pb-28">
                <SectionContainer>
                    <div className="border-b border-[#1E1E1E]/15">
                        {TOOLBOX_SECTION_DATA.rows.map((row) => (
                            <ThemedMarqueeRow
                                key={row.id}
                                row={row}
                                reducedMotion={prefersReducedMotion}
                                inViewport={inViewport}
                            />
                        ))}
                    </div>
                </SectionContainer>
            </section>
        </div>
    );
}
