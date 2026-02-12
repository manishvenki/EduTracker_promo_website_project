export default function CTA() {
  return (
    <section
      id="cta"
      className="section-padding bg-primary-600"
      style={{ backgroundImage: 'radial-gradient(ellipse 80% 80% at 50% 100%, rgba(0,0,0,0.08), transparent 60%)' }}
    >
      <div className="container-narrow text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">
          Coming soon
        </h2>
        <p className="text-primary-100 text-lg mb-8 max-w-md mx-auto">
          We’re building EduTrack for learners like you. Get notified when we launch — no spam, just one email.
        </p>
        <form
          className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="you@example.com"
            className="flex-1 px-4 py-3 rounded-lg border-0 text-slate-900 placeholder-slate-400 text-sm focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
            aria-label="Email address"
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-lg bg-white text-primary-600 font-semibold text-sm hover:bg-slate-50 active:bg-slate-100 transition-colors shrink-0"
          >
            Notify me
          </button>
        </form>
        <p className="text-primary-200/90 text-xs mt-4">
          Demo only — no backend. In the full app we’ll save your email and notify you at launch.
        </p>
      </div>
    </section>
  );
}
