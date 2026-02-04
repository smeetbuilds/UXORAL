import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import futuristicHelmet from "@/assets/images/futuristic-helmet.webp";
import testimonial1 from "@/assets/images/testimonial-1.webp";
import testimonial2 from "@/assets/images/testimonial-2.webp";
import testimonial3 from "@/assets/images/testimonial-3.webp";

function AnimatedDigit({ digit, delay = 0 }: { digit: string; delay?: number }) {
  const targetDigit = parseInt(digit) || 0;
  const [displayDigit, setDisplayDigit] = useState(targetDigit);
  const [isSpinning, setIsSpinning] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const hasStarted = useRef(false);

  const startAnimation = useCallback(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;
    setIsSpinning(true);

    const totalSpins = 15 + Math.floor(Math.random() * 10);
    let spinCount = 0;
    let currentInterval = 40;

    const spin = () => {
      spinCount++;
      setDisplayDigit(prev => (prev + 1) % 10);

      if (spinCount >= totalSpins) {
        setDisplayDigit(targetDigit);
        setIsSpinning(false);
        return;
      }

      // Ease out - slow down towards the end
      if (spinCount > totalSpins - 6) {
        currentInterval += 25;
      } else if (spinCount > totalSpins - 10) {
        currentInterval += 10;
      }

      setTimeout(spin, currentInterval);
    };

    setTimeout(spin, delay);
  }, [targetDigit, delay]);

  useEffect(() => {
    if (isInView) {
      startAnimation();
    }
  }, [isInView, startAnimation]);

  return (
    <div 
      ref={ref} 
      className="relative h-[1.1em] w-[0.65em] overflow-hidden"
    >
      <AnimatePresence mode="popLayout">
        <motion.span
          key={displayDigit}
          initial={{ y: isSpinning ? "-100%" : 0, opacity: isSpinning ? 0.6 : 1, scale: isSpinning ? 0.9 : 1 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: "100%", opacity: 0.3, scale: 0.85 }}
          transition={{ 
            duration: isSpinning ? 0.06 : 0.3,
            ease: isSpinning ? "linear" : [0.34, 1.56, 0.64, 1]
          }}
          className="absolute inset-0 flex items-center justify-center font-bold"
          style={{
            textShadow: isSpinning ? "0 2px 8px rgba(0,0,0,0.1)" : "none"
          }}
        >
          {displayDigit}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function AnimatedNumber({ value, suffix = "", testId }: { value: string; suffix?: string; testId?: string }) {
  const digits = value.split("");
  
  return (
    <div 
      className="flex items-baseline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black tracking-tight"
      style={{ fontFamily: "Inter, sans-serif" }}
      data-testid={testId}
    >
      {digits.map((digit, i) => (
        <AnimatedDigit key={i} digit={digit} delay={i * 120} />
      ))}
      <motion.span 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 + digits.length * 0.1, duration: 0.4 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold ml-0.5 sm:ml-1"
        style={{ color: "#FF531F" }}
        data-testid={testId ? `${testId}-suffix` : undefined}
      >
        {suffix}
      </motion.span>
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      id="about" 
      ref={ref} 
      className="py-12 sm:py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-white"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 sm:gap-8 mb-10 sm:mb-12 md:mb-16">
          <div className="lg:max-w-xl">
            <span className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4 block" data-testid="text-section-label">
              // Featured Work
            </span>
            <h2 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-black" 
              data-testid="text-stats-heading"
            >
              We Strive to Innovate
            </h2>
          </div>
          <div className="lg:max-w-md lg:pt-8">
            <p className="text-sm sm:text-base text-gray-500 mb-4 sm:mb-6" data-testid="text-stats-description">
              Solid Strategy aligned with business needs and robust data analysis are fundamental ingredients to extract actionable insights
            </p>
            <a 
              href="#contact"
              className="inline-flex items-center gap-2 border border-gray-200 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium hover:border-[#FF531F] transition-colors"
              data-testid="link-become-client"
            >
              <span className="text-[#FF531F]">+</span> Become a Client
            </a>
          </div>
        </div>

        {/* Brands Worldwide */}
        <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
          <div className="flex -space-x-2">
            <img src={testimonial1} alt="Brand" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover" data-testid="img-brand-1" />
            <img src={testimonial2} alt="Brand" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover" data-testid="img-brand-2" />
            <img src={testimonial3} alt="Brand" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover" data-testid="img-brand-3" />
          </div>
          <span className="text-xs sm:text-sm font-medium text-black" data-testid="text-brands-count">200+ Brands Worldwide</span>
        </div>

        <p className="text-sm sm:text-base text-gray-500 max-w-lg mb-10 sm:mb-12 md:mb-16" data-testid="text-platform-description">
          Our platform feels faster, smoother, and just works better and intuitively. The engagement metrics don't lie.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          {/* Client Satisfaction */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
            className="relative"
            data-testid="stat-client-satisfaction"
          >
            <AnimatedNumber value="94" suffix="%" testId="number-satisfaction" />
            <p className="text-gray-500 mt-2 sm:mt-3 text-base sm:text-lg">Client Satisfaction</p>
          </motion.div>

          {/* Stats with Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            className="relative sm:col-span-2 md:col-span-1"
            data-testid="stat-global-awards"
          >
            <div className="w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden mb-4 sm:mb-6">
              <img
                src={futuristicHelmet}
                alt="Futuristic design"
                className="w-full h-full object-cover"
                data-testid="img-futuristic-helmet"
              />
            </div>
            <AnimatedNumber value="240" suffix="+" testId="number-awards" />
            <p className="text-gray-500 mt-2 sm:mt-3 text-base sm:text-lg">Global Awards & Features</p>
            <p className="text-xs sm:text-sm text-gray-400 mt-1.5 sm:mt-2" data-testid="text-awards-description">
              250+ testimonial with trusted by YC-backed, VC-funded, a16z, Sequoia
            </p>
          </motion.div>

          {/* Global Projects */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            className="relative"
            data-testid="stat-global-projects"
          >
            <AnimatedNumber value="54" suffix="K+" testId="number-projects" />
            <p className="text-gray-500 mt-2 sm:mt-3 text-base sm:text-lg">Global Project</p>
            <a 
              href="#contact"
              className="mt-4 sm:mt-6 md:mt-8 inline-flex border border-gray-200 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium hover:border-[#FF531F] transition-colors"
              data-testid="link-available-work"
            >
              Available For Work
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
