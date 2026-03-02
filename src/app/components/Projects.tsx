import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Globe, Smartphone, Briefcase, ExternalLink, X, ChevronLeft, ChevronRight, Layout, Search, Zap, Target, ShieldCheck, Palette, Layers, MousePointer2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// 1. Web Mockup Component
function WebMockup({ image, title }: { image: string, title: string }) {
  return (
    <div className="relative aspect-[16/10] rounded-[3rem] overflow-hidden glass p-4 shadow-2xl group/web">
      <div className="flex items-center gap-2 mb-4 px-4">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-400/20 group-hover/web:bg-red-400/60 transition-colors"></div>
          <div className="w-2 h-2 rounded-full bg-amber-400/20 group-hover/web:bg-amber-400/60 transition-colors"></div>
          <div className="w-2 h-2 rounded-full bg-green-400/20 group-hover/web:bg-green-400/60 transition-colors"></div>
        </div>
        <div className="h-7 flex-1 bg-white/10 rounded-xl border border-white/5 flex items-center px-4">
          <Globe className="w-3 h-3 text-white/20 mr-2" />
          <span className="text-[10px] text-white/20 font-bold tracking-widest truncate">{title.toLowerCase()}.studio</span>
        </div>
      </div>
      <div className="relative h-full w-full rounded-[2.2rem] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover/web:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover/web:opacity-100 transition-opacity backdrop-blur-[1px] flex items-center justify-center">
          <div className="p-5 glass rounded-2xl scale-90 group-hover/web:scale-100 transition-transform">
            <Search className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Mobile Mockup Component
function MobileMockup({ image, title }: { image: string, title: string }) {
  return (
    <div className="relative w-full max-w-[300px] aspect-[9/18.5] mx-auto rounded-[3rem] border-[10px] border-white/10 glass p-1 shadow-2xl group/mobile overflow-hidden">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-white/10 rounded-b-3xl z-20 border-x border-b border-white/5"></div>

      <div className="relative h-full w-full rounded-[2.4rem] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover/mobile:scale-110 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover/mobile:opacity-100 transition-opacity flex items-end justify-center pb-12">
          <div className="glass px-6 py-3 rounded-2xl flex items-center gap-2">
            <Smartphone className="w-4 h-4" />
            <span className="text-xs font-bold">Try App</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. UI/UX Artboard Component
function DesignArtboard({ image, title, colors }: { image: string, title: string, colors?: string[] }) {
  return (
    <div className="relative aspect-square rounded-[3rem] glass p-8 shadow-2xl group/design overflow-hidden flex flex-col">
      <div className="flex-1 relative rounded-[1.5rem] overflow-hidden mb-6">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover opacity-80 group-hover/design:opacity-100 transition-opacity"
        />
        <div className="absolute top-4 left-4 z-10 p-3 glass rounded-xl border border-white/20">
          <Palette className="w-4 h-4" />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {colors?.map((c, i) => (
            <div key={i} className="w-6 h-6 rounded-lg pointer-events-none" style={{ backgroundColor: c }}></div>
          )) || [1, 2, 3].map(i => <div key={i} className="w-6 h-6 rounded-lg bg-primary/10"></div>)}
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4].map(i => <div key={i} className="w-1.5 h-6 bg-primary/5 rounded-full"></div>)}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [designExpanded, setDesignExpanded] = useState(false);

  const paginate = (newDirection: number) => {
    if (!selectedProject) return;
    setDirection(newDirection);
    setCurrentImageIndex((prev) => (prev + newDirection + selectedProject.images.length) % selectedProject.images.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.1
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95
    })
  };

  const websiteProjects = [
    {
      title: 'Dev Portfolio Experience',
      type: 'WEB',
      category: 'Interactive Web',
      description: 'A premium personal portfolio website featuring interactive elements, smooth animations, and a modern glassmorphism design language to showcase technical skills and creative projects.',
      features: ['Framer Motion Animations', 'Glassmorphism UI', 'Responsive Design', 'Component Reusability'],
      tools: ['React', 'TypeScript', 'Tailwind', 'Vite'],
      image: '/img/portfolio Img/Screenshot 2026-03-03 031124.png',
      images: [
        '/img/portfolio Img/Screenshot 2026-03-03 031124.png',
        '/img/portfolio Img/Screenshot 2026-03-03 031230.png',
        '/img/portfolio Img/Screenshot 2026-03-03 031415.png',
        '/img/portfolio Img/Screenshot 2026-03-03 031533.png'
      ],
      url: '#',
    },
    {
      title: 'Escobal Print Studio',
      type: 'WEB',
      category: 'Automation & E-commerce',
      description: 'A professional print studio platform leveraging AI-driven automation for order processing. Key concepts include automated workflow orchestration and real-time data synchronization between client and admin hubs.',
      features: ['AI-Driven Order Automation', 'Real-time Admin Operations', 'Automated Client Notifications', 'Scalable Cloud Infrastructure'],
      tools: ['React', 'Node.js', 'Vercel', 'TypeScript'],
      image: '/img/EscobalPrintStudio/Screenshot 2026-02-27 170736.png',
      images: [
        '/img/EscobalPrintStudio/Screenshot 2026-02-27 170736.png',
        '/img/EscobalPrintStudio/Screenshot 2026-02-27 181433.png',
      ],
      url: 'https://escobal-print-studio.vercel.app/#services',
    },
    {
      title: 'SiargaoHirehub',
      type: 'WEB',
      category: 'Web Solution',
      description: 'A dedicated recruitment platform for the Siargao region, focusing on bridging the gap between local talent and employers. Built with a focus on core web fundamentals and efficient data management.',
      features: ['Responsive Jobs Dashboard', 'MySQL Data Management', 'Interactive Hiring Pipeline', 'Direct Client-Talent Mapping'],
      tools: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
      image: '/img/siargaohirehub_img/MacBook_Mockup_3.png',
      images: [
        '/img/siargaohirehub_img/MacBook_Mockup_3.png',
        '/img/siargaohirehub_img/MacBook_Mockup_2.png',
      ],
      url: 'https://siargaohhub.online/',
    }
  ];

  const mobileProjects = [
    {
      title: 'No Project Yet',
      type: 'MOBILE',
      category: 'Pending',
      description: 'Mobile application projects are currently in development. Check back later for updates.',
      features: ['Coming Soon'],
      tools: ['TBD'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1000&q=80',
      images: [
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1000&q=80',
      ],
      url: '#',
    }
  ];

  const designProjects = [
    {
      title: 'Siargaohirehub App Design',
      type: 'DESIGN',
      category: 'UI/UX Case Study',
      description: 'A comprehensive UI/UX design case study for the Siargaohirehub mobile application, focusing on intuitive user flows, clear navigation, and an engaging visual design tailored for the local Siargao community.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design'],
      tools: ['Figma', 'Illustrator', 'UX Research'],
      colors: ['#0ea5e9', '#10b981', '#f8fafc'],
      image: '/img/UI UX Design/Siargaohirehub (mobile App) UX Design/screen.png',
      images: [
        '/img/UI UX Design/Siargaohirehub (mobile App) UX Design/screen.png',
        '/img/UI UX Design/Siargaohirehub (mobile App) UX Design/screen1.png',
        '/img/UI UX Design/Siargaohirehub (mobile App) UX Design/screen2.png',
        '/img/UI UX Design/Siargaohirehub (mobile App) UX Design/screen3.png',
        '/img/UI UX Design/Siargaohirehub (mobile App) UX Design/screen4.png',
        '/img/UI UX Design/Siargaohirehub (mobile App) UX Design/10.png',
        '/img/UI UX Design/Siargaohirehub (mobile App) UX Design/11.png',
        '/img/UI UX Design/Siargaohirehub (mobile App) UX Design/12.png',
      ],
      url: '#',
    }
  ];

  const openModal = (project: any) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setDirection(0);
  };

  return (
    <section id="projects" className="section-padding bg-background relative overflow-hidden">
      {/* Background Decorative */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/2 rounded-full blur-[150px] -z-10 animate-pulse"></div>

      <div className="container-custom">
        {/* Header - Synced with About.tsx */}
        <div className="max-w-4xl mb-24 md:mb-32">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-[0.2em] text-primary/60 mb-4"
          >
            Digital Showcase
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-foreground"
          >
            Crafting <span className="text-muted-foreground">Premium</span> Experiences
          </motion.h2>
        </div>

        {/* 1. WEBSITES - Wide Format */}
        <div className="mb-40">
          <div className="flex items-center gap-4 mb-12">
            <Globe className="w-5 h-5 text-primary/40" />
            <h3 className="text-xl font-bold tracking-tight uppercase tracking-widest">Web Ecosystems</h3>
          </div>
          <div className="grid lg:grid-cols-1 gap-20">
            {websiteProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group flex flex-col xl:flex-row gap-16 items-center"
              >
                <div className="w-full xl:w-3/5" onClick={() => openModal(project)}>
                  <WebMockup image={project.image} title={project.title} />
                </div>
                <div className="w-full xl:w-2/5 space-y-8">
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40">Production Grade</span>
                    <h4 className="text-4xl font-bold tracking-tight">{project.title}</h4>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map(t => <span key={t} className="px-3 py-1 bg-primary/5 rounded-lg text-xs font-bold text-primary">{t}</span>)}
                  </div>
                  <button onClick={() => openModal(project)} className="group/btn flex items-center gap-3 font-bold uppercase text-xs tracking-[0.2em] hover:text-primary transition-colors">
                    Explore Case Study <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. MOBILE APPS & DESIGN - Grid Mix */}
        <div className="grid lg:grid-cols-2 gap-32">
          {/* Mobile Section */}
          <div>
            <div className="flex items-center gap-6 mb-16">
              <Smartphone className="w-8 h-8 text-primary/40" />
              <h3 className="text-3xl font-black tracking-tighter uppercase italic">02 // Mobile</h3>
            </div>

            <AnimatePresence mode="wait">
              {!mobileExpanded ? (
                <motion.div
                  key="mobile-preview"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass p-12 rounded-[4rem] text-center space-y-8 cursor-pointer group hover:bg-primary/5 transition-colors border-white/5"
                  onClick={() => setMobileExpanded(true)}
                >
                  <div className="relative mx-auto w-32 h-32 glass rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Smartphone className="w-16 h-16 text-primary" />
                    <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-4xl font-black tracking-tighter uppercase italic">App Development</h4>
                    <p className="text-muted-foreground text-lg max-w-sm mx-auto">Click to explore premium mobile interfaces and cross-platform native experiences.</p>
                  </div>
                  <button className="px-12 py-5 bg-foreground text-background rounded-2xl font-black uppercase text-xs tracking-widest group-hover:bg-primary group-hover:text-white transition-all transform group-hover:translate-y-[-4px]">
                    View Projects
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="mobile-list"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="space-y-20"
                >
                  <button
                    onClick={() => setMobileExpanded(false)}
                    className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary/60 hover:text-primary transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" /> Back to Categories
                  </button>
                  {mobileProjects.map(project => (
                    <motion.div
                      key={project.title}
                      className="space-y-12"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <div onClick={() => openModal(project)} className="cursor-pointer">
                        <MobileMockup image={project.image} title={project.title} />
                      </div>
                      <div className="text-center px-12">
                        <h4 className="text-4xl font-black tracking-tighter mb-4">{project.title}</h4>
                        <p className="text-muted-foreground text-lg mb-8">{project.description}</p>
                        <div className="flex justify-center gap-3 flex-wrap">
                          {project.tools.map(t => <span key={t} className="px-3 py-1 glass rounded-lg text-[10px] font-bold">{t}</span>)}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* UI/UX Design Section */}
          <div>
            <div className="flex items-center gap-6 mb-16">
              <Palette className="w-8 h-8 text-primary/40" />
              <h3 className="text-3xl font-black tracking-tighter uppercase italic">03 // Design</h3>
            </div>

            <AnimatePresence mode="wait">
              {!designExpanded ? (
                <motion.div
                  key="design-preview"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass p-12 rounded-[4rem] text-center space-y-8 cursor-pointer group hover:bg-primary/5 transition-colors border-white/5"
                  onClick={() => setDesignExpanded(true)}
                >
                  <div className="relative mx-auto w-32 h-32 glass rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Palette className="w-16 h-16 text-primary" />
                    <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-4xl font-black tracking-tighter uppercase italic">UI/UX Design</h4>
                    <p className="text-muted-foreground text-lg max-w-sm mx-auto">Explore clinical case studies, visual design systems, and artboard-level creativity.</p>
                  </div>
                  <button className="px-12 py-5 bg-foreground text-background rounded-2xl font-black uppercase text-xs tracking-widest group-hover:bg-primary group-hover:text-white transition-all transform group-hover:translate-y-[-4px]">
                    View Projects
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="design-list"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="space-y-20"
                >
                  <button
                    onClick={() => setDesignExpanded(false)}
                    className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary/60 hover:text-primary transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" /> Back to Categories
                  </button>
                  {designProjects.map(project => (
                    <motion.div
                      key={project.title}
                      className="space-y-12"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <div onClick={() => openModal(project)} className="cursor-pointer">
                        <DesignArtboard image={project.image} title={project.title} colors={project.colors} />
                      </div>
                      <div className="px-4 text-center">
                        <h4 className="text-4xl font-black tracking-tighter mb-4">{project.title}</h4>
                        <p className="text-muted-foreground text-lg mb-8">{project.description}</p>
                        <div className="h-0.5 w-12 bg-primary/20 mb-8 mx-auto"></div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Modal - Universal High-End Preview */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-background/95 backdrop-blur-2xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative w-full max-w-[1400px] h-[85vh] glass rounded-[4rem] overflow-hidden flex flex-col md:flex-row border-white/5"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-8 right-8 z-50 p-6 glass rounded-full hover:bg-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Visual Side */}
              <div className="md:w-3/5 bg-secondary/20 relative group overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.div
                    key={currentImageIndex}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.4 },
                      scale: { duration: 0.8 }
                    }}
                    className="absolute inset-0 cursor-pointer"
                    onClick={() => paginate(1)}
                  >
                    <ImageWithFallback
                      src={selectedProject.images[currentImageIndex]}
                      alt={selectedProject.title}
                      className="w-full h-full object-contain p-4 select-none"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Slider Controls */}
                <div className="absolute inset-0 flex items-center justify-between p-8 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => { e.stopPropagation(); paginate(-1); }}
                    className="p-6 glass rounded-full hover:bg-white hover:text-primary transition-all pointer-events-auto active:scale-90"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); paginate(1); }}
                    className="p-6 glass rounded-full hover:bg-white hover:text-primary transition-all pointer-events-auto active:scale-90"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-20">
                  {selectedProject.images.map((_: any, i: number) => (
                    <button
                      key={i}
                      onClick={(e) => { e.stopPropagation(); setDirection(i > currentImageIndex ? 1 : -1); setCurrentImageIndex(i); }}
                      className={`transition-all duration-500 rounded-full ${i === currentImageIndex ? 'w-16 h-2 bg-white' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Data Side */}
              <div className="md:w-2/5 p-12 md:p-16 overflow-y-auto relative bg-background/40">
                <div className="space-y-12">
                  <div className="space-y-4">
                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary/60 italic">Category // {selectedProject.category}</span>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">{selectedProject.title}</h2>
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-primary/40">Description</p>
                      <p className="text-lg text-muted-foreground leading-relaxed">{selectedProject.description}</p>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      <div className="space-y-4">
                        <p className="text-xs font-bold uppercase tracking-widest text-primary/40">Key Innovations</p>
                        <div className="space-y-3">
                          {selectedProject.features.map((f: string) => (
                            <div key={f} className="flex items-center gap-4">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                              <p className="text-lg font-medium text-foreground/80">{f}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-12 border-t border-white/5 space-y-8">
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.tools.map((t: string) => (
                        <span key={t} className="px-6 py-3 glass rounded-2xl text-[10px] font-black uppercase tracking-widest bg-white/5">{t}</span>
                      ))}
                    </div>
                    {selectedProject.url !== '#' && (
                      <a
                        href={selectedProject.url}
                        target="_blank"
                        className="flex items-center justify-center gap-4 py-8 bg-primary text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.3em] hover:scale-[1.02] active:scale-95 transition-all shadow-2xl"
                      >
                        Explore Interface <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
