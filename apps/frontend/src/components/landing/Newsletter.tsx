'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Newsletter() {
  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 wave-divider -translate-y-[1px]">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40L60 34C120 28 240 16 360 20C480 24 600 44 720 50C840 56 960 48 1080 38C1200 28 1320 16 1380 10L1440 4V0H0Z"
            fill="oklch(10% 0.03 250)"
          />
        </svg>
      </div>

      <div className="absolute inset-0 gradient-ocean-deep opacity-20" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary uppercase tracking-widest mb-4">
              Stay Connected
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Join the <span className="gradient-text">Ocean Wave</span>
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Subscribe to our newsletter for updates on conservation victories,
              upcoming events, and ways you can make a difference.
            </p>

            <form
              className="mt-8 flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-xl border border-border bg-card/50 px-5 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-ocean hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>

            <p className="mt-3 text-xs text-muted-foreground">
              No spam, ever. Unsubscribe anytime.
            </p>

            <div className="mt-8 flex gap-4">
              {['Facebook', 'Twitter', 'Instagram', 'YouTube'].map((name) => (
                <a
                  key={name}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors text-xs font-medium"
                  aria-label={name}
                >
                  {name[0]}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-xl font-bold text-foreground mb-6">
              Get in Touch
            </h3>

            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg gradient-aqua shadow-ocean">
                  <Mail className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <p className="text-sm text-muted-foreground">
                    hello@oceanguard.org
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg gradient-card-teal shadow-ocean">
                  <Phone className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Phone</p>
                  <p className="text-sm text-muted-foreground">
                    +1 (555) 987-6543
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg gradient-card-blue shadow-ocean">
                  <MapPin className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Headquarters
                  </p>
                  <p className="text-sm text-muted-foreground">
                    742 Harbor Way, Marina Bay
                    <br />
                    San Diego, CA 92101
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}