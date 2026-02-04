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
      className="min-h-screen flex flex-col items-center justify-start pt-32 md:pt-36 lg:pt-40 overflow-hidden bg-white"
      style={{ position: "relative", minHeight: "150vh" }}
      data-testid="section-hero"
    >
      {/* Background UXORAL text - positioned behind images */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ top: "20%" }}
      >
        <motion.div
          style={{ opacity }}
          className="flex items-center justify-center gap-[1vw] md:gap-[2vw]"
        >
          {"UXORAL".split("").map((letter, i) => (
            <span 
              key={i}
              className="text-[18vw] md:text-[15vw] lg:text-[14vw] font-bold text-[#f0f0f0] leading-none"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {letter}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Main Heading with letter spacing animation */}
      <motion.h1
        style={{ opacity, letterSpacing }}
        className="relative z-20 text-center font-bold leading-[0.95] px-4 text-[11vw] md:text-[9vw] lg:text-[8vw] text-black"
        data-testid="text-hero-heading"
      >
        <span 
          style={{ 
            fontFamily: "Inter, sans-serif",
            fontWeight: 700
          }}
        >
          We build the next
        </span>
      </motion.h1>

      {/* Hero Image Gallery - 4 images arranged like reference */}
      <motion.div
        style={{ scale, y, opacity }}
        className="relative z-10 flex items-end justify-center gap-0 mt-[-2vw] md:mt-[-3vw]"
        data-testid="hero-image-gallery"
      >
        {/* Image 1 - Helmet (leftmost, rotated left) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-lg"
          style={{ 
            width: "clamp(60px, 12vw, 140px)",
            height: "clamp(90px, 18vw, 210px)",
            transform: "rotate(-12deg) translateY(20px)",
            marginRight: "-8px",
            zIndex: 1
          }}
        >
          <img
            src={heroHelmet}
            alt="Person with futuristic helmet"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 2 - Chocolate (left of center, slight rotation) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-lg"
          style={{ 
            width: "clamp(60px, 12vw, 140px)",
            height: "clamp(90px, 18vw, 210px)",
            transform: "rotate(-6deg) translateY(10px)",
            marginRight: "-8px",
            zIndex: 2
          }}
        >
          <img
            src={heroChocolate}
            alt="Chocolate bar"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 3 - Woman in red (center, largest, no rotation) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-xl"
          style={{ 
            width: "clamp(90px, 17vw, 200px)",
            height: "clamp(130px, 25vw, 290px)",
            zIndex: 10
          }}
        >
          <img
            src={heroCenter}
            alt="Woman in red lace top"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image 4 - Sunglasses (right of center, rotated right) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-lg"
          style={{ 
            width: "clamp(60px, 12vw, 140px)",
            height: "clamp(90px, 18vw, 210px)",
            transform: "rotate(6deg) translateY(10px)",
            marginLeft: "-8px",
            zIndex: 2
          }}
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
        className="relative z-20 mt-12 md:mt-16 text-center px-4"
        data-testid="hero-subheading"
      >
        <p 
          className="text-base md:text-lg lg:text-xl font-medium text-black max-w-md mx-auto leading-relaxed"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          The European Creative Agency developing
          <br />
          the future of commerce
        </p>
      </motion.div>

      {/* Trust Indicators */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-8 md:gap-12 px-4"
        data-testid="section-trust-indicators"
      >
        {/* Founders */}
        <div className="flex items-center gap-3" data-testid="trust-founders">
          <div className="flex -space-x-2">
            <img
              src={testimonial1}
              alt="Founder"
              className="w-8 h-8 rounded-full border-2 border-white object-cover"
              data-testid="img-founder-1"
            />
            <img
              src={testimonial2}
              alt="Founder"
              className="w-8 h-8 rounded-full border-2 border-white object-cover"
              data-testid="img-founder-2"
            />
            <img
              src={testimonial3}
              alt="Founder"
              className="w-8 h-8 rounded-full border-2 border-white object-cover"
              data-testid="img-founder-3"
            />
          </div>
          <span 
            className="text-sm text-gray-600"
            style={{ fontFamily: "Inter, sans-serif" }}
            data-testid="text-founders-count"
          >
            Loved by 500+ Founders
          </span>
        </div>

        {/* Clutch Reviews */}
        <div className="flex items-center gap-2" data-testid="trust-clutch">
          <img src={clutchLogo} alt="Clutch" className="w-5 h-5" data-testid="img-clutch-logo" />
          <div className="flex flex-col">
            <span 
              className="text-sm font-medium text-black"
              style={{ fontFamily: "Inter, sans-serif" }}
              data-testid="text-reviews-count"
            >
              13 Reviews
            </span>
            <div className="flex text-[#FF531F] text-xs" data-testid="text-reviews-stars">
              ★★★★★
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
