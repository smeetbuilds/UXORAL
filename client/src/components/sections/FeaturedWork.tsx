import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import projectOster from "@/assets/images/project-oster.jpg";
import projectRoland from "@/assets/images/project-roland.jpg";
import projectReddit from "@/assets/images/project-reddit.jpg";

const projects = [
  {
    id: 1,
    date: "May 4, 2025",
    category: "Advertising",
    name: "Oster",
    services: "Illustration Design, eBook & Digital Reports",
    image: projectOster,
    bgColor: "from-orange-600 via-orange-500 to-amber-400",
  },
  {
    id: 2,
    date: "February 15, 2023",
    category: "Marketing",
    name: "Roland",
    services: "Ad Creative, Social Media Creative",
    image: projectRoland,
    bgColor: "from-blue-600 via-blue-500 to-cyan-400",
  },
  {
    id: 3,
    date: "March 30, 2023",
    category: "Advertising",
    name: "Reddit",
    services: "Motion Designer, Social Media Creative",
    image: projectReddit,
    bgColor: "from-teal-600 via-teal-500 to-emerald-400",
  },
];

export function FeaturedWork() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      id="work" 
      ref={ref} 
      className="py-12 sm:py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-gray-50"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-12 md:mb-16">
          <span className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4 block" data-testid="text-featured-label">
            // Featured Work
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black" data-testid="text-featured-heading">
            Every Type of Creative Work
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, i) => (
            <motion.a
              key={project.id}
              href="#"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[3/4] block"
              data-testid={`card-project-${project.id}`}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.bgColor}`} />
              
              {/* Image */}
              <img
                src={project.image}
                alt={project.name}
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
              />
              
              {/* Dark overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              {/* Top metadata */}
              <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between text-white/90 text-[10px] sm:text-xs">
                <span data-testid={`text-project-date-${project.id}`}>{project.date}</span>
                <span 
                  className="px-2 py-1 sm:px-3 sm:py-1.5 rounded-full border border-white/30 backdrop-blur-sm bg-white/10" 
                  data-testid={`text-project-category-${project.id}`}
                >
                  {project.category}
                </span>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6">
                <h3 
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-1.5 sm:mb-2" 
                  data-testid={`text-project-name-${project.id}`}
                >
                  {project.name}
                </h3>
                <p 
                  className="text-xs sm:text-sm text-white/70" 
                  data-testid={`text-project-services-${project.id}`}
                >
                  {project.services}
                </p>
              </div>

              {/* Arrow icon */}
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 md:bottom-6 md:right-6">
                <div 
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white border border-white/20 group-hover:bg-white/20 transition-colors" 
                  data-testid={`button-project-arrow-${project.id}`}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="sm:w-4 sm:h-4">
                    <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
