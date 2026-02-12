import { useState } from 'react';

const navLinks = [
  { href: '#problem', label: 'Problem' },
  { href: '#features', label: 'Features' },
  { href: '#preview', label: 'Preview' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#tech-stack', label: 'Tech' },
  { href: '#cta', label: 'Get Notified' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm shadow-nav">
      <div className="container-wide px-6 py-3.5 flex items-center justify-between">
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-bold text-lg text-slate-900 hover:text-primary-600 transition-colors"
        >
          <span className="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center text-white text-sm font-bold shadow-card">
            E
          </span>
          EduTrack
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#cta"
            className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors shadow-card"
          >
            Early access
          </a>
        </div>

        <button
          type="button"
          className="md:hidden p-2.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 shadow-card">
          <ul className="flex flex-col gap-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-50 px-2 -mx-2 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 mt-2 border-t border-slate-100">
              <a
                href="#cta"
                className="block py-2.5 text-sm font-semibold text-primary-600 rounded-lg bg-primary-50 px-2 -mx-2 text-center"
                onClick={() => setOpen(false)}
              >
                Early access
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
