export default function Preview() {
  return (
    <section id="preview" className="section-padding bg-white">
      <div className="container-wide">
        <span className="section-label">Product preview</span>
        <h2 className="section-title mb-4">
          A glimpse of EduTrack
        </h2>
        <p className="section-subtitle mb-8">
          One dashboard. All your courses and deadlines. (Mock — real app coming soon.)
        </p>

        <div className="rounded-xl border border-slate-200 bg-white shadow-elevated overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 border-b border-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <div className="flex-1 flex justify-center">
              <span className="text-xs text-slate-500 bg-white px-3 py-1 rounded-md border border-slate-200 font-mono">
                app.edutrack.io/dashboard
              </span>
            </div>
          </div>

          <div className="p-8 md:p-12 min-h-[300px] flex flex-col md:flex-row gap-8">
            <div className="flex-1 space-y-4">
              <div className="h-7 w-40 bg-slate-100 rounded-md" />
              <div className="space-y-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                    <div className="w-9 h-9 rounded-md bg-primary-100 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="h-3.5 w-4/5 bg-slate-200 rounded mb-1.5" />
                      <div className="h-3 w-1/2 bg-slate-100 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-64 space-y-4 shrink-0">
              <div className="h-5 w-28 bg-slate-100 rounded" />
              <div className="rounded-lg border border-slate-200 p-4 space-y-2.5">
                {['Mon 10', 'Wed 12', 'Fri 14'].map((d, i) => (
                  <div key={i} className="flex justify-between text-xs text-slate-500">
                    <span>{d}</span>
                    <span>Assignment due</span>
                  </div>
                ))}
              </div>
              <div className="h-16 rounded-lg bg-primary-50 border border-primary-100 flex items-center justify-center">
                <span className="text-primary-700 font-semibold text-sm">Progress: 67%</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-400 text-xs mt-5">
          UI mockup — actual product may vary
        </p>
      </div>
    </section>
  );
}
