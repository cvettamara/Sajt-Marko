import Hero from '@/components/home/Hero';
import StudioIntro from '@/components/home/StudioIntro';
import SelectedWork from '@/components/home/SelectedWork';
import ServicesSection from '@/components/home/ServicesSection';
import CTASection from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StudioIntro />
      <SelectedWork />
      <ServicesSection />
      <CTASection />
    </>
  );
}