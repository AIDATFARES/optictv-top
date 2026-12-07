'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Lens-ring mark with a play triangle as the pupil (same drawing as public/brand/optictv-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="12" fill="#1f232b" />
      <circle cx="32" cy="32" r="21" fill="none" stroke="#29c7e8" strokeWidth="5" />
      <circle cx="32" cy="32" r="13" fill="#0e1014" />
      <path d="M29 25.5l10 6.5-10 6.5z" fill="#e3d6b8" />
      <circle cx="48" cy="16" r="3.2" fill="#e3d6b8" />
    </svg>
  );
}

/** OpticTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="OpticTV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Optic</span>
        <span className="mi-logo__sub">TV</span>
      </span>
    </Link>
  );
}
