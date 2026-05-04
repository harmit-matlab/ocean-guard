'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Heart } from 'lucide-react';

const CTA_IMAGE =
  'https://picsum.photos/seed/cta-background/800/600';

export function DonationCTA() {
  return (
    <section id="donate" className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl"
        >
          <div className="absolute inset-0">
            <Image
              src={CTA_IMAGE}
              alt="Ocean horizon at sunset"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/40" />
          </div>

          <div className="relative z-10 flex flex-col items-start gap-6 px-8 py-16 sm:px-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl gradient-aqua shadow-ocean">
                <Heart className="h-6 w-6 text-primary-foreground" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Your Support Can{' '}
                <span className="gradient-text">Turn the Tide</span>
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                A single donation can fund an entire beach cleanup, protect an
                acre of marine sanctuary, or restore a coral colony. 100% of your
                contribution goes directly to ocean conservation programs.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-ocean hover:opacity-90 transition-opacity"
              >
                Donate Now
              </a>
              <span className="text-center text-xs text-muted-foreground">
                Tax-deductible · 100% to programs
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}