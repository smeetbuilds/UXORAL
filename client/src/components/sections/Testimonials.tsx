import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import user1 from "@/assets/images/user-image-1.webp";
import user2 from "@/assets/images/user-image-2.webp";

const testimonials = [
  {
    id: 1,
    quote: "They brought our app redesign to life beyond expectations! We're thrilled with the results and truly loved collaborating with their incredibly talented team.",
    name: "Robin Fish",
    role: "Founder & CEO, Arrive",
    location: "New York, USA",
    image: user1,
  },
  {
    id: 2,
    quote: "Working with Uxoral was transformative. Their creative vision and technical expertise helped us achieve a 3x increase in user engagement within months.",
    name: "Sarah Chen",
    role: "Head of Product, TechFlow",
    location: "San Francisco, USA",
    image: user2,
  },
  {
    id: 3,
    quote: "The team's attention to detail and commitment to excellence is unmatched. They truly understand how to build brands that resonate with modern audiences.",
    name: "Michael Torres",
    role: "Creative Director, Bloom",
    location: "London, UK",
    image: user1,
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section ref={ref} className="py-20 md:py-32 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <span className="text-sm text-muted-foreground mb-4 block" data-testid="text-testimonials-label">// TESTIMONIALS</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold" data-testid="text-testimonials-heading">
            Trusted Brands Worldwide
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl" data-testid="text-testimonials-description">
            We build the next in commerce on Shopify. From strategy to design, development to retention, we've got you covered. 9+ years of experience, 200+ stores launched.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="relative bg-muted/30 rounded-3xl p-6 md:p-10 lg:p-12"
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
                <blockquote className="text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed mb-8" data-testid={`text-testimonial-quote-${current}`}>
                  "{testimonials[current].quote}"
                </blockquote>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-border"
                    data-testid={`img-testimonial-avatar-${current}`}
                  />
                  <div>
                    <p className="font-semibold text-lg" data-testid={`text-testimonial-name-${current}`}>{testimonials[current].name}</p>
                    <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-role-${current}`}>{testimonials[current].role}</p>
                    <p className="text-xs text-muted-foreground" data-testid={`text-testimonial-location-${current}`}>{testimonials[current].location}</p>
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
          <div className="flex items-center justify-between mt-8 pt-8 border-t border-border">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-3 h-3 rounded-full ${
                    i === current ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                  data-testid={`button-testimonial-dot-${i}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                onClick={prev}
                variant="outline"
                size="icon"
                className="rounded-full"
                data-testid="button-testimonial-prev"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                onClick={next}
                variant="outline"
                size="icon"
                className="rounded-full"
                data-testid="button-testimonial-next"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
