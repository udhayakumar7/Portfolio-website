import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const STORAGE_KEY = "kd_samurai_runner_hi";
const LOGICAL_W = 960;
const LOGICAL_H = 250;
const GROUND_Y = 206;
const GRAVITY = 2150;
const FAST_FALL_GRAVITY = 3600;
const JUMP_VELOCITY = -670;
const BASE_SPEED = 360;
const MAX_SPEED = 780;

const FOCUS_RING =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1E1E]";

function playTone(enabled, freq, duration = 0.07, type = "triangle", gainVal = 0.05) {
    if (!enabled || typeof window === "undefined") return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(gainVal, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
        window.setTimeout(() => {
            ctx.close().catch(() => {});
        }, duration * 1000 + 80);
    } catch {
        // Ignore audio context blocks prior to user gesture
    }
}

function drawSamurai(ctx, state, ink, paper, crimson) {
    const x = 86;
    const y = state.playerY;
    const ducking = state.ducking && state.onGround;
    const bodyTop = ducking ? y - 30 : y - 50;

    ctx.save();

    // Soft ground shadow
    const shadowScale = Math.max(0.45, 1 - (GROUND_Y - y) / 140);
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.14 * shadowScale;
    ctx.beginPath();
    ctx.ellipse(x + 14, GROUND_Y + 3, 18 * shadowScale, 4 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Flowing crimson scarf
    const scarfWave = Math.sin(state.runTime * 15) * (state.running ? 5 : 1.5);
    ctx.strokeStyle = crimson;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + 8, bodyTop + 14);
    ctx.quadraticCurveTo(x - 10, bodyTop + 12 + scarfWave, x - 24, bodyTop + 18 - scarfWave * 0.6);
    ctx.stroke();

    // Cloak / torso
    ctx.fillStyle = ink;
    ctx.beginPath();
    if (ducking) {
        ctx.moveTo(x + 2, y - 6);
        ctx.lineTo(x + 30, y - 6);
        ctx.lineTo(x + 24, y - 24);
        ctx.lineTo(x + 4, y - 22);
    } else {
        ctx.moveTo(x + 4, y - 10);
        ctx.lineTo(x + 24, y - 10);
        ctx.lineTo(x + 20, y - 36);
        ctx.lineTo(x + 8, y - 36);
    }
    ctx.closePath();
    ctx.fill();

    // Katana scabbard angled across hip
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x - 12, bodyTop + 28);
    ctx.lineTo(x + 26, bodyTop + 18);
    ctx.stroke();
    ctx.strokeStyle = crimson;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x + 22, bodyTop + 19);
    ctx.lineTo(x + 28, bodyTop + 17.5);
    ctx.stroke();

    // Legs (2-frame crisp stride)
    const stride = state.onGround && state.running ? Math.sin(state.runTime * 22) * 7 : 0;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + 11, y - 11);
    ctx.lineTo(x + 11 + stride, y);
    ctx.moveTo(x + 18, y - 11);
    ctx.lineTo(x + 18 - stride, y);
    ctx.stroke();

    // Conical Kasa hat
    const hatX = ducking ? x + 20 : x + 14;
    const hatY = ducking ? y - 24 : y - 40;
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.moveTo(hatX - 18, hatY + 5);
    ctx.lineTo(hatX, hatY - 9);
    ctx.lineTo(hatX + 18, hatY + 5);
    ctx.quadraticCurveTo(hatX, hatY + 8, hatX - 18, hatY + 5);
    ctx.fill();

    // Hat highlight & red chin strap
    ctx.strokeStyle = paper;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.moveTo(hatX, hatY - 7);
    ctx.lineTo(hatX - 8, hatY + 4);
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.strokeStyle = crimson;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hatX - 4, hatY + 6);
    ctx.quadraticCurveTo(hatX, hatY + 11, hatX + 4, hatY + 6);
    ctx.stroke();

    ctx.restore();
}

