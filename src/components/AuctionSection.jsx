import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
import AuctionCardPlaceholder from './AuctionCardPlaceholder';

export default function AuctionSection() {
  const [activeTab, setActiveTab] = useState('open');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState('Sort By');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sortOptions = ["Featured First", "Auctions Ending Earliest"];

  return (
    <div style={styles.outerWrapper}>
      <div style={{
        ...styles.innerContainer,
        padding: isMobile ? '0 15px' : '0 30px'
      }}>
        <div style={{
          ...styles.headerRow,
          // Optional: Hide header border on mobile for a cleaner look
          borderBottom: isMobile ? 'none' : '1px solid #eee' 
        }}>
          
          <div style={{
            ...styles.tabsContainer,
            gap: isMobile ? '20px' : '75px'
          }}>
            <div onClick={() => setActiveTab('open')} style={styles.tabWrapper}>
              <span style={{...styles.tabText, fontSize: isMobile ? '15px' : '18px'}}>Open Auctions</span>
              {activeTab === 'open' && (
                <motion.div layoutId="underline" style={styles.slidingUnderline} transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
              )}
            </div>

            <div onClick={() => setActiveTab('closed')} style={styles.tabWrapper}>
              <span style={{...styles.tabText, fontSize: isMobile ? '15px' : '18px'}}>Closed Auctions</span>
              {activeTab === 'closed' && (
                <motion.div layoutId="underline" style={styles.slidingUnderline} transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
              )}
            </div>
          </div>

          <div style={styles.utilities}>
            <div 
              style={styles.sortWrapper}
              onClick={() => setIsSortOpen(!isSortOpen)}
            >
              <span style={{...styles.sortLabel, fontSize: isMobile ? '14px' : '17px'}}>{selectedSort}</span>
              <span style={{
                ...styles.chevronDown,
                transform: isSortOpen ? 'rotate(-135deg)' : 'rotate(45deg)',
                marginTop: isSortOpen ? '5px' : '-8px'
              }}></span>

              <AnimatePresence>
                {isSortOpen && (
                  <motion.ul initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} style={styles.sortDropdown}>
                    {sortOptions.map((option, idx) => (
                      <li key={idx} style={styles.sortOption} onClick={() => { setSelectedSort(option); setIsSortOpen(false); }}>{option}</li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'open' ? (
            <motion.div key="open-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div style={{
                ...styles.grid,
                gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                gap: '20px'
              }}>
                {[...Array(isMobile ? 4 : 8)].map((_, i) => (
                  <AuctionCardPlaceholder key={i} index={i}/>
                ))}
              </div>
              <div style={styles.footer}>
                <button style={{...styles.viewAllBtn, fontSize: isMobile ? '16px' : '18px'}}>View All Auctions</button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="closed-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={styles.emptyState}>
              <p>No closed auctions available.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const styles = {
  outerWrapper: { width: '100%', backgroundColor: '#fff', paddingTop: '10px', boxSizing: 'border-box' },
  innerContainer: { maxWidth: '1440px', margin: '0 auto' },
  headerRow: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'flex-end', 
    marginBottom: '30px' 
  },
  tabsContainer: { display: 'flex', alignItems: 'center' },
  tabWrapper: { padding: '10px 5px 15px 5px', cursor: 'pointer', position: 'relative' },
  slidingUnderline: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', backgroundColor: '#000', zIndex: 1 },
  tabText: { color: '#000', fontWeight: '700' },
  utilities: { display: 'flex', alignItems: 'center', paddingBottom: '15px' },
  sortWrapper: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', position: 'relative' },
  sortLabel: { color: '#333', fontWeight: '400' },
  chevronDown: { width: '8px', height: '8px', borderRight: '1.5px solid #333', borderBottom: '1.5px solid #333', transform: 'rotate(45deg)' },
  sortDropdown: { position: 'absolute', top: '100%', right: 0, backgroundColor: '#f9f9f9', listStyle: 'none', padding: '8px 0', minWidth: '180px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 100, borderRadius: '4px' },
  sortOption: { padding: '10px 15px', fontSize: '14px', color: '#333' },
  grid: { display: 'grid', marginTop: '20px' },
  footer: { display: 'flex', justifyContent: 'center', marginTop: '30px' },
  viewAllBtn: { backgroundColor: '#fff', border: '1.5px solid #0152be', color: '#0152be', padding: '10px 25px', borderRadius: '4px', cursor: 'pointer' },
  emptyState: { padding: '40px 0', textAlign: 'center', color: '#999' }
};