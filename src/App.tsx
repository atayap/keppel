import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Values from './components/Values';
import Portfolio from './components/Portfolio';
import WhyKeppel from './components/WhyKeppel';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';

export const App = () => {
  return (
    <div className="min-h-screen font-sans bg-white text-slate-900 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Values />
        <Portfolio />
        <WhyKeppel />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};
