import ParallaxBanner from "../components/PageBanner";
import SmokeDivider from "../components/SmokeDivider";
import PondHeader from "../components/PondHeader";
import About from "../components/About";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import ContactFooter from "../components/ContactFooter";

function Home() {
    return (
        <>
            <ParallaxBanner />
            <SmokeDivider />

            <PondHeader
                id="about"
                jp="私"
                title="About"
                className="relative z-0 pt-[max(90px,20vh)]"
            />
            <About />

            <PondHeader
                id="projects"
                jp="作品"
                title="Projects"
                className="relative z-0"
            />
            <Projects />
            <PondHeader
                id="experience"
                jp="経験"
                title="Experience"
                className="relative z-0"
            />
            <Experience />

            <ContactFooter />
        </>
    );
}

export default Home;
