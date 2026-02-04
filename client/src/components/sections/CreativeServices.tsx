import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const services = [
  {
    id: "web-design",
    number: "01",
    title: "Web Design",
    tags: ["Landing", "Brochure Site", "Corporate Website", "E-Commerce", "Web 3.0", "UI/UX Design"],
    description: "We create world-class websites using modern design practices. Mobile-first websites and web experiences are essential to the success of your web project. While maintaining bespoke originality, our team will focus on responsive design and optimize your website for any device and interface. Your new website will attract desirable target audiences, boost engagement, drive sales, and increase the brand value of your business.",
  },
  {
    id: "branding",
    number: "02",
    title: "Branding",
    tags: ["Corporate", "Beauty", "F&B", "Web 3.0", "Hospitality", "Re-Branding"],
    description: "Our branding team will excel at presenting your business in its best light. Whether you're looking to attract a new set of eyes, rekindle an old client base, or simply refine your business's identity - our creatives will formulate the optimal corporate identity, collateral designs, and brand guidelines unique to your company's needs. Armed with your new bespoke brand - you will now be able to captivate engaged new audiences and capitalize on your company's full potential.",
  },
  {
    id: "graphic-design",
    number: "03",
    title: "Graphic Design",
    tags: ["Print Graphics", "Conference Event Branding", "Deck Designs", "Digital Brand Collateral", "Social Media Designs"],
    description: "Our branding team will excel at presenting your business in its best light. Whether you're looking to attract a new set of eyes, rekindle an old client base, or simply refine your business's identity - our creatives will formulate the optimal corporate identity, collateral designs, and brand guidelines unique to your company's needs.",
  },
  {
    id: "packaging",
    number: "04",
    title: "Packaging Design",
    tags: ["Consumer Good Packaging", "Merchandise Packaging", "Beverage Packaging", "Startup Product Packaging"],
    description: "Experienced with top-grade packaging design for a wide range of products from consumer goods to startup ideas. Your packaging design will exceed all expectations with fresh yet pragmatic design ideas realistic to produce by the creatives at DD.NYC®. Packaging design is what makes us fall in love with some of our favorite products. Make yours a favorite.",
  },
  {
    id: "video",
    number: "05",
    title: "Video Production",
    tags: ["Corporate Video Production", "Event Video Production", "Promotional Videos", "Post-Production & Editing"],
    description: "Uxora specializes in video production since 2015 in Manhattan, our talented team leverages over 30 years of combined experience working with advertising agencies and brands to create exceptional visual narratives. We are dedicated to video excellence, crafting impactful content that authentically engages audiences and elevates brands.",
  },
];

export function CreativeServices() {
  const [activeTab, setActiveTab] = useState("web-design");
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const activeService = services.find((s) => s.id === activeTab);

  return (
    <section 
      id="services" 
      ref={ref} 
      className="py-20 md:py-32 px-4 md:px-8 bg-white"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <span className="text-sm text-gray-400 mb-4 block" data-testid="text-services-label">
            // Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-black" data-testid="text-services-heading">
            Creative Services
          </h2>
          <p className="text-gray-500 max-w-2xl" data-testid="text-services-description">
            We build the next in commerce on Shopify. From strategy to design, development to retention, we've got you covered. 9+ years of experience, 200+ stores launched, 60+ experts and we're your partner from discovery to launch and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Tabs - Left Side */}
          <div className="flex flex-col gap-1">
            {services.map((service, i) => (
              <motion.button
                key={service.id}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveTab(service.id)}
                className={`flex items-center gap-4 p-4 rounded-xl text-left transition-colors ${
                  activeTab === service.id ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
                data-testid={`button-service-${service.id}`}
              >
                <span className={`text-sm font-medium min-w-[28px] ${
                  activeTab === service.id ? "text-[#FF531F]" : "text-gray-400"
                }`}>
                  {service.number}
                </span>
                <span className={`text-lg md:text-xl lg:text-2xl font-semibold ${
                  activeTab === service.id ? "text-black" : "text-gray-400"
                }`}>
                  {service.title}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Content - Right Side */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-50 rounded-2xl p-6 md:p-8"
              data-testid="panel-service-content"
            >
              <div className="flex flex-wrap gap-2 mb-6">
                {activeService?.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-medium bg-white rounded-full border border-gray-200 text-gray-700"
                    data-testid={`tag-service-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-gray-500 mb-8 leading-relaxed" data-testid="text-service-description">
                {activeService?.description}
              </p>

              <a 
                href="#contact"
                className="inline-flex items-center gap-2 text-[#FF531F] font-medium hover:underline"
                data-testid="link-learn-more"
              >
                Learn More
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
