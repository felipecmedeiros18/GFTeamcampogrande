import Header from '@/components/header';
import HeroSection from '@/components/landing/hero-section';
import AboutSection from '@/components/landing/about-section';
import DifferentiatorsSection from '@/components/landing/differentiators-section';
import ScheduleSection from '@/components/landing/schedule-section';
import ProgramsSection from '@/components/landing/programs-section';
import GallerySection from '@/components/landing/gallery-section';
import InstructorSection from '@/components/landing/instructor-section';
import TestimonialsSection from '@/components/landing/testimonials-section';
import CtaSection from '@/components/landing/cta-section';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <DifferentiatorsSection />
        <ProgramsSection />
        <ScheduleSection />
        <GallerySection />
        <InstructorSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
