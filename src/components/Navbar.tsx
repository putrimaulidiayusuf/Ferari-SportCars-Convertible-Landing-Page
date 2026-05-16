import { motion, useScroll, useTransform } from 'framer-motion';

export function Navbar() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 200], [0, 0.95]);
  const borderOpacity = useTransform(scrollY, [0, 200], [0, 0.08]);
  const blur = useTransform(scrollY, [0, 200], [0, 20]);

  const links = ['Performance', 'Gallery', 'Features', 'Interior', 'Contact'];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between"
      style={{
        backgroundColor: useTransform(bgOpacity, (v) => `rgba(5, 5, 5, ${v})`),
        borderBottom: useTransform(borderOpacity, (v) => `1px solid rgba(255, 255, 255, ${v})`),
        backdropFilter: useTransform(blur, (v) => `blur(${v}px)`),
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Logo */}
      <motion.div
        className="flex items-center gap-3"
        whileHover={{ scale: 1.03 }}
      >
        <div className="w-10 h-10 flex items-center justify-center">
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <polygon points="20,2 38,38 2,38" fill="none" stroke="#DC143C" strokeWidth="2" />
            <text x="20" y="30" textAnchor="middle" fill="#DC143C" fontSize="14" fontWeight="bold" fontFamily="'Bebas Neue', sans-serif">F</text>
          </svg>
        </div>
        <span className="font-heading text-2xl tracking-[0.2em] text-white">FERRARI</span>
      </motion.div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-8">
        {links.map((link, i) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-xs tracking-[0.2em] uppercase text-white/60 hover:text-ferrari-gold transition-colors duration-300 font-medium"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            whileHover={{ y: -2 }}
          >
            {link}
          </motion.a>
        ))}
      </div>

      {/* CTA */}
      <motion.button
        className="hidden md:block px-5 py-2 text-xs tracking-[0.15em] uppercase border border-ferrari-red/40 text-ferrari-red rounded-full hover:bg-ferrari-red hover:text-white transition-all duration-300 cursor-pointer"
        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(220, 20, 60, 0.3)' }}
        whileTap={{ scale: 0.95 }}
      >
        Configure
      </motion.button>
    </motion.nav>
  );
}
