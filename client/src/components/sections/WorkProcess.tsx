import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "1",
    title: "Discovery",
    description: "We dive deep into your brand, audience, and goals to understand your unique needs.",
  },
  {
    number: "2",
    title: "Strategy & Design",
    description: "We craft a clear direction and design experiences that align creativity with business objectives.",
  },
  {
    number: "3",
    title: "Build & Launch",
    description: "Our team brings the vision to life with precision, testing every detail before launch.",
  },
  {
    number: "4",
    title: "Optimize & Scale",
    description: "We measure performance, refine continuously, and help your product grow and scale.",
  },
];

export function WorkProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-32 px-4 md:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <span className="text-sm text-muted-foreground mb-4 block">// WORKING PROCESS</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Let's See Our Work Process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="bg-background rounded-2xl p-6 relative group"
              data-testid={`card-process-${step.number}`}
            >
              <div className="absolute -top-4 -left-2 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                {step.number}
              </div>
              <div className="pt-6">
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
