import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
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
  const [spacing, setSpacing] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const letterSpacing = useTransform(scrollYProgress, [0, 0.3], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0.15, 0.45], [1, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.85]);
  const imageY = useTransform(scrollYProgress, [0, 0.4], [0, 100]);

  useMotionValueEvent(letterSpacing, "change", (latest) => {
    setSpacing(latest);
  });

  return (
    <section
      ref={containerRef}
      className="relative min-h-[120vh] flex flex-col items-center justify-start pt-16 md:pt-24 overflow-hidden bg-background"
      style={{ position: "relative" }}
      data-testid="section-hero"
    >
      {/* Background UXORAL text - individual letters positioned behind images */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden" style={{ top: "15%" }}>
        <motion.div
          style={{ opacity }}
          className="flex items-center justify-center text-[20vw] md:text-[18vw] lg:text-[16vw] font-bold text-[#f0f0f0] dark:text-[#1a1a1a] tracking-[0.02em]"
        >
          <span>U</span>
          <span>X</span>
          <span>O</span>
          <span>R</span>
          <span>A</span>
          <span>L</span>
        </motion.div>
      </div>

      {/* Main Heading with letter spacing animation */}
      <motion.h1
        style={{ opacity }}
        className="relative z-10 text-center font-bold text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[8vw] leading-[1] px-4 mb-1"
        data-testid="text-hero-heading"
      >
        <span 
          className="inline-block"
          style={{ letterSpacing: `${spacing * 0.08}em` }}
        >
          W
        </span>
        <span 
          className="inline-block"
          style={{ letterSpacing: `${spacing * 0.04}em` }}
        >
          e
        </span>
        <span className="inline-block" style={{ width: `${10 + spacing * 0.5}px` }}></span>
        <span 
          className="inline-block"
          style={{ letterSpacing: `${spacing * 0.04}em` }}
        >
          build
        </span>
        <span className="inline-block" style={{ width: `${10 + spacing * 0.5}px` }}></span>
        <span 
          className="inline-block"
          style={{ letterSpacing: `${spacing * 0.04}em` }}
        >
          the
        </span>
        <span className="inline-block" style={{ width: `${10 + spacing * 0.5}px` }}></span>
        <span 
          className="inline-block"
          style={{ letterSpacing: `${spacing * 0.04}em` }}
        >
          next
        </span>
      </motion.h1>

      {/* Hero Image Gallery - 4 images arranged like reference */}
      <motion.div
        style={{ scale: imageScale, y: imageY, opacity }}
        className="relative z-10 flex items-end justify-center mt-0 px-4"
        data-testid="hero-image-gallery"
      >
        {/* Image 1 - Helmet/Orange jacket (leftmost) */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotate: -8 }}
          animate={{ opacity: 1, y: 0, rotate: -8 }}
          transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
          className="relative w-[18vw] h-[28vw] min-w-[70px] min-h-[110px] max-w-[160px] max-h-[250px] rounded-xl md:rounded-2xl overflow-hidden shadow-xl -mr-2 md:-mr-4 mb-6 md:mb-10"
          style={{ zIndex: 1 }}
        >
          <img
            src={heroHelmet}
            alt="Person with futuristic helmet"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 2 - Chocolate (left of center) */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -4 }}
          transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
          className="relative w-[18vw] h-[28vw] min-w-[70px] min-h-[110px] max-w-[160px] max-h-[250px] rounded-xl md:rounded-2xl overflow-hidden shadow-xl -mr-2 md:-mr-4 mb-3 md:mb-5"
          style={{ zIndex: 2 }}
        >
          <img
            src={heroChocolate}
            alt="Chocolate bar"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 3 - Woman in red lace top (center, featured - larger) */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          className="relative w-[26vw] h-[38vw] min-w-[100px] min-h-[145px] max-w-[220px] max-h-[320px] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl"
          style={{ zIndex: 10 }}
        >
          <img
            src={heroCenter}
            alt="Portrait woman in red"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 4 - Yellow sunglasses (right of center) */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: 4 }}
          transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
          className="relative w-[18vw] h-[28vw] min-w-[70px] min-h-[110px] max-w-[160px] max-h-[250px] rounded-xl md:rounded-2xl overflow-hidden shadow-xl -ml-2 md:-ml-4 mb-3 md:mb-5"
          style={{ zIndex: 2 }}
        >
          <img
            src={heroSunglasses}
            alt="Person with yellow sunglasses"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>

      {/* Subheading */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mt-8 md:mt-12 text-center px-4"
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
        className="relative z-10 mt-6 md:mt-8 flex flex-wrap items-center justify-center gap-6 md:gap-10 px-4"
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

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
        data-testid="scroll-indicator"
      >
        <span className="text-xs text-muted-foreground writing-vertical-lr rotate-180" style={{ writingMode: "vertical-lr" }}>Scroll</span>
        <div className="w-px h-12 bg-primary/50 relative">
          <motion.div 
            className="absolute top-0 left-0 w-full bg-primary"
            style={{ height: "100%" }}
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </div>
      </motion.div>

      {/* Social links on left side */}
      <div className="absolute left-4 md:left-8 top-1/3 flex flex-col gap-4" data-testid="social-links">
        <a href="https://linkedin.com" className="text-xs text-muted-foreground hover:text-foreground" data-testid="link-linkedin">In</a>
        <a href="https://facebook.com" className="text-xs text-muted-foreground hover:text-foreground" data-testid="link-facebook">Fb</a>
        <a href="https://twitter.com" className="text-xs text-muted-foreground hover:text-foreground" data-testid="link-twitter">Tx</a>
        <a href="https://youtube.com" className="text-xs text-muted-foreground hover:text-foreground" data-testid="link-youtube">Yt</a>
      </div>
    </section>
  );
}
