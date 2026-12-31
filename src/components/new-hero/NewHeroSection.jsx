import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NewHeroLayers from "./NewHeroLayers";
import NewHeroContent from "./NewHeroContent";
import "./new-hero.css";

gsap.registerPlugin(ScrollTrigger);

export default function NewHeroSection() {
    const rootRef = useRef(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;

        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                const tl = gsap.timeline({
                    defaults: { ease: "power3.out" },
                });

                tl.fromTo(
                    '[data-nh-enter="sky"]',
                    { opacity: 0.72, scale: 1.03 },
                    { opacity: 1, scale: 1, duration: 0.75, clearProps: "transform" },
                    0
                )
                    .fromTo(
                        '[data-nh-enter="jp-name"]',
                        { opacity: 0, y: 18 },
                        { opacity: 1, y: 0, duration: 1.0, clearProps: "transform" },
                        0.06
                    )
                    .fromTo(
                        '[data-nh-enter="mountains"]',
                        { opacity: 0, y: 18 },
                        { opacity: 0.94, y: 0, duration: 0.85, clearProps: "transform" },
                        0.08
                    )
                    .fromTo(
                        '[data-nh-enter="temple"]',
                        { opacity: 0, y: 22 },
                        { opacity: 1, y: 0, duration: 0.9, clearProps: "transform" },
                        0.18
                    )
                    .fromTo(
                        '[data-nh-enter="samurai"]',
                        { opacity: 0, y: 30 },
                        { opacity: 1, y: 0, duration: 0.95, clearProps: "transform" },
                        0.28
                    )
                    .fromTo(
                        '[data-nh-enter="maple"]',
                        { opacity: 0, x: 18 },
                        { opacity: 0.92, x: 0, duration: 0.85, clearProps: "transform" },
                        0.3
                    )
                    .fromTo(
                        '[data-nh-enter="grass"]',
                        { opacity: 0, y: 24 },
                        { opacity: 1, y: 0, duration: 0.85, clearProps: "transform" },
                        0.34
                    )
                    .fromTo(
                        '[data-nh-enter="eyebrow"]',
                        { opacity: 0, y: 12 },
                        { opacity: 1, y: 0, duration: 0.65, clearProps: "transform" },
                        0.34
                    )
                    .fromTo(
                        '[data-nh-enter="line"]',
                        { yPercent: 108, opacity: 0 },
                        { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.1, clearProps: "transform" },
                        0.4
                    )
                    .fromTo(
                        '[data-nh-enter="desc"]',
                        { opacity: 0, y: 14 },
                        { opacity: 1, y: 0, duration: 0.7, clearProps: "transform" },
                        0.54
                    )
                    .fromTo(
                        '[data-nh-enter="cta"]',
                        { opacity: 0, y: 14 },
                        { opacity: 1, y: 0, duration: 0.65, clearProps: "transform" },
                        0.66
                    )
                    .fromTo(
                        '[data-nh-enter="leaves"]',
                        { opacity: 0 },
                        { opacity: 1, duration: 1.0 },
                        0.48
                    );
            }, root);

            return () => ctx.revert();
        });

        // Interactive cursor depth parallax (desktop viewports)
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                const planeEls = Array.from(root.querySelectorAll("[data-nh-mx]"));
                const setters = planeEls.map((el) => ({
                    mx: parseFloat(el.getAttribute("data-nh-mx") || "0"),
                    my: parseFloat(el.getAttribute("data-nh-my") || "0"),
                    x: gsap.quickTo(el, "x", { duration: 1.0, ease: "power2.out" }),
                    y: gsap.quickTo(el, "y", { duration: 1.0, ease: "power2.out" }),
                }));

                const onMouseMove = (e) => {
                    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
                    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
                    setters.forEach((s) => {
                        s.x(nx * s.mx);
                        s.y(ny * s.my);
                    });
                };

                const onMouseLeave = () => {
                    setters.forEach((s) => {
                        s.x(0);
                        s.y(0);
                    });
                };

                window.addEventListener("mousemove", onMouseMove, { passive: true });
                document.addEventListener("mouseleave", onMouseLeave);

                return () => {
                    window.removeEventListener("mousemove", onMouseMove);
                    document.removeEventListener("mouseleave", onMouseLeave);
                };
            }, root);

            return () => ctx.revert();
        });

        const setupScrollParallax = (scaleFactor) => {
            const ctx = gsap.context(() => {
                const scrollEls = root.querySelectorAll("[data-nh-scroll]");
                scrollEls.forEach((el) => {
                    const baseY = parseFloat(el.getAttribute("data-nh-scroll") || "0");
                    if (!baseY) return;

                    gsap.fromTo(
                        el,
                        { y: 0 },
                        {
                            y: baseY * scaleFactor,
                            ease: "none",
                            scrollTrigger: {
                                trigger: root,
                                start: "top top",
                                end: "bottom top",
                                scrub: 0.9,
                                invalidateOnRefresh: true,
                            },
                        }
                    );
                });
            }, root);

            return () => ctx.revert();
        };

        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () =>
            setupScrollParallax(1)
        );

        mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () =>
            setupScrollParallax(0.45)
        );

        const onRefresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", onRefresh);
        if (document.fonts?.ready) {
            document.fonts.ready.then(onRefresh).catch(() => {});
        }

        return () => {
            window.removeEventListener("load", onRefresh);
            mm.revert();
        };
    }, []);

    return (
        <section id="home" ref={rootRef} className="new-hero-container">
            <NewHeroLayers />
            <NewHeroContent />
        </section>
    );
}
