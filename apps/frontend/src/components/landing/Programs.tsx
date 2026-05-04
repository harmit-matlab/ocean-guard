'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Trash2, Shield, Sprout, Scale } from 'lucide-react';

const programs = [
  {
    icon: Trash2,
    title: 'Beach Cleanups',
    description:
      'Mobilizing thousands of volunteers worldwide to remove plastic and debris from coastlines before it reaches the open ocean.',
    image:
      'https://picsum.photos/seed/service-card/600/400',
    gradient: 'gradient-card-aqua',
  },
  {
    icon: Shield,
    title: 'Marine Sanctuaries',
    description:
      'Advocating for and establishing protected marine areas where ecosystems can recover and thrive without human interference.',
    image:
      'https://picsum.photos/seed/feature-card/600/400',
    gradient: 'gradient-card-blue',
  },
  {
    icon: Sprout,
    title: 'Coral Restoration',
    description:
      'Pioneering coral nursery techniques and reef restoration projects to revive damaged coral systems and protect marine biodiversity.',
    image:
      'https://picsum.photos/seed/product-card/600/400',
    gradient: 'gradient-card-teal',
  },
  {
    icon: Scale,
    title: 'Policy Advocacy',
    description:
      'Working with governments and international bodies to strengthen ocean protection laws, ban single-use plastics, and enforce sustainable fishing.',
    image:
      'https://picsum.photos/seed/testimonial-card/600/400',
    gradient: 'gradient-card-green',
  },
];

export function Programs() {
  return (
    <section id="programs" className="relative py-24 overflow-hidden">
      <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary uppercase tracking-widest mb-4">
            Our Programs
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Conservation <span className="gradient-text">Initiatives</span>
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground">
            From shorelines to the deep sea, our programs tackle the most urgent
            threats facing marine ecosystems today.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {programs.map((program, i) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 glass-hover"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />

                  <div className={`absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-lg ${program.gradient} shadow-ocean`}>
                    <Icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}