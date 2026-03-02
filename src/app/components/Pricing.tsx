import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { BookOpen, TrendingUp, BarChart3, Clock, Calendar, Award, GraduationCap, Briefcase } from 'lucide-react';

const allExperience = [
  {
    title: 'Freelance Web Developer',
    duration: '2 Years',
    description: 'Designed and developed responsive web applications and websites for various clients as a freelancer.',
    skills: ['React', 'TypeScript', 'Tailwind CSS'],
    type: 'Technical'
  },
  {
    title: 'Bank Ambassador Sales',
    duration: '7 Months',
    description: 'Gotyme Bank: Promoted banking services, assisted customers with account setup, and drove branch sales metrics.',
    skills: ['Sales', 'Customer Relations', 'Banking'],
    type: 'Professional'
  },
  {
    title: 'General Virtual Assistant',
    duration: '1 1/2 Years',
    description: 'Pangeon AI Start-up Factory: Managed administrative tasks, scheduling, and operational support for AI-driven projects.',
    skills: ['Virtual Assistance', 'Administration', 'Operations'],
    type: 'Professional'
  },
  {
    title: 'Customer Service (Shopee)',
    duration: '1 Year',
    description: 'ePerformax Contact Center Outsourcing Philippines: Handled customer inquiries and resolved issues for the Shopee e-commerce platform.',
    skills: ['Customer Support', 'E-commerce', 'Communication'],
    type: 'Professional'
  }
];

const educationExperience = [
  {
    title: 'Bachelor of Science in Information Technology',
    year: 'Expected Graduate 2026',
    institution: 'Surigao Del Norte State University',
    description: 'Focused on developing comprehensive IT solutions and software engineering principles.',
  },
  {
    title: 'Junior and Senior Highschool (General Academic)',
    year: 'Graduated 2022',
    institution: 'Sapao National High School',
    description: 'Completed secondary education with a focus on General Academics.',
  },
  {
    title: 'Elementary School',
    year: 'Graduated 2016',
    institution: 'Bailan Elementary School',
    description: 'Primary education foundation.',
  },
];

