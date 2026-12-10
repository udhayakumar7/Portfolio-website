import { useEffect, useRef } from "react";
import { motion } from "motion/react"; // if you use the older package: import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NoboriFlags from "./NoboriFlags";

// Images served from public/assets/
const mountain = "/assets/Mountain.png";
const samurai = "/assets/samurai.png";
const maple = "/assets/maple-leaves.png";
const mapleSingle = "/assets/maple-leave-single.png"; // change if your file name is different
const grass = "/assets/grass.png";

gsap.registerPlugin(ScrollTrigger);

// Text fade-in: parent staggers its children one after the other
const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.28, delayChildren: 0.4 } },
};

const item = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 1.1, ease: "easeOut" },
    },
};

// Falling leaves, kept away from the centre so the text stays readable
// size = width in px, dur = fall time, delay = start offset, drift = sideways travel, amp = flutter width
const LEAVES = [
    { left: 4, size: 22, dur: 15, delay: 0, drift: 40, amp: 18, depth: 1 },
    { left: 12, size: 34, dur: 12, delay: 3, drift: 60, amp: 26, depth: 2 },
    { left: 20, size: 18, dur: 17, delay: 7, drift: 30, amp: 16, depth: 1 },
    { left: 27, size: 28, dur: 14, delay: 5, drift: 50, amp: 22, depth: 1 },
    { left: 36, size: 16, dur: 19, delay: 9, drift: 30, amp: 14, depth: 1 },
    { left: 64, size: 18, dur: 18, delay: 2, drift: -30, amp: 14, depth: 1 },
    { left: 72, size: 32, dur: 13, delay: 6, drift: -50, amp: 24, depth: 2 },
    { left: 80, size: 22, dur: 16, delay: 1, drift: -40, amp: 18, depth: 1 },
    { left: 88, size: 52, dur: 11, delay: 4, drift: -70, amp: 30, depth: 3 },
    { left: 94, size: 26, dur: 15, delay: 8, drift: -40, amp: 18, depth: 1 },
];

// Fog tile: soft white wisps. Two tiles sit side by side, so the loop never jumps.
const FOG_BG = [
    "radial-gradient(ellipse 26% 42% at 18% 62%, rgba(255,252,245,0.95), rgba(255,252,245,0) 70%)",
    "radial-gradient(ellipse 22% 34% at 46% 40%, rgba(255,252,245,0.8), rgba(255,252,245,0) 70%)",
    "radial-gradient(ellipse 30% 46% at 72% 66%, rgba(255,252,245,0.9), rgba(255,252,245,0) 70%)",
    "radial-gradient(ellipse 18% 30% at 92% 36%, rgba(255,252,245,0.75), rgba(255,252,245,0) 70%)",
].join(",");

function Fog({ className, opacity, dir, dur }) {
    return (
        <div
            data-fog
            data-dir={dir}
            data-dur={dur}
            className={`pointer-events-none absolute left-0 w-[200%] ${className}`}
            style={{
                opacity,
                backgroundImage: FOG_BG,
                backgroundSize: "50% 100%",
                backgroundRepeat: "repeat-x",
            }}
        />
    );
}