function drawObstacle(ctx, obs, ink, paper, crimson) {
    ctx.save();
    if (obs.kind === "torii") {
        const { x, y, w, h } = obs;
        ctx.fillStyle = crimson;
        // Top lintel (kasagi)
        ctx.fillRect(x - 3, y, w + 6, 5);
        // Second beam
        ctx.fillRect(x + 2, y + 10, w - 4, 4);
        // Vertical pillars
        ctx.fillStyle = ink;
        ctx.fillRect(x + 5, y + 5, 5, h - 5);
        ctx.fillRect(x + w - 10, y + 5, 5, h - 5);
    } else if (obs.kind === "stakes") {
        const { x, y, w, h } = obs;
        ctx.fillStyle = ink;
        const spikes = w > 34 ? 3 : 2;
        const sw = w / spikes;
        for (let i = 0; i < spikes; i++) {
            const sx = x + i * sw;
            ctx.beginPath();
            ctx.moveTo(sx + 1, y + h);
            ctx.lineTo(sx + sw * 0.5, y);
            ctx.lineTo(sx + sw - 1, y + h);
            ctx.closePath();
            ctx.fill();
        }
        // Horizontal crimson lash bar
        ctx.fillStyle = crimson;
        ctx.fillRect(x, y + h * 0.55, w, 3);
    } else {
        // Spinning shuriken at duckable or jumpable height
        const cx = obs.x + obs.w * 0.5;
        const cy = obs.y + obs.h * 0.5;
        ctx.translate(cx, cy);
        ctx.rotate(obs.spin);
        ctx.fillStyle = ink;
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            ctx.lineTo(Math.cos(a) * 14, Math.sin(a) * 14);
            ctx.lineTo(Math.cos(a + 0.45) * 5, Math.sin(a + 0.45) * 5);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = crimson;
        ctx.beginPath();
        ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
        ctx.fill();
        void paper;
    }
    ctx.restore();
}

