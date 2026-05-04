'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Fish, Recycle, Users, Globe } from 'lucide-react';

const stats = [
  {
    icon: Recycle,
    value: 800000,
    suffix: '+',
    label: 'Tons of Plastic Removed',
    gradient: 'gradient-card-aqua',
  },
  {
    icon: Fish,
    value: 150,
    suffix: '+',
    label: 'Marine Species Protected',
    gradient: 'gradient-card-teal',
  },
  {
    icon: Users,
    value: 2000000,
    suffix: '+',
    label: 'Volunteers Engaged',
    gradient: 'gradient-card-blue',
  },
  {
    icon: Globe,
    value: 45,
    suffix: '',
    label: 'Countries Reached',
    gradient: 'gradient-card-green',
  },
];

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n % 1_000 === 0 ? 0 : 1)}K`;
  return n.toString();
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let intervalId: ReturnType<typeof setInterval> | null = null;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const step = Math.ceil(value / (duration / 16));
          let current = 0;
          intervalId = setInterval(() => {
            current += step;
            if (current >= value) {
              current = value;
              if (intervalId !== null) clearInterval(intervalId);
            }
            setCount(current);
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      if (intervalId !== null) clearInterval(intervalId);
    };
  }, [value]);

  return (
    <div ref={ref}>
      <span className="text-4xl font-extrabold gradient-text">
        {formatNumber(count)}
        {suffix}
      </span>
    </div>
  );
}

export function ImpactStats() {
  return (
    <section id="impact" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 wave-divider -translate-y-[1px]">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40L60 35C120 30 240 20 360 25C480 30 600 50 720 55C840 60 960 50 1080 40C1200 30 1320 20 1380 15L1440 10V0H0Z"
            fill="oklch(10% 0.03 250)"
          />
        </svg>
      </div>

      <div className="absolute inset-0 gradient-ocean-deep opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary uppercase tracking-widest mb-4">
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Making Waves <span className="gradient-text">of Change</span>
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground">
            Every number represents a wave of action — communities mobilized,
            ecosystems restored, and lives changed through ocean conservation.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl border border-border bg-card/50 p-6 text-center glass-hover"
              >
                <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${stat.gradient} shadow-ocean`}>
                  <Icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}