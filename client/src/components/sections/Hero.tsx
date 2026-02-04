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
      className="relative flex flex-col items-center justify-start overflow-hidden bg-white"
      style={{ minHeight: "clamp(100vh, 100vh, 130vh)" }}
      data-testid="section-hero"
    >
      {/* Background UXORAL text - positioned behind images */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ top: "8vh" }}
      >
        <motion.div
          style={{ opacity }}
          className="flex items-center justify-center"
        >
          {"UXORAL".split("").map((letter, i) => (
            <motion.span 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.05, duration: 0.5 }}
              className="text-[20vw] sm:text-[18vw] md:text-[16vw] lg:text-[14vw] font-bold text-[#f5f5f5] leading-none"
              style={{ 
                fontFamily: "Inter, sans-serif",
                letterSpacing: "-0.02em"
              }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Content Container with proper vertical spacing */}
      <div className="relative z-10 flex flex-col items-center w-full pt-24 sm:pt-28 md:pt-36 lg:pt-44 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6">
        
        {/* Main Heading with letter spacing animation */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{ opacity, letterSpacing }}
          className="relative z-20 text-center font-bold leading-[0.9] mb-4 sm:mb-6 md:mb-8"
          data-testid="text-hero-heading"
        >
          <span 
            className="text-[11vw] sm:text-[9vw] md:text-[8vw] lg:text-[7vw] xl:text-[6.5vw] text-black block"
            style={{ 
              fontFamily: "Inter, sans-serif",
              fontWeight: 700
            }}
          >
            We build the next
          </span>
        </motion.h1>

        {/* Hero Image Gallery - 4 images with refined spacing */}
        <motion.div
          style={{ scale, y, opacity }}
          className="relative z-10 flex items-end justify-center w-full"
          data-testid="hero-image-gallery"
        >
          {/* Image 1 - Helmet (leftmost, rotated left) */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotate: -15 }}
            animate={{ opacity: 1, y: 0, rotate: -10 }}
            transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
            className="relative rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden flex-shrink-0 shadow-lg"
            style={{ 
              width: "clamp(70px, 18vw, 180px)",
              height: "clamp(100px, 26vw, 260px)",
              transform: "translateY(20px)",
              marginRight: "clamp(-12px, -2vw, -20px)",
              zIndex: 1
            }}
          >
            <img
              src={heroHelmet}
              alt="Person with futuristic helmet"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </motion.div>

          {/* Image 2 - Chocolate (left of center, slight rotation) */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
            className="relative rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden flex-shrink-0 shadow-lg"
            style={{ 
              width: "clamp(70px, 18vw, 180px)",
              height: "clamp(100px, 26vw, 260px)",
              transform: "translateY(12px)",
              marginRight: "clamp(-10px, -1.5vw, -16px)",
              zIndex: 2
            }}
          >
            <img
              src={heroChocolate}
              alt="Chocolate bar"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </motion.div>

          {/* Image 3 - Woman in red (center, largest, no rotation) */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="relative rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden flex-shrink-0 shadow-2xl"
            style={{ 
              width: "clamp(90px, 24vw, 240px)",
              height: "clamp(130px, 36vw, 360px)",
              zIndex: 10
            }}
          >
            <img
              src={heroCenter}
              alt="Woman in red lace top"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </motion.div>

          {/* Image 4 - Sunglasses (right of center, rotated right) */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotate: 12 }}
            animate={{ opacity: 1, y: 0, rotate: 6 }}
            transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
            className="relative rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden flex-shrink-0 shadow-lg"
            style={{ 
              width: "clamp(70px, 18vw, 180px)",
              height: "clamp(100px, 26vw, 260px)",
              transform: "translateY(16px)",
              marginLeft: "clamp(-10px, -1.5vw, -16px)",
              zIndex: 2
            }}
          >
            <img
              src={heroSunglasses}
              alt="Person with yellow sunglasses"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </motion.div>
        </motion.div>

        {/* Subheading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{ opacity }}
          className="relative z-20 mt-6 sm:mt-10 md:mt-14 lg:mt-18 text-center"
          data-testid="hero-subheading"
        >
          <p 
            className="text-sm sm:text-base md:text-lg lg:text-xl font-medium text-black max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            The European Creative Agency developing
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            the future of commerce
          </p>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{ opacity }}
          className="relative z-20 mt-5 sm:mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 md:gap-12"
          data-testid="section-trust-indicators"
        >
          {/* Founders */}
          <div className="flex items-center gap-3" data-testid="trust-founders">
            <div className="flex -space-x-2">
              <img
                src={testimonial1}
                alt="Founder"
                className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-white object-cover shadow-sm"
                data-testid="img-founder-1"
              />
              <img
                src={testimonial2}
                alt="Founder"
                className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-white object-cover shadow-sm"
                data-testid="img-founder-2"
              />
              <img
                src={testimonial3}
                alt="Founder"
                className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 border-white object-cover shadow-sm"
                data-testid="img-founder-3"
              />
            </div>
            <span 
              className="text-xs sm:text-sm md:text-base text-gray-600"
              style={{ fontFamily: "Inter, sans-serif" }}
              data-testid="text-founders-count"
            >
              Loved by 500+ Founders
            </span>
          </div>

          {/* Clutch Reviews */}
          <div className="flex items-center gap-3" data-testid="trust-clutch">
            <img src={clutchLogo} alt="Clutch" className="w-5 h-5 sm:w-6 sm:h-6" data-testid="img-clutch-logo" />
            <div className="flex flex-col">
              <span 
                className="text-xs sm:text-sm md:text-base font-medium text-black"
                style={{ fontFamily: "Inter, sans-serif" }}
                data-testid="text-reviews-count"
              >
                13 Reviews
              </span>
              <div className="flex text-[#FF531F] text-xs sm:text-sm" data-testid="text-reviews-stars">
                ★★★★★
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
