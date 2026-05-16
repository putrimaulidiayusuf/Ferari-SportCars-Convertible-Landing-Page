import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedSection } from './AnimatedSection';

const galleryImages = [
  { src: '/images/hero-ferrari.jpg', title: 'The Presence', subtitle: 'Commanding every road' },
  { src: '/images/ferrari-side.jpg', title: 'The Profile', subtitle: 'Sculpted by wind' },
  { src: '/images/ferrari-front.jpg', title: 'The Face', subtitle: 'Aggressive elegance' },
  { src: '/images/ferrari-rear.jpg', title: 'The Stance', subtitle: 'Power in departure' },
  { src: '/images/ferrari-driving.jpg', title: 'The Freedom', subtitle: 'Open air performance' },
  { src: '/images/ferrari-detail.jpg', title: 'The Heart', subtitle: 'Engineering perfection' },
];

export function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['5%', '-25%']);

  return (
    <section ref={containerRef} className="relative py-32 md:py-44 overflow-hidden" id="gallery">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-ferrari-black via-[#080404] to-ferrari-black" />

      <div className="relative z-10">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
          <AnimatedSection>
            <span className="text-ferrari-gold text-xs tracking-[0.4em] uppercase font-medium">Visual Journey</span>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl tracking-[0.08em] mt-6 text-white">
              THE <span className="text-ferrari-red">GALLERY</span>
            </h2>
          </AnimatedSection>
        </div>

        {/* Horizontal Scrolling Gallery */}
        <motion.div
          className="flex gap-6 px-6 md:px-12"
          style={{ x }}
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              className="relative flex-shrink-0 w-[350px] md:w-[500px] lg:w-[600px] group cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="relative overflow-hidden rounded-xl aspect-[16/10]">
                <motion.img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08, rotate: 0.5 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Text overlay */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500"
                >
                  <h3 className="font-heading text-2xl tracking-[0.1em] text-white">{img.title}</h3>
                  <p className="text-white/50 text-sm mt-1">{img.subtitle}</p>
                </motion.div>

                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-ferrari-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-ferrari-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Gallery manual scroll */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12">
          <div className="overflow-x-auto gallery-scroll pb-4">
            <div className="flex gap-4 min-w-max">
              {galleryImages.map((img, i) => (
                <motion.div
                  key={`thumb-${i}`}
                  className="w-20 h-14 rounded-lg overflow-hidden cursor-pointer border-2 border-transparent hover:border-ferrari-red/50 transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
