import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Features from '../components/Features';
import Preview from '../components/Preview';
import HowItWorks from '../components/HowItWorks';
import TechStack from '../components/TechStack';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Features />
        <Preview />
        <HowItWorks />
        <TechStack />
        <CTA />
        <Footer />
      </main>
    </>
  );
}
