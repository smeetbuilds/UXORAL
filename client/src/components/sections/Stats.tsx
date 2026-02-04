import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import futuristicHelmet from "@/assets/images/futuristic-helmet.webp";
import brandTest1 from "@/assets/images/brand-testimonial-1.webp";
import brandTest2 from "@/assets/images/brand-testimonial-2.webp";
import brandTest3 from "@/assets/images/brand-testimonial-3.webp";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex items-baseline">
      <span className="text-5xl md:text-6xl lg:text-7xl font-bold">{count}</span>
      <span className="text-3xl md:text-4xl font-bold text-primary">{suffix}</span>
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-20 md:py-32 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-16">
          <div>
            <span className="text-sm text-muted-foreground mb-4 block">// Featured Work</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              We Strive to Innovate
            </h2>
          </div>
          <div className="md:max-w-md">
            <p className="text-muted-foreground mb-6">
              Solid Strategy aligned with business needs and robust data analysis are fundamental ingredients to extract actionable insights
            </p>
            <Button variant="outline" asChild className="rounded-full" data-testid="link-become-client">
              <a href="#contact">
                <span className="text-primary">+</span> Become a Client
              </a>
            </Button>
          </div>
        </div>

        {/* Brands Worldwide */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex -space-x-2">
            <img src={brandTest1} alt="Brand" className="w-8 h-8 rounded-full border-2 border-background object-cover" />
            <img src={brandTest2} alt="Brand" className="w-8 h-8 rounded-full border-2 border-background object-cover" />
            <img src={brandTest3} alt="Brand" className="w-8 h-8 rounded-full border-2 border-background object-cover" />
          </div>
          <span className="text-sm font-medium">200+ Brands Worldwide</span>
        </div>

        <p className="text-muted-foreground max-w-lg mb-16">
          Our platform feels faster, smoother, and just works better and intuitively. The engagement metrics don't lie.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Client Satisfaction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="relative"
          >
            <AnimatedCounter value={94} suffix="%" />
            <p className="text-muted-foreground mt-2">Client Satisfaction</p>
          </motion.div>

          {/* Stats with Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative flex flex-col items-start"
          >
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4">
              <img
                src={futuristicHelmet}
                alt="Futuristic design"
                className="w-full h-full object-cover"
              />
            </div>
            <AnimatedCounter value={240} suffix="+" />
            <p className="text-muted-foreground mt-2">Global Awards & Features</p>
            <p className="text-xs text-muted-foreground mt-1">
              250+ testimonial with trusted by YC-backed, VC-funded, a16z, Sequoia
            </p>
          </motion.div>

          {/* Global Projects */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <AnimatedCounter value={54} suffix="K+" />
            <p className="text-muted-foreground mt-2">Global Project</p>
            <Button variant="outline" asChild className="mt-6 rounded-full" data-testid="link-available-work">
              <a href="#contact">Available For Work</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
