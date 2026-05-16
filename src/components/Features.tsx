import { motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';
import { TiltCard } from './TiltCard';

const features = [
  {
    title: 'Adaptive Suspension',
    description: 'Magneto-rheological dampers adapt in real-time, delivering perfect balance between comfort and track-ready precision.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="18" />
        <path d="M12 24 Q18 14 24 24 Q30 34 36 24" />
        <circle cx="24" cy="24" r="4" />
      </svg>
    ),
    accent: '#DC143C',
  },
  {
    title: 'Convertible Roof System',
    description: 'Retractable hardtop transforms in just 14 seconds at speeds up to 40 km/h. Open-air freedom, engineered.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 32 L24 16 L40 32" />
        <path d="M8 32 L40 32" />
        <path d="M16 32 L16 38 M32 32 L32 38" />
        <path d="M24 16 L24 10" strokeDasharray="3 3" />
      </svg>
    ),
    accent: '#C5A355',
  },
  {
    title: 'Racing-Grade Engine',
    description: 'The twin-turbocharged 3.9L V8 produces 720 HP — derived directly from Formula 1 technology and racing DNA.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="10" y="14" width="28" height="20" rx="4" />
        <path d="M18 14 L18 10 M30 14 L30 10" />
        <path d="M18 34 L18 38 M30 34 L30 38" />
        <circle cx="24" cy="24" r="5" />
        <path d="M24 19 L24 29 M19 24 L29 24" />
      </svg>
    ),
    accent: '#DC143C',
  },
  {
    title: 'Luxury Interior',
    description: 'Hand-stitched leather, carbon fiber accents, and a driver-centric cockpit designed for the most demanding connoisseurs.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 36 Q14 16 24 12 Q34 16 34 36" />
        <path d="M18 36 Q18 22 24 18 Q30 22 30 36" />
        <path d="M14 36 L34 36" />
        <circle cx="24" cy="30" r="2" />
      </svg>
    ),
    accent: '#C5A355',
  },
];

export function Features() {
  return (
    <section className="relative py-32 md:py-44 overflow-hidden" id="features">
      {/* Background */}
      <div className="absolute inset-0 bg-ferrari-black" />
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 70% 50%, rgba(197, 163, 85, 0.03) 0%, transparent 60%)',
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <AnimatedSection>
            <span className="text-ferrari-gold text-xs tracking-[0.4em] uppercase font-medium">Engineering Marvel</span>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl tracking-[0.08em] mt-6 text-white">
              CUTTING-EDGE <span className="text-ferrari-gold">FEATURES</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-white/40 mt-6 max-w-lg mx-auto text-base font-light">
              Innovation born from the racetrack, refined for the open road.
            </p>
          </AnimatedSection>
        </div>

        {/* Feature Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8" staggerDelay={0.15}>
          {features.map((feature, i) => (
            <StaggerItem key={feature.title}>
              <TiltCard
                glowColor={feature.accent === '#DC143C' ? 'rgba(220, 20, 60, 0.12)' : 'rgba(197, 163, 85, 0.12)'}
              >
                <div className="glass rounded-2xl p-8 md:p-10 h-full relative overflow-hidden group">
                  {/* Background glow */}
                  <motion.div
                    className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700"
                    style={{ background: feature.accent }}
                  />

                  {/* Floating icon */}
                  <motion.div
                    className="mb-6"
                    style={{ color: feature.accent }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {feature.icon}
                  </motion.div>

                  {/* Content */}
                  <h3 className="font-heading text-2xl md:text-3xl tracking-[0.08em] text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed font-light">
                    {feature.description}
                  </p>

                  {/* Bottom line accent */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-[2px] rounded-full"
                    style={{ background: `linear-gradient(90deg, ${feature.accent}, transparent)` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: '60%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                  />

                  {/* Number */}
                  <div className="absolute top-6 right-8 font-heading text-6xl opacity-[0.03] text-white">
                    0{i + 1}
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
