import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import heroCenter from "@/assets/images/hero-center.webp";

const testimonials = [
  {
    id: 1,
    quote: "They brought our app redesign to life beyond expectations! We're thrilled with the results and truly loved collaborating with their incredibly talented team.",
    name: "Robin Fish",
    role: "Founder & CEO, Arrive",
    location: "New York, USA",
    image: heroCenter,
  },
  {
    id: 2,
    quote: "Working with Uxoral was transformative. Their creative vision and technical expertise helped us achieve a 3x increase in user engagement within months.",
    name: "Sarah Chen",
    role: "Head of Product, TechFlow",
    location: "San Francisco, USA",
    image: heroCenter,
  },
  {
    id: 3,
    quote: "The team's attention to detail and commitment to excellence is unmatched. They truly understand how to build brands that resonate with modern audiences.",
    name: "Michael Torres",
    role: "Creative Director, Bloom",
    location: "London, UK",
    image: heroCenter,
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section 
      ref={ref} 
      className="py-12 sm:py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-white"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-12 md:mb-16">
          <span className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4 block" data-testid="text-testimonials-label">
            // TESTIMONIALS
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black" data-testid="text-testimonials-heading">
            Trusted Brands Worldwide
          </h2>
          <p className="text-sm sm:text-base text-gray-500 mt-3 sm:mt-4 max-w-2xl" data-testid="text-testimonials-description">
            We build the next in commerce on Shopify. From strategy to design, development to retention, we've got you covered. 9+ years of experience, 200+ stores launched.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="relative bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-10 lg:p-12"
          data-testid="section-testimonial-content"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            >
              {/* Quote and Author */}
              <div>
                <blockquote 
                  className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-medium leading-relaxed mb-6 sm:mb-8 text-black" 
                  data-testid={`text-testimonial-quote-${current}`}
                >
                  "{testimonials[current].quote}"
                </blockquote>

                <div className="flex items-center gap-3 sm:gap-4">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full object-cover border-2 border-gray-200"
                    data-testid={`img-testimonial-avatar-${current}`}
                  />
                  <div>
                    <p className="font-semibold text-sm sm:text-base md:text-lg text-black" data-testid={`text-testimonial-name-${current}`}>
                      {testimonials[current].name}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500" data-testid={`text-testimonial-role-${current}`}>
                      {testimonials[current].role}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-400" data-testid={`text-testimonial-location-${current}`}>
                      {testimonials[current].location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Large Image */}
              <div className="hidden lg:block aspect-square max-w-md rounded-2xl overflow-hidden">
                <img
                  src={testimonials[current].image}
                  alt=""
                  className="w-full h-full object-cover"
                  data-testid={`img-testimonial-large-${current}`}
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200">
            <div className="flex gap-1.5 sm:gap-2" data-testid="testimonial-pagination-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-colors ${
                    i === current ? "bg-[#FF531F]" : "bg-gray-300"
                  }`}
                  data-testid={`button-testimonial-dot-${i}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#FF531F] transition-colors"
                data-testid="button-testimonial-prev"
                aria-label="Previous testimonial"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-4 sm:h-4">
                  <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={next}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#FF531F] transition-colors"
                data-testid="button-testimonial-next"
                aria-label="Next testimonial"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-4 sm:h-4">
                  <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
