'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/ventures', label: 'Ventures' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-between items-center px-8 py-6 border-b border-ink/10">
      <Link href="/" className="text-sm font-semibold tracking-[0.22em] uppercase text-ink hover:text-ink/70 transition">
        Timewalker Inc.<sup className="text-[0.7em] tracking-normal ml-0.5">™</sup>
      </Link>
      <div className="flex gap-6">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm transition ${
              pathname === link.href ? 'text-ink' : 'text-ink/70 hover:text-ink'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
