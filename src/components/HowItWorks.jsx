const steps = [
  {
    step: '1',
    title: 'Sign up',
    description: 'Create your account in seconds. No credit card required.',
  },
  {
    step: '2',
    title: 'Add your courses',
    description: 'Enter your courses and add assignments, deadlines, and notes.',
  },
  {
    step: '3',
    title: 'Track & achieve',
    description: 'Use your dashboard and reminders to stay on top and hit your goals.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding bg-slate-50/70">
      <div className="container-wide">
        <span className="section-label">Process</span>
        <h2 className="section-title mb-4">
          How it works
        </h2>
        <p className="section-subtitle mb-8">
          Three simple steps to a clearer learning journey.
        </p>

        <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
          {steps.map((item, i) => (
            <div key={i} className="relative flex flex-col items-center text-center">
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-11 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px bg-slate-200"
                  aria-hidden
                />
              )}
              <div className="relative flex w-14 h-14 rounded-xl bg-primary-600 text-white items-center justify-center text-lg font-semibold shadow-card mb-5">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed max-w-xs">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
