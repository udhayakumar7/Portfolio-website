export default function NewHeroContent() {
    return (
        <div className="new-hero-content-wrap">
            <div className="new-hero-content" data-nh-scroll="-45">
                <div className="new-hero-plane" data-nh-mx="8" data-nh-my="5">
                    <div aria-hidden="true" className="new-hero-content-veil" />

                    <div className="new-hero-eyebrow" data-nh-enter="eyebrow">
                        <span aria-hidden="true" className="new-hero-eyebrow-line" />
                        <span className="new-hero-eyebrow-text">SOFTWARE ENGINEER</span>
                    </div>

                    <h1 className="new-hero-heading">
                        <span className="new-hero-heading-mask">
                            <span className="new-hero-heading-line" data-nh-enter="line">
                                Building digital
                            </span>
                        </span>
                        <span className="new-hero-heading-mask">
                            <span className="new-hero-heading-line" data-nh-enter="line">
                                experiences.
                            </span>
                        </span>
                    </h1>

                    <p className="new-hero-description" data-nh-enter="desc">
                        I&apos;m Kumar, a software engineer focused on creating modern, fast, and reliable web applications.
                    </p>

                    <div className="new-hero-actions" data-nh-enter="cta">
                        <a href="#projects" className="new-hero-cta-primary">
                            <span>EXPLORE MY WORK</span>
                            <span aria-hidden="true" className="new-hero-cta-arrow">
                                →
                            </span>
                        </a>

                        <a href="#contact" className="new-hero-cta-secondary">
                            <span>CONTACT</span>
                            <span aria-hidden="true" className="new-hero-cta-underline" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
