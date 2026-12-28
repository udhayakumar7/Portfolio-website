import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const NAV_LINKS = [
    { label: "Home", jp: "ホーム", to: "/#home", id: "home" },
    { label: "About", jp: "私", to: "/about", id: "about" },
    { label: "Projects", jp: "作品", to: "/#projects", id: "projects" },
    { label: "Exp", jp: "経験", to: "/about#experience", id: "experience" },
    { label: "Contact", jp: "連絡", to: "/#contact", id: "contact" },
];

const FOCUS_RING =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E1E1E]";

export default function Navbar() {
    const prefersReducedMotion = useReducedMotion();
    const { pathname, hash } = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [spy, setSpy] = useState({ key: "/#home", id: "home" });
    const [menuOpen, setMenuOpen] = useState(false);

    const routeKey = `${pathname}${hash}`;
    const defaultRouteId =
        pathname === "/about"
            ? hash === "#experience"
                ? "experience"
                : hash === "#contact"
                  ? "contact"
                  : "about"
            : hash === "#projects"
              ? "projects"
              : hash === "#contact"
                ? "contact"
                : "home";

    const activeId = spy.key === routeKey ? spy.id : defaultRouteId;

    // Track scroll past 60px for header background & height transition
    useEffect(() => {
        const updateScrolled = () => setScrolled(window.scrollY > 60);
        updateScrolled();
        window.addEventListener("scroll", updateScrolled, { passive: true });
        return () => window.removeEventListener("scroll", updateScrolled);
    }, []);

    // Detect active section with IntersectionObserver across / and /about
    useEffect(() => {
        const key = `${pathname}${hash}`;

        if (pathname === "/") {
            const sections = ["home", "projects", "contact"]
                .map((id) => document.getElementById(id))
                .filter(Boolean);
            if (sections.length === 0) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    const visible = entries
                        .filter((entry) => entry.isIntersecting)
                        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                    if (visible.length > 0) {
                        setSpy({ key, id: visible[0].target.id });
                    }
                },
                { threshold: 0.35 }
            );

            sections.forEach((section) => observer.observe(section));
            return () => observer.disconnect();
        }

        if (pathname === "/about") {
            const onScrollTop = () => {
                if (window.scrollY < 260) {
                    setSpy({ key, id: "about" });
                }
            };
            window.addEventListener("scroll", onScrollTop, { passive: true });

            const observer = new IntersectionObserver(
                (entries) => {
                    if (window.scrollY < 260) {
                        setSpy({ key, id: "about" });
                        return;
                    }
                    const visible = entries
                        .filter((entry) => entry.isIntersecting)
                        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                    if (visible.length > 0) {
                        setSpy({ key, id: visible[0].target.id });
                    }
                },
                { threshold: 0.35 }
            );

            const observed = new Set();
            const attachTargets = () => {
                ["experience", "contact"].forEach((id) => {
                    const el = document.getElementById(id);
                    if (el && !observed.has(el)) {
                        observed.add(el);
                        observer.observe(el);
                    }
                });
            };
            attachTargets();

            // Catch lazy-loaded sections on /about once mounted
            const mo = new MutationObserver(() => {
                attachTargets();
                if (observed.size >= 2) mo.disconnect();
            });
            mo.observe(document.body, { childList: true, subtree: true });

            return () => {
                mo.disconnect();
                window.removeEventListener("scroll", onScrollTop);
                observer.disconnect();
            };
        }
    }, [pathname, hash]);

    const handleNavClick = (targetId, e) => {
        setMenuOpen(false);
        const scrollBehavior = prefersReducedMotion ? "auto" : "smooth";

        if (pathname === "/about" && targetId === "about") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: scrollBehavior });
            setSpy({ key: routeKey, id: "about" });
            return;
        }

        if (pathname === "/about" && (targetId === "experience" || targetId === "contact")) {
            const el = document.getElementById(targetId);
            if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: scrollBehavior });
                setSpy({ key: routeKey, id: targetId });
            }
            return;
        }

        if (pathname === "/" && targetId !== "about" && targetId !== "experience") {
            const el = document.getElementById(targetId);
            if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: scrollBehavior });
                setSpy({ key: routeKey, id: targetId });
            }
        }
    };

    // Lock body scroll and listen for Escape while mobile overlay is open
    useEffect(() => {
        if (!menuOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                setMenuOpen(false);
            }
        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [menuOpen]);

    const enterTransition = (index) =>
        prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.45, delay: 0.6 + index * 0.08, ease: "easeOut" };

    const navTransition = prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.3, ease: "easeOut" };

    return (
        <>
            {/* Soft cream gradient behind transparent navbar for readability over maple branches */}
            <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ opacity: !scrolled && !menuOpen ? 1 : 0 }}
                transition={navTransition}
                className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[90px] bg-gradient-to-b from-[#F7F2E8]/90 via-[#F7F2E8]/55 to-transparent"
            />

            <motion.header
                initial={false}
                animate={{
                    height: scrolled ? 60 : 72,
                    backgroundColor:
                        scrolled && !menuOpen ? "rgba(247, 242, 232, 0.9)" : "rgba(247, 242, 232, 0)",
                    borderBottomColor:
                        scrolled && !menuOpen ? "rgba(30, 30, 30, 0.15)" : "rgba(30, 30, 30, 0)",
                }}
                transition={navTransition}
                className={`fixed inset-x-0 top-0 z-50 border-b border-solid ${scrolled && !menuOpen ? "backdrop-blur-md" : ""
                    }`}
            >
                <nav
                    aria-label="Main"
                    className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16 xl:px-20"
                >
                    {/* Logo */}
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={enterTransition(0)}
                        className="inline-flex shrink-0 items-center"
                    >
                        <Link
                            to="/#home"
                            onClick={() => handleNavClick("home")}
                            className={`inline-flex shrink-0 items-center ${FOCUS_RING}`}
                        >
                            <img
                                src="/assets/logo.png"
                                alt="KD.CODE Home"
                                draggable="false"
                                className="h-10 w-auto md:h-12"
                            />
                        </Link>
                    </motion.div>

                    {/* Desktop links */}
                    <ul className="hidden items-center gap-6 md:flex lg:gap-8">
                        {NAV_LINKS.map((link, i) => {
                            const isActive = activeId === link.id;
                            return (
                                <motion.li
                                    key={link.id}
                                    initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={enterTransition(i + 1)}
                                >
                                    <Link
                                        to={link.to}
                                        onClick={(e) => handleNavClick(link.id, e)}
                                        aria-current={isActive ? "page" : undefined}
                                        className={`group  font-semibold relative flex flex-col items-center pt-1 font-['Zen_Kaku_Gothic_New',sans-serif] text-[14px] uppercase tracking-[0.2em] transition-colors duration-200 hover:text-[#E8101A] ${isActive ? "text-[#E8101A]" : "text-[#1E1E1E]"
                                            } ${FOCUS_RING}`}
                                    >
                                        {isActive && (
                                            <span
                                                aria-hidden="true"
                                                className="absolute -top-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 bg-[#E8101A]"
                                            />
                                        )}
                                        <span>{link.label}</span>
                                        <span
                                            className={`mt-0.5 font-['Shippori_Mincho',serif] text-[10px] tracking-[0.12em] text-[#4A4A4C] transition-opacity duration-200 group-hover:opacity-100 ${isActive ? "opacity-100" : "opacity-50"
                                                }`}
                                        >
                                            {link.jp}
                                        </span>
                                    </Link>
                                </motion.li>
                            );
                        })}
                    </ul>

                    {/* Mobile hamburger button (two charcoal lines -> X) */}
                    <motion.button
                        type="button"
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-nav-overlay"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={enterTransition(1)}
                        className={`relative flex h-11 w-11 items-center justify-center md:hidden ${FOCUS_RING}`}
                    >
                        <motion.span
                            aria-hidden="true"
                            animate={menuOpen ? { y: 0, rotate: 45 } : { y: -4, rotate: 0 }}
                            transition={
                                prefersReducedMotion ? { duration: 0 } : { duration: 0.25, ease: "easeInOut" }
                            }
                            className="absolute block h-[1.5px] w-6 bg-[#1E1E1E]"
                        />
                        <motion.span
                            aria-hidden="true"
                            animate={menuOpen ? { y: 0, rotate: -45 } : { y: 4, rotate: 0 }}
                            transition={
                                prefersReducedMotion ? { duration: 0 } : { duration: 0.25, ease: "easeInOut" }
                            }
                            className="absolute block h-[1.5px] w-6 bg-[#1E1E1E]"
                        />
                    </motion.button>
                </nav>
            </motion.header>

            {/* Mobile full-screen overlay */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        id="mobile-nav-overlay"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Mobile navigation"
                        initial={prefersReducedMotion ? false : { y: "-100%" }}
                        animate={{ y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { y: "-100%" }}
                        transition={
                            prefersReducedMotion
                                ? { duration: 0 }
                                : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                        }
                        className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#F7F2E8] md:hidden"
                    >
                        {/* Traditional double-line frame (inset 16px and 20px) */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-4 border border-[#1E1E1E]"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-5 border border-[#1E1E1E]/25"
                        />

                        <ul className="relative z-10 flex flex-col items-center gap-7 text-center">
                            {NAV_LINKS.map((link, i) => {
                                const isActive = activeId === link.id;
                                return (
                                    <motion.li
                                        key={link.id}
                                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={
                                            prefersReducedMotion
                                                ? { duration: 0 }
                                                : { duration: 0.35, delay: 0.12 + i * 0.07, ease: "easeOut" }
                                        }
                                    >
                                        <Link
                                            to={link.to}
                                            onClick={(e) => handleNavClick(link.id, e)}
                                            aria-current={isActive ? "page" : undefined}
                                            className={`group flex flex-col items-center transition-colors duration-200 hover:text-[#E8101A] ${isActive ? "text-[#E8101A]" : "text-[#1E1E1E]"
                                                } ${FOCUS_RING}`}
                                        >
                                            <span className="font-['Shippori_Mincho',serif] text-[32px] leading-tight">
                                                {link.label}
                                            </span>
                                            <span className="mt-1 font-['Shippori_Mincho',serif] text-xs tracking-[0.2em] text-[#4A4A4C]">
                                                {link.jp}
                                            </span>
                                        </Link>
                                    </motion.li>
                                );
                            })}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
