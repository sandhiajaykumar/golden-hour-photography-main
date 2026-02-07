import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Camera, Film, Image, Sparkles, Video, Heart } from "lucide-react";

const services = [
  {
    icon: Camera,
    title: "Wedding Photography",
    description:
      "Capturing every precious moment of your special day with artistic elegance and timeless beauty.",
  },
  {
    icon: Film,
    title: "Cinematic Films",
    description:
      "Award-winning wedding films that tell your love story with emotion and cinematic excellence.",
  },
  {
    icon: Image,
    title: "Pre-Wedding Shoots",
    description:
      "Romantic and creative pre-wedding photography at stunning locations of your choice.",
  },
  {
    icon: Sparkles,
    title: "Traditional Ceremonies",
    description:
      "Documenting the beauty of traditional rituals with cultural sensitivity and artistic flair.",
  },
  {
    icon: Video,
    title: "Same Day Edit",
    description:
      "Experience the magic with a professionally edited highlight film on your wedding day.",
  },
  {
    icon: Heart,
    title: "Couple Portraits",
    description:
      "Intimate and elegant couple portraits that capture the essence of your relationship.",
  },
];

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 md:py-32 bg-background relative">
      {/* Decorative corner elements */}
      <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-primary/20" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-primary/20" />

      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-primary letter-spacing-luxury uppercase text-lg mb-4">
            What We Offer
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-4">
            Our <span className="text-gold-gradient italic">Services</span>
          </h2>
          <div className="w-20 h-0.5 bg-gold-gradient mx-auto" />
        </motion.div>

        {/* Services Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative p-8 bg-card border border-border hover:border-primary/50 transition-all duration-500"
            >
              {/* Icon */}
              <div className="mb-6 relative">
                <div className="w-16 h-16 flex items-center justify-center border border-primary/30 group-hover:border-primary transition-colors duration-500">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                {/* Decorative corner */}
                <div className="absolute -top-2 -left-2 w-4 h-4 border-l border-t border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <h3 className="font-display text-2xl text-foreground mb-4 group-hover:text-gold-gradient transition-all duration-300">
                {service.title}
              </h3>
              <p className="font-body text-lg text-foreground/70 leading-relaxed">
                {service.description}
              </p>

              {/* Hover line */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-gradient group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
