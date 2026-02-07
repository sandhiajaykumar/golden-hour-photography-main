import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useCallback } from "react";
import { Lightbox } from "./Lightbox";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const galleryImages = [
  { src: gallery1, alt: "Wedding ceremony", span: "col-span-1 row-span-1" },
  { src: gallery2, alt: "Pre-wedding portrait", span: "col-span-1 row-span-2" },
  { src: gallery3, alt: "Bridal details", span: "col-span-1 row-span-1" },
  { src: gallery4, alt: "Candid moment", span: "col-span-1 row-span-2" },
  { src: gallery5, alt: "Reception venue", span: "col-span-1 row-span-1" },
  { src: gallery6, alt: "Groom portrait", span: "col-span-1 row-span-1" },
];

export const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = useCallback((index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  }, []);

  const goToPrevious = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, []);

  return (
    <>
      <section id="gallery" className="py-24 md:py-32 bg-secondary/30 relative">
        {/* Section Header */}
        <div className="container mx-auto px-6 mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-primary letter-spacing-luxury uppercase text-lg mb-4">
              Our Portfolio
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-4">
              Some of the most{" "}
              <span className="text-gold-gradient italic">"Iconic"</span>
            </h2>
            <p className="font-display text-2xl md:text-3xl text-foreground/80">
              wedding images
            </p>
          </motion.div>
        </div>

        {/* Masonry Gallery Grid */}
        <div ref={ref} className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[300px]">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`${image.span} group relative overflow-hidden cursor-pointer`}
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/60 transition-all duration-500 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    <div className="w-16 h-16 border-2 border-primary flex items-center justify-center">
                      <span className="text-primary text-3xl">+</span>
                    </div>
                  </motion.div>
                </div>
                {/* Gold Border on Hover */}
                <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 transition-all duration-500" />
              </motion.div>
            ))}
          </div>

          {/* View More Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-12"
          >
            <a
              href="#contact"
              className="inline-block px-10 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground font-body text-lg letter-spacing-wide uppercase transition-all duration-300"
            >
              View Full Gallery
            </a>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        images={galleryImages}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onNext={goToNext}
        onPrevious={goToPrevious}
      />
    </>
  );
};
