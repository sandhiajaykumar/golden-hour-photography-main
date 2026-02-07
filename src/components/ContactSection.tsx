import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Phone, Mail, Send, Instagram, Youtube } from "lucide-react";

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/30 relative">
      <div className="container mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-primary letter-spacing-luxury uppercase text-lg mb-4">
              Get In Touch
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
              Let's Create{" "}
              <span className="text-gold-gradient italic">Magic</span> Together
            </h2>
            <div className="w-20 h-0.5 bg-gold-gradient mb-8" />
            <p className="font-body text-lg text-foreground/80 leading-relaxed mb-10">
              Ready to have your special moments captured forever? We'd love to
              hear from you. Let's discuss how we can make your wedding day
              truly unforgettable.
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-primary/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-body text-foreground/60 text-sm uppercase letter-spacing-wide">
                    Location
                  </p>
                  <p className="font-body text-foreground text-lg">
                    Mumbai, Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-primary/30 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-body text-foreground/60 text-sm uppercase letter-spacing-wide">
                    Phone
                  </p>
                  <p className="font-body text-foreground text-lg">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-primary/30 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-body text-foreground/60 text-sm uppercase letter-spacing-wide">
                    Email
                  </p>
                  <p className="font-body text-foreground text-lg">
                    hello@eternalloveclicks.com
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-12 h-12 border border-primary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
              >
                <Instagram className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
              </a>
              <a
                href="#"
                className="w-12 h-12 border border-primary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
              >
                <Youtube className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="font-body text-foreground/60 text-sm uppercase letter-spacing-wide block mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-card border border-border focus:border-primary outline-none font-body text-foreground transition-colors duration-300"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="font-body text-foreground/60 text-sm uppercase letter-spacing-wide block mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-card border border-border focus:border-primary outline-none font-body text-foreground transition-colors duration-300"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="font-body text-foreground/60 text-sm uppercase letter-spacing-wide block mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-card border border-border focus:border-primary outline-none font-body text-foreground transition-colors duration-300"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="font-body text-foreground/60 text-sm uppercase letter-spacing-wide block mb-2">
                    Wedding Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-card border border-border focus:border-primary outline-none font-body text-foreground transition-colors duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="font-body text-foreground/60 text-sm uppercase letter-spacing-wide block mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-card border border-border focus:border-primary outline-none font-body text-foreground transition-colors duration-300 resize-none"
                  placeholder="Tell us about your wedding plans..."
                  required
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gold-gradient text-primary-foreground font-body text-lg letter-spacing-wide uppercase flex items-center justify-center gap-3 shadow-gold hover:shadow-xl transition-shadow duration-300"
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
