export function SocialSidebar() {
  const socials = [
    { label: "In", href: "https://linkedin.com", testId: "link-linkedin" },
    { label: "Fb", href: "https://facebook.com", testId: "link-facebook" },
    { label: "Tx", href: "https://twitter.com", testId: "link-twitter" },
    { label: "Yt", href: "https://youtube.com", testId: "link-youtube" },
  ];

  return (
    <div 
      className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center gap-0"
      data-testid="social-sidebar"
    >
      {socials.map((social, index) => (
        <div key={social.label} className="flex flex-col items-center">
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500 hover:text-[#FF531F] transition-colors py-3"
            style={{ fontFamily: "Inter, sans-serif" }}
            data-testid={social.testId}
          >
            {social.label}
          </a>
          {/* Dot below each link except last */}
          {index < socials.length - 1 && (
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          )}
        </div>
      ))}
      {/* Share icon at bottom */}
      <div className="flex flex-col items-center mt-2">
        <span className="w-1 h-1 bg-gray-300 rounded-full mb-3"></span>
        <button 
          className="text-gray-400 hover:text-[#FF531F] transition-colors p-1"
          data-testid="button-share"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
        </button>
      </div>
    </div>
  );
}
