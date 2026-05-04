import {
  Navbar,
  Hero,
  About,
  ImpactStats,
  Programs,
  GetInvolved,
  DonationCTA,
  Newsletter,
  Footer,
} from '@/components/landing';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <ImpactStats />
      <Programs />
      <GetInvolved />
      <DonationCTA />
      <Newsletter />
      <Footer />
    </div>
  );
}