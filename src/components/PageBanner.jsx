import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react"; // if you use the older package: import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import NoboriFlags from "./NoboriFlags";

// Images served from public/assets/
const mountain = "/assets/Mountain.png";
const farMountain = "/assets/far.webp";
const midMountain = "/assets/mid.webp";
const samurai = "/assets/samurai.png";
const maple = "/assets/maple-leaves.png";
const mapleSingle = "/assets/maple-leave-single.png"; // change if your file name is different
const grass = "/assets/grass.png";

const HERO_NAME_JP = "クマール";

const HERO = {
    label: "SOFTWARE ENGINEER",
    heading: "Building digital experiences.",
    description:
        "I'm Kumar, a software engineer focused on creating modern, fast, and reliable web applications.",
    primaryCta: { label: "EXPLORE MY WORK", href: "#projects" },
    secondaryCta: { label: "CONTACT", href: "#contact" },
};

gsap.registerPlugin(ScrollTrigger);

// Text fade-in: parent staggers its children subtly one after the other
const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.35 } },
};

const item = {
    hidden: { opacity: 0, y: 14 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
    },
};

const maskRise = {
    hidden: { y: "105%" },
    show: {
        y: "0%",
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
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
    const prefersReducedMotion = useReducedMotion();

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
            {/* 1. Main background landscape (Mountain.png, slowest) */}
            <div data-mx="-3" data-scroll="2" className="pointer-events-none absolute -inset-[5%] will-change-transform">
                <img
                    src={mountain}
                    alt=""
                    draggable="false"
                    className="h-full w-full object-cover object-[30%_center] sm:object-center"
                />
            </div>

            {/* 2. Far-distance atmospheric layer (far.webp) */}
            <div data-mx="-6" data-scroll="4" className="pointer-events-none absolute -inset-[6%] will-change-transform">
                <img
                    src={farMountain}
                    alt=""
                    draggable="false"
                    className="h-full w-full object-cover object-bottom opacity-40 mix-blend-multiply"
                    style={{
                        maskImage: "linear-gradient(to bottom, #000 58%, transparent 98%)",
                        WebkitMaskImage: "linear-gradient(to bottom, #000 58%, transparent 98%)",
                    }}
                />
            </div>

            {/* 3. Middle-distance landscape layer (mid.webp) */}
            <div data-mx="-10" data-scroll="6" className="pointer-events-none absolute -inset-[6%] will-change-transform">
                <img
                    src={midMountain}
                    alt=""
                    draggable="false"
                    className="h-full w-full object-cover object-bottom opacity-65 mix-blend-multiply"
                    style={{
                        maskImage: "linear-gradient(to bottom, #000 62%, transparent 98%)",
                        WebkitMaskImage: "linear-gradient(to bottom, #000 62%, transparent 98%)",
                    }}
                />
            </div>

            {/* 4. Giant Japanese name wordmark (クマール), dissolving into the mountain mist */}
            <div
                aria-hidden="true"
                data-mx="-5"
                data-scroll="5"
                className="pointer-events-none absolute inset-x-0 top-[11vh] flex justify-center select-none will-change-transform md:top-[13vh]"
            >
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                        prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 1.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="whitespace-nowrap font-['Shippori_Mincho',serif] text-[clamp(72px,21vw,140px)] font-bold leading-[0.88] tracking-[0.06em] text-[#1E1E1E]/82 mix-blend-multiply md:text-[clamp(100px,22vw,340px)]"
                    style={{
                        maskImage:
                            "linear-gradient(to bottom, rgba(0,0,0,1) 44%, rgba(0,0,0,0.45) 74%, transparent 96%)",
                        WebkitMaskImage:
                            "linear-gradient(to bottom, rgba(0,0,0,1) 44%, rgba(0,0,0,0.45) 74%, transparent 96%)",
                    }}
                >
                    {HERO_NAME_JP}
                </motion.div>
            </div>

            {/* 5. Back and middle fog drifting across the wordmark & behind the samurai */}
            <Fog className="bottom-0 h-[56%]" opacity={0.62} dir={-1} dur={70} />
            <Fog className="bottom-[14%] h-[42%]" opacity={0.44} dir={1} dur={100} />

            {/* 6. Samurai figure (lower centre-right, integrated into the mist) */}
            <div
                data-mx="-15"
                data-scroll="9"
                className="pointer-events-none absolute bottom-0 left-[46%] h-[22%] will-change-transform sm:left-[45%] sm:h-[26%] md:left-[44%] md:h-[29%] lg:h-[31%]"
            >
                <img src={samurai} alt="" draggable="false" className="h-full w-auto max-w-none" />
            </div>
            {/* <NoboriFlags /> */}

            {/* 7. Front fog: light veil over the samurai's feet */}
            <Fog className="bottom-0 h-[26%]" opacity={0.48} dir={-1} dur={50} />

            {/* 8. Maple branches (spaced comfortably below the fixed navbar, softened exposure) */}
            <div
                data-mx="-22"
                data-scroll="11"
                className="pointer-events-none absolute right-[-2%] top-[84px] w-[54%] will-change-transform sm:top-[86px] sm:w-[44%] md:top-[92px] md:w-[40%] lg:w-[38%]"
            >
                <img
                    data-breeze
                    src={maple}
                    alt=""
                    draggable="false"
                    className="w-full opacity-[0.84] will-change-transform"
                    style={{ filter: "brightness(0.94) contrast(0.95) saturate(0.88)" }}
                />
            </div>

            {/* 9. Falling leaves (maple-leave-single.png) */}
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

            {/* 10. Foreground grass (fastest, bends in the wind) */}
            <div
                data-mx="-32"
                data-scroll="15"
                className="pointer-events-none absolute bottom-[-2%] right-0 w-[56%] will-change-transform sm:w-[44%] md:w-[40%]"
            >
                <img data-grass src={grass} alt="" draggable="false" className="w-full will-change-transform" />
            </div>

            {/* 11. Minimal hero text (lower-left) */}
            <div className="pointer-events-none absolute inset-0 z-10 flex items-end">
                <div className="mx-auto w-full max-w-[1440px] px-6 pb-[23vh] sm:px-10 sm:pb-[11vh] md:pb-[12vh] lg:px-16 xl:px-20">
                    <div data-mx="-3" className="relative max-w-[480px]">
                        {/* Soft readability veil behind copy only */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10"
                            style={{
                                background:
                                    "radial-gradient(ellipse at 40% 55%, rgba(247,242,232,0.72), transparent 70%)",
                                filter: "blur(20px)",
                            }}
                        />

                        <motion.div
                            variants={container}
                            initial={prefersReducedMotion ? false : "hidden"}
                            animate="show"
                        >
                            {/* Label */}
                            <motion.div variants={item} className="mb-3 flex items-center gap-3">
                                <span aria-hidden="true" className="h-[1.5px] w-7 shrink-0 bg-[#E8101A]" />
                                <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.28em] text-[#1E1E1E]/75 md:text-[12px]">
                                    {HERO.label}
                                </span>
                            </motion.div>

                            {/* Heading (mask-rise reveal) */}
                            <h1 className="font-['Shippori_Mincho',serif] text-[clamp(28px,6.8vw,38px)] font-bold leading-[1.12] text-[#1E1E1E] md:text-[clamp(34px,3.6vw,52px)]">
                                <span className="block overflow-hidden pb-1">
                                    <motion.span variants={maskRise} className="block">
                                        {HERO.heading}
                                    </motion.span>
                                </span>
                            </h1>

                            {/* Short description */}
                            <motion.p
                                variants={item}
                                className="mt-3.5 max-w-[27rem] font-['Zen_Kaku_Gothic_New',sans-serif] text-[15px] leading-[1.7] text-[#4A4A4C] md:text-[16px]"
                            >
                                {HERO.description}
                            </motion.p>

                            {/* Actions */}
                            <motion.div
                                variants={item}
                                className="mt-6 flex flex-wrap items-center gap-6"
                            >
                                <a
                                    href={HERO.primaryCta.href}
                                    className="pointer-events-auto group inline-flex items-center gap-2.5 bg-[#1E1E1E] px-6 py-3.5 font-['Zen_Kaku_Gothic_New',sans-serif] text-[12px] font-medium uppercase tracking-[0.18em] text-[#F7F2E8] transition-colors duration-200 hover:bg-[#E8101A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1E1E]"
                                >
                                    <span>{HERO.primaryCta.label}</span>
                                    <span
                                        aria-hidden="true"
                                        className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                                    >
                                        →
                                    </span>
                                </a>

                                <a
                                    href={HERO.secondaryCta.href}
                                    className="pointer-events-auto group relative inline-flex items-center py-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-[12px] font-medium uppercase tracking-[0.2em] text-[#1E1E1E] transition-colors duration-200 hover:text-[#E8101A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1E1E]"
                                >
                                    <span>{HERO.secondaryCta.label}</span>
                                    <span
                                        aria-hidden="true"
                                        className="absolute bottom-1 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E8101A] transition-transform duration-300 group-hover:scale-x-100"
                                    />
                                </a>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
