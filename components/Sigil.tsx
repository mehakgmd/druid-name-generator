/** The site mark: an awen-style sigil (three points of light above three rays) inside a double ring. */
export function Sigil({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.25">
            <circle cx="16" cy="16" r="14.5" />
            <circle cx="16" cy="16" r="12" strokeOpacity="0.45" />
            <circle cx="10.5" cy="11" r="1.1" fill="currentColor" stroke="none" />
            <circle cx="16" cy="8.5" r="1.1" fill="currentColor" stroke="none" />
            <circle cx="21.5" cy="11" r="1.1" fill="currentColor" stroke="none" />
            <path d="M16 12.5V24M13.4 13.5L9.5 23M18.6 13.5L22.5 23" strokeLinecap="round" />
        </svg>
    );
}
