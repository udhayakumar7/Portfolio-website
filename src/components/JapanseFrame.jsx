import { motion } from "motion/react"; // or "framer-motion" if you use the older package

const fade = (delay = 0) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 1.4, delay, ease: "easeOut" },
});

export default function JapaneseFrame() {
    return (
        <div className="pointer-events-none absolute inset-0 z-20 font-['Shippori_Mincho',serif] text-[#1E1E1E]">
            {/* 1. Double-line frame, like a mounted scroll */}
            <motion.div {...fade(0.2)} className="absolute inset-3 border border-[#1E1E1E]/70 md:inset-5">
                <div className="absolute inset-1 border border-[#1E1E1E]/25" />
            </motion.div>

            {/* 2. Left column: vertical role text + hanko seal (desktop only) */}
            <div className="absolute left-10 top-14 hidden flex-col items-center md:flex lg:left-14">
                <motion.p
                    {...fade(1.6)}
                    className="text-lg tracking-[0.4em] [writing-mode:vertical-rl] lg:text-xl"
                >
                    ウェブ開発者・デザイナー
                </motion.p>

                {/* Hanko seal: stamps in with a small scale-down */}
                <motion.div
                    initial={{ opacity: 0, scale: 1.7, rotate: -10 }}
                    animate={{ opacity: 0.95, scale: 1, rotate: -4 }}
                    transition={{ duration: 0.5, delay: 2.4, ease: "backIn" }}
                    className="mt-6 grid h-12 w-12 place-items-center bg-[#E8101A] text-2xl font-bold text-white lg:h-14 lg:w-14 lg:text-3xl"
                >
                    匠
                </motion.div>
            </div>

            {/* 3. Nobori banner (connect), swallowtail bottom, gently swaying */}
            <motion.a
                href="mailto:kumarpersonalacc11@gmail.com"
                aria-label="Connect by email"
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: [0, 1.6, 0, -1.6, 0] }}
                transition={{
                    opacity: { duration: 1.2, delay: 2.2 },
                    rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                }}
                style={{
                    transformOrigin: "50% 0%",
                    clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 93%, 0 100%)",
                }}
                className="pointer-events-auto absolute right-7 top-[48%] flex h-36 w-10 flex-col items-center justify-start gap-2 bg-[#E8101A] pt-4 text-white transition-colors hover:bg-[#B80F14] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1E1E] md:right-10 md:h-44 md:w-12 md:pt-5"
            >
                <span className="text-lg tracking-[0.3em] [writing-mode:vertical-rl] md:text-xl">連絡</span>

            </motion.a>

            {/* 4. Bottom centre: thin scroll cue */}
            <motion.div
                {...fade(2.8)}
                className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 md:bottom-10"
            >
                <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-[10px] uppercase tracking-[0.35em] text-[#4A4A4C]">
                    scroll
                </span>
                <motion.span
                    animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: "top" }}
                    className="block h-10 w-px bg-[#1E1E1E]"
                />
            </motion.div>
        </div>
    );
}