import { motion } from 'motion/react';
import { ArrowRight, Download, MousePointer2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container-custom relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Available for Projects
              </motion.div>

              <h1 className="font-bold tracking-tight text-foreground">
                Crafting <span className="text-muted-foreground whitespace-nowrap">Digital</span><br />
                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                  Excellence
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-lg leading-relaxed">
                Jhoeven Kent Escobal — <span className="text-foreground font-medium">Virtual Assistant</span> & <span className="text-foreground font-medium">Software Developer</span> dedicated to building seamless digital experiences.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <button
                onClick={() => scrollToSection('projects')}
                className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">Explore My Work</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 glass rounded-2xl font-semibold transition-all hover:bg-secondary active:scale-95 border-none"
              >
                Get in Touch
              </button>
            </div>
          </motion.div>

          {/* Right Content - Modern Image Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              {/* Profile Image with Glass Frame */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-[2.5rem] transform -rotate-3 blur-2xl"></div>
              <div className="relative h-full w-full rounded-[2.5rem] glass overflow-hidden p-3 group">
                <div className="relative h-full w-full rounded-[2rem] overflow-hidden grayscale-[30%] group-hover:grayscale-0 transition-all duration-700">
                  <ImageWithFallback
                    src="./img/image.png"
                    alt="Jhoeven Kent Escobal"
                    className="w-full h-full object-cover"
                  />
                </div>


              </div>

              {/* Decorative Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 glass p-5 rounded-2xl shadow-2xl z-20"
              >
                <MousePointer2 className="w-8 h-8 text-primary" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Section Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs font-bold uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-1 h-12 bg-gradient-to-b from-primary to-transparent rounded-full"
        />
      </div>
    </section>
  );
}