const ExperienceCard = ({ experience, index, isInView }: { experience: any; index: number; isInView: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.1 * index }}
    className="group relative"
  >
    <div className="absolute -left-[41px] top-0 w-[2px] h-full bg-primary/5 group-last:h-0"></div>
    <div className="absolute -left-[48px] top-2 w-4 h-4 rounded-full glass ring-4 ring-background z-10 group-hover:bg-primary transition-colors"></div>

    <div className="p-8 rounded-[2rem] glass hover:bg-white transition-all duration-500 mb-8 border-none ring-1 ring-primary/5 shadow-xl group-hover:shadow-2xl">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary/40 mb-2 block">{experience.duration}</span>
          <h3 className="text-2xl font-bold tracking-tight">{experience.title}</h3>
        </div>
        <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${experience.type === 'Technical' ? 'bg-primary text-white' : 'glass text-primary'}`}>
          {experience.type}
        </span>
      </div>
      <p className="text-muted-foreground leading-relaxed mb-6">
        {experience.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {experience.skills.map((skill: string) => (
          <span key={skill} className="px-3 py-1 bg-primary/5 rounded-lg text-xs font-bold text-primary">
            {skill}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

function AnalyticsClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const clockInterval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(clockInterval);
  }, []);

  return (
    <div className="p-8 rounded-3xl glass flex items-center justify-between gap-8 h-full">
      <div>
        <div className="flex items-center gap-2 text-primary/40 mb-2">
          <Clock className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-widest">Real-time Analytics</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-bold tabular-nums">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).split(' ')[0]}
          </span>
          <span className="text-xl font-bold opacity-30">{time.getHours() >= 12 ? 'PM' : 'AM'}</span>
        </div>
      </div>
      <div className="hidden sm:block">
        <div className="w-16 h-16 rounded-full border-4 border-primary/5 flex items-center justify-center relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-1/2 -ml-[2px] w-[4px] h-1/2 bg-primary origin-bottom rounded-full"
          />
          <div className="w-2 h-2 rounded-full bg-primary" />
        </div>
      </div>
    </div>
  );
}

export function Pricing() {
  const [statsData, setStatsData] = useState<any>({ totalViews: 0, totalLikes: 0, dailyViews: [] });

  useEffect(() => {
    const totalViews = parseInt(localStorage.getItem('portfolioViews') || '0');
    const totalLikes = parseInt(localStorage.getItem('portfolioLikes') || '0');
    const dailyViews = JSON.parse(localStorage.getItem('portfolioDailyViews') || '[]');
    setStatsData({ totalViews, totalLikes, dailyViews });
  }, []);

  return (
    <section id="pricing" className="section-padding bg-background relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left Side: Journey */}
          <div className="lg:col-span-7">
            <div className="mb-16">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary/60 mb-4">The Journey</p>
              <h2 className="text-foreground mb-6">Experience & <span className="text-muted-foreground">Evolution</span></h2>
              <p className="text-xl text-muted-foreground">A timeline of professional growth and adaptive skills across multiple domains.</p>
            </div>

            <div className="pl-12 border-l-0">
              <div className="space-y-4">
                {allExperience.map((exp, index) => (
                  <ExperienceCard key={exp.title} experience={exp} index={index} isInView={true} />
                ))}
              </div>
            </div>

            <div className="mt-20">
              <div className="flex items-center gap-4 mb-12">
                <div className="p-3 bg-primary text-white rounded-2xl">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-3xl font-bold">Academic Foundation</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {educationExperience.map((edu) => (
                  <div key={edu.title} className="p-8 rounded-3xl glass hover:bg-white transition-all shadow-lg group">
                    <span className="text-xs font-bold text-primary opacity-30 mb-2 block">{edu.year}</span>
                    <h4 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{edu.title}</h4>
                    <p className="text-sm text-muted-foreground font-medium mb-4">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground border-t border-primary/5 pt-4">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Analytics & Engagement */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sticky top-12">
              <div className="mb-12">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary/60 mb-4">Impact</p>
                <h3 className="text-4xl font-bold">Analytics <span className="text-muted-foreground">Hub</span></h3>
              </div>

              <div className="grid gap-6">
                <AnalyticsClock />

                <div className="grid grid-cols-2 gap-6">
                  <div className="p-8 rounded-3xl bg-primary text-white shadow-2xl relative overflow-hidden">
                    <BarChart3 className="w-12 h-12 absolute -top-2 -right-2 opacity-10" />
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2 block">Total Views</span>
                    <span className="text-5xl font-bold">{statsData.totalViews}</span>
                  </div>
                  <div className="p-8 rounded-3xl glass shadow-xl relative overflow-hidden">
                    <span className="text-2xl absolute -top-2 -right-2 opacity-20">❤️</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary/40 mb-2 block">Appreciation</span>
                    <span className="text-5xl font-bold">{statsData.totalLikes}</span>
                  </div>
                </div>

                <div className="p-8 rounded-3xl glass">
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="font-bold flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      Recent Activity
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Last 30 Days</span>
                  </div>

                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {statsData.dailyViews.length > 0 ? (
                      [...statsData.dailyViews].reverse().slice(0, 10).map((record: any, i: number) => {
                        const maxViews = Math.max(...statsData.dailyViews.map((d: any) => d.views), 1);
                        return (
                          <div key={record.date} className="flex items-center gap-4">
                            <span className="text-[10px] font-bold text-primary/30 w-12 uppercase">
                              {new Date(record.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </span>
                            <div className="flex-1 h-3 bg-primary/5 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(record.views / maxViews) * 100}%` }}
                                transition={{ delay: i * 0.1, duration: 1 }}
                                className="h-full bg-primary"
                              />
                            </div>
                            <span className="text-xs font-bold w-6 text-right">{record.views}</span>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-center py-8 text-muted-foreground text-sm font-medium italic">No activity data yet</p>
                    )}
                  </div>
                </div>

                <div className="p-10 rounded-[2.5rem] bg-secondary/50 flex flex-col items-center text-center gap-6">
                  <div className="p-5 bg-white rounded-full shadow-lg">
                    <Briefcase className="w-8 h-8 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-bold text-lg">Ready to collaborate?</p>
                    <p className="text-sm text-muted-foreground">I'm currently available for new projects and opportunities.</p>
                  </div>
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full py-4 bg-primary text-white rounded-2xl font-bold hover:scale-[1.02] transition-transform active:scale-95 shadow-xl"
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}