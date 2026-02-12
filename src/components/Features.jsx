const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    title: 'All courses in one place',
    description: 'Add your courses and see assignments, deadlines, and notes in a single dashboard.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Deadline tracking',
    description: 'Never miss a due date. Get reminders and a clear calendar view of what’s coming up.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 011.414-1.414L11.25 8.25l8.25-8.25" />
      </svg>
    ),
    title: 'Progress & streaks',
    description: 'Track completion and build habits with simple progress metrics and streaks.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
      </svg>
    ),
    title: 'Notes & resources',
    description: 'Attach notes and links per course so everything stays organized and findable.',
  },
];

export default function Features() {
  return (
    <section id="features" className="section-padding bg-slate-50/70">
      <div className="container-wide">
        <span className="section-label">Features</span>
        <h2 className="section-title mb-4">
          Everything you need to stay on track
        </h2>
        <p className="section-subtitle mb-8">
          Built for students and lifelong learners who want clarity, not clutter.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group p-6 rounded-xl border border-slate-200 bg-white shadow-card hover:shadow-card-hover hover:border-slate-300/80 transition-all duration-200"
            >
              <span className="inline-flex w-11 h-11 rounded-lg bg-primary-50 text-primary-600 items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
                {feature.icon}
              </span>
              <h3 className="text-base font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
