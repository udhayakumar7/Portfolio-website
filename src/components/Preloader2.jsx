import { useCallback, useEffect, useRef, useState } from "react";
import "./Preloader2.css";

const ASSETS = [
    "/assets/far.webp",
    "/assets/mid.webp",
    "/assets/rock.webp",
    "/preloader2/med1.png",
    "/preloader2/med2.png",
    "/preloader2/aura-dragon.png",
    "/assets/maple-leave-single.png",
    "/assets/grass.png",
];

// Gentle wind-borne maple leaves sized for the padded 2048x1143 PNG bounds;
// negative delays keep several leaves visibly mid-flight throughout the meditation sequence.
const WIND_LEAVES = [
    { left: "26%", size: 88, dur: "8.6s", delay: "-2.4s", drift: "-180px", amp: "20px", flutterDur: "2.7s", opacity: 0.94 },
    { left: "58%", size: 102, dur: "9.4s", delay: "-4.6s", drift: "-240px", amp: "26px", flutterDur: "2.5s", opacity: 0.95 },
    { left: "82%", size: 78, dur: "10.2s", delay: "-1.1s", drift: "-210px", amp: "18px", flutterDur: "3.1s", opacity: 0.88 },
    { left: "70%", size: 94, dur: "9.1s", delay: "-6.3s", drift: "-230px", amp: "24px", flutterDur: "2.8s", opacity: 0.9 },
    { left: "42%", size: 72, dur: "11.0s", delay: "-7.8s", drift: "-170px", amp: "16px", flutterDur: "3.2s", opacity: 0.82 },
    { left: "92%", size: 84, dur: "9.8s", delay: "-3.5s", drift: "-260px", amp: "22px", flutterDur: "2.6s", opacity: 0.86 },
];

const PRELOAD_TIMEOUT_MS = 4500;
const SAFETY_EXIT_MS = 13000;
const EXIT_FALLBACK_MS = 1250;

