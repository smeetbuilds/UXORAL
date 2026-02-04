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
      className="py-16 md:py-24 px-4 md:px-8 border-t border-gray-200 bg-white"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-6" data-testid="link-footer-logo">
              <img src={logoSvg} alt="Uxoral" className="h-8 w-8" />
              <span className="font-bold text-xl text-black">Uxoral</span>
            </a>
            <p className="text-gray-500 text-sm mb-6">
              The European Creative Agency developing the future of commerce.
            </p>
            <a 
              href="mailto:hello@uxoral.com"
              className="text-[#FF531F] font-medium hover:underline"
              data-testid="link-email"
            >
              hello@uxoral.com
            </a>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4 text-black">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-500 hover:text-[#FF531F] transition-colors text-sm"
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
            <h4 className="font-semibold mb-4 text-black">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-500 hover:text-[#FF531F] transition-colors text-sm"
                    data-testid={`link-footer-service-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-semibold mb-4 text-black">Start a Project</h4>
            <p className="text-gray-500 text-sm mb-6">
              Ready to transform your brand? Let's talk about your next project.
            </p>
            <a 
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#FF531F] text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-[#e64a1a] transition-colors"
              data-testid="link-footer-contact"
            >
              Get in Touch
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-gray-200">
          <p className="text-gray-400 text-sm">
            © {currentYear} Uxoral. All rights reserved.
          </p>
          <div className="flex gap-4">
            {footerLinks.social.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-[#FF531F] transition-colors text-sm"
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
