import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedSection } from './AnimatedSection';

export function Interior() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 0.95]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7], [0.8, 0.4, 0.6]);
  const textY = useTransform(scrollYProgress, [0, 1], [100, -50]);

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden" id="interior">
      {/* Full Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: imgScale }}
      >
        <img
          src="/images/ferrari-interior.jpg"
          alt="Ferrari Interior"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Dark overlay with cinematic lighting */}
      <motion.div
        className="absolute inset-0 z-[1] bg-black"
        style={{ opacity: overlayOpacity }}
      />
      <div className="absolute inset-0 z-[1]" style={{
        background: 'radial-gradient(ellipse at 30% 60%, rgba(220, 20, 60, 0.08) 0%, transparent 50%)',
      }} />
      <div className="absolute inset-0 z-[1]" style={{
        background: 'radial-gradient(ellipse at 70% 30%, rgba(197, 163, 85, 0.05) 0%, transparent 50%)',
      }} />

      {/* Content */}
      <motion.div
        className="relative z-10 min-h-screen flex items-center"
        style={{ y: textY }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 w-full">
          <div className="max-w-xl">
            <AnimatedSection>
              <span className="text-ferrari-gold text-xs tracking-[0.4em] uppercase font-medium">The Cockpit</span>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl tracking-[0.08em] mt-6 text-white leading-none">
                LUXURY<br />
                <span className="text-ferrari-red">REDEFINED</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <p className="text-white/50 text-base md:text-lg font-light leading-relaxed mt-8 max-w-md">
                Step inside a world where every surface is hand-finished, every control falls perfectly to hand, and every journey becomes an event.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <div className="mt-10 space-y-6">
                {[
                  { label: 'Seats', value: 'Hand-stitched Poltrona Frau leather' },
                  { label: 'Dashboard', value: 'Carbon fiber & brushed aluminum' },
                  { label: 'Sound', value: 'JBL Professional 12-speaker system' },
                  { label: 'Display', value: '16" curved HD touchscreen' },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="flex items-center gap-4 group"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-1 h-6 bg-ferrari-red/40 group-hover:bg-ferrari-red transition-colors duration-300 rounded-full" />
                    <div>
                      <span className="text-white/30 text-xs tracking-[0.2em] uppercase">{item.label}</span>
                      <p className="text-white/70 text-sm font-light mt-0.5">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ferrari-black to-transparent z-[2]" />
    </section>
  );
}
