import { motion } from 'framer-motion';
import { ShieldCheck, Star, Leaf, Lightbulb } from 'lucide-react';

const values = [
  {
    icon: <ShieldCheck size={32} />,
    title: 'Integrity',
    description: 'We uphold the highest standards of ethics and governance in all our dealings.',
  },
  {
    icon: <Star size={32} />,
    title: 'Excellence',
    description: 'We strive for superior quality and distinction in every project we deliver.',
  },
  {
    icon: <Leaf size={32} />,
    title: 'Sustainability',
    description: 'We are committed to eco-friendly practices that benefit future generations.',
  },
  {
    icon: <Lightbulb size={32} />,
    title: 'Innovation',
    description: 'We embrace new technologies and creative solutions to solve urban challenges.',
  },
];

const Values = () => {
  return (
    <section id="values" className="py-24 bg-slate-50">
      <div className="container px-6 mx-auto md:px-12">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h4 className="mb-2 text-sm font-bold tracking-widest uppercase text-amber-500">Our Core Values</h4>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl text-slate-900">
            Guided by Principles
          </h2>
          <p className="text-gray-600">
            Our corporate culture is built on a foundation of trust and a relentless pursuit of perfection.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="p-8 transition-shadow duration-300 bg-white border-t-4 border-transparent rounded-sm shadow-sm hover:shadow-xl hover:border-amber-400 group"
            >
              <div className="mb-6 transition-colors text-slate-400 group-hover:text-amber-500">
                {item.icon}
              </div>
              <h3 className="mb-3 text-xl font-bold transition-colors text-slate-900 group-hover:text-slate-700">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-500">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
