import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Specs } from './components/Specs';
import { Gallery } from './components/Gallery';
import { Features } from './components/Features';
import { Interior } from './components/Interior';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { SectionDivider } from './components/SectionDivider';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative bg-[#050505] text-white overflow-x-hidden">
      {/* Film grain overlay */}
      <div className="film-grain" />

      {/* Preloader */}
      <Preloader onComplete={handleLoadComplete} />

      {/* Main Content */}
      <AnimatePresence>
        {isLoaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Navbar />
            
            <main>
              <Hero />
              
              <SectionDivider variant="diamond" />
              
              <About />
              
              <SectionDivider variant="dots" />
              
              <Specs />
              
              <SectionDivider variant="line" />
              
              <Gallery />
              
              <SectionDivider variant="diamond" />
              
              <Features />
              
              <SectionDivider variant="dots" />
              
              <Interior />
              
              <SectionDivider variant="line" />
              
              <CTA />
            </main>
            
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
