import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";

const MAPLE_SINGLE = "/assets/maple-leave-single.png";

// Real aerodynamic wind leaves: staggered depths, asymmetric 3D tumble speeds, and gentle S-curve drift
const WIND_LEAVES = [
    { startX: 102, startY: -10, endX: -18, endY: 74, curveY: -8, size: 78, delay: 0.0, dur: 1.55, rz: -170, rx: 45, ry: 120, alpha: 0.9 },
    { startX: 88, startY: -14, endX: -24, endY: 86, curveY: 9, size: 62, delay: 0.08, dur: 1.65, rz: 140, rx: -60, ry: -140, alpha: 0.72 },
    { startX: 108, startY: 12, endX: -16, endY: 92, curveY: -11, size: 92, delay: 0.14, dur: 1.48, rz: -210, rx: 55, ry: 95, alpha: 0.92 },
    { startX: 74, startY: -12, endX: -28, endY: 68, curveY: 7, size: 54, delay: 0.2, dur: 1.7, rz: 165, rx: -40, ry: 150, alpha: 0.6 },
    { startX: 104, startY: 28, endX: -20, endY: 106, curveY: -9, size: 84, delay: 0.24, dur: 1.52, rz: -155, rx: 70, ry: -110, alpha: 0.85 },
    { startX: 94, startY: 4, endX: -22, endY: 82, curveY: 10, size: 68, delay: 0.04, dur: 1.62, rz: 190, rx: -50, ry: 130, alpha: 0.78 },
    { startX: 112, startY: 44, endX: -14, endY: 112, curveY: -7, size: 74, delay: 0.3, dur: 1.5, rz: -185, rx: 35, ry: -125, alpha: 0.82 },
    { startX: 66, startY: 2, endX: -26, endY: 88, curveY: 8, size: 58, delay: 0.28, dur: 1.68, rz: 130, rx: -65, ry: 105, alpha: 0.58 },
];

// Graceful organic wind streamline curves (top-right -> bottom-left)
const AIR_RIBBONS = [
    {
        d: "M 1320 60 C 980 180, 620 260, -140 560",
        width: 2.2,
        opacity: 0.24,
        dash: "240 1600",
        delay: 0.0,
    },
    {
        d: "M 1360 190 C 920 340, 520 390, -160 690",
        width: 1.6,
        opacity: 0.18,
        dash: "310 1600",
        delay: 0.1,
    },
    {
        d: "M 1280 340 C 860 470, 440 540, -120 820",
        width: 1.8,
        opacity: 0.2,
        dash: "210 1600",
        delay: 0.18,
    },
];

