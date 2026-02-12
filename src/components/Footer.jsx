export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { href: '#features', label: 'Features' },
    { href: '#preview', label: 'Preview' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#tech-stack', label: 'Tech Stack' },
    { href: '#cta', label: 'Get Notified' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="container-wide px-6 py-12">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center text-white text-sm font-bold">
              E
            </span>
            <span className="font-semibold text-white">EduTrack</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-800 w-full">
          <p className="text-xs text-slate-500 text-center">
            © {currentYear} EduTrack.
          </p>
        </div>
      </div>
    </footer>
  );
}