export default function Preloader2({ onFinish }) {
    const finishedRef = useRef(false);

    const [prefersReducedMotion] = useState(
        () =>
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    const [loadedCount, setLoadedCount] = useState(0);
    const [assetsReady, setAssetsReady] = useState(false);
    const [siteReady, setSiteReady] = useState(false);
    // Sequential stages:
    // 0: dark | 1: far | 2: mid | 3: rock | 4: med1 | 5: smoke | 6: wind/leaves/grass | 7: eyes open (med2) | 8: dragon
    const [stage, setStage] = useState(0);
    const [sequenceDone, setSequenceDone] = useState(false);
    const [isExiting, setIsExiting] = useState(false);

    const completeExit = useCallback(() => {
        if (finishedRef.current) return;
        finishedRef.current = true;
        onFinish?.();
    }, [onFinish]);

    // Lock body scroll while preloader is active
    useEffect(() => {
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prevOverflow;
        };
    }, []);

    // Track real website readiness (window load + fonts) with safety timeout
    useEffect(() => {
        let cancelled = false;
        let loadDone = document.readyState === "complete";
        let fontsDone = false;

        const maybeSiteReady = () => {
            if (!cancelled && loadDone && fontsDone) {
                setSiteReady(true);
            }
        };

        const onWindowLoad = () => {
            loadDone = true;
            maybeSiteReady();
        };

        if (!loadDone) {
            window.addEventListener("load", onWindowLoad);
        }

        if (document.fonts?.ready) {
            document.fonts.ready.then(() => {
                fontsDone = true;
                maybeSiteReady();
            });
        } else {
            fontsDone = true;
            maybeSiteReady();
        }

        const safetyTimer = window.setTimeout(() => {
            if (!cancelled) {
                setAssetsReady(true);
                setSiteReady(true);
                setStage(8);
                setSequenceDone(true);
            }
        }, SAFETY_EXIT_MS);

        return () => {
            cancelled = true;
            window.removeEventListener("load", onWindowLoad);
            window.clearTimeout(safetyTimer);
        };
    }, []);

    // Preload all scene assets gracefully before running the sequence
    useEffect(() => {
        let cancelled = false;
        const settled = new Set();

        const preloadOne = (src) =>
            new Promise((resolve) => {
                const img = new Image();
                const done = () => {
                    if (!cancelled) {
                        settled.add(src);
                        setLoadedCount(settled.size);
                    }
                    resolve();
                };
                img.onload = done;
                img.onerror = done;
                img.src = src;
            });

        const waitAll = Promise.all(ASSETS.map(preloadOne));
        const capTimer = new Promise((resolve) => {
            window.setTimeout(resolve, PRELOAD_TIMEOUT_MS);
        });

        Promise.race([waitAll, capTimer]).then(() => {
            if (!cancelled) {
                setAssetsReady(true);
            }
        });

        return () => {
            cancelled = true;
        };
    }, []);

    // 11-step cinematic director (JS sets stage states only; visuals are pure CSS)
    useEffect(() => {
        if (!assetsReady) return;

        if (prefersReducedMotion) {
            const reducedRaf = window.requestAnimationFrame(() => {
                setStage(8);
                setSequenceDone(true);
            });
            return () => window.cancelAnimationFrame(reducedRaf);
        }

        const timers = [];
        const rafId = window.requestAnimationFrame(() => {
            setStage(1); // 1. Far landscape + sky glow
        });

        timers.push(window.setTimeout(() => setStage(2), 350)); // 2. Middle landscape
        timers.push(window.setTimeout(() => setStage(3), 700)); // 3. Small cliff rock
        timers.push(window.setTimeout(() => setStage(4), 1100)); // 4. Samurai med1 (eyes closed)
        timers.push(window.setTimeout(() => setStage(5), 1450)); // 5. Ground smoke
        timers.push(window.setTimeout(() => setStage(6), 1800)); // 6. Swaying grass + maple leaves
        // 7. Brief peaceful meditation hold (1.8s -> 3.0s)
        timers.push(window.setTimeout(() => setStage(7), 3000)); // 8. Pure opacity crossfade med1 -> med2 (1.15s)
        // Wait until crossfade finishes (3000 + 1150 = 4150ms) before revealing the dragon
        timers.push(window.setTimeout(() => setStage(8), 4250)); // 9. Large dragon emerges behind samurai
        timers.push(window.setTimeout(() => setSequenceDone(true), 6850)); // 10. Hold completed scene briefly

        return () => {
            window.cancelAnimationFrame(rafId);
            timers.forEach((id) => window.clearTimeout(id));
        };
    }, [assetsReady, prefersReducedMotion]);

    // Step 11: Smooth exit once both site readiness and sequence hold finish
    useEffect(() => {
        if (!siteReady || !sequenceDone || isExiting) return;

        const exitDelay = prefersReducedMotion ? 160 : 120;
        const timer = window.setTimeout(() => {
            setIsExiting(true);
        }, exitDelay);

        return () => window.clearTimeout(timer);
    }, [isExiting, prefersReducedMotion, sequenceDone, siteReady]);

    // Fallback unmount timer if transitionend does not fire
    useEffect(() => {
        if (!isExiting) return;
        const fallback = window.setTimeout(completeExit, EXIT_FALLBACK_MS);
        return () => window.clearTimeout(fallback);
    }, [completeExit, isExiting]);

    const handleTransitionEnd = (e) => {
        if (e.target === e.currentTarget && e.propertyName === "opacity" && isExiting) {
            completeExit();
        }
    };

    const assetRatio = Math.min(1, loadedCount / ASSETS.length);
    const stageRatio = stage / 8;
    const progress =
        sequenceDone && siteReady
            ? 1
            : Math.min(1, assetRatio * 0.3 + stageRatio * 0.6 + (siteReady ? 0.1 : 0));

    const rootClasses = [
        "pl2",
        stage >= 1 ? "pl2--s1" : "",
        stage >= 2 ? "pl2--s2" : "",
        stage >= 3 ? "pl2--s3" : "",
        stage >= 4 ? "pl2--s4" : "",
        stage >= 5 ? "pl2--s5" : "",
        stage >= 6 ? "pl2--s6" : "",
        stage >= 7 ? "pl2--s7" : "",
        stage >= 8 ? "pl2--s8" : "",
        isExiting ? "pl2--exiting" : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div
            role="status"
            aria-live="polite"
            aria-label="Loading portfolio"
            onTransitionEnd={handleTransitionEnd}
            className={rootClasses}
        >
            {/* Atmospheric twilight backdrop */}
            <div aria-hidden="true" className="pl2-sky" />

            {/* 1. Distant landscape */}
            <div aria-hidden="true" className="pl2-landscape-far">
                <img
                    src="/assets/far.webp"
                    alt=""
                    draggable="false"
                    className="pl2-landscape-img"
                />
            </div>

            {/* 2. Middle landscape */}
            <div aria-hidden="true" className="pl2-landscape-mid">
                <img
                    src="/assets/mid.webp"
                    alt=""
                    draggable="false"
                    className="pl2-landscape-img"
                />
            </div>

            {/* 3. Large mystical dragon aura emerging behind samurai & smoke */}
            <div aria-hidden="true" className="pl2-dragon-wrap">
                <div className="pl2-dragon-aura" />
                <img
                    src="/preloader2/aura-dragon.png"
                    alt=""
                    draggable="false"
                    className="pl2-dragon-img"
                />
            </div>

            {/* Smoke behind rock */}
            <div aria-hidden="true" className="pl2-smoke-band pl2-smoke-back">
                <div className="pl2-smoke-stream" />
            </div>

            {/* 4. Compact cliff rock + seated samurai */}
            <div className="pl2-stage">
                <div aria-hidden="true" className="pl2-rock-wrap">
                    <img
                        src="/assets/rock.webp"
                        alt=""
                        draggable="false"
                        className="pl2-rock-img"
                    />
                </div>

                {/* Fixed identical box for seamless med1 -> med2 opacity crossfade */}
                <div className="pl2-samurai-wrap">
                    <div className="pl2-samurai-frame">
                        <img
                            src="/preloader2/med1.png"
                            alt="Samurai meditating on a cliff rock with eyes closed"
                            draggable="false"
                            className="pl2-samurai-img pl2-samurai-closed"
                        />
                        <img
                            src="/preloader2/med2.png"
                            alt=""
                            aria-hidden="true"
                            draggable="false"
                            className="pl2-samurai-img pl2-samurai-open"
                        />
                    </div>
                </div>
            </div>

            {/* Subtle ground mist cradle */}
            <div aria-hidden="true" className="pl2-rock-mist-base" />

            {/* Smoke gently drifting in front of lower rock base */}
            <div aria-hidden="true" className="pl2-smoke-band pl2-smoke-front">
                <div className="pl2-smoke-stream" />
            </div>

            {/* Subtle dark vignette around screen edges */}
            <div aria-hidden="true" className="pl2-vignette" />

            {/* 5. Foreground wind (above vignette): drifting maple leaves + base-anchored swaying grass */}
            <div aria-hidden="true" className="pl2-wind-layer">
                {WIND_LEAVES.map((leaf, i) => (
                    <div
                        key={i}
                        className="pl2-leaf-track"
                        style={{
                            "--leaf-left": leaf.left,
                            "--leaf-size": `${leaf.size}px`,
                            "--leaf-dur": leaf.dur,
                            "--leaf-delay": leaf.delay,
                            "--leaf-drift": leaf.drift,
                            "--leaf-amp": leaf.amp,
                            "--leaf-flutter-dur": leaf.flutterDur,
                            "--leaf-opacity": leaf.opacity,
                        }}
                    >
                        <img
                            src="/assets/maple-leave-single.png"
                            alt=""
                            draggable="false"
                            className="pl2-leaf-img"
                        />
                    </div>
                ))}

                <div className="pl2-grass-wrap">
                    <img
                        src="/assets/grass.png"
                        alt=""
                        draggable="false"
                        className="pl2-grass-img"
                    />
                </div>
            </div>

            {/* Minimal bottom hairline progress indicator */}
            <div aria-hidden="true" className="pl2-loader">
                <div className="pl2-loader-track">
                    <div
                        className="pl2-loader-fill"
                        style={{ transform: `scaleX(${progress})` }}
                    />
                </div>
            </div>
        </div>
    );
}
