import { motion } from 'motion/react';
import { useRef } from 'react';

export function Skills() {
  const tools = [
    'Android Studio.png', 'Bootstrap.png', 'Calendly.png', 'CSS.png',
    'Django.png', 'Figma.png', 'Flutter.png', 'GitHub.png',
    'HTML.jpg', 'JavaScript.png', 'Laravel.png', 'Microsoft Excel.png',
    'MongoDB.png', 'MySQL.png', 'Office.jpg', 'Python.png',
    'React.png', 'Sketch.png', 'SQL.png', 'Tailwind Css.png',
    'Trello.png', 'Type Script.png', 'Visual Studio Code.jpg', 'Zoom.png',
  ].map((f) => `/img/${f}`);

  const getNameFromPath = (p: string) => {
    const base = p.split('/').pop() || p;
    const name = base.replace(/\.[^/.]+$/, '');
    return name.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  };

  return (
    <section id="skills" className="section-padding bg-background overflow-hidden">
      <div className="container-custom">
        <div className="max-w-3xl mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-[0.2em] text-primary/60 mb-4"
          >
            Capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-foreground"
          >
            The Modern <span className="text-muted-foreground">Toolkit</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6">
          {tools.map((img, idx) => {
            const label = getNameFromPath(img);
            return (
              <motion.div
                key={img}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group flex flex-col items-center gap-4 text-center"
              >
                <div className="relative w-full aspect-square glass rounded-[1.5rem] flex items-center justify-center p-4 group-hover:bg-white group-hover:scale-105 transition-all duration-300 shadow-xl group-hover:shadow-2xl">
                  <div className="absolute inset-4 bg-primary/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <img src={img} alt={label} className="w-full h-full object-contain relative z-10 grayscale-[50%] group-hover:grayscale-0 transition-all duration-300" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary/40 group-hover:text-primary transition-colors">{label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
