import { FiDownload } from 'react-icons/fi';
import Me from '../assets/RicardoDelgado.webp';
import PageTransition from '../components/PageTransition';
import { useLanguage } from '../hooks/useLanguage';

function AboutMe() {
    const { t } = useLanguage();
    const focusAreas = [
        'Java & Spring Boot',
        'React & Tailwind',
        'PostgreSQL & APIs',
    ];

    return (
        <PageTransition className="flex flex-col lg:flex-row justify-center items-center gap-12 py-6">
            <div className="flex flex-col items-center lg:items-start gap-6 lg:w-5/12">
                <div className="relative group self-center lg:self-start">
                    <div className="absolute -inset-1.5 bg-linear-to-r from-blue-600/40 via-indigo-500/40 to-violet-500/40 rounded-full blur-md opacity-60 group-hover:opacity-90 transition duration-500" aria-hidden="true" />
                    <img 
                        src={Me} 
                        alt="Ricardo Eliseo Delgado" 
                        width={256}
                        height={256}
                        fetchPriority="high"
                        className="relative w-48 h-48 md:w-60 md:h-60 rounded-full object-cover border-4 border-background shadow-2xl ring-1 ring-border/60" 
                    />
                </div>
                
                <div className="text-center lg:text-left">
                    <h1 id="about-heading" className="font-display text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] pb-2 bg-clip-text text-transparent bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-blue-400 dark:via-indigo-300 dark:to-violet-400">
                        Ricardo E. Delgado
                    </h1>
                    <p className="text-xl text-muted-foreground mt-0.5 font-medium">
                        {t.about.role}
                    </p>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium mt-3">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                        {t.about.available}
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                    <a
                        href="https://drive.google.com/uc?export=download&id=1oAMXq_yTvt8bEm4Y9srKTLm4Vyo9X4Vh"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-blue-700/30 dark:border-blue-400/30 text-blue-700 dark:text-blue-400 hover:bg-blue-700 dark:hover:bg-blue-500 hover:text-white transition-all duration-300 font-medium text-xs"
                    >
                        <FiDownload size={13} aria-hidden="true" />
                        {t.about.cvEsp}
                    </a>
                    <a
                        href="https://drive.google.com/uc?export=download&id=1CXmkql_bNWPrXUlJMBFmCp-f0YSpFEQI"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-indigo-700/30 dark:border-indigo-400/30 text-indigo-700 dark:text-indigo-400 hover:bg-indigo-700 dark:hover:bg-indigo-500 hover:text-white transition-all duration-300 font-medium text-xs"
                    >
                        <FiDownload size={13} aria-hidden="true" />
                        {t.about.cvEng}
                    </a>
                </div>
            </div>

            <div className="w-full lg:w-7/12 rounded-2xl border border-border/70 bg-card/80 p-8 shadow-sm backdrop-blur-sm space-y-5">
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                    {t.about.heading}
                </h2>

                <div className="flex flex-wrap gap-2">
                    {focusAreas.map((area) => (
                        <span
                            key={area}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20"
                        >
                            {area}
                        </span>
                    ))}
                </div>

                <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-prose">
                    <p>
                        {t.about.paragraphs[0]}
                    </p>
                    <p>
                        {t.about.paragraphs[1]}
                        <span className="text-blue-700 dark:text-blue-400 font-semibold">{t.about.paragraphs[2]}</span>
                        {t.about.paragraphs[3]}
                        <span className="text-indigo-700 dark:text-indigo-400 font-semibold">{t.about.paragraphs[4]}</span>
                        {t.about.paragraphs[5]}
                    </p>
                    <p>
                        {t.about.paragraphs[6]}
                    </p>
                    <p>
                        {t.about.paragraphs[7]}
                    </p>
                    <blockquote className="border-l-2 border-blue-600 dark:border-blue-400 pl-4 italic text-foreground/90 font-medium">
                        {t.about.quote}
                    </blockquote>
                </div>
            </div>
        </PageTransition>
    );
}

export default AboutMe;
