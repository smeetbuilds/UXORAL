import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroHelmet from "@/assets/images/hero-helmet.webp";
import heroChocolate from "@/assets/images/hero-chocolate.webp";
import heroCenter from "@/assets/images/hero-center.webp";
import heroSunglasses from "@/assets/images/hero-sunglasses.webp";
import testimonial1 from "@/assets/images/testimonial-1.webp";
import testimonial2 from "@/assets/images/testimonial-2.webp";
import testimonial3 from "@/assets/images/testimonial-3.webp";
import clutchLogo from "@/assets/images/clutch.webp";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const letterSpacing = useTransform(scrollYProgress, [0, 0.5], ["0em", "0.8em"]);

  return (
    <section
      ref={containerRef}
      className="relative flex flex-col items-center bg-white overflow-hidden"
      data-testid="section-hero"
    >
      {/* Content wrapper - all spacing controlled here */}
      <div className="relative z-10 flex flex-col items-center w-full pt-20 sm:pt-24 md:pt-32 lg:pt-36 pb-6 sm:pb-10 md:pb-16 px-4">
        
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ opacity, letterSpacing }}
          className="relative z-20 text-center font-bold leading-[0.9]"
          data-testid="text-hero-heading"
        >
          <span 
            className="text-[10vw] sm:text-[8vw] md:text-[7vw] lg:text-[6vw] text-black block"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 700 }}
          >
            We build the next
          </span>
        </motion.h1>

        {/* Image gallery with UXORAL background */}
        <div className="relative w-full flex justify-center mt-3 sm:mt-4 md:mt-6">
          
          {/* UXORAL background text - centered behind images */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <motion.div
              style={{ opacity }}
              className="flex items-center justify-center"
            >
              {"UXORAL".split("").map((letter, i) => (
                <span 
                  key={i}
                  className="text-[16vw] sm:text-[14vw] md:text-[13vw] lg:text-[12vw] font-bold text-[#f0f0f0] leading-none"
                  style={{ fontFamily: "Inter, sans-serif", letterSpacing: "-0.02em" }}
                >
                  {letter}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Hero Images */}
          <motion.div
            style={{ scale, y, opacity }}
            className="relative z-10 flex items-end justify-center"
            data-testid="hero-image-gallery"
          >
            {/* Image 1 - Helmet */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-md"
              style={{ 
                width: "clamp(65px, 17vw, 160px)",
                height: "clamp(90px, 24vw, 220px)",
                transform: "rotate(-8deg) translateY(15px)",
                marginRight: "-10px",
                zIndex: 1
              }}
            >
              <img src={heroHelmet} alt="Helmet" className="w-full h-full object-cover" />
            </motion.div>

            {/* Image 2 - Chocolate */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="relative rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-md"
              style={{ 
                width: "clamp(65px, 17vw, 160px)",
                height: "clamp(90px, 24vw, 220px)",
                transform: "rotate(-4deg) translateY(8px)",
                marginRight: "-8px",
                zIndex: 2
              }}
            >
              <img src={heroChocolate} alt="Chocolate" className="w-full h-full object-cover" />
            </motion.div>

            {/* Image 3 - Center (Woman) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="relative rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-xl"
              style={{ 
                width: "clamp(80px, 22vw, 200px)",
                height: "clamp(115px, 32vw, 300px)",
                zIndex: 10
              }}
            >
              <img src={heroCenter} alt="Woman" className="w-full h-full object-cover" />
            </motion.div>

            {/* Image 4 - Sunglasses */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="relative rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-md"
              style={{ 
                width: "clamp(65px, 17vw, 160px)",
                height: "clamp(90px, 24vw, 220px)",
                transform: "rotate(6deg) translateY(12px)",
                marginLeft: "-8px",
                zIndex: 2
              }}
            >
              <img src={heroSunglasses} alt="Sunglasses" className="w-full h-full object-cover" />
            </motion.div>
          </motion.div>
        </div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          style={{ opacity }}
          className="relative z-20 mt-4 sm:mt-6 md:mt-8 text-center text-xs sm:text-sm md:text-base lg:text-lg font-medium text-black max-w-[260px] sm:max-w-xs md:max-w-sm mx-auto leading-relaxed"
          data-testid="hero-subheading"
        >
          The European Creative Agency developing the future of commerce
        </motion.p>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          style={{ opacity }}
          className="relative z-20 mt-4 sm:mt-5 md:mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 md:gap-8"
          data-testid="section-trust-indicators"
        >
          {/* Founders */}
          <div className="flex items-center gap-2" data-testid="trust-founders">
            <div className="flex -space-x-2">
              <img src={testimonial1} alt="Founder" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover" data-testid="img-founder-1" />
              <img src={testimonial2} alt="Founder" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover" data-testid="img-founder-2" />
              <img src={testimonial3} alt="Founder" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover" data-testid="img-founder-3" />
            </div>
            <span className="text-[11px] sm:text-xs md:text-sm text-gray-600" style={{ fontFamily: "Inter, sans-serif" }} data-testid="text-founders-count">
              Loved by 500+ Founders
            </span>
          </div>

          {/* Clutch Reviews */}
          <div className="flex items-center gap-2" data-testid="trust-clutch">
            <img src={clutchLogo} alt="Clutch" className="w-4 h-4 sm:w-5 sm:h-5" data-testid="img-clutch-logo" />
            <div className="flex flex-col">
              <span className="text-[11px] sm:text-xs md:text-sm font-medium text-black" style={{ fontFamily: "Inter, sans-serif" }} data-testid="text-reviews-count">
                13 Reviews
              </span>
              <div className="flex text-[#FF531F] text-[10px] sm:text-xs" data-testid="text-reviews-stars">
                ★★★★★
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