export default function ParallaxBanner() {
    const root = useRef(null);

    useEffect(() => {
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                // 1. Mouse parallax: every element with data-mx / data-my (smooth, eased)
                const layers = gsap.utils.toArray("[data-mx]");
                const setters = layers.map((el) => ({
                    mx: parseFloat(el.dataset.mx),
                    my: parseFloat(el.dataset.my || el.dataset.mx) * 0.6,
                    x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power2.out" }),
                    y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power2.out" }),
                }));
                const onMove = (e) => {
                    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
                    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
                    setters.forEach((s) => {
                        s.x(nx * s.mx);
                        s.y(ny * s.my);
                    });
                };
                window.addEventListener("mousemove", onMove);

                // 2. Scroll parallax (scrub: 1.2 adds smoothing)
                gsap.utils.toArray("[data-scroll]").forEach((el) => {
                    gsap.to(el, {
                        yPercent: parseFloat(el.dataset.scroll),
                        ease: "none",
                        scrollTrigger: {
                            trigger: root.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 1.2,
                        },
                    });
                });

                // 3. Maple branches: three slow tweens with different lengths,
                //    so the sway never looks like a repeating loop
                const m = "[data-breeze]";
                gsap.set(m, { transformOrigin: "100% 0%" });
                gsap.fromTo(m, { rotation: -0.6 }, { rotation: 1.5, duration: 4.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
                gsap.fromTo(m, { skewX: -0.6 }, { skewX: 1, duration: 6.7, ease: "sine.inOut", yoyo: true, repeat: -1 });
                gsap.fromTo(m, { x: 4 }, { x: -6, duration: 8.3, ease: "sine.inOut", yoyo: true, repeat: -1 });

                // 3b. Grass: bends from the base, three slow tweens of different lengths
                const g = "[data-grass]";
                gsap.set(g, { transformOrigin: "50% 100%" });
                gsap.fromTo(g, { skewX: -2.5 }, { skewX: 3, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
                gsap.fromTo(g, { rotation: -0.8 }, { rotation: 1.2, duration: 5.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
                gsap.fromTo(g, { scaleY: 1 }, { scaleY: 1.025, duration: 4.4, ease: "sine.inOut", yoyo: true, repeat: -1 });

                // 4. Flowing fog: seamless horizontal loop, each layer at its own speed
                gsap.utils.toArray("[data-fog]").forEach((el) => {
                    const dir = parseFloat(el.dataset.dir);
                    gsap.fromTo(
                        el,
                        { xPercent: dir < 0 ? 0 : -50 },
                        {
                            xPercent: dir < 0 ? -50 : 0,
                            duration: parseFloat(el.dataset.dur),
                            ease: "none",
                            repeat: -1,
                        }
                    );
                });

                // 5. Falling leaves: the fall, plus a flutter (side swing, tilt, flip)
                gsap.utils.toArray("[data-leaf]").forEach((el) => {
                    gsap.fromTo(
                        el,
                        { y: -120, x: 0 },
                        {
                            y: () => root.current.offsetHeight + 120,
                            x: parseFloat(el.dataset.drift),
                            duration: parseFloat(el.dataset.dur),
                            delay: -parseFloat(el.dataset.delay), // negative = already mid-fall on load
                            ease: "none",
                            repeat: -1,
                            invalidateOnRefresh: true,
                        }
                    );
                });
                gsap.utils.toArray("[data-sway]").forEach((el) => {
                    const amp = parseFloat(el.dataset.amp);
                    gsap.fromTo(
                        el,
                        { x: -amp, rotation: -35, scaleX: 1 },
                        {
                            x: amp,
                            rotation: 35,
                            scaleX: 0.55,
                            duration: gsap.utils.random(1.8, 2.8),
                            delay: -gsap.utils.random(0, 2),
                            ease: "sine.inOut",
                            yoyo: true,
                            repeat: -1,
                        }
                    );
                });

                const onRefresh = () => ScrollTrigger.refresh();
                window.addEventListener("load", onRefresh);
                if (document.fonts?.ready) {
                    document.fonts.ready.then(onRefresh);
                }

                return () => {
                    window.removeEventListener("mousemove", onMove);
                    window.removeEventListener("load", onRefresh);
                };
            }, root);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    return (
        <section
            id="home"
            ref={root}
            className="relative isolate h-screen min-h-[560px] w-full overflow-hidden bg-[#F7F2E8]"
        >
            {/* 1. Background (slowest, oversized so no gaps show) */}
            <div data-mx="-6" data-scroll="4" className="absolute -inset-[5%] will-change-transform">
                <img src={mountain} alt="" draggable="false" className="h-full w-full object-cover sm:object-center object-[30%_center]" />
            </div>

            {/* Fog, back: behind the samurai, drifts left */}
            <Fog className="bottom-0 h-[48%]" opacity={0.6} dir={-1} dur={70} />
            {/* Fog, middle: thinner band, drifts right */}
            <Fog className="bottom-[10%] h-[34%]" opacity={0.4} dir={1} dur={100} />

            {/* 2. Samurai + hill (small) */}
            <div
                data-mx="-14"
                data-scroll="8"
                className="absolute bottom-0 left-0 h-[30%] will-change-transform sm:h-[35%]"
            >
                <img src={samurai} alt="" draggable="false" className="h-full w-auto max-w-none" />
            </div>
            {/* 2. Nobori flags */}
            {/* <NoboriFlags /> */}


            {/* Fog, front: light veil over the samurai's feet */}
            <Fog className="bottom-0 h-[26%]" opacity={0.45} dir={-1} dur={50} />

            {/* 3. Maple branches with smooth sway */}
            <div
                data-mx="-24"
                data-scroll="12"
                className="absolute right-[-2%] top-0 w-[62%] will-change-transform sm:w-[46%]"
            >
                <img data-breeze src={maple} alt="" draggable="false" className="w-full will-change-transform" />
            </div>

            {/* 4. Falling leaves (maple-leave-single.png) */}
            {LEAVES.map((l, i) => (
                <div
                    key={i}
                    data-mx={-12 * l.depth}
                    data-scroll={6 * l.depth}
                    className="pointer-events-none absolute top-0 will-change-transform"
                    style={{ left: `${l.left}%` }}
                >
                    <div data-leaf data-dur={l.dur} data-delay={l.delay} data-drift={l.drift}>
                        <img
                            data-sway
                            data-amp={l.amp}
                            src={mapleSingle}
                            alt=""
                            draggable="false"
                            style={{
                                width: l.size,
                                height: "auto",
                                filter: l.depth > 2 ? "blur(1.2px)" : undefined,
                            }}
                        />
                    </div>
                </div>
            ))}

            {/* 5. Foreground grass (fastest, bends in the wind) */}
            <div
                data-mx="-34"
                data-scroll="16"
                className="absolute bottom-[-2%] right-0 w-[60%] will-change-transform sm:w-[42%]"
            >
                <img data-grass src={grass} alt="" draggable="false" className="w-full will-change-transform" />
            </div>



            {/* Text: centre, barely moves */}
            <div
                data-mx="-3"
                className="absolute inset-0 z-10 flex items-start justify-center px-6 pt-[18vh] text-center sm:items-center sm:pt-0"
            >
                <motion.div variants={container} initial="hidden" animate="show" className="max-w-6xl">
                    {/* Japanese: one huge character */}
                    <motion.h1
                        variants={item}
                        className="text-[8rem] font-bold leading-none text-[#1E1E1E] md:text-[12rem] lg:text-[12rem]"
                        style={{ fontFamily: '"Shippori Mincho B1", serif' }}
                    >
                        <span className="text-[#E8101A]">不屈</span>
                    </motion.h1>

                    {/* English */}
                    <motion.p
                        variants={item}
                        className="mt-2 text-xl font-bold uppercase tracking-[0.3em] text-[#1E1E1E] md:text-3xl lg:text-4xl"
                    >
                        No Limits. Just Craft.
                    </motion.p>

                    {/* Name and role */}
                    <motion.p
                        variants={item}
                        className="mt-4 text-base uppercase tracking-[0.25em] text-[#4A4A4C] md:text-xl"
                    >
                        Kumar · Full Stack Developer
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
}