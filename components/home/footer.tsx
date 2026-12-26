import Link from 'next/link';
import { BrandName } from '@/components/core/brand-name';

const columns = [
  {
    heading: 'Product',
    links: [
      { label: 'Problems', href: '/problems' },
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Start solving', href: '/#cta' },
    ],
  },
  {
    heading: 'Popular problems',
    links: [
      { label: 'Rate limiter', href: '/problems' },
      { label: 'Vending machine', href: '/problems' },
      { label: 'AI orchestration router', href: '/problems' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      {
        label: 'SOLID principles',
        href: 'https://medium.com/backticks-tildes/the-s-o-l-i-d-principles-in-pictures-b34ce2f1e898',
      },
      {
        label: 'Design patterns guide',
        href: 'https://medium.com/swlh/design-pattern-explained-in-five-minutes-4eae439005d6',
      },
      {
        label: 'LLD roadmap',
        href: 'https://medium.com/@sandeep.kumar.ece16/low-level-design-roadmap-7581688d96fa',
      },
    ],
  },
  {
    heading: 'Policies',
    links: [
      { label: 'Terms of service', href: '/terms' },
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
];

const proofPoints = [
  { value: '30+', label: 'real problems' },
  { value: '~5s', label: 'AI feedback' },
  { value: 'Free', label: 'to start' },
];

export function Footer() {
  return (
    <footer className="border-t border-border px-2 sm:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col gap-6 px-2 py-8 lg:flex-row lg:items-start lg:justify-between">
        {/* Brand */}
        <div className="flex max-w-xs flex-col gap-2 p-4 min-h-32 min-w-80 border">
          <BrandName href="/" />
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} <span className="font-semibold">designLoop</span> rights
            reserved.
          </p>
        </div>

        {/* Link columns */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-10 gap-y-6 md:grid-cols-4 lg:gap-x-12"
        >
          {columns.map((column) => (
            <div key={column.heading} className="flex flex-col gap-2.5">
              <h3 className="text-sm font-semibold text-foreground">{column.heading}</h3>
              <ul className="flex flex-col gap-2">
                {column.links.map((link) => {
                  const isExternal = link.href.startsWith('http');

                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="rounded-sm text-sm text-muted-foreground outline-none transition-colors duration-200 hover:text-foreground hover:underline  hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring/40"
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
