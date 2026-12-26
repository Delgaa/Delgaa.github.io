import { useLanguage } from '../hooks/useLanguage';
import Logo from './Logo';

function Footer() {
    const { t } = useLanguage();

    const footerLinks = [
        { href: '#about', label: t.header.nav.about },
        { href: '#skills', label: t.header.nav.skills },
        { href: '#projects', label: t.header.nav.projects },
        { href: '#contact', label: t.header.nav.contact },
    ];

    return (
        <footer className="border-t border-border/60 bg-background/60 backdrop-blur-sm">
            <div className="container mx-auto max-w-5xl px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-3">
                    <a
                        href="#about"
                        aria-label={t.header.homeAria}
                        className="inline-flex items-center transition-transform hover:scale-105"
                    >
                        <Logo imgClassName="h-5 w-auto" />
                    </a>
                    <span className="text-border">|</span>
                    <p>&copy; {new Date().getFullYear()} {t.footer.rights}</p>
                </div>

                <nav aria-label={t.footer.navAria} className="flex flex-wrap items-center justify-center gap-5">
                    {footerLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="hover:text-foreground transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
            </div>
        </footer>
    );
}

export default Footer;
