import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE_SECTION_DATA } from "../../data/aboutData";
import PondHeader from "../PondHeader";
import Experience from "../Experience";
import { DrawingDivider, SectionContainer } from "../common/EditorialPrimitives";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
    const stripRef = useRef(null);

    useEffect(() => {
        const root = stripRef.current;
        if (!root) return;

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                gsap.fromTo(
                    "[data-exp-note]",
                    { y: 18, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.85,
                        stagger: 0.1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: root,
                            start: "top 86%",
                            once: true,
                        },
                    }
                );
            }, stripRef);

            return () => ctx.revert();
        });

        const rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => {
            window.cancelAnimationFrame(rafId);
            mm.revert();
        };
    }, []);

    return (
        <div className="bg-[#F7F2E8]">
            {/* Reused Home PondHeader */}
            <PondHeader {...EXPERIENCE_SECTION_DATA.pond} />

            {/* Reused /src/components/Experience.jsx hanging scroll + Kasa journey */}
            <Experience />

            {/* Concise Full Stack progression & engineering scope ledger */}
            <section
                ref={stripRef}
                aria-label="Full Stack role progression and key deliverables"
                className="-mt-14 pb-20 md:pb-24"
            >
                <SectionContainer>
                    <DrawingDivider className="mb-10" />

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                        <div data-exp-note className="will-change-[transform,opacity] lg:col-span-5">
                            <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8101A]">
                                {EXPERIENCE_SECTION_DATA.period}
                            </span>
                            <h3 className="mt-2 font-['Tsushima','Shippori_Mincho',serif] text-[clamp(22px,2.4vw,30px)] font-bold leading-snug text-[#1E1E1E]">
                                {EXPERIENCE_SECTION_DATA.progression}
                            </h3>
                            <p className="mt-1.5 font-['Zen_Kaku_Gothic_New',sans-serif] text-base text-[#4A4A4C]">
                                {EXPERIENCE_SECTION_DATA.company}
                            </p>
                        </div>

                        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                            {EXPERIENCE_SECTION_DATA.highlights.map((item) => (
                                <li
                                    key={item}
                                    data-exp-note
                                    className="flex items-start gap-3 border-t border-[#1E1E1E]/15 pt-4 font-['Zen_Kaku_Gothic_New',sans-serif] text-base leading-relaxed text-[#4A4A4C] will-change-[transform,opacity]"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="mt-2.5 h-1.5 w-3.5 shrink-0 bg-[#E8101A]"
                                    />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </SectionContainer>
            </section>
        </div>
    );
}
