import logoRed from '../assets/logo-red.webp';

function Logo({ className = '', imgClassName = 'h-7 w-auto', showWordmark = false }) {
    return (
        <span className={`inline-flex items-center gap-2.5 ${className}`}>
            <img
                src={logoRed}
                alt=""
                aria-hidden="true"
                width={294}
                height={128}
                className={`${imgClassName} shrink-0 select-none`}
            />
            {showWordmark && (
                <span className="font-display font-bold tracking-tight text-foreground">
                    Ricardo Delgado
                </span>
            )}
        </span>
    );
}

export default Logo;
