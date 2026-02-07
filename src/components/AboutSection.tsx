import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Camera, Film, Heart, Award } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: Camera, label: "500+ Weddings" },
    { icon: Film, label: "Award Winning Films" },
    { icon: Heart, label: "Passionate Team" },
    { icon: Award, label: "10+ Years Experience" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 right-0 w-1/3 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative">
              <img
                src={gallery1}
                alt="About Eternal Love Clicks"
                className="w-full aspect-[4/5] object-cover shadow-elegant"
              />
              {/* Gold Border Frame */}
              <div className="absolute -inset-4 border border-primary/30 -z-10" />
              <div className="absolute -inset-8 border border-primary/10 -z-20" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <p className="font-body text-primary letter-spacing-luxury uppercase text-lg mb-4">
              About Us
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-6 leading-tight">
              A Modern Approach to an{" "}
              <span className="text-gold-gradient italic">Age Old Tradition</span>
            </h2>
            <div className="w-20 h-0.5 bg-gold-gradient mb-8" />
            <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed mb-6">
              At Eternal Love Clicks, we believe every love story deserves to be told with artistry 
              and emotion. Our cinematic approach transforms your precious moments into timeless 
              masterpieces that you'll treasure for generations.
            </p>
            <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed mb-10">
              With over a decade of experience capturing the most beautiful weddings across India, 
              we bring a unique blend of traditional elegance and contemporary style to every frame.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-card border border-border hover:border-primary/50 transition-colors duration-300"
                >
                  <feature.icon className="w-8 h-8 text-primary" />
                  <span className="font-body text-foreground/90">{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
