import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "1",
    title: "Discovery",
    description: "We dive deep into your brand, audience, and goals to",
  },
  {
    number: "2",
    title: "Strategy & Design",
    description: "We craft a clear direction and design experiences that align creativity",
  },
  {
    number: "3",
    title: "Build & Launch",
    description: "Our team brings the vision to life with precision, testing every detail.",
  },
  {
    number: "4",
    title: "Optimize & Scale",
    description: "We measure performance, refine continuously, and help your product",
  },
];

export function WorkProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      ref={ref} 
      className="py-12 sm:py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-gray-50"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-12 md:mb-16">
          <span className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4 block" data-testid="text-process-label">
            // WORKING PROCESS
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black" data-testid="text-process-heading">
            Let's See Our Work Process
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 relative"
              data-testid={`card-process-${step.number}`}
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#FF531F] text-white rounded-full flex items-center justify-center text-sm sm:text-lg font-bold mb-3 sm:mb-4">
                {step.number}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-black" data-testid={`text-process-title-${step.number}`}>
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed" data-testid={`text-process-desc-${step.number}`}>
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
