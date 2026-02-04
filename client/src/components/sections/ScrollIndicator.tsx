import { motion } from "framer-motion";

export function ScrollIndicator() {
  return (
    <div 
      className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center gap-2"
      data-testid="scroll-indicator"
    >
      <span 
        className="text-xs text-gray-500 mb-2"
        style={{ 
          writingMode: "vertical-rl",
          textOrientation: "mixed",
          fontFamily: "Inter, sans-serif"
        }}
      >
        Scroll
      </span>
      <div className="w-px h-12 bg-gray-200 relative overflow-hidden">
        <motion.div 
          className="absolute top-0 left-0 w-full bg-[#FF531F]"
          animate={{ 
            height: ["0%", "100%", "0%"],
            top: ["0%", "0%", "100%"]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </div>
  );
}
