import { Button } from "@/components/ui/button";

export function SocialSidebar() {
  const socials = [
    { name: "In", href: "https://www.linkedin.com/", label: "LinkedIn" },
    { name: "Fb", href: "https://www.facebook.com/", label: "Facebook" },
    { name: "Tx", href: "https://x.com/", label: "Twitter" },
    { name: "Yt", href: "https://www.youtube.com/", label: "YouTube" },
  ];

  return (
    <div className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col gap-2">
      {socials.map((social) => (
        <Button
          key={social.name}
          variant="ghost"
          size="sm"
          asChild
          className="p-1 h-auto text-xs font-medium text-muted-foreground"
          data-testid={`link-social-${social.name.toLowerCase()}`}
        >
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
          >
            {social.name}
          </a>
        </Button>
      ))}
    </div>
  );
}
