import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    ArrowUpIcon,
    ArrowUpRightIcon,
    CheckIcon,
    CopyIcon,
    GitHubIcon,
    InstagramIcon,
    LinkedInIcon,
    MailIcon,
    MapPinIcon,
} from "./Icons";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "kumarpersonalacc11@gmail.com";

const QUICK_LINKS = [
    { label: "Home", jp: "ホーム", href: "/#home" },
    { label: "About", jp: "私", href: "/about" },
    { label: "Projects", jp: "作品", href: "/#projects" },
    { label: "Experience", jp: "経験", href: "/about#experience" },
];

const SOCIAL_LINKS = [
    { label: "GitHub", href: "https://github.com/udhayakumar7", Icon: GitHubIcon },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kumar-d-85985a18a/", Icon: LinkedInIcon },
    { label: "Instagram", href: "https://www.instagram.com/ig_udhaya_kumar/", Icon: InstagramIcon },
];

const FOCUS_RING =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1E1E]";

function formatIndiaTime() {
    return new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    }).format(new Date());
}

export default function ContactFooter() {
    const footerRef = useRef(null);
    const bgImgRef = useRef(null);
    const [copied, setCopied] = useState(false);
    const [indiaTime, setIndiaTime] = useState(formatIndiaTime);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setIndiaTime(formatIndiaTime());
        }, 30000);
        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => {
        const footer = footerRef.current;
        if (!footer) return;

        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                gsap.fromTo(
                    "[data-footer-reveal]",
                    { y: 24, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.85,
                        stagger: 0.1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: footer,
                            start: "top 78%",
                            once: true,
                        },
                    }
                );

                if (bgImgRef.current) {
                    gsap.fromTo(
                        bgImgRef.current,
                        { yPercent: -3, scale: 1.08 },
                        {
                            yPercent: 0,
                            scale: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: footer,
                                start: "top bottom",
                                end: "bottom bottom",
                                scrub: 1.2,
                            },
                        }
                    );
                }
            }, footerRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback to mailto if clipboard access is unavailable
            window.location.href = `mailto:${EMAIL}`;
        }
    };

    const year = new Date().getFullYear();

    return (
        <footer
            id="contact"
            ref={footerRef}
            className="relative z-0 flex min-h-screen scroll-mt-20 flex-col justify-between overflow-hidden bg-[#F7F2E8] pb-8 pt-28 text-[#1E1E1E] md:pt-32"
        >
            {/* Sumi-e mountain & water background */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <img
                    ref={bgImgRef}
                    src="/assets/contact.webp"
                    alt=""
                    draggable="false"
                    className="h-full w-full object-cover object-bottom will-change-transform"
                />
                {/* Top fade into #F7F2E8 section above */}
                <div
                    className="absolute inset-x-0 top-0 h-40"
                    style={{
                        background:
                            "linear-gradient(to bottom, #F7F2E8 0%, rgba(247, 242, 232, 0.7) 42%, rgba(247, 242, 232, 0) 100%)",
                    }}
                />
                {/* Soft bottom mist veil for crisp footer text contrast */}
                <div
                    className="absolute inset-x-0 bottom-0 h-64"
                    style={{
                        background:
                            "linear-gradient(to top, rgba(247, 242, 232, 0.92) 0%, rgba(247, 242, 232, 0.42) 55%, rgba(247, 242, 232, 0) 100%)",
                    }}
                />
            </div>

            {/* Main contact callout */}
            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
                <div data-footer-reveal className="flex items-center gap-3">
                    <span aria-hidden="true" className="inline-block h-2 w-2 bg-[#E8101A]" />
                    <span className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.28em] text-[#4A4A4C]">
                        <span className="font-['Shippori_Mincho',serif] tracking-[0.18em]">連絡</span> · Get In Touch
                    </span>
                </div>

                <h2
                    data-footer-reveal
                    className="mt-4 max-w-3xl font-['Tsushima','Zen_Kaku_Gothic_New',sans-serif] text-4xl font-bold leading-[1.15] tracking-[0.02em] text-[#1E1E1E] sm:text-5xl md:text-6xl"
                >
                    Let&apos;s build something <span className="text-[#E8101A]">timeless</span>.
                </h2>

                <p
                    data-footer-reveal
                    className="mt-4 max-w-xl font-['Zen_Kaku_Gothic_New',sans-serif] text-sm leading-relaxed text-[#4A4A4C] md:text-base"
                >
                    Open to full-stack MERN engineering roles, freelance product builds, and thoughtful web design collaborations.
                </p>

                {/* Direct email & copy actions */}
                <div data-footer-reveal className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                        href={`mailto:${EMAIL}`}
                        className={`group inline-flex items-center gap-2.5 border-b border-[#E8101A] pb-1.5 font-['Shippori_Mincho',serif] text-lg font-semibold text-[#1E1E1E] transition-colors duration-200 hover:text-[#E8101A] md:text-2xl ${FOCUS_RING}`}
                    >
                        <MailIcon size={20} className="text-[#E8101A]" />
                        <span>{EMAIL}</span>
                        <ArrowUpRightIcon
                            size={18}
                            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                    </a>

                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        className={`inline-flex items-center gap-2 border border-[#1E1E1E]/25 bg-[#F7F2E8]/80 px-3.5 py-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.18em] text-[#1E1E1E] backdrop-blur-xs transition-colors duration-200 hover:border-[#E8101A] hover:text-[#E8101A] ${FOCUS_RING}`}
                    >
                        {copied ? (
                            <>
                                <CheckIcon size={14} className="text-[#E8101A]" />
                                <span>Copied</span>
                            </>
                        ) : (
                            <>
                                <CopyIcon size={14} />
                                <span>Copy Email</span>
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Footer grid + bottom bar */}
            <div className="relative z-10 mx-auto mt-16 w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
                <div className="grid gap-10 border-t border-[#1E1E1E]/15 pt-10 md:grid-cols-3 md:gap-8">
                    {/* Brand & availability */}
                    <div data-footer-reveal className="space-y-4">
                        <div className="flex items-center gap-3">
                            <img
                                src="/assets/logo.png"
                                alt="KD.CODE"
                                draggable="false"
                                className="h-9 w-auto"
                            />
                            <span
                                aria-hidden="true"
                                className="grid h-7 w-7 place-items-center bg-[#E8101A] font-['Shippori_Mincho',serif] text-sm font-bold text-[#F7F2E8]"
                            >
                                匠
                            </span>
                        </div>
                        <p className="font-['Zen_Kaku_Gothic_New',sans-serif] text-sm text-[#4A4A4C]">
                            Kumar · Full Stack MERN Developer &amp; Web Designer
                        </p>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs text-[#4A4A4C]">
                            <span className="inline-flex items-center gap-2 text-[#1E1E1E]">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E8101A] opacity-60 motion-reduce:hidden" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E8101A]" />
                                </span>
                                Available for projects
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <MapPinIcon size={14} className="text-[#4A4A4C]" />
                                India · {indiaTime} IST
                            </span>
                        </div>
                    </div>

                    {/* Quick navigation */}
                    <div data-footer-reveal>
                        <h3 className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.22em] text-[#4A4A4C]">
                            Navigate
                        </h3>
                        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
                            {QUICK_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        to={link.href}
                                        className={`group inline-flex items-baseline gap-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.18em] text-[#1E1E1E] transition-colors duration-200 hover:text-[#E8101A] ${FOCUS_RING}`}
                                    >
                                        <span>{link.label}</span>
                                        <span className="font-['Shippori_Mincho',serif] text-[10px] text-[#4A4A4C] opacity-60 transition-opacity group-hover:opacity-100">
                                            {link.jp}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social & direct channels */}
                    <div data-footer-reveal>
                        <h3 className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.22em] text-[#4A4A4C]">
                            Connect
                        </h3>
                        <ul className="mt-4 flex flex-col gap-2.5">
                            {SOCIAL_LINKS.map((item) => {
                                const Icon = item.Icon;
                                return (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className={`group inline-flex items-center gap-2.5 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.18em] text-[#1E1E1E] transition-colors duration-200 hover:text-[#E8101A] ${FOCUS_RING}`}
                                        >
                                            <Icon size={15} className="text-[#4A4A4C] transition-colors group-hover:text-[#E8101A]" />
                                            <span>{item.label}</span>
                                            <ArrowUpRightIcon
                                                size={13}
                                                className="opacity-50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                            />
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                {/* Bottom copyright & back-to-top */}
                <div
                    data-footer-reveal
                    className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#1E1E1E]/15 pt-6 sm:flex-row sm:items-center"
                >
                    <p className="font-['Zen_Kaku_Gothic_New',sans-serif] text-xs tracking-[0.12em] text-[#4A4A4C]">
                        © {year} Kumar · Crafted with craft &amp; ink.
                    </p>

                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className={`group inline-flex cursor-pointer items-center gap-2 font-['Zen_Kaku_Gothic_New',sans-serif] text-xs uppercase tracking-[0.2em] text-[#1E1E1E] transition-colors duration-200 hover:text-[#E8101A] ${FOCUS_RING}`}
                    >
                        <span>Back to top</span>
                        <ArrowUpIcon
                            size={14}
                            className="transition-transform duration-200 group-hover:-translate-y-0.5"
                        />
                    </button>
                </div>
            </div>
        </footer>
    );
}
