import { useCallback, useEffect, useRef, useState } from "react";
import "./Preloader.css";

const TOTAL_FRAMES = 192;
const BATCH_SIZE = 6;
const FRAME_INTERVAL_MS = 28; // ~35fps across 192 frames (~5.4s)
const HOLD_BEFORE_EXIT_MS = 180;
const SAFETY_TIMEOUT_MS = 12000;
const EXIT_FALLBACK_MS = 1050;

function getFrameUrl(frameNumber) {
    return `/preloader/frames/webp/frame_${String(frameNumber).padStart(5, "0")}.webp`;
}

export default function Preloader({ onFinish }) {
    const statusRef = useRef(new Array(TOTAL_FRAMES).fill("idle"));
    const imagesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
    const currentIndexRef = useRef(1);
    const allSettledRef = useRef(false);
    const finishedRef = useRef(false);

    const [prefersReducedMotion] = useState(
        () =>
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const [framePair, setFramePair] = useState({ current: 1, prev: 1 });
    const [hasEntered, setHasEntered] = useState(false);
    const [loadedCount, setLoadedCount] = useState(0);
    const [playbackDone, setPlaybackDone] = useState(false);
    const [siteReady, setSiteReady] = useState(false);
    const [isExiting, setIsExiting] = useState(false);

    const completeExit = useCallback(() => {
        if (finishedRef.current) return;
        finishedRef.current = true;
        onFinish?.();
    }, [onFinish]);

    // Lock body scroll while preloader covers the viewport
    useEffect(() => {
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prevOverflow;
        };
    }, []);

    // Track real website readiness (window load + document fonts) with safety fallback
    useEffect(() => {
        let cancelled = false;
        let loadDone = document.readyState === "complete";
        let fontsDone = false;

        const maybeMarkReady = () => {
            if (!cancelled && loadDone && fontsDone) {
                setSiteReady(true);
            }
        };

        const onWindowLoad = () => {
            loadDone = true;
            maybeMarkReady();
        };

        if (!loadDone) {
            window.addEventListener("load", onWindowLoad);
        }

        if (document.fonts?.ready) {
            document.fonts.ready.then(() => {
                fontsDone = true;
                maybeMarkReady();
            });
        } else {
            fontsDone = true;
            maybeMarkReady();
        }

        const safetyTimer = window.setTimeout(() => {
            if (!cancelled) {
                allSettledRef.current = true;
                setHasEntered(true);
                setSiteReady(true);
                setPlaybackDone(true);
            }
        }, SAFETY_TIMEOUT_MS);

        return () => {
            cancelled = true;
            window.removeEventListener("load", onWindowLoad);
            window.clearTimeout(safetyTimer);
        };
    }, []);

    // Progressive batch preloader across all 192 WebP frames
    useEffect(() => {
        let cancelled = false;
        statusRef.current.fill("idle");
        imagesRef.current.fill(null);
        currentIndexRef.current = 1;
        allSettledRef.current = false;

        const preloadSingle = (frameNumber) =>
            new Promise((resolve) => {
                const idx = frameNumber - 1;
                const img = new Image();
                img.decoding = "async";

                const finalize = async (status) => {
                    if (status === "loaded" && typeof img.decode === "function") {
                        try {
                            await img.decode();
                        } catch {
                            // Ignore decode errors; cached image still paints normally
                        }
                    }
                    if (cancelled) {
                        resolve(status);
                        return;
                    }
                    statusRef.current[idx] = status;
                    if (status === "loaded") {
                        imagesRef.current[idx] = img;
                    }
                    const settledTotal = statusRef.current.reduce(
                        (count, item) => count + (item !== "idle" ? 1 : 0),
                        0
                    );
                    setLoadedCount(settledTotal);
                    resolve(status);
                };

                img.onload = () => {
                    finalize("loaded");
                };
                img.onerror = () => {
                    finalize("error");
                };
                img.src = getFrameUrl(frameNumber);
            });

        const runPreload = async () => {
            if (prefersReducedMotion) {
                await preloadSingle(1);
                if (cancelled) return;
                window.requestAnimationFrame(() => {
                    if (!cancelled) setHasEntered(true);
                });
                await preloadSingle(TOTAL_FRAMES);
                if (!cancelled) {
                    if (statusRef.current[TOTAL_FRAMES - 1] === "loaded") {
                        setFramePair({ current: TOTAL_FRAMES, prev: 1 });
                    }
                    allSettledRef.current = true;
                    setPlaybackDone(true);
                }
                return;
            }

            // Load frame 1 first so the opening artwork fades in smoothly right away
            await preloadSingle(1);
            if (cancelled) return;

            window.requestAnimationFrame(() => {
                if (!cancelled) setHasEntered(true);
            });

            for (let start = 2; start <= TOTAL_FRAMES; start += BATCH_SIZE) {
                if (cancelled) break;
                const batch = [];
                for (let n = start; n < start + BATCH_SIZE && n <= TOTAL_FRAMES; n++) {
                    batch.push(preloadSingle(n));
                }
                await Promise.all(batch);
            }

            if (!cancelled) {
                allSettledRef.current = true;
            }
        };

        runPreload();

        return () => {
            cancelled = true;
        };
    }, [prefersReducedMotion]);

    // Sequential frame indexer (JS controls indexing only; visuals are pure CSS)
    useEffect(() => {
        if (!hasEntered || playbackDone || prefersReducedMotion) return;

        let rafId = 0;
        let lastSwitchTime = performance.now();

        const step = (now) => {
            if (now - lastSwitchTime >= FRAME_INTERVAL_MS) {
                let candidate = currentIndexRef.current + 1;

                // Skip any frames that failed to load
                while (
                    candidate <= TOTAL_FRAMES &&
                    statusRef.current[candidate - 1] === "error"
                ) {
                    candidate += 1;
                }

                if (candidate > TOTAL_FRAMES) {
                    setPlaybackDone(true);
                    return;
                }

                const candidateStatus = statusRef.current[candidate - 1];
                if (candidateStatus === "loaded") {
                    const previous = currentIndexRef.current;
                    currentIndexRef.current = candidate;
                    lastSwitchTime = now;
                    setFramePair({ current: candidate, prev: previous });

                    if (candidate >= TOTAL_FRAMES) {
                        setPlaybackDone(true);
                        return;
                    }
                } else if (allSettledRef.current) {
                    setPlaybackDone(true);
                    return;
                }
            }

            rafId = window.requestAnimationFrame(step);
        };

        rafId = window.requestAnimationFrame(step);

        return () => {
            window.cancelAnimationFrame(rafId);
        };
    }, [hasEntered, playbackDone, prefersReducedMotion]);

    // Trigger CSS exit transition once both site readiness and frame playback complete
    useEffect(() => {
        if (!siteReady || !playbackDone || isExiting) return;

        const holdTimer = window.setTimeout(() => {
            setIsExiting(true);
        }, HOLD_BEFORE_EXIT_MS);

        return () => {
            window.clearTimeout(holdTimer);
        };
    }, [isExiting, playbackDone, siteReady]);

    // Fallback unmount timer if CSS transitionend is suppressed (e.g. reduced motion)
    useEffect(() => {
        if (!isExiting) return;
        const fallbackTimer = window.setTimeout(completeExit, EXIT_FALLBACK_MS);
        return () => {
            window.clearTimeout(fallbackTimer);
        };
    }, [completeExit, isExiting]);

    const handleTransitionEnd = (e) => {
        if (e.target === e.currentTarget && e.propertyName === "opacity" && isExiting) {
            completeExit();
        }
    };

    const totalExpected = prefersReducedMotion ? 2 : TOTAL_FRAMES;
    const assetRatio = Math.min(1, loadedCount / totalExpected);
    const percent =
        playbackDone && siteReady
            ? 100
            : Math.min(100, Math.round(assetRatio * 85 + (siteReady ? 15 : 0)));

    const rootClass = [
        "preloader",
        hasEntered ? "preloader--entered" : "",
        isExiting ? "preloader--exiting" : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div
            role="status"
            aria-live="polite"
            aria-label="Loading portfolio"
            onTransitionEnd={handleTransitionEnd}
            className={rootClass}
        >
            <div className="preloader-artwork">
                {framePair.prev !== framePair.current && (
                    <img
                        src={getFrameUrl(framePair.prev)}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className="preloader-frame"
                    />
                )}
                <img
                    src={getFrameUrl(framePair.current)}
                    alt="Sumi-e animation of a meditating samurai and an awakening spirit dragon"
                    draggable={false}
                    className="preloader-frame"
                />
            </div>

            <div aria-hidden="true" className="preloader-slash" />
            <div aria-hidden="true" className="preloader-exit-glint" />

            <div aria-hidden="true" className="preloader-status">
                <span>{String(percent).padStart(2, "0")}</span>
                <span className="preloader-status-unit">%</span>
            </div>

            <div aria-hidden="true" className="preloader-progress-track">
                <div
                    className="preloader-progress-fill"
                    style={{ transform: `scaleX(${percent / 100})` }}
                />
            </div>
        </div>
    );
}
