import { motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';
import { TiltCard } from './TiltCard';
import { AnimatedCounter, AnimatedProgressBar } from './AnimatedCounter';

const specs = [
  {
    label: 'Horsepower',
    value: 720,
    suffix: ' HP',
    max: 1000,
    icon: '⚡',
    description: 'Twin-turbocharged V8 power',
    color: '#DC143C',
  },
  {
    label: 'Top Speed',
    value: 340,
    suffix: ' km/h',
    max: 400,
    icon: '🏎️',
    description: 'Maximum velocity unleashed',
    color: '#C5A355',
  },
  {
    label: '0–100 km/h',
    value: 3.0,
    suffix: 's',
    max: 10,
    icon: '🔥',
    description: 'Breathtaking acceleration',
    color: '#DC143C',
    decimals: 1,
  },
  {
    label: 'Engine',
    value: 3.9,
    suffix: 'L V8',
    max: 6,
    icon: '🏁',
    description: 'Twin-turbocharged masterpiece',
    color: '#C5A355',
    decimals: 1,
  },
];

export function Specs() {
  return (
    <section className="relative py-32 md:py-44 overflow-hidden" id="performance">
      {/* Background */}
      <div className="absolute inset-0 bg-ferrari-black" />
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 30% 50%, rgba(220, 20, 60, 0.05) 0%, transparent 60%)',
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <AnimatedSection>
            <span className="text-ferrari-gold text-xs tracking-[0.4em] uppercase font-medium">Performance Metrics</span>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl tracking-[0.08em] mt-6 text-white">
              RAW <span className="text-ferrari-red">POWER</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-white/40 mt-6 max-w-lg mx-auto text-base font-light">
              Every specification engineered to perfection. Every number tells a story of relentless pursuit.
            </p>
          </AnimatedSection>
        </div>

        {/* Spec Cards */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.15}>
          {specs.map((spec, i) => (
            <StaggerItem key={spec.label}>
              <TiltCard
                className="h-full"
                glowColor={spec.color === '#DC143C' ? 'rgba(220, 20, 60, 0.15)' : 'rgba(197, 163, 85, 0.15)'}
              >
                <div className="glass rounded-2xl p-8 h-full flex flex-col relative overflow-hidden group">
                  {/* Background glow */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700"
                    style={{ background: spec.color }}
                  />

                  {/* Icon */}
                  <span className="text-3xl mb-4">{spec.icon}</span>

                  {/* Label */}
                  <span className="text-white/40 text-xs tracking-[0.2em] uppercase mb-2">{spec.label}</span>

                  {/* Value */}
                  <div className="font-heading text-4xl md:text-5xl mb-3" style={{ color: spec.color }}>
                    <AnimatedCounter
                      end={spec.value}
                      suffix={spec.suffix}
                      decimals={spec.decimals || 0}
                    />
                  </div>

                  {/* Progress Bar */}
                  <AnimatedProgressBar
                    value={spec.value}
                    max={spec.max}
                    color={spec.color}
                    delay={0.5 + i * 0.15}
                  />

                  {/* Description */}
                  <p className="text-white/30 text-sm mt-4 font-light">{spec.description}</p>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Additional Detail Bar */}
        <AnimatedSection delay={0.5}>
          <motion.div className="mt-16 glass rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Weight', value: '1,435 kg' },
              { label: 'Transmission', value: '7-Speed DCT' },
              { label: 'Drive', value: 'Rear-Wheel' },
              { label: 'Fuel', value: 'Premium Plus' },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className="text-white/30 text-xs tracking-[0.2em] uppercase mb-2">{item.label}</p>
                <p className="font-heading text-xl text-white">{item.value}</p>
              </div>
            ))}
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
