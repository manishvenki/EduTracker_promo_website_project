const tech = [
  { name: 'React', desc: 'UI components' },
  { name: 'Vite', desc: 'Build tool' },
  { name: 'Tailwind CSS', desc: 'Styling' },
  { name: 'React Router', desc: 'Navigation' },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="section-padding bg-white">
      <div className="container-wide">
        <span className="section-label">Technology</span>
        <h2 className="section-title mb-4">
          Built with a modern stack
        </h2>
        <p className="section-subtitle mb-8">
          This promo site uses the same component-based approach you’ll find in the full EduTrack app.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {tech.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1.5 px-6 py-5 rounded-xl border border-slate-200 bg-slate-50/50 min-w-[130px] shadow-card hover:border-slate-300 hover:bg-white transition-all"
            >
              <span className="font-semibold text-slate-900 text-sm">{item.name}</span>
              <span className="text-xs text-slate-500">{item.desc}</span>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-500 text-sm mt-10 max-w-xl mx-auto leading-relaxed">
          Same architecture, same styling system — so when we scale to the full app, the transition is seamless.
        </p>
      </div>
    </section>
  );
}
