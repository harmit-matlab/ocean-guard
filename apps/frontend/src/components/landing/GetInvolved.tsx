'use client';

import { motion } from 'framer-motion';
import { HandHeart, DollarSign, Share2 } from 'lucide-react';

const actions = [
  {
    icon: HandHeart,
    title: 'Volunteer',
    description:
      'Join our beach cleanups, community events, and marine monitoring programs. Your hands can heal the ocean.',
    cta: 'Sign Up to Volunteer',
    gradient: 'gradient-card-aqua',
  },
  {
    icon: DollarSign,
    title: 'Donate',
    description:
      'Every dollar funds cleanup operations, research, and sanctuary protection. Small contributions create massive impact.',
    cta: 'Make a Donation',
    gradient: 'gradient-card-teal',
  },
  {
    icon: Share2,
    title: 'Spread the Word',
    description:
      'Amplify our mission on social media, organize local events, and educate your community about ocean conservation.',
    cta: 'Share Our Mission',
    gradient: 'gradient-card-blue',
  },
];

export function GetInvolved() {
  return (
    <section id="involve" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 wave-divider -translate-y-[1px]">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 20L60 25C120 30 240 40 360 45C480 50 600 50 720 42C840 34 960 18 1080 15C1200 12 1320 22 1380 27L1440 32V0H0Z"
            fill="oklch(10% 0.03 250)"
          />
        </svg>
      </div>

      <div className="absolute inset-0 gradient-ocean-deep opacity-30" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary uppercase tracking-widest mb-4">
            Take Action
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold">
            How You Can <span className="gradient-text">Help</span>
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground">
            The ocean needs champions. Whether you give your time, your voice,
            or your support — every contribution matters.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-3">
          {actions.map((action, i) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative flex flex-col items-center rounded-2xl border border-border bg-card/50 p-8 text-center glass-hover"
              >
                <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-xl ${action.gradient} shadow-ocean transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="h-8 w-8 text-primary-foreground" />
                </div>

                <h3 className="text-xl font-bold text-foreground">
                  {action.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {action.description}
                </p>

                <a
                  href="#donate"
                  className="mt-6 inline-flex items-center justify-center rounded-lg border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                >
                  {action.cta}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}