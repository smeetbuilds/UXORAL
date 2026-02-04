export function Marquee() {
  const text = "[ Grow Fast ]";
  const items = Array(20).fill(text);
  
  return (
    <div className="fixed top-0 left-0 right-0 z-30 overflow-hidden bg-background/95 backdrop-blur-sm py-2 border-b border-border/10">
      <div className="animate-marquee flex whitespace-nowrap will-change-transform">
        {items.map((item, i) => (
          <span key={i} className="mx-6 md:mx-10 text-[10px] md:text-xs font-medium text-muted-foreground tracking-wide">
            {item}
          </span>
        ))}
        {items.map((item, i) => (
          <span key={`dup-${i}`} className="mx-6 md:mx-10 text-[10px] md:text-xs font-medium text-muted-foreground tracking-wide">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
