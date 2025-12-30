import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container px-6 mx-auto md:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
             <h4 className="mb-2 text-sm font-bold tracking-widest uppercase text-amber-500">Get in Touch</h4>
            <h2 className="mb-6 text-3xl font-bold md:text-4xl text-slate-900">
              Connect With Us
            </h2>
            <p className="max-w-md mb-8 leading-relaxed text-gray-600">
              Whether you are an investor, partner, or customer, we are ready to assist you. 
              Reach out to our team for inquiries regarding our developments and services.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-sm shadow-sm text-amber-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900">Head Office</h5>
                  <p className="text-gray-500">
                    International Financial Centre, Tower 2 <br />
                    Jl. Jend. Sudirman Kav. 22-23 <br />
                    Jakarta 12920, Indonesia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-sm shadow-sm text-amber-500">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900">Email Inquiries</h5>
                  <p className="text-gray-500">
                    contact@keppel-indonesia.com <br />
                    investor.relations@keppel.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-sm shadow-sm text-amber-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900">Phone</h5>
                  <p className="text-gray-500">
                    +62 21 5555 1234
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 bg-white border-t-4 rounded-sm shadow-lg md:p-10 border-amber-400"
          >
            <h3 className="mb-6 text-2xl font-bold text-slate-900">Send a Message</h3>
            <form className="space-y-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">First Name</label>
                  <input type="text" className="w-full px-4 py-3 transition-colors border border-gray-200 rounded-sm outline-none bg-gray-50 focus:border-amber-400 focus:ring-0" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 transition-colors border border-gray-200 rounded-sm outline-none bg-gray-50 focus:border-amber-400 focus:ring-0" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Email Address</label>
                <input type="email" className="w-full px-4 py-3 transition-colors border border-gray-200 rounded-sm outline-none bg-gray-50 focus:border-amber-400 focus:ring-0" placeholder="john@company.com" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Subject</label>
                <select className="w-full px-4 py-3 text-gray-600 transition-colors border border-gray-200 rounded-sm outline-none bg-gray-50 focus:border-amber-400 focus:ring-0">
                  <option>General Inquiry</option>
                  <option>Investor Relations</option>
                  <option>Career Opportunities</option>
                  <option>Partnership</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 transition-colors border border-gray-200 rounded-sm outline-none resize-none bg-gray-50 focus:border-amber-400 focus:ring-0" placeholder="How can we help you?"></textarea>
              </div>

              <button type="button" className="flex items-center justify-center w-full gap-2 py-4 font-bold text-white transition-colors rounded-sm bg-slate-900 hover:bg-slate-800">
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
