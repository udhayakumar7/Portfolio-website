import { lazy, Suspense } from "react";
// import ParallaxBanner from "../components/PageBanner";
import NewHeroSection from "../components/new-hero/NewHeroSection";
import SmokeDivider from "../components/SmokeDivider";
import PondHeader from "../components/PondHeader";
// import About from "../components/About";
import Projects from "../components/Projects";
// import Experience from "../components/Experience";
import ContactFooter from "../components/ContactFooter";

const SamuraiRunner = lazy(() => import("../components/SamuraiRunner"));

function Home() {
    return (
        <>
            {/* <ParallaxBanner /> */}
            <NewHeroSection />


            {/* <PondHeader
                id="about"
                jp="私"
                title="About"
                note="Discipline in architecture, craft in every shipped detail."
                className="relative z-0 pt-[max(90px,20vh)]"
            />
            <About /> */}

            <SmokeDivider />

            <PondHeader
                id="projects"
                jp="作品"
                title="Projects"
                note="Selected full-stack builds forged for speed and scale."
                className="relative z-0 pt-[max(84px,10vh)] md:pt-[max(84px,10vh)]"
            />
            <Projects />
            {/* <PondHeader
                id="experience"
                jp="経験"
                title="Experience"
                note="Four years of production engineering, one quiet record."
                className="relative z-0"
            />
            <Experience /> */}

            <ContactFooter />

            <Suspense fallback={<div aria-hidden="true" className="min-h-[260px] bg-[#F7F2E8]" />}>
                <SamuraiRunner />
            </Suspense>
        </>
    );
}

export default Home;
