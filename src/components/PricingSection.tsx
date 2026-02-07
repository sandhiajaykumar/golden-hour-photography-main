import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const pricingPackages = [
  {
    name: "Birthday",
    price: "₹5,000",
    description: "Perfect for intimate celebrations",
    features: [
      "HD Photography",
      "Camera & Gimbal Video",
      "Cinematic Highlights (4K)",
      "50+ Edited Photos",
      "1 Hour Coverage",
      "Digital Delivery",
    ],
    popular: false,
  },
  {
    name: "House Warming",
    price: "₹6,000",
    description: "Capture your new beginnings",
    features: [
      "Camera & Gimbal Video",
      "Album Design (25 pages)",
      "Cinematic Highlights (4K)",
      "100+ Edited Photos",
      "2 Hours Coverage",
      "Digital + Print Delivery",
    ],
    popular: false,
  },
  {
    name: "Wedding",
    price: "₹25,000",
    suffix: "+",
    description: "Complete wedding documentation",
    features: [
      "HD Photography",
      "Album Design (3 pages)",
      "Cinematic Highlights (4K)",
      "500+ Edited Photos",
      "Full Day Coverage",
      "Drone Shots Included",
      "Premium Photo Album",
      "Same Day Edit Available",
    ],
    popular: true,
  },
];

const extras = [
  "Drone Shots",
  "Instant Prints",
  "Cinematic Reels",
  "LED Wall",
];

export const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-primary/20" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-primary/20" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-primary letter-spacing-luxury uppercase text-lg mb-4">
            Investment
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-4">
            Photography & Videography{" "}
            <span className="text-gold-gradient italic">Packages</span>
          </h2>
          <div className="w-20 h-0.5 bg-gold-gradient mx-auto" />
        </motion.div>

        {/* Pricing Cards */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPackages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative group ${pkg.popular ? "lg:-mt-4 lg:mb-4" : ""}`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-gold-gradient text-primary-foreground px-6 py-1.5 text-sm font-body letter-spacing-wide uppercase flex items-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    Most Popular
                  </div>
                </div>
              )}

              <div
                className={`h-full p-8 bg-card border transition-all duration-500 ${
                  pkg.popular
                    ? "border-primary shadow-gold"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {/* Package Name */}
                <h3 className="font-display text-2xl text-foreground mb-2">
                  {pkg.name}
                </h3>
                <p className="font-body text-foreground/60 text-sm mb-6">
                  {pkg.description}
                </p>

                {/* Price */}
                <div className="mb-8">
                  <span className="font-display text-4xl md:text-5xl text-gold-gradient">
                    {pkg.price}
                  </span>
                  {pkg.suffix && (
                    <span className="font-display text-2xl text-primary">
                      {pkg.suffix}
                    </span>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full border border-primary/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="font-body text-foreground/80">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={`w-full font-body letter-spacing-wide uppercase py-6 transition-all duration-300 ${
                    pkg.popular
                      ? "bg-gold-gradient text-primary-foreground hover:shadow-gold"
                      : "bg-transparent border border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  Book Now
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extras Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="font-body text-primary letter-spacing-wide uppercase text-sm mb-6">
            ✦ Extras Available ✦
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {extras.map((extra) => (
              <div
                key={extra}
                className="px-6 py-3 border border-primary/30 bg-card/50 font-body text-foreground/80 hover:border-primary/60 transition-colors duration-300"
              >
                {extra}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-12 text-center"
        >
          <a
            href="tel:+919123456789"
            className="inline-flex items-center gap-3 px-8 py-4 bg-card border border-primary/50 hover:border-primary transition-all duration-300 group"
          >
            <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <span className="font-display text-xl text-foreground group-hover:text-gold-gradient transition-all duration-300">
              +91 91234 56789
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
