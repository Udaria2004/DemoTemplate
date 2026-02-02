import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import img1 from '../assets/img1.jpg'; 
import img2 from '../assets/img2.jpg'; 

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    const timer = setInterval(() => setIndex(prev => (prev + 1) % slides.length), 5000);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(timer);
    };
  }, []);

  const slides = [
    { id: 1, image: img1, color: '#014299', text: "Heritage Auctions Celebrates $2.15B+ Year" },
    { id: 2, image: img2, color: '#000', text: "Unlock the Hidden Value of Your Treasures" }
  ];

  const mobileHeight = '180px'; //
  const desktopHeight = '360px';

  return (
    <div style={{ ...styles.outer, backgroundColor: slides[index].color }}>
      {/* THE FIX: Rigid height on the inner container */}
      <div style={{ 
        ...styles.inner, 
        height: isMobile ? mobileHeight : desktopHeight 
      }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ 
              ...styles.bg, 
              backgroundImage: `url(${slides[index].image})`,
              // Lock the height here too
              height: isMobile ? mobileHeight : desktopHeight 
            }}
          />
        </AnimatePresence>

        <div style={styles.overlay}>
          <h2 style={{ 
            ...styles.title, 
            fontSize: isMobile ? '16px' : '28px', 
            maxWidth: isMobile ? '200px' : '500px' 
          }}>
            {slides[index].text}
          </h2>
          
          <button style={{ 
            ...styles.btn, 
            padding: isMobile ? '6px 14px' : '12px 30px', 
            fontSize: isMobile ? '12px' : '15px' 
          }}>
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  outer: { width: '100%', overflow: 'hidden', position: 'relative' },
  inner: { 
    maxWidth: '1440px', 
    margin: '0 auto', 
    position: 'relative', 
    width: '100%',
    overflow: 'hidden' //
  },
  bg: { 
    position: 'absolute', 
    top: 0, left: 0, right: 0, 
    backgroundSize: 'cover', 
    backgroundPosition: 'center', 
    zIndex: 1 
  },
  overlay: {
    position: 'relative', 
    zIndex: 2, 
    height: '100%', 
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'center', 
    padding: '0 25px', 
    color: 'white',
    background: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 100%)'
  },
  title: { fontWeight: '700', marginBottom: '10px', textShadow: '0 1px 3px rgba(0,0,0,0.6)', lineHeight: '1.2' },
  btn: { backgroundColor: '#b91c1c', color: 'white', border: 'none', borderRadius: '4px', fontWeight: '700', cursor: 'pointer', width: 'max-content' }
};