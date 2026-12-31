const FALLING_LEAVES = [
    { left: "6%", size: 50, dur: "17s", delay: "-4s", swayDur: "5.2s", rotStart: -18, rotEnd: 34, drift: "28px", depth: 1, mobile: false },
    { left: "14%", size: 44, dur: "20s", delay: "-11s", swayDur: "6.1s", rotStart: 12, rotEnd: -28, drift: "22px", depth: 1, mobile: true },
    { left: "50%", size: 48, dur: "18s", delay: "-6s", swayDur: "5.6s", rotStart: -22, rotEnd: 26, drift: "-34px", depth: 1, mobile: false },
    { left: "60%", size: 70, dur: "14.5s", delay: "-2.5s", swayDur: "4.4s", rotStart: 8, rotEnd: -42, drift: "-46px", depth: 2, mobile: true },
    { left: "69%", size: 54, dur: "16.5s", delay: "-9s", swayDur: "5.0s", rotStart: -14, rotEnd: 38, drift: "-26px", depth: 2, mobile: false },
    { left: "78%", size: 88, dur: "12.5s", delay: "-5s", swayDur: "3.9s", rotStart: 20, rotEnd: -30, drift: "-58px", depth: 3, mobile: true },
    { left: "86%", size: 60, dur: "15.5s", delay: "-13s", swayDur: "4.8s", rotStart: -28, rotEnd: 24, drift: "-42px", depth: 2, mobile: false },
    { left: "92%", size: 76, dur: "13.5s", delay: "-7.5s", swayDur: "4.2s", rotStart: 16, rotEnd: -36, drift: "-52px", depth: 3, mobile: true },
    { left: "96%", size: 46, dur: "19s", delay: "-15s", swayDur: "5.8s", rotStart: -10, rotEnd: 32, drift: "-30px", depth: 1, mobile: false },
];

export default function NewFallingLeaves() {
    return (
        <div aria-hidden="true" className="new-hero-leaves" data-nh-enter="leaves">
            {FALLING_LEAVES.map((leaf, index) => (
                <div
                    key={index}
                    data-nh-mx={-14 * leaf.depth}
                    data-nh-my={-9 * leaf.depth}
                    className={`new-hero-leaf-lane ${leaf.mobile ? "" : "new-hero-leaf-lane--desktop"}`}
                    style={{
                        left: leaf.left,
                        "--nh-leaf-dur": leaf.dur,
                        "--nh-leaf-delay": leaf.delay,
                        "--nh-leaf-sway-dur": leaf.swayDur,
                        "--nh-leaf-drift": leaf.drift,
                        "--nh-leaf-rot-start": `${leaf.rotStart}deg`,
                        "--nh-leaf-rot-end": `${leaf.rotEnd}deg`,
                    }}
                >
                    <div className="new-hero-leaf-fall">
                        <img
                            src="/assets/hero/maple-leave-single.png"
                            alt=""
                            draggable="false"
                            loading="lazy"
                            decoding="async"
                            className="new-hero-leaf-img"
                            style={{
                                width: `${leaf.size}px`,
                                filter: leaf.depth === 3 ? "blur(0.9px)" : undefined,
                            }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}
