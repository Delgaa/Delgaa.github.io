import PageTransition from '../components/PageTransition';
import { useLanguage } from '../hooks/useLanguage';
import Astro from '../assets/icons/astro.svg';
import Axios from '../assets/icons/axios.svg';
import Css from '../assets/icons/css.svg';
import Expo from '../assets/icons/expo.svg';
import Express from '../assets/icons/express.svg';
import Git from '../assets/icons/git.svg';
import Html from '../assets/icons/html.svg';
import JavaScript from '../assets/icons/javascript.svg';
import MySQL from '../assets/icons/mysql.svg';
import NestJS from '../assets/icons/nestjs.svg';
import Node from '../assets/icons/node.svg';
import Reac from '../assets/icons/react.svg';
import Vite from '../assets/icons/vite.svg';
import Tailwind from '../assets/icons/tailwind.svg';
import TypeScript from '../assets/icons/typescript.svg';
import Java from '../assets/icons/java.svg';
import Spring from '../assets/icons/spring.svg';
import Postgres from '../assets/icons/postgres.svg';
import Github from '../assets/icons/github.svg';
import Redux from '../assets/icons/redux.svg';
import Postman from '../assets/icons/postman.svg';

function Skills() {
    const { t } = useLanguage();

    const skillGroups = [
        {
            category: t.skills.categories.frontend,
            items: [
                { name: "React", icon: Reac },
                { name: "TypeScript", icon: TypeScript },
                { name: "JavaScript ES6", icon: JavaScript },
                { name: "HTML", icon: Html },
                { name: "CSS", icon: Css },
                { name: "Tailwind CSS", icon: Tailwind },
                { name: "Redux", icon: Redux },
                { name: "Expo React Native", icon: Expo, className: "dark:invert" },
                { name: "Vite", icon: Vite },
                { name: "Astro", icon: Astro, className: "invert dark:invert-0" },
            ],
        },
        {
            category: t.skills.categories.backend,
            items: [
                { name: "Java", icon: Java },
                { name: "Spring Boot", icon: Spring },
                { name: "NestJS", icon: NestJS },
                { name: "Node.js", icon: Node },
                { name: "Express", icon: Express, className: "dark:invert" },
                { name: "PostgreSQL", icon: Postgres },
                { name: "MySQL", icon: MySQL },
            ],
        },
        {
            category: t.skills.categories.tools,
            items: [
                { name: "Git", icon: Git },
                { name: "GitHub", icon: Github, className: "dark:invert" },
                { name: "Postman", icon: Postman },
                { name: "Axios", icon: Axios },
            ],
        },
    ];

    return (
        <PageTransition className="flex flex-col items-center py-2">
            <div className="text-center max-w-2xl mb-8 space-y-2">
                <h2 id="skills-heading" className="font-display text-4xl font-bold tracking-tight pb-1.5 bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">
                    {t.skills.heading}
                </h2>
                <p className="text-muted-foreground text-base">
                    {t.skills.subtitle}
                </p>
            </div>
            
            <div className="w-full max-w-5xl px-4 space-y-10">
                {skillGroups.map((group) => (
                    <div key={group.category} className="space-y-4">
                        <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground border-b border-border/60 pb-2">
                            {group.category}
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {group.items.map((skill) => (
                                <div 
                                    key={skill.name} 
                                    className="group flex flex-col items-center justify-center p-5 rounded-xl bg-card/90 border border-border/70 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-[0_8px_24px_rgba(59,130,246,0.12)] transition-all duration-300"
                                >
                                    <div className="h-12 w-12 mb-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                                        <img 
                                            src={skill.icon} 
                                            alt="" 
                                            width={40}
                                            height={40}
                                            loading="lazy"
                                            className={`w-10 h-10 object-contain ${skill.className || ''}`} 
                                        />
                                    </div>
                                    <h4 className="text-sm font-medium text-foreground group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                        {skill.name}
                                    </h4>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </PageTransition>
    );
}

export default Skills;
