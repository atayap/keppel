import { motion } from 'framer-motion';
import { Globe, Building2, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container px-6 mx-auto md:px-12">
        <div className="grid items-center grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/3] bg-gray-200 overflow-hidden rounded-sm relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
                alt="Corporate Meeting" 
                className="object-cover w-full h-full transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute z-0 hidden w-2/3 border-2 -bottom-6 -right-6 h-2/3 border-slate-900/10 md:block" />
            <div className="absolute z-0 w-32 h-32 rounded-full -top-6 -left-6 bg-amber-50/50 blur-3xl" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="mb-2 text-sm font-bold tracking-widest uppercase text-amber-500">Who We Are</h4>
            <h2 className="mb-6 text-3xl font-bold leading-tight md:text-4xl text-slate-900">
              A Global Leader in <br />
              <span className="text-slate-600">Real Estate Excellence</span>
            </h2>
            <p className="mb-6 leading-relaxed text-gray-600">
              Keppel is a multi-business corporation with a strong track record in sustainable urbanization. 
              As a key player in the Indonesian market, we bring decades of international expertise to 
              develop premium residential, commercial, and mixed-use projects that stand the test of time.
            </p>
            <p className="mb-8 leading-relaxed text-gray-600">
              Our commitment goes beyond construction; we aim to create environments that foster community, 
              innovation, and sustainability, aligning with Indonesia's vision for a modern future.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-100">
              <div className="flex flex-col gap-2">
                <Globe className="mb-1 text-slate-900" size={24} />
                <span className="text-2xl font-bold text-slate-900">20+</span>
                <span className="text-sm text-gray-500">Countries</span>
              </div>
              <div className="flex flex-col gap-2">
                <Building2 className="mb-1 text-slate-900" size={24} />
                <span className="text-2xl font-bold text-slate-900">30+</span>
                <span className="text-sm text-gray-500">Years in Indonesia</span>
              </div>
              <div className="flex flex-col gap-2">
                <Users className="mb-1 text-slate-900" size={24} />
                <span className="text-2xl font-bold text-slate-900">500+</span>
                <span className="text-sm text-gray-500">Employees</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
