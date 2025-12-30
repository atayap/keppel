import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative flex items-center justify-center w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-center bg-no-repeat bg-cover"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')", // Corporate Skyline
        }}
      >
        <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-6 mx-auto text-center md:px-12 md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="block mb-4 text-sm font-medium tracking-widest uppercase text-amber-400 md:text-base">
            Keppel Indonesia
          </span>
          <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            Building the Future of <br className="hidden md:block" />
            <span className="text-white/90">Sustainable Urban Living</span>
          </h1>
          <p className="max-w-2xl mb-8 text-lg font-light leading-relaxed text-gray-200 md:text-xl">
            Delivering premium real estate solutions that redefine skylines and enrich communities across Indonesia.
          </p>
          
          <div className="flex flex-col gap-4 md:flex-row">
            <a 
              href="#portfolio"
              className="flex items-center justify-center gap-2 px-8 py-4 font-semibold transition-all rounded-sm group bg-amber-500 hover:bg-amber-400 text-slate-900"
            >
              Our Developments
              <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
            </a>
            <a 
              href="#about"
              className="px-8 py-4 font-medium text-center text-white transition-all bg-transparent border rounded-sm border-white/30 hover:bg-white/10"
            >
              About Us
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator removed */}
    </section>
  );
};

export default Hero;
