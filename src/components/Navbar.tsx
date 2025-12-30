import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Values', href: '#values' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Why Keppel', href: '#why-keppel' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
  ${
    isMobileMenuOpen
      ? 'bg-slate-900 py-4'
      : isScrolled
        ? 'bg-slate-900/95 backdrop-blur-md shadow-md py-4'
        : 'bg-transparent py-6'
  }
`}

    >
      <div className="container flex items-center justify-between px-6 mx-auto md:px-12">
        {/* Logo */}
        <a href="#" className="z-50 flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 bg-white rounded-sm">
             <span className="text-xl font-bold text-slate-900">K</span>
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">
            Keppel
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="items-center hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium tracking-wide uppercase transition-colors text-white/90 hover:text-amber-400"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-medium tracking-wider text-white uppercase transition-all border rounded-sm border-white/30 hover:border-amber-400 hover:bg-amber-400 hover:text-slate-900"
          >
            Enquire
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="z-50 text-white md:hidden focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
  {isMobileMenuOpen && (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-40 bg-black/60"
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed top-0 right-0 z-50 h-full w-[80%] max-w-sm bg-slate-900 shadow-xl flex flex-col px-8 py-24 space-y-8"
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-xl font-light text-white transition-colors hover:text-amber-400"
          >
            {link.name}
          </a>
        ))}

        <a
          href="#contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="inline-block px-6 py-3 mt-6 text-sm font-medium tracking-wider uppercase transition-colors rounded-sm bg-amber-500 hover:bg-amber-400 text-slate-900"
        >
          Enquire
        </a>
      </motion.div>
    </>
  )}
</AnimatePresence>
    </nav>
  );
};

export default Navbar;
