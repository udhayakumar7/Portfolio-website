import { lazy, Suspense, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutSection from "../components/about/AboutSection";
import ContactFooter from "../components/ContactFooter";

const ExperienceSection = lazy(() => import("../components/experience/ExperienceSection"));
const ToolboxSection = lazy(() => import("../components/toolbox/ToolboxSection"));
const PrinciplesSection = lazy(() => import("../components/principles/PrinciplesSection"));
const OffScreenSection = lazy(() => import("../components/personal/OffScreenSection"));
const SamuraiRunner = lazy(() => import("../components/SamuraiRunner"));

gsap.registerPlugin(ScrollTrigger);

function SectionFallback() {
    return <div aria-hidden="true" className="min-h-[280px] bg-[#F7F2E8]" />;
}

export default function AboutMe() {
    useEffect(() => {
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        if (document.fonts?.ready) {
            document.fonts.ready.then(refresh).catch(() => {});
        }
        return () => window.removeEventListener("load", refresh);
    }, []);

    return (
        <main className="min-h-screen overflow-x-clip bg-[#F7F2E8] text-[#1E1E1E]">
            <AboutSection />

            <Suspense fallback={<SectionFallback />}>
                <ExperienceSection />
                <ToolboxSection />
                <PrinciplesSection />
                <OffScreenSection />
            </Suspense>

            <ContactFooter />

            <Suspense fallback={<div aria-hidden="true" className="min-h-[260px] bg-[#F7F2E8]" />}>
                <SamuraiRunner />
            </Suspense>
        </main>
    );
}
