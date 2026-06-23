import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/homepage/Hero';
import { DashboardPreview } from '@/components/homepage/DashboardPreview';
import { Features } from '@/components/homepage/Features';
import { AgentFeatures } from '@/components/homepage/AgentFeatures';
import { Testimonial } from '@/components/homepage/Testimonial';
import { BottomCta } from '@/components/homepage/BottomCta';

export default function HomePage() {
  return (
    <div className="bg-surface min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col pb-8">
        <Hero />
        <DashboardPreview />
        <Features />
        <AgentFeatures />
        <Testimonial />
        <BottomCta />
      </main>
      <Footer />
    </div>
  );
}
