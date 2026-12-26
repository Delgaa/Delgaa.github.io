import { useRef } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import LinkedIn from '../assets/icons/linkedin.svg';
import Github from '../assets/icons/github.svg';
import FormContact from '../components/FormContact';
import PageTransition from '../components/PageTransition';
import { useLanguage } from '../hooks/useLanguage';

function Contact() {
    const { t } = useLanguage();
    const dialogRef = useRef(null);

    const openDialog = () => {
        dialogRef.current?.showModal();
    };

    const closeDialog = () => {
        dialogRef.current?.close();
    };

    const handleDialogClick = (event) => {
        const dialog = dialogRef.current;
        if (!dialog || event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInside =
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;
        if (!isInside) {
            closeDialog();
        }
    };

    const contactLinks = [
        { name: "LinkedIn", icon: LinkedIn, link: "https://www.linkedin.com/in/ricardo-eliseo-delgado-18716b234/", text: "Ricardo E. Delgado", external: true },
        { name: "GitHub", icon: Github, link: "https://github.com/Delgaa", text: t.contact.githubProfile, className: "dark:invert", external: true },
    ];

    return (
        <PageTransition className="flex flex-col items-center py-2">
            <div className="text-center mb-8 space-y-3">
                <h2 id="contact-heading" className="text-4xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-500 to-violet-500">
                    {t.contact.heading}
                </h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                    {t.contact.subtitle}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-4xl px-4 mb-8">
                {contactLinks.map((contact) => (
                    <a
                        key={contact.name}
                        href={contact.link}
                        target={contact.external ? "_blank" : undefined}
                        rel={contact.external ? "noopener noreferrer" : undefined}
                        className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-card/90 border border-border/70 hover:border-blue-500/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
                    >
                        <div className="flex items-center gap-4 min-w-0">
                            <div className="bg-background/80 p-3 rounded-xl border border-border/70 group-hover:border-blue-500/30 transition-colors shrink-0">
                                <img
                                    src={contact.icon}
                                    alt={contact.name}
                                    loading="lazy"
                                    width={24}
                                    height={24}
                                    className={`w-6 h-6 object-contain ${contact.className || ''}`}
                                />
                            </div>
                            <div className="min-w-0">
                                <span className="block font-mono text-xs text-muted-foreground">
                                    {contact.name}
                                </span>
                                <span className="block text-base font-medium text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                                    {contact.text}
                                </span>
                            </div>
                        </div>
                        <FiArrowUpRight
                            aria-hidden="true"
                            className="w-5 h-5 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        />
                    </a>
                ))}
            </div>

            <div className="w-full max-w-2xl px-4">
                <div className="rounded-2xl border border-border/70 bg-card/80 p-8 text-center shadow-sm space-y-4">
                    <p className="text-muted-foreground text-base sm:text-lg">
                        {t.contact.directMessagePrompt}
                    </p>
                    <button
                        type="button"
                        onClick={openDialog}
                        className="px-8 py-3 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 text-white font-medium hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                        {t.contact.openFormButton}
                    </button>
                </div>

                <dialog
                    ref={dialogRef}
                    aria-labelledby="contact-modal-title"
                    {...{ closedby: "any" }}
                    onClick={handleDialogClick}
                    className="m-auto w-full max-w-lg bg-transparent p-4 border-0 backdrop:bg-black/60 backdrop:backdrop-blur-sm"
                >
                    <FormContact onClose={closeDialog} />
                </dialog>
            </div>
        </PageTransition>
    );
}

export default Contact;
