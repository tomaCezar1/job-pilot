import Image from 'next/image';

export function Testimonial() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 pt-6">
      <div className="bg-surface border border-border rounded-2xl px-8 py-16 flex flex-col items-center text-center">
        <p className="text-accent font-semibold tracking-widest uppercase text-xs mb-10">
          Success Stories
        </p>

        <blockquote
          className="text-text-black font-medium max-w-2xl"
          style={{ fontSize: 'clamp(18px, 2vw, 24px)', lineHeight: '1.6' }}
        >
          &ldquo;I used to spend my evenings copy-pasting resumes. Now I open my
          dashboard to see interviews waiting. It feels like cheating. Had 3
          offers on the table simultaneously.&rdquo;
        </blockquote>

        <div className="mt-8 flex items-center gap-3">
          <Image
            src="/images/user-icon.png"
            alt="Tom Wilson"
            width={44}
            height={44}
            className="rounded-full object-cover"
          />
          <div className="text-left">
            <p className="text-text-primary font-semibold text-sm">
              Tom Wilson
            </p>
            <p className="text-text-muted text-xs">Junior Developer</p>
          </div>
        </div>
      </div>
    </section>
  );
}
