import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Send, Mail, MapPin, Phone, Facebook, Instagram, Linkedin, ExternalLink } from 'lucide-react';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfos = [
    { icon: <Mail className="w-5 h-5" />, label: 'Email', value: 'escobaljhoeven@gmail.com', link: 'mailto:escobaljhoeven@gmail.com' },
    { icon: <Phone className="w-5 h-5" />, label: 'Phone', value: '+63 909 602 2816', link: 'tel:+639096022816' },
    { icon: <MapPin className="w-5 h-5" />, label: 'Location', value: 'Siargao Island, Philippines', link: '#' }
  ];

  return (
    <section id="contact" className="section-padding bg-background relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10"></div>

      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Content Side */}
          <div className="space-y-12">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm font-bold uppercase tracking-[0.2em] text-primary/60 mb-4"
              >
                Get in Touch
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-foreground"
              >
                Let's Build Something <span className="text-muted-foreground">Remarkable</span>
              </motion.h2>
              <p className="text-xl text-muted-foreground mt-8 leading-relaxed">
                Whether you're looking for professional assistance or a robust digital solution, I'm here to bring your vision to life.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfos.map((info, i) => (
                <motion.a
                  key={info.label}
                  href={info.link}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex items-center gap-6 p-6 glass rounded-3xl hover:bg-white transition-all shadow-lg border-none"
                >
                  <div className="p-4 bg-primary text-white rounded-2xl group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block mb-1">{info.label}</span>
                    <p className="font-bold text-lg">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-10 md:p-14 glass rounded-[3rem] shadow-2xl relative"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-primary/40 ml-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 glass rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all outline-none border-none font-medium text-foreground hover:shadow-md"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-primary/40 ml-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 glass rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all outline-none border-none font-medium text-foreground hover:shadow-md"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-primary/40 ml-1">Project Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-6 py-4 glass rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all outline-none border-none font-medium text-foreground hover:shadow-md resize-none"
                  placeholder="Tell me about your goals..."
                />
              </div>

              <button
                type="submit"
                className="group w-full py-5 bg-primary text-white rounded-2xl font-bold hover:scale-[1.02] transition-all active:scale-95 shadow-xl flex items-center justify-center gap-3"
              >
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}