import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="pt-20 pb-10 text-white border-t bg-slate-900 border-white/10">
      <div className="container px-6 mx-auto md:px-12">
        <div className="grid grid-cols-1 gap-12 mb-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 bg-white rounded-sm">
                 <span className="text-lg font-bold text-slate-900">K</span>
              </div>
              <span className="text-xl font-bold tracking-tight">Keppel</span>
            </a>
            <p className="text-sm leading-relaxed text-gray-400">
              Keppel is a global asset manager and operator with strong expertise in sustainability-related solutions spanning the areas of infrastructure, real estate and connectivity.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 transition-colors hover:text-white"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 transition-colors hover:text-white"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 transition-colors hover:text-white"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 transition-colors hover:text-white"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 font-bold text-white">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#about" className="transition-colors hover:text-amber-400">About Us</a></li>
              <li><a href="#portfolio" className="transition-colors hover:text-amber-400">Our Properties</a></li>
              <li><a href="#values" className="transition-colors hover:text-amber-400">Sustainability</a></li>
              <li><a href="#why-keppel" className="transition-colors hover:text-amber-400">Investor Relations</a></li>
              <li><a href="#" className="transition-colors hover:text-amber-400">Careers</a></li>
            </ul>
          </div>

          {/* Business Units */}
          <div>
            <h4 className="mb-6 font-bold text-white">Business Units</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="transition-colors hover:text-amber-400">Real Estate</a></li>
              <li><a href="#" className="transition-colors hover:text-amber-400">Infrastructure</a></li>
              <li><a href="#" className="transition-colors hover:text-amber-400">Data Centres</a></li>
              <li><a href="#" className="transition-colors hover:text-amber-400">Connectivity</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-6 font-bold text-white">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="transition-colors hover:text-amber-400">Privacy Policy</a></li>
              <li><a href="#" className="transition-colors hover:text-amber-400">Terms of Use</a></li>
              <li><a href="#" className="transition-colors hover:text-amber-400">Whistleblowing Policy</a></li>
              <li><a href="#" className="transition-colors hover:text-amber-400">Sitemap</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-sm text-gray-500 border-t border-white/10 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Keppel Corporation Limited. All rights reserved.</p>
          <p>Designed for Demo Purposes.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
