const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    path: 'M12 2.5c-2.6 0-2.93.01-3.95.06-1.02.05-1.72.21-2.33.45-.63.25-1.17.58-1.7 1.11-.53.53-.86 1.07-1.11 1.7-.24.61-.4 1.31-.45 2.33C2.41 9.07 2.4 9.4 2.4 12s.01 2.93.06 3.95c.05 1.02.21 1.72.45 2.33.25.63.58 1.17 1.11 1.7.53.53 1.07.86 1.7 1.11.61.24 1.31.4 2.33.45 1.02.05 1.35.06 3.95.06s2.93-.01 3.95-.06c1.02-.05 1.72-.21 2.33-.45.63-.25 1.17-.58 1.7-1.11.53-.53.86-1.07 1.11-1.7.24-.61.4-1.31.45-2.33.05-1.02.06-1.35.06-3.95s-.01-2.93-.06-3.95c-.05-1.02-.21-1.72-.45-2.33-.25-.63-.58-1.17-1.11-1.7-.53-.53-1.07-.86-1.7-1.11-.61-.24-1.31-.4-2.33-.45C14.93 2.51 14.6 2.5 12 2.5zm0 1.8c2.55 0 2.85.01 3.86.06.93.04 1.44.2 1.78.33.45.17.76.38 1.1.71.33.34.54.65.71 1.1.13.34.29.85.33 1.78.05 1.01.06 1.31.06 3.86s-.01 2.85-.06 3.86c-.04.93-.2 1.44-.33 1.78-.17.45-.38.76-.71 1.1-.34.33-.65.54-1.1.71-.34.13-.85.29-1.78.33-1.01.05-1.31.06-3.86.06s-2.85-.01-3.86-.06c-.93-.04-1.44-.2-1.78-.33-.45-.17-.76-.38-1.1-.71-.33-.34-.54-.65-.71-1.1-.13-.34-.29-.85-.33-1.78-.05-1.01-.06-1.31-.06-3.86s.01-2.85.06-3.86c.04-.93.2-1.44.33-1.78.17-.45.38-.76.71-1.1.34-.33.65-.54 1.1-.71.34-.13.85-.29 1.78-.33 1.01-.05 1.31-.06 3.86-.06zm0 3.07a4.63 4.63 0 100 9.26 4.63 4.63 0 000-9.26zm0 7.63a3 3 0 110-6 3 3 0 010 6zm5.89-7.82a1.08 1.08 0 11-2.16 0 1.08 1.08 0 012.16 0z',
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    path: 'M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zM8.34 18v-7.5H5.67V18zM7 9.45a1.55 1.55 0 100-3.1 1.55 1.55 0 000 3.1zM18.34 18v-4.12c0-2.2-1.18-3.22-2.75-3.22a2.37 2.37 0 00-2.15 1.18h-.03V10.5h-2.56c.03.7 0 7.5 0 7.5h2.56v-4.19c0-.22.02-.45.08-.61.18-.45.59-.92 1.27-.92.9 0 1.26.68 1.26 1.68V18z',
  },
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-zinc-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-12 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-white">Lesták Szimonetta</p>
          <p className="mt-1 text-sm text-white/50">Fotózás — Budapest, Magyarország</p>
        </div>

        <ul className="flex items-center gap-3">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors duration-200 hover:border-white/30 hover:text-white cursor-pointer"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={social.path} />
                </svg>
              </a>
            </li>
          ))}
        </ul>

        <p className="text-sm text-white/40">© {new Date().getFullYear()} Lesták Szimonetta. Minden jog fenntartva.</p>
      </div>
    </footer>
  )
}
