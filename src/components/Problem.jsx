export default function Problem() {
  const problems = [
    'Scattered notes and to-dos across apps',
    'Missing deadlines because nothing is in one place',
    'No clear view of progress across courses',
  ];
  const solutions = [
    'One dashboard for all your learning',
    'Smart reminders and deadline tracking',
    'Progress insights and streaks',
  ];

  return (
    <section id="problem" className="section-padding bg-white">
      <div className="container-wide">
        <span className="section-label">The challenge</span>
        <h2 className="section-title mb-4">
          Sound familiar?
        </h2>
        <p className="section-subtitle mb-8">
          Learning is hard enough. Your tools shouldn’t make it harder.
        </p>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-8 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center text-slate-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              </span>
              <h3 className="text-lg font-semibold text-slate-900">The problem</h3>
            </div>
            <ul className="space-y-3.5">
              {problems.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                  <span className="text-slate-400 mt-0.5 shrink-0">×</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-primary-200 bg-primary-50/30 p-8 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <h3 className="text-lg font-semibold text-slate-900">EduTrack solves it</h3>
            </div>
            <ul className="space-y-3.5">
              {solutions.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-700 text-sm leading-relaxed">
                  <span className="text-accent-emerald mt-0.5 font-bold shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
