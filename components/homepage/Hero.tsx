import Link from 'next/link';

export function Hero() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 pt-6">
      <div className="hero-gradient rounded-2xl px-8 py-20 flex flex-col items-center text-center">
        <h1
          className="text-text-black font-black tracking-tight max-w-3xl"
          style={{ fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: '1.1' }}
        >
          Job hunting is hard.
          <br />
          Your tools shouldn&apos;t be.
        </h1>

        <p
          className="mt-5 text-text-secondary max-w-md"
          style={{ fontSize: '16px', lineHeight: '26px' }}
        >
          Stop applying blind. JobPilot finds the jobs, researches the
          companies, and gives you everything you need to stand out.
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
