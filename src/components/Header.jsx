import { useEffect, useState, useRef } from "react";
import { FaRegSun, FaRegMoon } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import Logo from "./Logo";
import { useLanguage } from "../hooks/useLanguage";

const flagClassName =
    "w-5 h-3.5 rounded-[2px] shrink-0 shadow-xs ring-1 ring-black/10 dark:ring-white/15";

function ArgentinaFlag() {
    return (
        <svg viewBox="0 0 20 14" fill="none" aria-hidden="true" className={flagClassName}>
            <rect width="20" height="14" fill="#74ACDF" />
            <rect y="4.67" width="20" height="4.67" fill="#FFFFFF" />
            <circle cx="10" cy="7" r="1.4" fill="#F6B40E" />
        </svg>
    );
}

function USFlag() {
    return (
        <svg viewBox="0 0 20 14" fill="none" aria-hidden="true" className={flagClassName}>
            <rect width="20" height="14" fill="#FFFFFF" />
            <rect y="0" width="20" height="2" fill="#B22234" />
            <rect y="4" width="20" height="2" fill="#B22234" />
            <rect y="8" width="20" height="2" fill="#B22234" />
            <rect y="12" width="20" height="2" fill="#B22234" />
            <rect width="9" height="8" fill="#3C3B6E" />
            <circle cx="2.2" cy="2" r="0.6" fill="#FFFFFF" />
            <circle cx="4.5" cy="2" r="0.6" fill="#FFFFFF" />
            <circle cx="6.8" cy="2" r="0.6" fill="#FFFFFF" />
            <circle cx="3.35" cy="4" r="0.6" fill="#FFFFFF" />
            <circle cx="5.65" cy="4" r="0.6" fill="#FFFFFF" />
            <circle cx="2.2" cy="6" r="0.6" fill="#FFFFFF" />
            <circle cx="4.5" cy="6" r="0.6" fill="#FFFFFF" />
            <circle cx="6.8" cy="6" r="0.6" fill="#FFFFFF" />
        </svg>
    );
}

function Header() {
    const { language, toggleLanguage, t } = useLanguage();
    const [darkMode, setDarkMode] = useState(() =>
        typeof document !== "undefined"
            ? document.documentElement.classList.contains("dark")
            : true
    );
    const [activeSection, setActiveSection] = useState("about");
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", darkMode);
    }, [darkMode]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
            }
        };

        if (isMenuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
            document.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isMenuOpen]);

    useEffect(() => {
        const handleScroll = () => {
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
                setActiveSection("contact");
                return;
            }

            const sections = ["about", "skills", "projects", "contact"];
            const scrollPosition = window.scrollY + 140;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (
                    element &&
                    element.offsetTop <= scrollPosition &&
                    element.offsetTop + element.offsetHeight > scrollPosition
                ) {
                    setActiveSection(section);
                }
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const changeTheme = () => {
        setDarkMode((prev) => {
            const next = !prev;
            try {
                localStorage.setItem("theme", next ? "dark" : "light");
            } catch {
                // Ignore storage errors when site data is restricted
            }
            return next;
        });
    };

    const navLinks = [
        { id: "about", label: t.header.nav.about },
        { id: "skills", label: t.header.nav.skills },
        { id: "projects", label: t.header.nav.projects },
        { id: "contact", label: t.header.nav.contact },
    ];

    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            element.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start",
            });
            window.history.replaceState(null, "", `#${id}`);
            setActiveSection(id);
            setIsMenuOpen(false);
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center p-4">
            <motion.nav
                ref={menuRef}
                aria-label={t.header.navAria}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative w-full max-w-5xl flex items-center justify-center"
            >
                <div className="glass bg-white/80 dark:bg-zinc-950/75 border border-border/70 flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 shadow-lg shadow-black/5 dark:shadow-black/30">
                    <a
                        href="#about"
                        onClick={(e) => scrollToSection(e, "about")}
                        aria-label={t.header.homeAria}
                        className="inline-flex items-center pl-0.5 pr-3 border-r border-border/70 transition-transform hover:scale-105"
                    >
                        <Logo imgClassName="h-5 w-auto" />
                    </a>

                    {/* Desktop Navigation */}
                    <ul className="hidden md:flex items-center gap-1 pr-3 border-r border-border/70">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <li key={link.id}>
                                    <a
                                        href={`#${link.id}`}
                                        aria-current={isActive ? "location" : undefined}
                                        onClick={(e) => scrollToSection(e, link.id)}
                                        className={clsx(
                                            "relative block px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer",
                                            isActive
                                                ? "text-foreground font-semibold"
                                                : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        {link.label}
                                        {isActive && (
                                            <motion.div
                                                layoutId="active-pill"
                                                className="absolute inset-0 -z-10 rounded-full bg-blue-500/10 dark:bg-indigo-500/15 border border-blue-500/20 dark:border-indigo-400/25"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 380,
                                                    damping: 30,
                                                }}
                                            />
                                        )}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center pr-2 border-r border-border/70">
                        <button
                            type="button"
                            onClick={() => setIsMenuOpen((prev) => !prev)}
                            className="p-1.5 rounded-full text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                            aria-label={isMenuOpen ? t.header.closeMenu : t.header.openMenu}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                        >
                            {isMenuOpen ? <HiX size={22} /> : <HiMenu size={22} />}
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={changeTheme}
                        className="ml-1 p-2 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors text-foreground"
                        aria-label={t.header.toggleTheme}
                        aria-pressed={darkMode}
                    >
                        {darkMode ? <FaRegSun size={17} /> : <FaRegMoon size={17} />}
                    </button>

                    <button
                        type="button"
                        onClick={toggleLanguage}
                        aria-label={t.header.toggleLanguage}
                        title={t.header.toggleLanguage}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors text-foreground text-xs font-mono font-semibold"
                    >
                        {language === "es" ? <ArgentinaFlag /> : <USFlag />}
                        <span>{language.toUpperCase()}</span>
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            id="mobile-menu"
                            initial={{ opacity: 0, y: -16, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -16, scale: 0.97 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border border-border/70 shadow-2xl md:hidden overflow-hidden"
                        >
                            <ul className="flex flex-col gap-1">
                                {navLinks.map((link) => {
                                    const isActive = activeSection === link.id;
                                    return (
                                        <li key={link.id}>
                                            <a
                                                href={`#${link.id}`}
                                                aria-current={isActive ? "location" : undefined}
                                                onClick={(e) => scrollToSection(e, link.id)}
                                                className={clsx(
                                                    "block px-4 py-3 text-sm font-medium rounded-xl transition-all",
                                                    isActive
                                                        ? "bg-blue-500/10 dark:bg-indigo-500/15 text-foreground font-semibold border border-blue-500/20"
                                                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                                )}
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>
        </header>
    );
}

export default Header;
