import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full bg-surface border-t border-border">
      <div className="w-full max-w-[1440px] mx-auto px-6 py-6 flex items-center justify-between">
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
            className="text-text-dark font-medium text-sm hover:text-text-primary transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="#"
            className="text-text-dark font-medium text-sm hover:text-text-primary transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="#"
            className="text-text-dark font-medium text-sm hover:text-text-primary transition-colors"
          >
            Terms &amp; Condition
          </Link>
        </nav>
      </div>
    </footer>
  );
}
