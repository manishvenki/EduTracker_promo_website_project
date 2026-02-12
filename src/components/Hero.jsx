export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-[85vh] flex items-center justify-center bg-slate-50/50 pt-16"
      style={{ backgroundImage: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99, 102, 241, 0.08), transparent)' }}
    >
      <div className="container-narrow px-6 py-16 text-center">
        <p className="section-label mb-4 animate-fade-in">
          Learning management, simplified
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 tracking-tight leading-[1.15] mb-6 animate-fade-in">
          Track your progress.
          <br />
          <span className="text-primary-600">Achieve your goals.</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-xl mx-auto mb-10 leading-relaxed animate-fade-in">
          EduTrack keeps your courses, deadlines, and growth in one place — so you focus on learning, not on juggling spreadsheets.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-in">
          <a
            href="#cta"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary-600 text-white font-semibold shadow-card hover:bg-primary-700 active:bg-primary-800 transition-colors"
          >
            Get notified at launch
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="#preview"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold hover:border-slate-400 hover:bg-slate-50 transition-colors"
          >
            See preview
          </a>
        </div>
      </div>
    </section>
  );
}
