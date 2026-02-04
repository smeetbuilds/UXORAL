import logoSvg from "@/assets/images/logo.svg";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: "About", href: "#about" },
      { name: "Work", href: "#work" },
      { name: "Services", href: "#services" },
      { name: "Careers", href: "#" },
    ],
    services: [
      { name: "Web Design", href: "#services" },
      { name: "Branding", href: "#services" },
      { name: "Graphic Design", href: "#services" },
      { name: "Video Production", href: "#services" },
    ],
    social: [
      { name: "LinkedIn", href: "https://www.linkedin.com/" },
      { name: "Facebook", href: "https://www.facebook.com/" },
      { name: "Twitter", href: "https://x.com/" },
      { name: "YouTube", href: "https://www.youtube.com/" },
    ],
  };

  return (
    <footer 
      id="contact" 
      className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 md:px-8 border-t border-gray-200 bg-white"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-10 sm:mb-12 md:mb-16">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1 lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4 sm:mb-6" data-testid="link-footer-logo">
              <img src={logoSvg} alt="Uxoral" className="h-6 w-6 sm:h-8 sm:w-8" />
              <span className="font-bold text-lg sm:text-xl text-black">Uxoral</span>
            </a>
            <p className="text-gray-500 text-xs sm:text-sm mb-4 sm:mb-6">
              The European Creative Agency developing the future of commerce.
            </p>
            <a 
              href="mailto:hello@uxoral.com"
              className="text-[#FF531F] font-medium hover:underline text-sm sm:text-base"
              data-testid="link-email"
            >
              hello@uxoral.com
            </a>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-black text-sm sm:text-base">Company</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-500 hover:text-[#FF531F] transition-colors text-xs sm:text-sm"
                    data-testid={`link-footer-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-black text-sm sm:text-base">Services</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-500 hover:text-[#FF531F] transition-colors text-xs sm:text-sm"
                    data-testid={`link-footer-service-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1">
            <h4 className="font-semibold mb-3 sm:mb-4 text-black text-sm sm:text-base">Start a Project</h4>
            <p className="text-gray-500 text-xs sm:text-sm mb-4 sm:mb-6">
              Ready to transform your brand? Let's talk about your next project.
            </p>
            <a 
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#FF531F] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium text-xs sm:text-sm hover:bg-[#e64a1a] transition-colors"
              data-testid="link-footer-contact"
            >
              Get in Touch
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="sm:w-4 sm:h-4">
                <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-gray-200">
          <p className="text-gray-400 text-xs sm:text-sm">
            © {currentYear} Uxoral. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {footerLinks.social.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#FF531F] transition-colors text-xs sm:text-sm"
                data-testid={`link-footer-social-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
