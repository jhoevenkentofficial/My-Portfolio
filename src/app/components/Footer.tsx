import { motion } from 'motion/react';
import { Facebook, Instagram, Linkedin, Mail, ArrowUp } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', url: 'https://www.facebook.com/kent.escobal.12' },
    { icon: Instagram, label: 'Instagram', url: 'https://www.instagram.com/es_kent_/' },
    { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/feed/' },
    { icon: Mail, label: 'Email', url: 'mailto:escobaljhoeven@gmail.com' },
  ];

  const quickLinks = [
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'pricing' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <footer className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-8">
            <h3 className="text-4xl font-black tracking-tighter">JK<span className="opacity-20">.</span>E</h3>
            <p className="text-xl text-white/50 max-w-sm leading-relaxed">
              Virtual Assistant & Software Developer dedicated to building seamless digital experiences.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:bg-white hover:text-primary transition-all shadow-xl"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-white/40 mb-8">Navigation</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-lg font-medium text-white/60 hover:text-white transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-white/40 mb-8">Base</h4>
            <p className="text-lg font-medium text-white/60 leading-relaxed">
              Siargao Island,<br />
              Surigao Del Norte<br />
              Philippines
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-white/30 font-medium">
            &copy; {currentYear} Jhoeven Kent Estaloza Escobal. All rights reserved.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
          >
            Back to top
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
