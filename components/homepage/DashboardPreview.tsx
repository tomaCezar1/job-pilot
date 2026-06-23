import Image from 'next/image';

export function DashboardPreview() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 pt-6">
      <div className="bg-surface-secondary rounded-2xl border border-border p-6">
        {/* Browser chrome */}
        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          {/* Title bar */}
          <div className="bg-surface-secondary border-b border-border px-4 py-3 flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-error opacity-80" />
              <div className="w-3 h-3 rounded-full bg-warning opacity-80" />
              <div className="w-3 h-3 rounded-full bg-success opacity-80" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="flex items-center gap-1.5 bg-surface border border-border rounded-md px-3 py-1 text-text-muted text-xs w-56 justify-center">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                jobpilot.ai/dashboard
              </div>
            </div>
          </div>

          {/* Dashboard image */}
          <Image
            src="/images/dashboard-demo.png"
            alt="JobPilot Dashboard"
            width={1440}
            height={800}
            className="w-full h-auto"
            priority
          />
        </div>
      </div>
    </section>
  );
}
