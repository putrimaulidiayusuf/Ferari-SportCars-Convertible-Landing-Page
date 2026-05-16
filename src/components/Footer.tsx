import { motion } from 'framer-motion';
import { AnimatedSection } from './AnimatedSection';

export function Footer() {
  return (
    <footer className="relative pt-20 pb-10 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#030303]" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Top section */}
        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 flex items-center justify-center">
                  <svg viewBox="0 0 40 40" className="w-full h-full">
                    <polygon points="20,2 38,38 2,38" fill="none" stroke="#DC143C" strokeWidth="2" />
                    <text x="20" y="30" textAnchor="middle" fill="#DC143C" fontSize="14" fontWeight="bold" fontFamily="'Bebas Neue', sans-serif">F</text>
                  </svg>
                </div>
                <span className="font-heading text-xl tracking-[0.2em] text-white">FERRARI</span>
              </div>
              <p className="text-white/30 text-sm font-light leading-relaxed">
                The pinnacle of Italian automotive excellence since 1947.
              </p>
            </div>

            {/* Links */}
            {[
              {
                title: 'Models',
                links: ['Convertible', 'Grand Tourer', 'Sport Series', 'Special Editions'],
              },
              {
                title: 'Experience',
                links: ['Test Drive', 'Configurator', 'Racing Events', 'Factory Tour'],
              },
              {
                title: 'Company',
                links: ['Heritage', 'Innovation', 'Sustainability', 'Careers'],
              },
            ].map((section) => (
              <div key={section.title}>
                <h4 className="text-xs tracking-[0.2em] uppercase text-ferrari-gold mb-5 font-medium">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        className="text-white/30 text-sm font-light hover:text-white/70 transition-colors duration-300 inline-block"
                        whileHover={{ x: 4 }}
                      >
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Divider */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom */}
        <AnimatedSection delay={0.2}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/20 text-xs tracking-wider">
              © 2025 Ferrari S.p.A. All rights reserved. This is a concept design.
            </p>
            <div className="flex items-center gap-6">
              {['Instagram', 'YouTube', 'X'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="text-white/20 text-xs tracking-wider hover:text-ferrari-red transition-colors duration-300"
                  whileHover={{ y: -2 }}
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Large background text */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 font-heading text-[20vw] leading-none text-white/[0.01] select-none pointer-events-none tracking-[0.1em]">
          FERRARI
        </div>
      </div>
    </footer>
  );
}
