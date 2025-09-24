'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const FlipLink = ({ children, href }) => {
  return (
    <Link href={href} passHref>
      <motion.div
        className="relative block overflow-hidden whitespace-nowrap font-body"
        style={{ lineHeight: 1.2 }}
        whileHover="hovered"
      >
        <motion.div
          className="text-text-primary"
          variants={{ hovered: { y: '-100%', transition: { duration: 0.3 } } }}
        >
          {children}
        </motion.div>
        <motion.div
          className="absolute inset-0 text-primary"
          variants={{ hovered: { y: '0%', transition: { duration: 0.3 } } }}
          style={{ y: '100%' }}
        >
          {children}
        </motion.div>
      </motion.div>
    </Link>
  );
};


const Navbar = () => {
  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      {/* Container is now always visible */}
      <div className="relative flex">
        {/* Added responsive classes for padding, gap and text size */}
        <nav className="flex items-center gap-x-4 px-4 py-2 
                        md:gap-x-8 md:px-6 md:py-3
                        text-base md:text-lg
                        bg-white/80 backdrop-blur-md
                        rounded-full font-semibold text-text-primary
                        border border-white/40">
          {navItems.map((item) => (
            <FlipLink key={item.name} href={item.href}>
              {item.name}
            </FlipLink>
          ))}
        </nav>

        {/* Shine Border SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 324 52"
          className="pointer-events-none absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)]"
          style={{ "--duration": 5 }}
        >
          <path
            d="M 26 1 H 298 C 311.255 1 323 12.745 323 26 C 323 39.255 311.255 51 298 51 H 26 C 12.745 51 1 39.255 1 26 C 1 12.745 12.745 1 26 1 Z"
            fill="none"
            stroke="url(#brand-gradient)"
            strokeWidth="2"
            pathLength="100"
            strokeDasharray="15 85"
            strokeDashoffset="100"
            className="animate-border-beam"
          />
          <defs>
            <linearGradient id="brand-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="26" x2="324" y2="26">
              <stop stopColor="#0066FF" stopOpacity="0" />
              <stop stopColor="#0066FF" />
              <stop offset="1" stopColor="#0066FF" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </header>
  );
};

export default Navbar;