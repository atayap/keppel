import { motion } from 'framer-motion';
import { Award, Briefcase, TrendingUp, Anchor } from 'lucide-react';

const benefits = [
  {
    icon: <Briefcase size={40} />,
    title: 'Global Expertise',
    description: 'Leveraging decades of international experience to deliver world-class standards in Indonesia.',
  },
  {
    icon: <Award size={40} />,
    title: 'Strong Governance',
    description: 'Unwavering commitment to transparency, ethics, and corporate responsibility.',
  },
  {
    icon: <TrendingUp size={40} />,
    title: 'Sustainable Future',
    description: 'Pioneering green building solutions that reduce environmental impact and operational costs.',
  },
  {
    icon: <Anchor size={40} />,
    title: 'Trusted Partner',
    description: 'A reliable investment partner with a proven history of delivering value to stakeholders.',
  },
];

const WhyKeppel = () => {
  return (
    <section id="why-keppel" className="relative py-24 overflow-hidden text-white bg-slate-900">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full translate-x-1/2 skew-x-12 pointer-events-none bg-slate-800/20" />
      
      <div className="container relative z-10 px-6 mx-auto md:px-12">
        <div className="grid items-center grid-cols-1 gap-16 lg:grid-cols-2">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h4 className="mb-2 text-sm font-bold tracking-widest uppercase text-amber-500">Why Partner With Us</h4>
            <h2 className="mb-6 text-3xl font-bold leading-tight md:text-5xl">
              Building Trust Through <br />
              <span className="text-white/50">Proven Excellence</span>
            </h2>
            <p className="max-w-lg mb-8 text-lg text-white/70">
              Keppel Indonesia combines global vision with local insight to create real estate assets that generate sustainable value.
            </p>
            <button className="px-8 py-3 font-semibold transition-colors bg-white rounded-sm text-slate-900 hover:bg-amber-400">
              Download Corporate Brochure
            </button>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="p-8 transition-colors border rounded-sm bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10"
              >
                <div className="mb-4 text-amber-400">
                  {benefit.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyKeppel;
