import Link from 'next/link';

export function BottomCta() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 pt-6">
      <div className="hero-gradient rounded-2xl px-8 py-20 flex flex-col items-center text-center">
        <h2
          className="text-text-black font-black tracking-tight max-w-2xl"
          style={{ fontSize: 'clamp(32px, 4vw, 52px)', lineHeight: '1.1' }}
        >
          Your next job search can feel a lot less overwhelming
        </h2>

        <p
          className="mt-5 text-text-secondary max-w-md"
          style={{ fontSize: '16px', lineHeight: '26px' }}
        >
          Set up your profile, upload your resume, and start finding matches in
          minutes.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <Link
            href="/login"
            className="flex items-center gap-2 bg-text-black text-accent-foreground font-medium text-sm px-5 py-3 rounded-lg hover:opacity-90 transition-opacity"
          >
            Get Started
            <span className="text-xs">▶</span>
          </Link>
          <Link
            href="/login"
            className="bg-surface text-text-primary font-medium text-sm px-5 py-3 rounded-lg border border-border hover:bg-surface-secondary transition-colors"
          >
            Find Your First Match
          </Link>
        </div>
      </div>
    </section>
  );
}
