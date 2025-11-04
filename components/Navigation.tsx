'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/bmi', label: 'BMI Calculator' },
    { href: '/calories', label: 'Calorie Calculator' },
    { href: '/meals', label: 'Personalized Meals' },
  ];

  return (
    <nav className="bg-white shadow-lg border-b border-pink-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🥗</span>
            <span className="text-xl font-quicksand font-bold text-gray-900">MindfulPlate</span>
          </Link>
          
          <div className="flex gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === link.href
                    ? 'bg-pink-accent text-white shadow-md'
                    : 'text-gray-700 hover:bg-pink-light'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

