import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroHelmet from "@/assets/images/hero-helmet.webp";
import heroChocolate from "@/assets/images/hero-chocolate.webp";
import heroSunglasses from "@/assets/images/hero-sunglasses.webp";
import user1 from "@/assets/images/user-1.webp";
import testimonial1 from "@/assets/images/testimonial-1.webp";
import testimonial2 from "@/assets/images/testimonial-2.webp";
import testimonial3 from "@/assets/images/testimonial-3.webp";
import clutchLogo from "@/assets/images/clutch-logo.webp";

const heroImages = [
  { src: heroHelmet, alt: "Futuristic helmet", rotate: -6 },
  { src: heroChocolate, alt: "Chocolate bar", rotate: -3 },
  { src: user1, alt: "Portrait 1", rotate: 0, featured: true },
  { src: heroSunglasses, alt: "Yellow sunglasses", rotate: 3 },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const letterSpacing = useTransform(scrollYProgress, [0, 0.5], [0, 30]);
  const opacity = useTransform(scrollYProgress, [0.3, 0.6], [1, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const imageY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const [spacing, setSpacing] = useState(0);

  useEffect(() => {
    const unsubscribe = letterSpacing.on("change", (v) => setSpacing(v));
    return () => unsubscribe();
  }, [letterSpacing]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[120vh] flex flex-col items-center justify-start pt-24 md:pt-32 overflow-hidden"
    >
      {/* Background UXORAL text */}
      <motion.div
        style={{ opacity }}
        className="absolute top-[28%] left-0 right-0 flex justify-center items-center pointer-events-none select-none z-0"
      >
        <span className="text-[18vw] font-bold text-muted/20 tracking-[0.2em]">
          UXORAL
        </span>
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        style={{ opacity }}
        className="relative z-10 text-center font-bold text-hero-mobile md:text-hero px-4"
      >
        <span style={{ letterSpacing: `${spacing}px` }}>We build the next</span>
      </motion.h1>

      {/* Hero Image Gallery */}
      <motion.div
        style={{ scale: imageScale, y: imageY, opacity }}
        className="relative z-10 flex items-end justify-center gap-1 sm:gap-2 md:gap-3 mt-4 md:mt-6 px-2"
      >
        {heroImages.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50, rotate: img.rotate }}
            animate={{ opacity: 1, y: 0, rotate: img.rotate }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: "easeOut" }}
            className={`relative overflow-hidden shadow-2xl ${
              img.featured
                ? "w-28 h-40 sm:w-36 sm:h-52 md:w-44 md:h-64 lg:w-52 lg:h-72 rounded-2xl md:rounded-3xl z-10"
                : "w-16 h-24 sm:w-24 sm:h-36 md:w-32 md:h-44 lg:w-36 lg:h-52 rounded-xl md:rounded-2xl"
            }`}
            style={{ 
              zIndex: img.featured ? 10 : 5,
              marginBottom: img.featured ? 0 : '10px'
            }}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Subheading */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mt-12 md:mt-16 text-center px-4"
      >
        <p className="text-lg md:text-xl font-medium text-foreground max-w-md mx-auto">
          The European Creative Agency developing
          <br />
          the future of commerce
        </p>
      </motion.div>

      {/* Trust Indicators */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-8"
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
              {"★".repeat(5)}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
