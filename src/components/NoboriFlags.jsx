import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";

const flagImg = "/assets/flag.png";

// Where the cloth sits inside flag.png, in % of the image box
const CLOTH = { left: 39, top: 7, width: 28, height: 63 };

// Single small flag in the bottom-left corner (% of banner height)
const FLAGS = [
    { left: 1, height: 34, depth: 2, text: "MERN" },
];

export default function NoboriFlags() {
    const wrap = useRef(null);

    useEffect(() => {
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                gsap.utils.toArray("[data-flag]").forEach((el, i) => {
                    gsap.set(el, { transformOrigin: "50% 100%" });
                    gsap.fromTo(
                        el,
                        { rotation: -0.7, skewX: -1.4 },
                        { rotation: 0.9, skewX: 1.8, duration: 3.4 + i * 0.9, delay: -i * 1.3, ease: "sine.inOut", yoyo: true, repeat: -1 }
                    );
                });
            }, wrap);
            return () => ctx.revert();
        });
        return () => mm.revert();
    }, []);

    return (
        <div ref={wrap} className="pointer-events-none absolute inset-0">
            {FLAGS.map((f, i) => (
                <div
                    key={i}
                    data-mx={-8 - f.depth * 6}
                    data-scroll={2 + f.depth * 4}
                    className="absolute bottom-0 will-change-transform"
                    style={{ left: `${f.left}%`, height: `${f.height}%` }}
                >
                    <motion.div
                        className="h-full"
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.8 + i * 0.25, ease: "easeOut" }}
                    >
                        <div data-flag className="relative h-full will-change-transform">
                            <img src={flagImg} alt="" draggable="false" className="block h-full w-auto max-w-none" />
                            <div
                                className="absolute flex items-center justify-center"
                                style={{
                                    left: `${CLOTH.left}%`,
                                    top: `${CLOTH.top}%`,
                                    width: `${CLOTH.width}%`,
                                    height: `${CLOTH.height}%`,
                                }}
                            >
                                <span
                                    className="font-['Zen_Kaku_Gothic_New',sans-serif] font-bold uppercase leading-none text-white [text-orientation:upright] [writing-mode:vertical-rl]"
                                    style={{ fontSize: "clamp(10px, 1.25vw, 18px)", letterSpacing: "0.12em" }}
                                >
                                    {f.text}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            ))}
        </div>
    );
}
