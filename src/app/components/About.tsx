import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Shield, Sparkles, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const pillars = [
    {
      icon: <Shield className="w-5 h-5" />,
      title: 'Reliability',
      desc: 'Consistent excellence in every task.'
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: 'Quality',
      desc: 'Precision-crafted digital solutions.'
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: 'Efficiency',
      desc: 'Streamlining complex workflows.'
    }
  ];

  return (
    <section id="about" className="section-padding bg-background overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-primary/5 rounded-[3rem] rotate-6"></div>
              <div className="relative h-full w-full rounded-[3rem] glass overflow-hidden p-4">
                <div className="h-full w-full rounded-[2.5rem] overflow-hidden grayscale contrast-125 hover:grayscale-0 transition-all duration-700">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1000&q=80"
                    alt="Work Environment"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Floating Stat */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 glass p-6 rounded-3xl shadow-2xl"
              >
                <p className="text-3xl font-bold">100%</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Client Satisfaction</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side: Content */}
          <div className="space-y-10">
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm font-bold uppercase tracking-[0.2em] text-primary/60"
              >
                Beyond the Code
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-foreground"
              >
                Passionate <span className="text-muted-foreground">Creator</span> & Dedicated <span className="text-muted-foreground">Partner</span>
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-6 text-lg text-muted-foreground leading-relaxed"
              >
                <p>
                  I'm <span className="text-foreground font-semibold">Jhoeven Kent Estaloza Escobal</span>, where technical mastery meets executive precision. My approach is rooted in the belief that digital experiences should be as seamless as they are beautiful.
                </p>
                <p>
                  Specializing in both <span className="text-foreground font-semibold">Virtual Assistance</span> and <span className="text-foreground font-semibold">Full Stack Developer</span>, I bridge the gap between business operations and technological innovation.
                </p>
              </motion.div>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    {pillar.icon}
                  </div>
                  <h4 className="font-bold text-sm tracking-tight">{pillar.title}</h4>
                  <p className="text-xs text-muted-foreground leading-tight">{pillar.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
