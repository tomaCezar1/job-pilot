type Job = {
  company: string;
  score: number;
  scoreColor: 'green' | 'blue' | 'orange';
  salary: string;
  source: 'LinkedIn' | 'URL';
};

const jobs: Job[] = [
  {
    company: 'Vercel',
    score: 94,
    scoreColor: 'green',
    salary: '$160k - $200k',
    source: 'LinkedIn',
  },
  {
    company: 'Stripe',
    score: 88,
    scoreColor: 'blue',
    salary: '$180k - $240k',
    source: 'URL',
  },
  {
    company: 'Linear',
    score: 96,
    scoreColor: 'green',
    salary: '$150k - $190k',
    source: 'LinkedIn',
  },
  {
    company: 'Notion',
    score: 72,
    scoreColor: 'orange',
    salary: '$130k - $170k',
    source: 'LinkedIn',
  },
  {
    company: 'OpenAI',
    score: 91,
    scoreColor: 'green',
    salary: '$200k - $280k',
    source: 'LinkedIn',
  },
  {
    company: 'Figma',
    score: 85,
    scoreColor: 'blue',
    salary: '$170k - $220k',
    source: 'URL',
  },
];

const scoreBarColor = {
  green: 'bg-success',
  blue: 'bg-info',
  orange: 'bg-warning',
};

const features = [
  {
    title: 'Find jobs that actually fit',
    desc: 'Search by title and location or paste a job link. Get matched roles you can quickly scan.',
    active: true,
  },
  {
    title: 'Know the Company Before You Apply',
    desc: 'Stop guessing what a company is about. JobPilot browses their site and gives you everything you need to apply with confidence.',
    active: false,
  },
  {
    title: 'Keep track of every application',
    desc: "Keep a clear view of every job you've found, tailored. Your activity and progress all stay in one simple place.",
    active: false,
  },
];

export function Features() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 pt-6">
      <div className="grid grid-cols-2 bg-surface border border-border rounded-2xl overflow-hidden">
        {/* Left — heading + feature list */}
        <div className="p-10 flex flex-col justify-center border-r border-border">
          <h2
            className="text-text-black font-black tracking-tight mb-8"
            style={{ fontSize: 'clamp(28px, 3vw, 42px)', lineHeight: '1.15' }}
          >
            Manage Your Job
            <br />
            Search With Ease
          </h2>

          <div className="flex flex-col">
            {features.map((f, i) => (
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

        {/* Right — jobs table mockup */}
        <div className="p-10 flex items-center justify-center bg-surface-secondary">
          <div className="bg-surface rounded-xl border border-border shadow-sm w-full max-w-md overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-3 border-b border-border">
              <span
                className="text-text-secondary font-medium uppercase tracking-wide"
                style={{ fontSize: '11px' }}
              >
                Company
              </span>
              <span
                className="text-text-secondary font-medium uppercase tracking-wide"
                style={{ fontSize: '11px' }}
              >
                Match Score
              </span>
              <span
                className="text-text-secondary font-medium uppercase tracking-wide"
                style={{ fontSize: '11px' }}
              >
                Salary Est.
              </span>
              <span
                className="text-text-secondary font-medium uppercase tracking-wide"
                style={{ fontSize: '11px' }}
              >
                Source
              </span>
            </div>

            {/* Rows */}
            {jobs.map((job) => (
              <div
                key={job.company}
                className="grid grid-cols-[1fr_auto_auto_auto] gap-4 items-center px-5 py-3 border-b border-border last:border-b-0 hover:bg-surface-secondary transition-colors"
              >
                {/* Company */}
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-surface-tertiary border border-border flex items-center justify-center flex-shrink-0">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-text-muted"
                    >
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </div>
                  <span className="text-text-primary font-medium text-sm">
                    {job.company}
                  </span>
                </div>

                {/* Score */}
                <div className="flex items-center gap-2 w-20">
                  <div className="flex-1 h-1 rounded-full bg-border-light overflow-hidden">
                    <div
                      className={`h-full rounded-full ${scoreBarColor[job.scoreColor]}`}
                      style={{ width: `${job.score}%` }}
                    />
                  </div>
                  <span className="text-text-primary font-medium text-sm">
                    {job.score}%
                  </span>
                </div>

                {/* Salary */}
                <span className="text-text-secondary text-sm whitespace-nowrap">
                  {job.salary}
                </span>

                {/* Source badge */}
                {job.source === 'LinkedIn' ? (
                  <span className="bg-linkedin-light text-linkedin text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap">
                    LinkedIn
                  </span>
                ) : (
                  <span className="bg-surface-secondary text-text-secondary text-xs font-medium px-2 py-0.5 rounded-full border border-border whitespace-nowrap">
                    URL
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
