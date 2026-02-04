export function Marquee() {
  return (
    <>
      {/* Bottom left corner */}
      <div 
        className="fixed bottom-4 left-4 md:left-8 z-30 hidden md:block"
        data-testid="marquee-left"
      >
        <span 
          className="text-xs text-gray-400"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          [ Grow Fast ]
        </span>
      </div>
      
      {/* Bottom right corner */}
      <div 
        className="fixed bottom-4 right-4 md:right-8 z-30 hidden md:block"
        data-testid="marquee-right"
      >
        <span 
          className="text-xs text-gray-400"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          [ Grow Fast ]
        </span>
      </div>
    </>
  );
}
