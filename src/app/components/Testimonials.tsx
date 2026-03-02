import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Eric Ben Arellano',
      role: 'CEO, Siargao VA Hub.',
      feedback:
        'Jhoeven has been an absolute game-changer for our business. His attention to detail and proactive approach to managing our communications has freed up so much of my time.',
      rating: 5,
    },
    {
      name: 'Vengi Olila Isidro',
      role: 'Founder, Haptitanan Siargao',
      feedback:
        'The interface Jhoeven developed for us exceeded all expectations. Clean code, beautiful design, and delivered on time. His technical skills are truly top-notch.',
      rating: 5,
    },
    {
      name: 'Kurt Sulima',
      role: 'Full Stack Developer, Siargao VA Hub',
      feedback:
        'Working with Jhoeven was fantastic. He understood our vision perfectly and created a stunning, high-performance site that our users absolutely love.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>

      <div className="container-custom">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-[0.2em] text-primary/60 mb-4"
          >
            Kind Words
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground"
          >
            Client <span className="text-muted-foreground">Appreciation</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="group p-10 rounded-[2.5rem] glass hover:bg-white transition-all duration-500 relative flex flex-col shadow-xl hover:shadow-2xl"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/5 opacity-40 group-hover:text-primary/10 transition-colors" />

              <div className="flex gap-1 mb-8">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground mb-10 text-lg leading-relaxed italic flex-1">
                "{testimonial.feedback}"
              </p>

              <div>
                <h4 className="font-bold text-lg tracking-tight">{testimonial.name}</h4>
                <p className="text-xs font-bold uppercase tracking-widest text-primary/40 mt-1">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
