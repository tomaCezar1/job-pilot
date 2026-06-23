import Image from 'next/image';

const features = [
  {
    title: 'Understand your match score',
    desc: "See how your profile lines up with each role before you apply. Get a clear breakdown of what fits and what's missing.",
    active: false,
  },
  {
    title: 'AI-Powered Job Matching',
    desc: 'Stop guessing which jobs are worth applying to. JobPilot scores every role against your actual skills so you focus on the ones that matter.',
    active: true,
  },
  {
    title: 'Focus on the right roles',
    desc: 'Filter out low fit jobs and stay on the ones that actually matter. Spend less time sorting and more time applying.',
    active: false,
  },
];

export function AgentFeatures() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 pt-6">
      <div className="grid grid-cols-2 bg-surface border border-border rounded-2xl overflow-hidden">
        {/* Left — agent log terminal */}
        <div className="p-10 flex items-center justify-center bg-surface-secondary border-r border-border">
          <div className="w-full max-w-sm">
            <Image
              src="/images/agnet-log.png"
              alt="JobPilot Agent Log"
              width={480}
              height={340}
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>

        {/* Right — heading + feature list */}
        <div className="p-10 flex flex-col justify-center">
          <h2
            className="text-text-black font-black tracking-tight mb-8"
            style={{ fontSize: 'clamp(28px, 3vw, 42px)', lineHeight: '1.15' }}
          >
            Apply With More
            <br />
            Confidence, Every Time
          </h2>

          <div className="flex flex-col">
            {features.map((f) => (
              <div
                key={f.title}
                className={`py-6 border-t border-border first:border-t-0 pl-4 ${
                  f.active
                    ? 'border-l-2 border-l-accent'
                    : 'border-l-2 border-l-transparent'
                }`}
              >
                <p className="text-text-primary font-semibold text-sm mb-1.5">
                  {f.title}
                </p>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
