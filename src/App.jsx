import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Portfolio from './components/Portfolio.jsx';
import Testimonials from './components/Testimonials.jsx';
import Pricing from './components/Pricing.jsx';
import Team from './components/Team.jsx';
import Blog from './components/Blog.jsx';
import FAQ from './components/FAQ.jsx';
import MidCTA from './components/MidCTA.jsx';
import Contact from './components/Contact.jsx';
import Newsletter from './components/Newsletter.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-paper font-body text-ink-900 antialiased selection:bg-mint-500/30 transition-colors duration-300 dark:bg-ink-950 dark:text-paper">
      {/* Skip link — keyboard accessibility */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-mint-500 focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-ink-950"
      >
        跳至主要內容
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <Pricing />
        <Team />
        <Blog />
        <FAQ />
        <MidCTA />
        <Contact />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}
