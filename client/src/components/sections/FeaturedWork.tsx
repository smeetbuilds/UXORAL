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
    color: "from-orange-500/20 to-orange-700/40",
  },
  {
    id: 2,
    date: "February 15, 2023",
    category: "Marketing",
    name: "Roland",
    services: "Ad Creative, Social Media Creative",
    image: projectRoland,
    color: "from-amber-500/20 to-orange-600/40",
  },
  {
    id: 3,
    date: "March 30, 2023",
    category: "Advertising",
    name: "Reddit",
    services: "Motion Designer, Social Media Creative",
    image: projectReddit,
    color: "from-teal-500/20 to-emerald-700/40",
  },
];

export function FeaturedWork() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="work" ref={ref} className="py-20 md:py-32 px-4 md:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-sm text-muted-foreground mb-4 block">// Featured Work</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Every Type of Creative Work
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.a
              key={project.id}
              href="#"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] block hover-elevate"
              data-testid={`card-project-${project.id}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${project.color}`} />
              <img
                src={project.image}
                alt={project.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white/80 text-xs">
                <span data-testid={`text-project-date-${project.id}`}>{project.date}</span>
                <span className="px-3 py-1 rounded-full border border-white/30 backdrop-blur-sm" data-testid={`text-project-category-${project.id}`}>
                  {project.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-3xl md:text-4xl font-bold mb-2" data-testid={`text-project-name-${project.id}`}>{project.name}</h3>
                <p className="text-sm text-white/70" data-testid={`text-project-services-${project.id}`}>{project.services}</p>
              </div>

              <div className="absolute bottom-4 right-4">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white border border-white/20" data-testid={`button-project-arrow-${project.id}`}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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
