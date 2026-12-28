import { useEffect, useRef, useState } from "react";
import {
    motion,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
    useTransform,
} from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PERSONAL_SECTION_DATA } from "../../data/aboutData";
import { useInViewport, useLineReveal } from "../../hooks/useAboutAnimations";
import PondHeader from "../PondHeader";
import { DrawingDivider, SectionContainer } from "../common/EditorialPrimitives";

gsap.registerPlugin(ScrollTrigger);

function ArtPlateIllustration({ item, isMusic }) {
    const [imgError, setImgError] = useState(false);

    if (item.image && !imgError) {
        return (
            <div className="relative h-full w-full overflow-hidden bg-[#EFE9DB]">
                <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle Japanese ink hanko badge */}
                <span
                    aria-hidden="true"
                    className="absolute right-2.5 top-2.5 z-10 flex h-6 w-6 -rotate-3 items-center justify-center border border-[#E8101A]/80 bg-[#F7F2E8]/92 font-['Shippori_Mincho',serif] text-[11px] font-bold text-[#E8101A] shadow-xs"
                >
                    {item.kanji}
                </span>
            </div>
        );
    }

    return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EFE9DB]">
            {isMusic ? (
                <svg viewBox="0 0 120 120" aria-hidden="true" className="h-20 w-20">
                    <circle cx="60" cy="60" r="46" fill="#1E1E1E" />
                    <circle cx="60" cy="60" r="14" fill="#E8101A" />
                    <circle cx="60" cy="60" r="3.5" fill="#EFE9DB" />
                </svg>
            ) : (
                <span className="font-['Shippori_Mincho',serif] text-3xl font-bold text-[#1E1E1E]/65">
                    {item.kanji}
                </span>
            )}
        </div>
    );
}

function MediaCard({ item, isMusic }) {
    return (
        <div className="group mx-2.5 flex w-[210px] shrink-0 flex-col overflow-hidden rounded-xl border border-[#1E1E1E]/15 bg-[#EFE9DB] transition-colors duration-200 hover:border-[#E8101A]/60 sm:mx-3.5 sm:w-[240px]">
            <div className="aspect-square w-full overflow-hidden">
                <ArtPlateIllustration item={item} isMusic={isMusic} />
            </div>

            <div className="flex flex-1 flex-col justify-between border-t border-[#1E1E1E]/12 bg-[#F7F2E8]/90 px-4 py-3">
                <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[10px] font-medium uppercase tracking-[0.22em] text-[#E8101A]">
                    {item.tag}
                </span>
                <h4 className="mt-1 line-clamp-1 font-['Shippori_Mincho',serif] text-base font-bold text-[#1E1E1E] transition-colors duration-200 group-hover:text-[#E8101A] sm:text-lg">
                    {item.title}
                </h4>
            </div>
        </div>
    );
}

function ImageMarqueeRow({
    label,
    kanji,
    items,
    direction = "left",
    duration = 56,
    isMusic = false,
    reducedMotion,
    inViewport,
}) {
    const [paused, setPaused] = useState(false);
    const isReverse = direction === "right";
    const xPct = useMotionValue(isReverse ? -50 : 0);
    const velocityRef = useRef(1);
    const basePctPerSec = 50 / duration;

    useAnimationFrame((_, delta) => {
        if (reducedMotion || !inViewport) return;

        const target = paused ? 0 : 1;
        velocityRef.current += (target - velocityRef.current) * 0.1;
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

    return (
        <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="py-5"
        >
            <SectionContainer>
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <span
                            aria-hidden="true"
                            className="inline-flex h-6 w-6 items-center justify-center border border-[#E8101A]/75 bg-[#EFE9DB] font-['Shippori_Mincho',serif] text-xs font-bold text-[#E8101A]"
                        >
                            {kanji}
                        </span>
                        <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.26em] text-[#4A4A4C]">
                            {label}
                        </span>
                    </div>

                    {!reducedMotion && (
                        <span
                            aria-hidden="true"
                            className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[10px] uppercase tracking-[0.2em] text-[#4A4A4C]/70"
                        >
                            {paused ? "Paused" : isReverse ? "→" : "←"}
                        </span>
                    )}
                </div>
            </SectionContainer>

            {reducedMotion ? (
                <SectionContainer>
                    <div className="flex gap-4 overflow-x-auto pb-2">
                        {items.map((item) => (
                            <MediaCard key={item.title} item={item} isMusic={isMusic} />
                        ))}
                    </div>
                </SectionContainer>
            ) : (
                <div
                    className="overflow-hidden"
                    style={{
                        maskImage:
                            "linear-gradient(to right, transparent, #000 5%, #000 95%, transparent)",
                        WebkitMaskImage:
                            "linear-gradient(to right, transparent, #000 5%, #000 95%, transparent)",
                    }}
                >
                    <motion.div style={{ x }} className="flex w-max will-change-transform">
                        <div className="flex shrink-0 items-stretch">
                            {items.map((item) => (
                                <MediaCard
                                    key={`a-${item.title}`}
                                    item={item}
                                    isMusic={isMusic}
                                />
                            ))}
                        </div>
                        <div aria-hidden="true" className="flex shrink-0 items-stretch">
                            {items.map((item) => (
                                <MediaCard
                                    key={`b-${item.title}`}
                                    item={item}
                                    isMusic={isMusic}
                                />
                            ))}
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}

export default function OffScreenSection() {
    const sectionRef = useRef(null);
    const closingRef = useRef(null);

    const prefersReducedMotion = Boolean(useReducedMotion());
    const inViewport = useInViewport(sectionRef, "120px");

    useLineReveal(closingRef, "[data-line]", { duration: 0.9, stagger: 0.12 });

    useEffect(() => {
        const rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => window.cancelAnimationFrame(rafId);
    }, []);

    return (
        <div ref={sectionRef} className="bg-[#F7F2E8]">
            {/* Reused Home PondHeader */}
            <PondHeader {...PERSONAL_SECTION_DATA.pond} />

            <section aria-label="Off the screen" className="pb-24 pt-4 md:pb-32">
                {/* Two-Row Visual Image Marquee: Row 1 Cinema (World & Tamil) | Row 2 Music */}
                <div className="space-y-2 border-y border-[#1E1E1E]/15 py-4">
                    <ImageMarqueeRow
                        kanji="映"
                        label="Cinema · World & Tamil"
                        items={PERSONAL_SECTION_DATA.cinemaItems}
                        direction="left"
                        duration={78}
                        isMusic={false}
                        reducedMotion={prefersReducedMotion}
                        inViewport={inViewport}
                    />
                    <ImageMarqueeRow
                        kanji="音"
                        label="Music · Scores & Beats"
                        items={PERSONAL_SECTION_DATA.musicItems}
                        direction="right"
                        duration={52}
                        isMusic
                        reducedMotion={prefersReducedMotion}
                        inViewport={inViewport}
                    />
                </div>

                <SectionContainer>
                    <DrawingDivider className="my-12" />

                    {/* Closing line */}
                    <div ref={closingRef} className="overflow-hidden">
                        <p
                            data-line
                            className="font-['Tsushima','Shippori_Mincho',serif] text-[clamp(24px,3vw,38px)] font-bold leading-[1.3] tracking-[0.01em] text-[#1E1E1E] will-change-[transform,opacity]"
                        >
                            {PERSONAL_SECTION_DATA.closingPrefix}
                            <em className="font-['Shippori_Mincho',serif] italic text-[#E8101A]">
                                {PERSONAL_SECTION_DATA.closingItalic}
                            </em>
                        </p>
                    </div>
                </SectionContainer>
            </section>
        </div>
    );
}
