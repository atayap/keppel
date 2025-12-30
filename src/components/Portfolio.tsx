import { motion } from 'framer-motion';

const projects = [
  {
    title: 'The Crest Residence',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070&auto=format&fit=crop',
    location: 'South Jakarta',
  },
  {
    title: 'Keppel Bay Tower',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop',
    location: 'CBD Jakarta',
  },
  {
    title: 'Oasis Central',
    category: 'Mixed-Use',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=2070&auto=format&fit=crop',
    location: 'West Jakarta',
  },
  {
    title: 'Skyline Heights',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
    location: 'Surabaya',
  },
  {
    title: 'Capital Square',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=2070&auto=format&fit=crop',
    location: 'Medan',
  },
  {
    title: 'Riverfront Plaza',
    category: 'Mixed-Use',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop',
    location: 'Jakarta',
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container px-6 mx-auto md:px-12">
        <div className="flex flex-col items-end justify-between gap-6 mb-16 md:flex-row">
          <div className="max-w-2xl">
            <h4 className="mb-2 text-sm font-bold tracking-widest uppercase text-amber-500">Our Portfolio</h4>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl text-slate-900">
              Iconic Developments
            </h2>
            <p className="text-gray-600">
              Discover our diverse portfolio of award-winning properties that define luxury and functionality.
            </p>
          </div>
          <a href="#" className="pb-1 font-semibold transition-colors border-b-2 text-slate-900 border-amber-400 hover:text-amber-600">
            View All Projects
          </a>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative overflow-hidden rounded-sm cursor-pointer group"
            >
              <div className="aspect-[3/4] overflow-hidden bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 transition-opacity duration-300 opacity-100 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent">
                <span className="mb-2 text-xs font-bold tracking-widest uppercase transition-transform duration-300 translate-y-4 text-amber-400 group-hover:translate-y-0">
                  {project.category}
                </span>
                <h3 className="mb-1 text-2xl font-bold text-white transition-transform duration-300 delay-75 translate-y-4 group-hover:translate-y-0">
                  {project.title}
                </h3>
                <p className="text-sm transition-transform duration-300 delay-100 translate-y-4 text-white/70 group-hover:translate-y-0">
                  {project.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
