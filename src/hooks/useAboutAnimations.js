import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Single shared registration across all /about sections
gsap.registerPlugin(ScrollTrigger);

export function useInViewport(ref, rootMargin = "140px") {
    const [inView, setInView] = useState(true);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined") return;

        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { rootMargin, threshold: 0.01 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [ref, rootMargin]);

    return inView;
}

/**
 * Line-by-line mask reveal via GSAP ScrollTrigger.
 */
export function useLineReveal(containerRef, selector = "[data-line]", options = {}) {
    const { duration = 0.85, stagger = 0.12, start = "top 85%" } = options;

    useEffect(() => {
        const root = containerRef.current;
        if (!root) return;

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                const lines = gsap.utils.toArray(selector, root);
                if (!lines.length) return;

                gsap.fromTo(
                    lines,
                    { yPercent: 105, opacity: 0 },
                    {
                        yPercent: 0,
                        opacity: 1,
                        duration,
                        stagger,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: root,
                            start,
                            once: true,
                        },
                    }
                );
            }, containerRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, [containerRef, selector, duration, stagger, start]);
}

/**
 * Horizontal fine divider drawing left-to-right on scroll.
 */
export function useDividerDraw(ref, options = {}) {
    const { duration = 0.9, delay = 0, start = "top 88%" } = options;

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                gsap.fromTo(
                    el,
                    { scaleX: 0, transformOrigin: "left center" },
                    {
                        scaleX: 1,
                        duration,
                        delay,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start,
                            once: true,
                        },
                    }
                );
            }, ref);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, [ref, duration, delay, start]);
}

/**
 * Subtle vertical parallax scrub on desktop viewports only.
 */
export function useGentleParallax(ref, options = {}) {
    const { yPercent = -6 } = options;

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const mm = gsap.matchMedia();
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                gsap.fromTo(
                    el,
                    { yPercent: -yPercent * 0.45 },
                    {
                        yPercent,
                        ease: "none",
                        scrollTrigger: {
                            trigger: el,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1,
                        },
                    }
                );
            }, ref);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, [ref, yPercent]);
}
