import { motion } from 'framer-motion';

import {
  useRef,
  useState,
} from 'react';

import { AnimatedSection } from './AnimatedSection';

const galleryImages = [
    {
    type: 'video',
    src: '/assets/ferrari-side.mp4',
    title: 'The Profile',
    subtitle: 'Sculpted by wind',
  },


  {
    type: 'image',
    src: '/assets/hero-ferrari.jpg',
    title: 'The Presence',
    subtitle: 'Commanding every road',
  },

    {
    type: 'video',
    src: '/assets/ferrari-driving.mp4',
    title: 'The Freedom',
    subtitle: 'Open air performance',
  },

  {
    type: 'image',
    src: '/assets/ferrari-rear.jpg',
    title: 'The Stance',
    subtitle: 'Power in departure',
  },

  {
    type: 'video',
    src: '/assets/ferrari-front.mp4',
    title: 'The Face',
    subtitle: 'Aggressive elegance',
  },

  {
    type: 'image',
    src: '/assets/ferrari-detail.jpg',
    title: 'The Heart',
    subtitle: 'Engineering perfection',
  },
];

export function Gallery() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const cardRefs = useRef<
    (HTMLDivElement | null)[]
  >([]);

  return (
    <section
      className="relative py-32 md:py-44 overflow-hidden"
      id="gallery"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-ferrari-black via-[#080404] to-ferrari-black" />

      <div className="relative z-10">

        {/* HEADER */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">

          <AnimatedSection>
            <span className="text-ferrari-gold text-xs tracking-[0.4em] uppercase font-medium">
              Visual Journey
            </span>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl tracking-[0.08em] mt-6 text-white">
              THE{' '}
              <span className="text-ferrari-red">
                GALLERY
              </span>
            </h2>
          </AnimatedSection>

        </div>

        {/* MAIN GALLERY */}
        <div className="overflow-x-auto scrollbar-hide w-full scroll-smooth">

          <div className="flex gap-6 px-6 md:px-12 w-max">

            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`
                  relative flex-shrink-0 
                  w-[350px] md:w-[500px] lg:w-[600px]
                  group cursor-pointer
                  transition-all duration-500
                  ${
                    activeIndex === i
                      ? 'scale-100 opacity-100'
                      : 'scale-[0.96] opacity-60'
                  }
                `}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                }}
                viewport={{ once: true }}
              >

                <div className="relative overflow-hidden rounded-2xl aspect-[16/10]">

                  {/* VIDEO */}
                  {img.type === 'video' ? (
                    <motion.video
                      className="w-full h-full object-cover pointer-events-none"
                      autoPlay
                      loop
                      muted
                      playsInline
                      whileHover={{
                        scale: 1.08,
                      }}
                      transition={{
                        duration: 0.7,
                      }}
                    >
                      <source
                        src={img.src}
                        type="video/mp4"
                      />
                    </motion.video>
                  ) : (
                    /* IMAGE */
                    <motion.img
                      src={img.src}
                      alt={img.title}
                      className="w-full h-full object-cover pointer-events-none"
                      whileHover={{
                        scale: 1.08,
                      }}
                      transition={{
                        duration: 0.7,
                      }}
                    />
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* TEXT */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">

                    <h3 className="font-heading text-2xl tracking-[0.1em] text-white">
                      {img.title}
                    </h3>

                    <p className="text-white/50 text-sm mt-1">
                      {img.subtitle}
                    </p>

                  </div>

                  {/* ACTIVE BORDER */}
                  {activeIndex === i && (
                    <div className="absolute inset-0 border border-ferrari-gold/50 rounded-2xl" />
                  )}

                </div>
              </motion.div>
            ))}

          </div>

        </div>

        {/* THUMBNAILS */}
        <div className="flex justify-center mt-14 px-6">

          <div className="flex gap-4 flex-wrap justify-center">

            {galleryImages.map((img, i) => (
              <motion.div
                key={`thumb-${i}`}
                onClick={() => {
                  setActiveIndex(i);

                  cardRefs.current[i]?.scrollIntoView({
                    behavior: 'smooth',
                    inline: 'center',
                    block: 'nearest',
                  });
                }}
                className={`
                  w-24 h-16 rounded-xl overflow-hidden 
                  cursor-pointer border
                  transition-all duration-300
                  ${
                    activeIndex === i
                      ? 'border-ferrari-red scale-110'
                      : 'border-white/10 opacity-60'
                  }
                `}
                whileHover={{
                  scale: 1.08,
                }}
              >

                {img.type === 'video' ? (
                  <video
                    className="w-full h-full object-cover"
                    muted
                    playsInline
                  >
                    <source
                      src={img.src}
                      type="video/mp4"
                    />
                  </video>
                ) : (
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />
                )}

              </motion.div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}