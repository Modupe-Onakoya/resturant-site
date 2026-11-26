export default function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 shrink-0 ${className}`} aria-hidden="true">
      {name === "fire" ? <path d="M12 2c2 5-3 6-1 10 2-1 3-3 3-5 4 3 6 6 5 9a7.3 7.3 0 0 1-14-1c0-3 2-5 4-7-1 4 0 5 1 6" /> :
        name === "arrow" ? <path d="M4 12h16m-6-6 6 6-6 6" /> :
          name === "menu" ? <path d="M4 7h16M4 12h16M4 17h16" /> :
            name === "close" ? <path d="m6 6 12 12M6 18 18 6" /> :
              name === "pin" ? <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></> :
                name === "instagram" ? <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></> :
                  name === "facebook" ? <path d="M14 22v-9h3l1-4h-4V7c0-1 0-2 2-2h2V1h-3c-4 0-5 2-5 6v2H7v4h3v9" /> :
                    <path d="m5 12 4 4L19 6" />}
    </svg>
  );
}
