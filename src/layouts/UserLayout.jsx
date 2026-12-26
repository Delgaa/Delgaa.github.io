import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../hooks/useLanguage';

function UserLayout({ children }) {
    const { t } = useLanguage();

    return (
        <div className="relative flex flex-col overflow-x-clip bg-background text-foreground selection:bg-indigo-500/30">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:font-medium focus:shadow-lg"
            >
                {t.layout.skipToContent}
            </a>

            {/* Ambient background layers */}
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-grid-pattern" />
                <div className="absolute inset-0 bg-hero-glow" />
            </div>
            
            <Header />
            
            <main id="main-content" className="grow container mx-auto px-4 pt-24 pb-10 max-w-5xl flex flex-col justify-center">
                {children}
            </main>
            
            <Footer />
        </div>
    );
}

export default UserLayout;
