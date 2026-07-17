/**
 * Landing page. Composes the full single-page flow top to bottom:
 *   Hero            positioning + two CTAs into the apply tabs
 *   HowItWorks      event format, 3-step process, per-audience value
 *   ApplySection    the two-door application area (operator / company)
 *   Footer          wordmark + contact
 */

import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import OperatorGallery from '@/components/OperatorGallery';
import ApplySection from '@/components/ApplySection';
import Footer from '@/components/Footer';

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <HowItWorks />
      <OperatorGallery />
      <ApplySection />
      <Footer />
    </main>
  );
}
