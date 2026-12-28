import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ABOUT_ASSETS, ABOUT_SECTION_DATA } from "../../data/aboutData";
import { useLineReveal } from "../../hooks/useAboutAnimations";
import { DrawingDivider, FOCUS_RING, SectionContainer } from "../common/EditorialPrimitives";
import SamuraiSanctuary from "./SamuraiSanctuary";

export default function AboutSection() {
    const headlineRef = useRef(null);
    const bodyRef = useRef(null);

    const prefersReducedMotion = Boolean(useReducedMotion());

    useLineReveal(headlineRef, "[data-line]", { duration: 0.9, stagger: 0.14 });
    useLineReveal(bodyRef, "[data-line]", { duration: 0.85, stagger: 0.12 });

    return (
        <div className="bg-[#F7F2E8]">
            {/* Reused Home PondHeader */}
            {/* <PondHeader
                {...ABOUT_SECTION_DATA.pond}
                className="pt-[96px] md:pt-[118px]"
            /> */}

            <section aria-label="About me" className="pb-20 pt-20 md:pb-28">
                <SectionContainer>
                    <DrawingDivider className="mb-12" />

                    {/* 55 / 45 Split on desktop; single column on mobile with portrait right after headline */}
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[55fr_45fr] lg:items-start lg:gap-x-16 lg:gap-y-8">
                        {/* Left Top (Col 1, Row 1): Uppercase Label + Tsushima / Serif Headline */}
                        <div className="lg:col-start-1 lg:row-start-1">
                            <div className="mb-4 flex items-center gap-3">
                                <span
                                    aria-hidden="true"
                                    className="h-[1.5px] w-7 shrink-0 bg-[#E8101A]"
                                />
                                <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.28em] text-[#4A4A4C] md:text-[12px]">
                                    Full Stack Developer · React, Next.js &amp; Node.js
                                </span>
                            </div>

                            <h1
                                ref={headlineRef}
                                className="font-['Tsushima','Shippori_Mincho',serif] text-[clamp(34px,4.4vw,56px)] font-bold leading-[1.12] tracking-[0.01em] text-[#1E1E1E]"
                            >
                                <span className="block overflow-hidden pb-1">
                                    <span
                                        data-line
                                        className="block will-change-[transform,opacity]"
                                    >
                                        {ABOUT_SECTION_DATA.headlineLine1}
                                    </span>
                                </span>
                                <span className="block overflow-hidden pb-1">
                                    <span
                                        data-line
                                        className="block will-change-[transform,opacity]"
                                    >
                                        {ABOUT_SECTION_DATA.headlineLine2Prefix}
                                        <em className="font-['Shippori_Mincho',serif] italic text-[#E8101A]">
                                            {ABOUT_SECTION_DATA.headlineLine2Italic}
                                        </em>
                                    </span>
                                </span>
                            </h1>
                        </div>

                        {/* Right Column (Col 2, Rows 1–2 on desktop; sits right after Headline on mobile) */}
                        <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1">
                            <SamuraiSanctuary />
                        </div>

                        {/* Left Bottom (Col 1, Row 2): Full Stack bio copy + Rounded Let's Talk tile */}
                        <div className="lg:col-start-1 lg:row-start-2">
                            <div
                                ref={bodyRef}
                                className="space-y-5 font-['Zen_Kaku_Gothic_New',sans-serif] text-base leading-[1.82] text-[#4A4A4C] md:text-[17px]"
                            >
                                <p className="overflow-hidden">
                                    <span
                                        data-line
                                        className="block will-change-[transform,opacity]"
                                    >
                                        I&apos;m Kumar, a{" "}
                                        <strong className="font-bold text-[#1E1E1E]">
                                            Full Stack Developer
                                        </strong>{" "}
                                        with nearly 5 years of experience engineering end-to-end web
                                        applications across React.js, Next.js, TypeScript, Node.js,
                                        Express and MongoDB. At{" "}
                                        <strong className="font-bold text-[#1E1E1E]">
                                            Technogenesis Software Solutions
                                        </strong>{" "}
                                        I build{" "}
                                        <strong className="font-bold text-[#1E1E1E]">
                                            responsive interfaces
                                        </strong>
                                        ,{" "}
                                        <strong className="font-bold text-[#1E1E1E]">
                                            scalable APIs
                                        </strong>{" "}
                                        and{" "}
                                        <strong className="font-bold text-[#1E1E1E]">
                                            reusable UI systems
                                        </strong>
                                        .
                                    </span>
                                </p>

                                <p className="overflow-hidden">
                                    <span
                                        data-line
                                        className="block will-change-[transform,opacity]"
                                    >
                                        I care about{" "}
                                        <strong className="font-bold text-[#1E1E1E]">
                                            full-stack architecture, usability, accessibility and
                                            performance
                                        </strong>
                                        , the details that make software feel complete.
                                    </span>
                                </p>
                            </div>

                            <DrawingDivider className="my-8" delay={0.1} />

                            {/* Rounded link tile: seal logo + Let's talk + email + round arrow button */}
                            <motion.a
                                href={`mailto:${ABOUT_SECTION_DATA.contactTile.email}`}
                                aria-label={`${ABOUT_SECTION_DATA.contactTile.label} via email at ${ABOUT_SECTION_DATA.contactTile.email}`}
                                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                                transition={{ duration: 0.22, ease: "easeOut" }}
                                className={`group flex items-center justify-between gap-4 rounded-2xl border border-[#1E1E1E]/15 bg-[#EFE9DB]/60 p-4 transition-colors duration-200 hover:border-[#E8101A]/60 hover:bg-[#EFE9DB] sm:px-6 sm:py-5 ${FOCUS_RING}`}
                            >
                                <div className="flex min-w-0 items-center gap-4">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#1E1E1E]/15 bg-[#F7F2E8] p-2">
                                        <img
                                            src={ABOUT_ASSETS.sealLogo}
                                            alt=""
                                            aria-hidden="true"
                                            draggable="false"
                                            className="h-full w-auto object-contain"
                                        />
                                    </span>
                                    <div className="min-w-0">
                                        <span className="block font-['Tsushima','Shippori_Mincho',sans-serif] text-lg font-bold tracking-[0.02em] text-[#1E1E1E] transition-colors duration-200 group-hover:text-[#E8101A]">
                                            {ABOUT_SECTION_DATA.contactTile.label}
                                        </span>
                                        <span className="block truncate font-['Zen_Kaku_Gothic_New',sans-serif] text-sm text-[#4A4A4C]">
                                            {ABOUT_SECTION_DATA.contactTile.email}
                                        </span>
                                    </div>
                                </div>

                                <span
                                    aria-hidden="true"
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1E1E1E] text-base text-[#F7F2E8] transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-[#E8101A]"
                                >
                                    →
                                </span>
                            </motion.a>
                        </div>
                    </div>
                </SectionContainer>
            </section>
        </div>
    );
}
