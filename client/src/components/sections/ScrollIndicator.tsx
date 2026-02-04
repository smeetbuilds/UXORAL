export function ScrollIndicator() {
  return (
    <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-2">
      <span className="text-xs font-medium text-muted-foreground rotate-90 origin-center whitespace-nowrap mb-4">
        Scroll
      </span>
      <div className="w-px h-16 bg-border relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/3 bg-primary animate-pulse"></div>
      </div>
    </div>
  );
}
