'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

// The navigation items for our navbar
const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

/**
 * A reusable link component with a vertical flip animation on hover.
 * On hover, the text color changes from black to blue.
 */
const FlipLink = ({ children, href }) => {
  return (
    <Link href={href} passHref>
      <motion.div
        className="relative block overflow-hidden whitespace-nowrap font-body text-lg"
        style={{ lineHeight: 1.2 }}
        whileHover="hovered"
      >
        {/* The default, black text */}
        <motion.div
          variants={{ hovered: { y: '-100%', transition: { duration: 0.3 } } }}
        >
          {children}
        </motion.div>
        {/* The hover, blue text */}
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      scale: 0.95,
      y: -20,
      transition: { duration: 0.2, ease: "easeOut" }
    },
    open: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.2, ease: "easeIn" }
    }
  };

  return (
    <>
      {/* Centering Wrapper for the navbar */}
      <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        {/* Desktop Navbar (Glassmorphic Pill) */}
        <nav className="hidden md:flex items-center gap-x-8 px-6 py-3
                        bg-white/30 backdrop-blur-lg
                        border border-white/40 shadow-card
                        rounded-full font-semibold text-text-primary">
          {navItems.map((item) => (
            <FlipLink key={item.name} href={item.href}>
              {item.name}
            </FlipLink>
          ))}
        </nav>

        {/* Mobile Navbar Trigger (Hamburger Menu) */}
        <div className="md:hidden w-full flex justify-end">
          <motion.button
            onClick={toggleMobileMenu}
            className="p-3 bg-white/30 backdrop-blur-lg border border-white/40 rounded-full text-text-primary"
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed top-24 left-0 right-0 mx-4 md:hidden z-40
                       bg-white/80 backdrop-blur-xl
                       border border-white/40 shadow-card
                       rounded-large" // Using 'large' from theme (20px)
          >
            <div className="flex flex-col items-center gap-y-6 py-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-body font-semibold text-text-primary hover:text-primary transition-colors duration-300"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;