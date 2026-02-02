import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Asset Imports
import i1 from '../assets/i1.jpg';
import i2 from '../assets/i2.jpg';
import i3 from '../assets/i3.jpg';
import i4 from '../assets/i4.jpg';
import i5 from '../assets/i5.jpg';
import i6 from '../assets/i6.jpg';
import i7 from '../assets/i7.jpg';
import i8 from '../assets/i8.jpg';
import i9 from '../assets/i9.jpg';
import i10 from '../assets/i10.jpg';
import i11 from '../assets/i11.jpg';
import i12 from '../assets/i12.jpg';

const instaData = [
  { id: 1, img: i1, title: 'Cinderella Art', desc: 'The largest offering of Walt Disney-signed material in #heritageauctions history.' },
  { id: 2, img: i2, title: 'Fine Jewelry', desc: 'Holiday Signature® Auction broke records bringing in $8.4 million.' },
  { id: 3, img: i3, title: 'Rolling Stones', desc: 'Iconic treasures from the greatest rock band in history.' },
  { id: 4, img: i4, title: 'Henry Fonda', desc: 'The hat that turned Henry Fonda into one of cinemas coldest cowboys.' },
  { id: 5, img: i5, title: 'Dino Fossils', desc: 'Prehistoric wonders heading to the auction block.' },
  { id: 6, img: i6, title: 'Rare Coins', desc: 'Exceptional numismatic rarities from the FUN Show.' },
  { id: 7, img: i7, title: 'Sports Cards', desc: 'High-grade vintage collectibles hitting record prices.' },
  { id: 8, img: i8, title: 'Fine Art', desc: 'Modern masterpieces from renowned private collections.' },
  { id: 9, img: i9, title: 'Comic Books', desc: 'Golden Age rarities featuring iconic first appearances.' },
  { id: 10, img: i10, title: 'Watches', desc: 'Luxury timepieces from Patek Philippe and Rolex.' },
  { id: 11, img: i11, title: 'Movie Props', desc: 'Original items from Hollywoods most famous sets.' },
  { id: 12, img: i12, title: 'Wine & Spirits', desc: 'Rare vintages and spirits for the sophisticated collector.' },
];

export default function InstagramSection() {
  const scrollRef = useRef(null);
  const wrapperRef = useRef(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [popupPos, setPopupPos] = useState({ left: 0, top: 0 });

  // Centering logic for the popup
  const handleMouseEnter = (e, item) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parentRect = wrapperRef.current.getBoundingClientRect();
    
    setPopupPos({
      left: (rect.left - parentRect.left) + (rect.width / 2),
      top: (rect.top - parentRect.top) + (rect.height / 2)
    });
    setHoveredItem(item);
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth / 2;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section style={styles.container}>
      <h2 style={styles.header}>
        Follow <a href="#" style={styles.link}>@heritageauctions</a> on Instagram
      </h2>

      <div style={styles.carouselWrapper} ref={wrapperRef}>
        {/* Navigation Buttons */}
        <button onClick={() => scroll('left')} style={{ ...styles.navBtn, left: '-25px' }}>
          <span style={styles.arrowLeft}></span>
        </button>

        <div style={styles.scrollContainer} ref={scrollRef}>
          {instaData.map((item) => (
            <div 
              key={item.id} 
              style={styles.card}
              onMouseEnter={(e) => handleMouseEnter(e, item)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <img src={item.img} alt={item.title} style={styles.image} />
            </div>
          ))}
        </div>

        <button onClick={() => scroll('right')} style={{ ...styles.navBtn, right: '-25px' }}>
          <span style={styles.arrowRight}></span>
        </button>

        {/* Enlarged Popup */}
        <AnimatePresence>
          {hoveredItem && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.8, x: '-50%', y: '-50%' }}
              style={{
                ...styles.popupCard, 
                left: `${popupPos.left}px`, 
                top: `${popupPos.top}px` 
              }}
            >
              <img src={hoveredItem.img} style={styles.popupImage} alt="Enlarged" />
              <div style={styles.popupContent}>
                <p style={styles.popupDesc}>{hoveredItem.desc}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

const styles = {
  container: { 
    maxWidth: '1440px', 
    margin: '0 auto', 
    padding: '60px 30px', 
    backgroundColor: '#fff', 
    position: 'relative' 
  },
  header: { 
    fontSize: '24px', 
    fontWeight: '400', 
    marginBottom: '40px', 
    color: '#333' 
  },
  link: { 
    color: '#333', 
    textDecoration: 'underline' 
  },
  carouselWrapper: { 
    position: 'relative', 
    display: 'flex', 
    alignItems: 'center', // Fixes vertical alignment with buttons
    justifyContent: 'center' 
  },
  scrollContainer: { 
    display: 'flex', 
    overflowX: 'hidden', 
    gap: '120px', // Matches the airy spacing
    padding: '20px 0', 
    scrollBehavior: 'smooth' 
  },
  card: { 
    width: '180px', 
    height: '180px', 
    flexShrink: 0, 
    cursor: 'pointer' 
  },
  image: { 
    width: '100%', 
    height: '100%', 
    objectFit: 'cover' 
  },
  popupCard: {
    position: 'absolute',
    width: '450px',
    backgroundColor: '#fff',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
    zIndex: 9999,
    pointerEvents: 'none',
    borderRadius: '2px',
    overflow: 'hidden',
  },
  popupImage: { 
    width: '100%', 
    height: 'auto', 
    display: 'block' 
  },
  popupContent: { 
    padding: '20px', 
    backgroundColor: '#fff' 
  },
  popupDesc: { 
    fontSize: '14px', 
    lineHeight: '1.5', 
    color: '#333', 
    margin: 0 
  },
  navBtn: { 
    position: 'absolute', 
    zIndex: 10, 
    width: '45px', 
    height: '45px', 
    borderRadius: '50%', 
    backgroundColor: '#fff', 
    border: '1px solid #ddd', 
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
    cursor: 'pointer', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  arrowLeft: { 
    width: '12px', 
    height: '12px', 
    borderLeft: '2.5px solid #333', 
    borderTop: '2.5px solid #333', 
    transform: 'rotate(-45deg)', 
    marginLeft: '4px' 
  },
  arrowRight: { 
    width: '12px', 
    height: '12px', 
    borderRight: '2.5px solid #333', 
    borderTop: '2.5px solid #333', 
    transform: 'rotate(45deg)', 
    marginRight: '4px' 
  }
};