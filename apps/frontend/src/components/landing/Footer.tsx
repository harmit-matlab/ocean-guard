import { Waves } from 'lucide-react';

const footerLinks = [
  {
    title: 'Organization',
    links: ['About Us', 'Our Team', 'Annual Report', 'Careers'],
  },
  {
    title: 'Programs',
    links: ['Beach Cleanups', 'Marine Sanctuaries', 'Coral Restoration', 'Policy Advocacy'],
  },
  {
    title: 'Support',
    links: ['Donate', 'Volunteer', 'Corporate Partners', 'Gift Planning'],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/30">
      <div className="absolute top-0 left-0 right-0 wave-divider -translate-y-[calc(100%-1px)]">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 30L48 26C96 22 192 14 288 18C384 22 480 38 576 42C672 46 768 38 864 30C960 22 1056 14 1152 14C1248 14 1344 22 1392 26L1440 30V0H0Z"
            fill="oklch(10% 0.03 250)"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-aqua shadow-ocean">
                <Waves className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">
                Ocean<span className="gradient-text">Guard</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              A nonprofit dedicated to protecting marine ecosystems, cleaning
              coastlines, and preserving ocean biodiversity for future
              generations.
            </p>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-foreground mb-4">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/30 pt-6">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} OceanGuard. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(
              (link) => (
                <a
                  key={link}
                  href="#"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  {link}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}