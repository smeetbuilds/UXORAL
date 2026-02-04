import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoSvg from "@/assets/images/logo.svg";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-3 sm:px-4 md:px-8 py-3 sm:py-4 md:py-6">
        {/* Menu Button - Orange pill with dots */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-1.5 sm:gap-2 bg-[#FF531F] text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-full font-medium text-xs sm:text-sm hover:bg-[#e64a1a] transition-colors"
          style={{ fontFamily: "Inter, sans-serif" }}
          data-testid="button-menu"
        >
          <span className="flex items-center gap-0.5 sm:gap-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></span>
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></span>
          </span>
          <span className="hidden xs:inline sm:inline">Menu</span>
        </button>

        {/* Logo - Center */}
        <a 
          href="/" 
          className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1.5 sm:gap-2" 
          data-testid="link-logo"
        >
          <img src={logoSvg} alt="Uxoral" className="h-6 w-6 sm:h-7 sm:w-7" />
          <span 
            className="font-semibold text-base sm:text-lg text-black"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Uxoral
          </span>
        </a>

        {/* Contact Button - Orange pill */}
        <a
          href="#contact"
          className="bg-[#FF531F] text-white px-3 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium text-xs sm:text-sm hover:bg-[#e64a1a] transition-colors"
          style={{ fontFamily: "Inter, sans-serif" }}
          data-testid="link-contact-header"
        >
          Contact
        </a>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24"
          >
            <nav className="flex flex-col items-center gap-6 pt-12">
              {["Home", "Work", "Services", "About", "Contact"].map((item) => (
                <a
                  key={item}
                  href={item === "Home" ? "/" : `#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-4xl font-bold text-black hover:text-[#FF531F] transition-colors"
                  style={{ fontFamily: "Inter, sans-serif" }}
                  data-testid={`link-${item.toLowerCase()}`}
                >
                  {item}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
