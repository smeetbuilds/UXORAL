import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import heroImage1 from "@/assets/images/hero-image-1.webp";
import heroImage2 from "@/assets/images/hero-image-2.webp";
import heroImage3 from "@/assets/images/hero-image-3.webp";
import heroImage4 from "@/assets/images/hero-image-4.webp";
import testimonial1 from "@/assets/images/testimonial-1.webp";
import testimonial2 from "@/assets/images/testimonial-2.webp";
import testimonial3 from "@/assets/images/testimonial-3.webp";
import clutchLogo from "@/assets/images/clutch-logo.webp";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [spacing, setSpacing] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const letterSpacing = useTransform(scrollYProgress, [0, 0.3], [0, 40]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.5], [1, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.85]);
  const imageY = useTransform(scrollYProgress, [0, 0.4], [0, 80]);

  useMotionValueEvent(letterSpacing, "change", (latest) => {
    setSpacing(latest);
  });

  return (
    <section
      ref={containerRef}
      className="relative min-h-[110vh] flex flex-col items-center justify-start pt-20 md:pt-28 overflow-hidden bg-background"
      style={{ position: "relative" }}
      data-testid="section-hero"
    >
      {/* Background UXORAL text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.span 
          style={{ opacity }}
          className="text-[25vw] md:text-[20vw] font-bold text-[#f5f5f5] dark:text-[#1a1a1a] tracking-[0.05em] whitespace-nowrap"
        >
          UXORAL
        </motion.span>
      </div>

      {/* Main Heading with letter spacing animation */}
      <motion.h1
        style={{ opacity }}
        className="relative z-10 text-center font-bold text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw] leading-[1.1] px-4 mb-4"
        data-testid="text-hero-heading"
      >
        <span 
          className="inline-block"
          style={{ letterSpacing: `${spacing * 0.1}em` }}
        >
          W
        </span>
        <span 
          className="inline-block"
          style={{ letterSpacing: `${spacing * 0.05}em` }}
        >
          e
        </span>
        <span className="inline-block" style={{ width: `${8 + spacing * 0.3}px` }}></span>
        <span 
          className="inline-block"
          style={{ letterSpacing: `${spacing * 0.05}em` }}
        >
          build
        </span>
        <span className="inline-block" style={{ width: `${8 + spacing * 0.3}px` }}></span>
        <span 
          className="inline-block"
          style={{ letterSpacing: `${spacing * 0.05}em` }}
        >
          the
        </span>
        <span className="inline-block" style={{ width: `${8 + spacing * 0.3}px` }}></span>
        <span 
          className="inline-block"
          style={{ letterSpacing: `${spacing * 0.05}em` }}
        >
          next
        </span>
      </motion.h1>

      {/* Hero Image Gallery - 4 images arranged like reference */}
      <motion.div
        style={{ scale: imageScale, y: imageY, opacity }}
        className="relative z-10 flex items-end justify-center mt-2 md:mt-4 px-4"
        data-testid="hero-image-gallery"
      >
        {/* Image 1 - Helmet/Orange jacket (leftmost) */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotate: -8 }}
          animate={{ opacity: 1, y: 0, rotate: -8 }}
          transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
          className="relative w-20 h-32 sm:w-28 sm:h-44 md:w-36 md:h-56 lg:w-44 lg:h-64 rounded-xl md:rounded-2xl overflow-hidden shadow-xl -mr-3 md:-mr-4 mb-4"
          style={{ zIndex: 1 }}
        >
          <img
            src={heroImage4}
            alt="Person with futuristic helmet"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 2 - Chocolate (left of center) */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -4 }}
          transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
          className="relative w-20 h-32 sm:w-28 sm:h-44 md:w-36 md:h-56 lg:w-44 lg:h-64 rounded-xl md:rounded-2xl overflow-hidden shadow-xl -mr-3 md:-mr-4 mb-2"
          style={{ zIndex: 2 }}
        >
          <img
            src={heroImage3}
            alt="Chocolate bar"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 3 - Woman in red (center, featured - larger) */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          className="relative w-28 h-44 sm:w-40 sm:h-60 md:w-52 md:h-72 lg:w-60 lg:h-80 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl"
          style={{ zIndex: 10 }}
        >
          <img
            src={heroImage1}
            alt="Portrait woman in red"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 4 - Yellow sunglasses (right of center) */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: 4 }}
          transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
          className="relative w-20 h-32 sm:w-28 sm:h-44 md:w-36 md:h-56 lg:w-44 lg:h-64 rounded-xl md:rounded-2xl overflow-hidden shadow-xl -ml-3 md:-ml-4 mb-2"
          style={{ zIndex: 2 }}
        >
          <img
            src={heroImage2}
            alt="Person with yellow sunglasses"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>

      {/* Subheading */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mt-10 md:mt-14 text-center px-4"
        data-testid="hero-subheading"
      >
        <p className="text-base sm:text-lg md:text-xl font-medium text-foreground max-w-md mx-auto leading-relaxed">
          The European Creative Agency developing
          <br />
          the future of commerce
        </p>
      </motion.div>

      {/* Trust Indicators */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-6 md:gap-10 px-4"
        data-testid="section-trust-indicators"
      >
        {/* Founders */}
        <div className="flex items-center gap-3" data-testid="trust-founders">
          <div className="flex -space-x-2">
            <img
              src={testimonial1}
              alt="Founder"
              className="w-8 h-8 rounded-full border-2 border-background object-cover"
              data-testid="img-founder-1"
            />
            <img
              src={testimonial2}
              alt="Founder"
              className="w-8 h-8 rounded-full border-2 border-background object-cover"
              data-testid="img-founder-2"
            />
            <img
              src={testimonial3}
              alt="Founder"
              className="w-8 h-8 rounded-full border-2 border-background object-cover"
              data-testid="img-founder-3"
            />
          </div>
          <span className="text-sm text-muted-foreground" data-testid="text-founders-count">
            Loved by 500+ Founders
          </span>
        </div>

        {/* Clutch Reviews */}
        <div className="flex items-center gap-2" data-testid="trust-clutch">
          <img src={clutchLogo} alt="Clutch" className="w-6 h-6" data-testid="img-clutch-logo" />
          <div className="flex flex-col">
            <span className="text-sm font-medium" data-testid="text-reviews-count">13 Reviews</span>
            <div className="flex text-primary text-xs" data-testid="text-reviews-stars">
              {"★★★★★"}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
