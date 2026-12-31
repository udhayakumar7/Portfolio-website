const MIST_LAYERS = {
    background: {
        className: "new-hero-mist new-hero-mist--bg",
        tracks: [
            { className: "new-hero-mist-track new-hero-mist-track--bg-a" },
            { className: "new-hero-mist-track new-hero-mist-track--bg-b" },
        ],
    },
    middle: {
        className: "new-hero-mist new-hero-mist--mid",
        tracks: [
            { className: "new-hero-mist-track new-hero-mist-track--mid-a" },
            { className: "new-hero-mist-track new-hero-mist-track--mid-b" },
            { className: "new-hero-mist-track new-hero-mist-track--smoke-c" },
        ],
    },
    foreground: {
        className: "new-hero-mist new-hero-mist--fg",
        tracks: [
            { className: "new-hero-mist-track new-hero-mist-track--fg-a" },
        ],
    },
};

export default function NewMistEffect({ layer = "middle" }) {
    const config = MIST_LAYERS[layer] || MIST_LAYERS.middle;

    return (
        <div aria-hidden="true" className={config.className}>
            {config.tracks.map((track, idx) => (
                <div key={idx} className={track.className} />
            ))}
        </div>
    );
}
