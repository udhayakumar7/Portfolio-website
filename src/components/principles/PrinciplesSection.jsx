import { useRef } from "react";
import { PRINCIPLES_SECTION_DATA } from "../../data/aboutData";
import { useLineReveal } from "../../hooks/useAboutAnimations";
import PondHeader from "../PondHeader";
import { DrawingDivider, SectionContainer } from "../common/EditorialPrimitives";

export default function PrinciplesSection() {
    const listRef = useRef(null);

    useLineReveal(listRef, "[data-principle-item]", {
        duration: 0.85,
        stagger: 0.1,
        start: "top 84%",
    });

    return (
        <div className="bg-[#F7F2E8]">
            {/* Reused Home PondHeader */}
            <PondHeader {...PRINCIPLES_SECTION_DATA.pond} />

            <section aria-label="How I work" className="pb-20 pt-4 md:pb-28">
                <SectionContainer>
                    <DrawingDivider className="mb-12" />

                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                        {/* Left 1/3 Column */}
                        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
                            <div className="mb-3 flex items-center gap-3">
                                <span
                                    aria-hidden="true"
                                    className="h-[1.5px] w-7 shrink-0 bg-[#E8101A]"
                                />
                                <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.28em] text-[#4A4A4C]">
                                    {PRINCIPLES_SECTION_DATA.subLabel}
                                </span>
                            </div>

                            <h3 className="font-['Tsushima','Shippori_Mincho',serif] text-[clamp(30px,3.4vw,44px)] font-bold leading-[1.12] tracking-[0.01em] text-[#1E1E1E]">
                                {PRINCIPLES_SECTION_DATA.headingPrefix}
                                <em className="font-['Shippori_Mincho',serif] italic text-[#E8101A]">
                                    {PRINCIPLES_SECTION_DATA.headingItalic}
                                </em>
                            </h3>
                        </div>

                        {/* Right 2/3 Column: 2x2 List with Thin Drawn Top Borders */}
                        <div
                            ref={listRef}
                            className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-8"
                        >
                            {PRINCIPLES_SECTION_DATA.items.map((item, idx) => (
                                <div key={item.number} className="overflow-hidden">
                                    <DrawingDivider delay={idx * 0.06} className="mb-5" />

                                    <div
                                        data-principle-item
                                        className="will-change-[transform,opacity]"
                                    >
                                        <span className="font-['Shippori_Mincho',serif] text-sm font-bold tracking-[0.18em] text-[#E8101A]">
                                            {item.number}
                                        </span>

                                        <h4 className="mt-2 font-['Shippori_Mincho',serif] text-[clamp(22px,2.4vw,28px)] font-bold leading-snug text-[#1E1E1E]">
                                            {item.title}
                                        </h4>

                                        <p className="mt-2.5 font-['Zen_Kaku_Gothic_New',sans-serif] text-base leading-[1.75] text-[#4A4A4C]">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </SectionContainer>
            </section>
        </div>
    );
}
