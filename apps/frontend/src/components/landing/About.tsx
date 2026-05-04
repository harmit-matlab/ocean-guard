'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const ABOUT_IMAGE =
  'https://picsum.photos/seed/about-section/800/600';

export function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src={ABOUT_IMAGE}
                alt="Underwater coral reef ecosystem"
                width={800}
                height={600}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full gradient-aqua opacity-20 blur-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary uppercase tracking-widest mb-4">
              Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              Defending the Ocean for{' '}
              <span className="gradient-text">Future Generations</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              OceanGuard was founded on a simple truth: our oceans are the heartbeat of
              the planet. They regulate climate, provide food for billions, and harbor
              extraordinary biodiversity. Yet plastic pollution, overfishing, and
              climate change threaten the very ecosystems that sustain us all.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Through community-driven beach cleanups, marine sanctuary advocacy, coral
              restoration science, and policy reform, we work tirelessly to turn the
              tide. Every action — no matter how small — creates ripples of change
              across our blue planet.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { value: '12+', label: 'Years Active' },
                { value: '45', label: 'Countries Reached' },
                { value: '2M+', label: 'Volunteers' },
                { value: '800K', label: 'Tons Plastic Removed' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card/50 p-4 text-center"
                >
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}