import NewMistEffect from "./NewMistEffect";
import NewMapleTree from "./NewMapleTree";
import NewFallingLeaves from "./NewFallingLeaves";

const HERO_NAME_JP = "クマール";

export default function NewHeroLayers() {
    return (
        <div aria-hidden="true" className="new-hero-layers">
            {/* Layer 01: Sky & pale red sun (deepest plane: lags behind scroll) */}
            <div className="new-hero-background" data-nh-scroll="140">
                <div className="new-hero-plane new-hero-plane--full" data-nh-mx="-6" data-nh-my="-4">
                    <img
                        src="/assets/hero/sun-bg.webp"
                        alt=""
                        draggable="false"
                        loading="eager"
                        fetchPriority="high"
                        decoding="sync"
                        className="new-hero-background-img"
                        data-nh-enter="sky"
                    />
                </div>
            </div>

            {/* Layer 01b: Japanese name (クマール) between sky and mountains */}
            <div className="new-hero-jp-name" data-nh-scroll="105">
                <div className="new-hero-plane" data-nh-mx="-10" data-nh-my="-6">
                    <div className="new-hero-jp-name-text" data-nh-enter="jp-name">
                        {HERO_NAME_JP}
                    </div>
                </div>
            </div>

            {/* Layer 02: Distant & central mountains */}
            <div className="new-hero-mountains" data-nh-scroll="75">
                <div className="new-hero-plane" data-nh-mx="-16" data-nh-my="-10">
                    <img
                        src="/assets/hero/mountains.webp"
                        alt=""
                        draggable="false"
                        loading="eager"
                        decoding="async"
                        className="new-hero-mountains-img"
                        data-nh-enter="mountains"
                    />
                </div>
            </div>

            {/* Atmospheric mist: background valley band separating mountains & temple */}
            <div className="new-hero-mist-wrap new-hero-mist-wrap--bg" data-nh-scroll="45">
                <NewMistEffect layer="background" />
            </div>

            {/* Layer 03: Japanese pagoda, waterfall, Torii gate, bridge & water */}
            <div className="new-hero-temple" data-nh-scroll="-15">
                <div className="new-hero-plane" data-nh-mx="-28" data-nh-my="-16">
                    <img
                        src="/assets/hero/temple.webp"
                        alt=""
                        draggable="false"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="new-hero-temple-img"
                        data-nh-enter="temple"
                    />
                </div>
            </div>

            {/* Atmospheric smoke effect between temple and samurai */}
            <div className="new-hero-mist-wrap new-hero-mist-wrap--mid" data-nh-scroll="-35">
                <div className="new-hero-plane" data-nh-mx="-34" data-nh-my="-18">
                    <NewMistEffect layer="middle" />
                </div>
            </div>

            {/* Layer 04: Samurai warrior & rocky foreground */}
            <div className="new-hero-samurai" data-nh-scroll="-60">
                <div className="new-hero-plane" data-nh-mx="-44" data-nh-my="-24">
                    <img
                        src="/assets/hero/samurai.png"
                        alt=""
                        draggable="false"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="new-hero-samurai-img"
                        data-nh-enter="samurai"
                    />
                </div>
            </div>

            {/* Atmospheric mist: foreground band */}
            <NewMistEffect layer="foreground" />

            {/* Maple tree branches in upper-right */}
            <NewMapleTree />

            {/* Independent falling maple leaves */}
            <NewFallingLeaves />

            {/* Layer 05: Foreground grass & red plants (closest, fastest) */}
            <div className="new-hero-grass" data-nh-scroll="-90">
                <div className="new-hero-plane" data-nh-mx="-66" data-nh-my="-34">
                    <img
                        src="/assets/hero/grass.png"
                        alt=""
                        draggable="false"
                        loading="eager"
                        decoding="async"
                        className="new-hero-grass-img"
                        data-nh-enter="grass"
                    />
                </div>
            </div>

            {/* Soft warm-ivory bottom blend so foreground rocks/water transition seamlessly */}
            <div className="new-hero-bottom-blend" />
        </div>
    );
}
