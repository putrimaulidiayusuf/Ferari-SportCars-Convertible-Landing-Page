import { motion } from 'framer-motion';
import { AnimatedSection } from './AnimatedSection';
import { GlowButton } from './GlowButton';

export function CTA() {
  return (
    <section className="relative py-32 md:py-44 overflow-hidden" id="contact">
      {/* Pulsing gradient background */}
      <div className="absolute inset-0 bg-ferrari-black" />
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(ellipse at 30% 50%, rgba(220, 20, 60, 0.08) 0%, transparent 60%)',
            'radial-gradient(ellipse at 70% 50%, rgba(220, 20, 60, 0.08) 0%, transparent 60%)',
            'radial-gradient(ellipse at 50% 30%, rgba(197, 163, 85, 0.06) 0%, transparent 60%)',
            'radial-gradient(ellipse at 30% 50%, rgba(220, 20, 60, 0.08) 0%, transparent 60%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), 
                          linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
        {/* Decorative line */}
        <AnimatedSection>
          <div className="flex justify-center mb-8">
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-ferrari-red to-transparent" />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <span className="text-ferrari-gold text-xs tracking-[0.4em] uppercase font-medium">Begin Your Journey</span>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl tracking-[0.08em] mt-8 text-white leading-none">
            YOUR <span className="text-ferrari-red">FERRARI</span><br />
            AWAITS
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <p className="text-white/40 text-base md:text-lg font-light leading-relaxed mt-8 max-w-xl mx-auto">
            This is not just a purchase. It's an invitation to join an exclusive legacy of performance, 
            passion, and unparalleled craftsmanship.
          </p>
        </AnimatedSection>

        {/* CTA Buttons */}
        <AnimatedSection delay={0.6}>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mt-12">
            <motion.div
              className="animate-breathing"
            >
              <GlowButton variant="primary">
                Configure Your Ferrari
              </GlowButton>
            </motion.div>
            <GlowButton variant="secondary">
              Schedule Private Viewing
            </GlowButton>
          </div>
        </AnimatedSection>

        {/* Trust indicators */}
        <AnimatedSection delay={0.8}>
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto">
            {[
              { value: '24/7', label: 'Concierge' },
              { value: '5yr', label: 'Warranty' },
              { value: 'VIP', label: 'Experience' },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <span className="font-heading text-2xl text-ferrari-gold">{item.value}</span>
                <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Price hint */}
        <AnimatedSection delay={1}>
          <motion.div
            className="mt-16 glass rounded-2xl p-8 max-w-sm mx-auto"
            whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(220, 20, 60, 0.1)' }}
          >
            <p className="text-white/30 text-xs tracking-[0.2em] uppercase mb-2">Starting from</p>
            <p className="font-heading text-4xl text-white">
              €<span className="text-ferrari-red">298</span>,000
            </p>
            <p className="text-white/20 text-xs mt-2">Excluding local taxes and customization</p>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
