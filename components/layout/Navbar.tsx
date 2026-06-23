import Image from 'next/image';
import Link from 'next/link';

export function Navbar() {
  return (
    <header className="w-full bg-surface border-b border-border h-16 flex items-center">
      <div className="w-full max-w-[1440px] mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="JobPilot" width={36} height={36} />
          <span
            className="text-text-darkest font-bold"
            style={{ fontSize: '19px', lineHeight: '28px' }}
          >
            JobPilot
          </span>
        </Link>

        <nav className="flex items-center gap-8">
          <Link
            href="/dashboard"
            className="text-text-dark font-medium text-sm hover:text-accent transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/find-jobs"
            className="text-text-dark font-medium text-sm hover:text-accent transition-colors"
          >
            Find Jobs
          </Link>
          <Link
            href="/profile"
            className="text-text-dark font-medium text-sm hover:text-accent transition-colors"
          >
            Profile
          </Link>
        </nav>

        <Link
          href="/login"
          className="bg-text-black text-accent-foreground font-medium text-sm px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
        >
          Start for free
        </Link>
      </div>
    </header>
  );
}
