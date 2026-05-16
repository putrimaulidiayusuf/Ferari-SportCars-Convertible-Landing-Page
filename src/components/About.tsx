import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const lines = [
    'Born from a legacy of racing excellence,',
    'the Ferrari Convertible is not merely a car —',
    'it is a masterpiece of engineering and desire.',
    'Every curve tells a story of speed. Every detail',
    'whispers the promise of extraordinary performance.',
  ];

  return (
    <section ref={sectionRef} className="relative py-32 md:py-44 overflow-hidden" id="about">
      {/* Subtle Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-ferrari-black via-[#0D0000] to-ferrari-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Text Side */}
          <div>
            <AnimatedSection>
              <span className="text-ferrari-gold text-xs tracking-[0.4em] uppercase font-medium">About the Legacy</span>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <h2 className="font-heading text-5xl md:text-7xl tracking-[0.08em] mt-6 mb-10 text-white">
                A LEGEND<br />
                <span className="text-ferrari-red">REBORN</span>
              </h2>
            </AnimatedSection>

            <StaggerContainer className="space-y-1" staggerDelay={0.1}>
              {lines.map((line, i) => (
                <StaggerItem key={i}>
                  <p className="text-white/50 text-base md:text-lg font-light leading-relaxed">
                    {line}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <AnimatedSection delay={0.8}>
              <div className="mt-10 flex gap-8">
                <div>
                  <span className="font-heading text-4xl text-ferrari-red">75+</span>
                  <p className="text-white/40 text-xs tracking-widest uppercase mt-1">Years of Excellence</p>
                </div>
                <div className="w-[1px] bg-white/10" />
                <div>
                  <span className="font-heading text-4xl text-ferrari-gold">200+</span>
                  <p className="text-white/40 text-xs tracking-widest uppercase mt-1">Racing Victories</p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Image Side */}
          <AnimatedSection delay={0.3}>
            <motion.div
              className="relative"
              style={{ y: imgY }}
            >
              {/* Decorative frame */}
              <div className="absolute -inset-4 border border-ferrari-gold/10 rounded-2xl" />
              <div className="absolute -inset-8 border border-ferrari-red/5 rounded-3xl" />

              <div className="relative overflow-hidden rounded-xl">
                <motion.img
                  src="/images/ferrari-side.jpg"
                  alt="Ferrari Side Profile"
                  className="w-full h-[500px] object-cover"
                  whileHover={{ scale: 1.05, rotate: 0.5 }}
                  transition={{ duration: 0.6 }}
                />
                {/* Cinematic overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-6 -left-6 glass-strong rounded-xl px-6 py-4"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="text-ferrari-gold text-xs tracking-[0.2em] uppercase">Handcrafted in</span>
                <p className="font-heading text-2xl text-white mt-1">Maranello, Italy</p>
              </motion.div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
