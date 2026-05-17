import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { GlowButton } from './GlowButton';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const titleWords = ['Ferrari', 'Convertible', 'Performance'];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;

        if (entry.isIntersecting) {
          videoRef.current.play();
          videoRef.current.muted = false;
        } else {
          videoRef.current.pause();
          videoRef.current.muted = true;
        }
      },
      {
        threshold: 0.3,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background Video with Parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y, scale }}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          playsInline
        >
          <source
            src="/assets/hero-ferrari.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/50 via-transparent to-black/50" />

      {/* Cinematic Vignette */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl"
        style={{ y: textY, opacity }}
      >
        {/* Prancing horse badge */}
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.2,
            delay: 0.2,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-ferrari-gold to-transparent" />
        </motion.div>

        {/* Subtitle above title */}
        <motion.p
          className="text-ferrari-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-6 font-medium"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          The Art of Speed
        </motion.p>

        {/* Main Title - Word by Word */}
        <div className="mb-8">
          {titleWords.map((word, i) => (
            <motion.span
              key={word}
              className="font-heading text-6xl md:text-8xl lg:text-9xl tracking-[0.1em] text-white block leading-[0.95]"
              initial={{
                opacity: 0,
                y: 60,
                filter: 'blur(20px)',
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
              }}
              transition={{
                duration: 1,
                delay: 0.6 + i * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Subtitle */}
        <motion.p
          className="text-white/60 text-base md:text-lg max-w-xl mx-auto mb-12 font-light leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          Experience pure freedom, speed, and luxury in every drive.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
        >
          <GlowButton variant="primary">
            Explore Now
          </GlowButton>

          <GlowButton variant="secondary">
            Book a Test Drive
          </GlowButton>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <motion.span
          className="text-white/40 text-[10px] tracking-[0.3em] uppercase"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          Scroll to discover
        </motion.span>

        <motion.div
          className="w-[1px] h-12 bg-gradient-to-b from-ferrari-gold/60 to-transparent"
          animate={{
            scaleY: [0.5, 1, 0.5],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </motion.div>

      {/* Side Lines Decoration */}
      <motion.div
        className="absolute left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          delay: 2,
          duration: 1,
        }}
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-ferrari-red/40 to-transparent" />

        <span
          className="text-[10px] tracking-[0.3em] text-white/30 uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          Est. 1947
        </span>

        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-ferrari-red/40 to-transparent" />
      </motion.div>
    </section>
  );
}