export default function SamuraiRunner() {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const prefersReducedMotion = Boolean(useReducedMotion());

    const [status, setStatus] = useState("idle"); // idle | running | gameover
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(() => {
        if (typeof window === "undefined") return 0;
        const saved = Number.parseInt(window.localStorage.getItem(STORAGE_KEY) || "0", 10);
        return Number.isFinite(saved) ? saved : 0;
    });
    const [soundOn, setSoundOn] = useState(true);
    const soundRef = useRef(true);

    useEffect(() => {
        soundRef.current = soundOn;
    }, [soundOn]);

    const statusRef = useRef("idle");
    const gameOverTimeRef = useRef(0);

    const gameRef = useRef({
        running: false,
        playerY: GROUND_Y,
        vy: 0,
        onGround: true,
        ducking: false,
        speed: BASE_SPEED,
        distance: 0,
        score: 0,
        lastMilestone: 0,
        nextSpawn: 360,
        obstacles: [],
        particles: [],
        groundDots: Array.from({ length: 28 }, (_, i) => ({
            x: i * 38 + ((i * 13) % 19),
            y: GROUND_Y + 8 + ((i * 7) % 14),
            w: 4 + ((i * 5) % 9),
        })),
        mountainsOffset: 0,
        runTime: 0,
    });

    const spawnParticles = useCallback((x, y, count, color) => {
        const list = gameRef.current.particles;
        for (let i = 0; i < count; i++) {
            list.push({
                x,
                y,
                vx: -80 - Math.random() * 120,
                vy: -40 - Math.random() * 110,
                size: 2 + Math.random() * 3,
                life: 0.45 + Math.random() * 0.25,
                maxLife: 0.7,
                color,
            });
        }
    }, []);

    const resetGame = useCallback(() => {
        const g = gameRef.current;
        g.running = true;
        g.playerY = GROUND_Y;
        g.vy = 0;
        g.onGround = true;
        g.ducking = false;
        g.speed = BASE_SPEED;
        g.distance = 0;
        g.score = 0;
        g.lastMilestone = 0;
        g.nextSpawn = 360;
        g.obstacles = [];
        g.particles = [];
        statusRef.current = "running";
        setStatus("running");
        setScore(0);
    }, []);

    const triggerJump = useCallback(() => {
        const now = performance.now();
        if (statusRef.current === "gameover") {
            if (now - gameOverTimeRef.current < 200) return;
            resetGame();
            playTone(soundRef.current, 420, 0.06);
            return;
        }
        if (statusRef.current === "idle") {
            resetGame();
        }

        const g = gameRef.current;
        if (g.onGround) {
            g.vy = JUMP_VELOCITY;
            g.onGround = false;
            g.ducking = false;
            spawnParticles(92, GROUND_Y, 5, "#4A4A4C");
            playTone(soundRef.current, 520, 0.07, "triangle");
        }
    }, [resetGame, spawnParticles]);

    const setDucking = useCallback((isDown) => {
        gameRef.current.ducking = isDown;
    }, []);

    // Keyboard controls scoped cleanly: Space only hijacks scroll while focused or running
    useEffect(() => {
        const onKeyDown = (e) => {
            const focusedInside =
                containerRef.current && containerRef.current.contains(document.activeElement);
            const activeGame = statusRef.current === "running";

            if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
                if (focusedInside || activeGame) {
                    e.preventDefault();
                    triggerJump();
                }
            } else if (e.code === "ArrowDown" || e.code === "KeyS") {
                if (focusedInside || activeGame) {
                    e.preventDefault();
                    setDucking(true);
                }
            }
        };

        const onKeyUp = (e) => {
            if (e.code === "ArrowDown" || e.code === "KeyS") {
                setDucking(false);
            }
        };

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("keyup", onKeyUp);
        };
    }, [setDucking, triggerJump]);

    // Canvas render loop
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let rafId = 0;
        let lastTime = performance.now();

        const syncSize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = LOGICAL_W * dpr;
            canvas.height = LOGICAL_H * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        syncSize();

        const step = (now) => {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            const g = gameRef.current;

            if (g.running) {
                g.runTime += dt;
                g.speed = Math.min(MAX_SPEED, BASE_SPEED + g.score * 0.42);
                const dx = g.speed * dt;
                g.distance += dx;
                g.mountainsOffset = (g.mountainsOffset + dx * 0.12) % LOGICAL_W;

                // Gravity & player physics
                if (!g.onGround) {
                    const grav = g.ducking ? FAST_FALL_GRAVITY : GRAVITY;
                    g.vy += grav * dt;
                    g.playerY += g.vy * dt;
                    if (g.playerY >= GROUND_Y) {
                        g.playerY = GROUND_Y;
                        g.vy = 0;
                        g.onGround = true;
                        spawnParticles(96, GROUND_Y, 4, "#4A4A4C");
                    }
                }

                // Spawn obstacles cleanly spaced by velocity
                g.nextSpawn -= dx;
                if (g.nextSpawn <= 0) {
                    const roll = Math.random();
                    let obs;
                    if (g.score > 120 && roll > 0.72) {
                        // Flying crimson shuriken: high enough to duck under cleanly
                        obs = {
                            kind: "shuriken",
                            x: LOGICAL_W + 30,
                            y: GROUND_Y - 56,
                            w: 26,
                            h: 26,
                            spin: 0,
                        };
                    } else if (roll > 0.38) {
                        obs = {
                            kind: "stakes",
                            x: LOGICAL_W + 30,
                            y: GROUND_Y - 34,
                            w: Math.random() > 0.5 ? 42 : 28,
                            h: 34,
                        };
                    } else {
                        obs = {
                            kind: "torii",
                            x: LOGICAL_W + 30,
                            y: GROUND_Y - 46,
                            w: 36,
                            h: 46,
                        };
                    }
                    g.obstacles.push(obs);
                    const minGap = 250 + g.speed * 0.32;
                    g.nextSpawn = minGap + Math.random() * 210;
                }

                // Move obstacles & check collisions
                const px = 86 + 6;
                const pw = 20;
                const ph = g.ducking && g.onGround ? 24 : 42;
                const py = g.playerY - ph;

                for (let i = g.obstacles.length - 1; i >= 0; i--) {
                    const o = g.obstacles[i];
                    o.x -= dx * (o.kind === "shuriken" ? 1.12 : 1);
                    if (o.kind === "shuriken") o.spin += dt * 11;

                    // Forgiving inset hitbox
                    const ox = o.x + 5;
                    const oy = o.y + 4;
                    const ow = o.w - 10;
                    const oh = o.h - 8;

                    const hit =
                        px < ox + ow && px + pw > ox && py < oy + oh && py + ph > oy;

                    if (hit) {
                        g.running = false;
                        statusRef.current = "gameover";
                        gameOverTimeRef.current = performance.now();
                        setStatus("gameover");
                        spawnParticles(100, g.playerY - 22, 12, "#E8101A");
                        playTone(soundRef.current, 170, 0.18, "sawtooth", 0.06);

                        setHighScore((prev) => {
                            const nextHi = Math.max(prev, g.score);
                            try {
                                window.localStorage.setItem(STORAGE_KEY, String(nextHi));
                            } catch {
                                // Ignore storage limits
                            }
                            return nextHi;
                        });
                    }

                    if (o.x + o.w < -40) {
                        g.obstacles.splice(i, 1);
                    }
                }

                // Ground pebble ticks
                for (const dot of g.groundDots) {
                    dot.x -= dx;
                    if (dot.x + dot.w < 0) {
                        dot.x = LOGICAL_W + Math.random() * 60;
                    }
                }

                // Score & 100-pt milestone chime
                const nextScore = Math.floor(g.distance / 28);
                if (nextScore !== g.score) {
                    g.score = nextScore;
                    setScore(nextScore);
                    const milestone = Math.floor(nextScore / 100);
                    if (milestone > g.lastMilestone && nextScore > 0) {
                        g.lastMilestone = milestone;
                        playTone(soundRef.current, 740, 0.09, "sine", 0.05);
                    }
                }
            } else if (!prefersReducedMotion) {
                g.runTime += dt * 0.45;
            }

            // Particles update
            for (let i = g.particles.length - 1; i >= 0; i--) {
                const p = g.particles[i];
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.vy += 420 * dt;
                p.life -= dt;
                if (p.life <= 0) g.particles.splice(i, 1);
            }

            // Subtle day/dusk inversion every 500 points (like Chrome Dino)
            const isDusk = Math.floor(g.score / 500) % 2 === 1;
            const bgColor = isDusk ? "#1E1E1E" : "#EFE9DB";
            const inkColor = isDusk ? "#F7F2E8" : "#1E1E1E";
            const crimson = "#E8101A";

            // Paint background
            ctx.fillStyle = bgColor;
            ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

            // Distant crimson sun disc
            ctx.save();
            ctx.fillStyle = crimson;
            ctx.globalAlpha = isDusk ? 0.24 : 0.12;
            ctx.beginPath();
            ctx.arc(LOGICAL_W * 0.78, 76, 42, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // Distant sumi mountain ridge parallax
            ctx.save();
            ctx.strokeStyle = inkColor;
            ctx.globalAlpha = 0.16;
            ctx.lineWidth = 2;
            for (let copy = 0; copy < 2; copy++) {
                const ox = copy * LOGICAL_W - g.mountainsOffset;
                ctx.beginPath();
                ctx.moveTo(ox, GROUND_Y);
                ctx.quadraticCurveTo(ox + 160, 128, ox + 300, 168);
                ctx.quadraticCurveTo(ox + 480, 96, ox + 680, 164);
                ctx.quadraticCurveTo(ox + 820, 120, ox + LOGICAL_W, GROUND_Y);
                ctx.stroke();
            }
            ctx.restore();

            // Ink horizon line + moving ground ticks
            ctx.strokeStyle = inkColor;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, GROUND_Y);
            ctx.lineTo(LOGICAL_W, GROUND_Y);
            ctx.stroke();

            ctx.fillStyle = inkColor;
            ctx.globalAlpha = 0.25;
            for (const dot of g.groundDots) {
                ctx.fillRect(dot.x, dot.y, dot.w, 1.5);
            }
            ctx.globalAlpha = 1;

            // Obstacles & Samurai & Particles
            for (const obs of g.obstacles) {
                drawObstacle(ctx, obs, inkColor, bgColor, crimson);
            }

            drawSamurai(ctx, g, inkColor, bgColor, crimson);

            for (const p of g.particles) {
                ctx.fillStyle = p.color;
                ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
                ctx.fillRect(p.x, p.y, p.size, p.size);
            }
            ctx.globalAlpha = 1;

            rafId = window.requestAnimationFrame(step);
        };

        rafId = window.requestAnimationFrame(step);
        return () => window.cancelAnimationFrame(rafId);
    }, [prefersReducedMotion, spawnParticles]);

    const formatScore = (n) => String(Math.min(99999, n)).padStart(5, "0");

    return (
        <section
            id="samurai-runner"
            aria-label="Samurai Runner mini-game"
            className="border-t border-[#1E1E1E]/15 bg-[#F7F2E8] py-14 md:py-20"
        >
            <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
                {/* Compact Header */}
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-3">
                            <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#E8101A]" />
                            <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.28em] text-[#4A4A4C]">
                                遊 · Postscript Arcade
                            </span>
                        </div>
                        <h2 className="font-['Tsushima','Shippori_Mincho',serif] text-2xl font-bold text-[#1E1E1E] sm:text-3xl">
                            Samurai{" "}
                            <em className="font-['Shippori_Mincho',serif] italic text-[#E8101A]">
                                Runner.
                            </em>
                        </h2>
                    </div>

                    <div className="flex items-center gap-5 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.2em] text-[#4A4A4C]">
                        <span>HI {formatScore(highScore)}</span>
                        <span className="font-bold text-[#1E1E1E]">{formatScore(score)}</span>
                        <button
                            type="button"
                            onClick={() => setSoundOn((s) => !s)}
                            className={`cursor-pointer border border-[#1E1E1E]/20 px-3 py-1.5 text-[11px] transition-colors duration-200 hover:border-[#E8101A] hover:text-[#E8101A] ${FOCUS_RING}`}
                        >
                            {soundOn ? "Sound On" : "Muted"}
                        </button>
                    </div>
                </div>

                {/* Canvas Arena */}
                <div
                    ref={containerRef}
                    tabIndex={0}
                    role="application"
                    aria-label="Samurai Runner game. Press Space or Up arrow to jump, Down arrow to duck, or click/tap to jump."
                    onClick={triggerJump}
                    className={`relative cursor-pointer overflow-hidden rounded-2xl border border-[#1E1E1E]/20 bg-[#EFE9DB] select-none ${FOCUS_RING}`}
                >
                    <canvas
                        ref={canvasRef}
                        className="block h-[190px] w-full sm:h-[240px]"
                    />

                    {/* Overlay prompts */}
                    {status !== "running" && (
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#F7F2E8]/35 px-4 text-center backdrop-blur-[1px]">
                            <span className="mb-1.5 font-['Shippori_Mincho',serif] text-2xl font-bold text-[#1E1E1E] sm:text-3xl">
                                {status === "gameover" ? "Fallen on the road." : "Ready to sprint."}
                            </span>
                            <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8101A] sm:text-xs">
                                {status === "gameover"
                                    ? "Press Space or Tap to Run Again"
                                    : "Press Space / ↑ / Tap to Jump · ↓ to Duck"}
                            </span>
                        </div>
                    )}
                </div>

                {/* Touch Controls for Mobile + Hint Row */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs tracking-[0.12em] text-[#4A4A4C]">
                        Space / W / ↑ jump · S / ↓ duck under flying shuriken
                    </p>

                    <div className="flex items-center gap-3 md:hidden">
                        <button
                            type="button"
                            onPointerDown={() => setDucking(true)}
                            onPointerUp={() => setDucking(false)}
                            onPointerLeave={() => setDucking(false)}
                            className={`border border-[#1E1E1E]/25 bg-[#EFE9DB] px-4 py-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.18em] text-[#1E1E1E] ${FOCUS_RING}`}
                        >
                            Duck
                        </button>
                        <button
                            type="button"
                            onClick={triggerJump}
                            className={`bg-[#1E1E1E] px-5 py-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs font-medium uppercase tracking-[0.18em] text-[#F7F2E8] hover:bg-[#E8101A] ${FOCUS_RING}`}
                        >
                            Jump
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