export default function PageLoader({ triggerKey, onDone }) {
    const rootRef = useRef(null);
    const mistRef = useRef(null);
    const leafRefs = useRef([]);
    const ribbonRefs = useRef([]);

    const leaves = useMemo(
        () =>
            typeof window !== "undefined" && window.innerWidth < 768
                ? WIND_LEAVES.slice(0, 5)
                : WIND_LEAVES,
        []
    );

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;

        const reduced =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduced) {
            const ctx = gsap.context(() => {
                gsap.timeline({ onComplete: () => onDone?.() })
                    .fromTo(root, { opacity: 0 }, { opacity: 0.9, duration: 0.18, ease: "sine.out" })
                    .to(root, { opacity: 0, duration: 0.22, delay: 0.12, ease: "sine.inOut" });
            }, rootRef);
            return () => ctx.revert();
        }

        const ctx = gsap.context(() => {
            const master = gsap.timeline({
                onComplete: () => onDone?.(),
            });

            // 1. Soft cream mist breath fades in smoothly, glides across, and clears
            master
                .fromTo(root, { opacity: 0 }, { opacity: 1, duration: 0.26, ease: "sine.out" }, 0)
                .fromTo(
                    mistRef.current,
                    { xPercent: 14, yPercent: -8, opacity: 0.7 },
                    { xPercent: -18, yPercent: 10, opacity: 0.95, duration: 1.45, ease: "sine.inOut" },
                    0
                );

            // 2. Curved wind air ribbons trace organically along diagonal streamlines
            ribbonRefs.current.forEach((pathEl, idx) => {
                if (!pathEl) return;
                const total = pathEl.getTotalLength();
                const cfg = AIR_RIBBONS[idx];
                gsap.set(pathEl, {
                    strokeDashoffset: total * 0.25,
                    opacity: 0,
                });
                master.to(
                    pathEl,
                    {
                        strokeDashoffset: -total,
                        opacity: cfg.opacity,
                        duration: 1.35,
                        ease: "power1.inOut",
                    },
                    cfg.delay
                );
                master.to(
                    pathEl,
                    { opacity: 0, duration: 0.35, ease: "sine.in" },
                    cfg.delay + 1.0
                );
            });

            // 3. Leaves ride the wind fluidly with natural 3D flutter & vertical sine float
            leafRefs.current.forEach((el, idx) => {
                const l = leaves[idx];
                if (!el || !l) return;

                gsap.set(el, {
                    left: `${l.startX}vw`,
                    top: `${l.startY}vh`,
                    x: 0,
                    y: 0,
                    rotation: 0,
                    rotationX: 0,
                    rotationY: 0,
                    opacity: 0,
                    transformPerspective: 800,
                });

                const travelX = ((l.endX - l.startX) / 100) * window.innerWidth;
                const travelY = ((l.endY - l.startY) / 100) * window.innerHeight;

                // Continuous breezy X deceleration (strong gust -> soft drift)
                master.to(
                    el,
                    {
                        x: travelX,
                        duration: l.dur,
                        ease: "power1.inOut",
                    },
                    l.delay
                );

                // Smooth curved Y trajectory with mid-air aerodynamic lift
                master.to(
                    el,
                    {
                        y: travelY * 0.48 + l.curveY * 5,
                        duration: l.dur * 0.48,
                        ease: "sine.inOut",
                    },
                    l.delay
                );
                master.to(
                    el,
                    {
                        y: travelY,
                        duration: l.dur * 0.52,
                        ease: "sine.out",
                    },
                    l.delay + l.dur * 0.48
                );

                // Natural 3D leaf pitch/roll flutter (feels weightless in air)
                master.to(
                    el,
                    {
                        rotation: l.rz,
                        rotationX: l.rx,
                        rotationY: l.ry,
                        duration: l.dur,
                        ease: "sine.inOut",
                    },
                    l.delay
                );

                // Smooth fade in & fade out along trajectory
                master.to(
                    el,
                    { opacity: l.alpha, duration: 0.3, ease: "sine.out" },
                    l.delay + 0.05
                );
                master.to(
                    el,
                    { opacity: 0, duration: 0.42, ease: "sine.in" },
                    l.delay + l.dur - 0.42
                );
            });

            // 4. Gentle atmospheric dissolution back to crisp page
            master.to(
                root,
                { opacity: 0, duration: 0.48, ease: "sine.inOut" },
                1.28
            );
        }, rootRef);

        return () => ctx.revert();
    }, [leaves, onDone, triggerKey]);

    return (
        <div
            ref={rootRef}
            aria-live="polite"
            aria-label="Loading page"
            className="pointer-events-none fixed inset-0 z-[70] overflow-hidden bg-[#F7F2E8]/72 backdrop-blur-[2px]"
        >
            {/* Moving diagonal mountain mist curtain */}
            <div
                ref={mistRef}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-16 will-change-transform"
                style={{
                    background: [
                        "radial-gradient(ellipse 46% 36% at 72% 28%, rgba(255,252,245,0.92), transparent 72%)",
                        "radial-gradient(ellipse 42% 32% at 32% 62%, rgba(247,242,232,0.88), transparent 74%)",
                        "radial-gradient(ellipse 35% 28% at 58% 48%, rgba(197,202,208,0.22), transparent 75%)",
                    ].join(", "),
                }}
            />

            {/* Fluid SVG wind air streamlines flowing top-right -> bottom-left */}
            <svg
                aria-hidden="true"
                viewBox="0 0 1200 760"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
            >
                {AIR_RIBBONS.map((ribbon, idx) => (
                    <path
                        key={idx}
                        ref={(el) => {
                            ribbonRefs.current[idx] = el;
                        }}
                        d={ribbon.d}
                        fill="none"
                        stroke="#1E1E1E"
                        strokeWidth={ribbon.width}
                        strokeLinecap="round"
                        strokeDasharray={ribbon.dash}
                    />
                ))}
            </svg>

            {/* Real 3D tumbling crimson maple leaves from /public/assets */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {leaves.map((leaf, idx) => (
                    <img
                        key={idx}
                        ref={(el) => {
                            leafRefs.current[idx] = el;
                        }}
                        src={MAPLE_SINGLE}
                        alt=""
                        draggable="false"
                        style={{ width: leaf.size, height: "auto" }}
                        className="absolute will-change-transform"
                    />
                ))}
            </div>
        </div>
    );
}
