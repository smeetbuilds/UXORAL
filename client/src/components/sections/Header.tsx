import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import logoSvg from "@/assets/images/logo.svg";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-8 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-2">
        <Button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-full gap-2 px-4"
          data-testid="button-menu"
        >
          <span className="w-5 h-5 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="4" cy="8" r="2" fill="currentColor" />
              <circle cx="12" cy="8" r="2" fill="currentColor" />
            </svg>
          </span>
          Menu
        </Button>

        <a href="/" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2" data-testid="link-logo">
          <img src={logoSvg} alt="Uxoral" className="h-7 w-7" />
          <span className="font-semibold text-lg tracking-tight">Uxoral</span>
        </a>

        <Button asChild className="rounded-full px-5" data-testid="link-contact-header">
          <a href="#contact">Contact</a>
        </Button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background pt-20"
          >
            <nav className="flex flex-col items-center gap-4 pt-12">
              <Button variant="ghost" size="lg" asChild className="text-3xl font-bold" data-testid="link-home">
                <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
              </Button>
              <Button variant="ghost" size="lg" asChild className="text-3xl font-bold" data-testid="link-work">
                <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
              </Button>
              <Button variant="ghost" size="lg" asChild className="text-3xl font-bold" data-testid="link-services">
                <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
              </Button>
              <Button variant="ghost" size="lg" asChild className="text-3xl font-bold" data-testid="link-about">
                <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              </Button>
              <Button variant="ghost" size="lg" asChild className="text-3xl font-bold" data-testid="link-contact">
                <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
