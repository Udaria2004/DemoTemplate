import React, { useRef, useState, useEffect } from 'react';
import NewsCard from './NewsCard';

export default function NewsSection() {
  const scrollRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const newsData = [
    { type: 'Events', date: '', title: 'To raise awareness of Heritage Auctions, we attend conventions...', imageIndex: 0 },
    { type: '', date: 'January 19', title: '1804 Class III Draped Bust Dollar Leads Heritage...', imageIndex: 1 },
    { type: '', date: 'December 23', title: "Michael Plummer CMO Dies at 67", imageIndex: 2 },
    { type: '', date: 'December 27', title: 'Heritage Projects Record Sales For 2025 ...', imageIndex: 3 },
    { type: '', date: 'January 26', title: 'NYINC World Coins Push Heritage Signature Auctions...', imageIndex: 4 },
    { type: '', date: 'January 5', title: 'Heritage Auctions Closes 2025 Above $2.15 Billion...', imageIndex: 5 },
    { type: '', date: 'December 22', title: '$3.172 Million Michael Jordan/Kobe Bryant Card...', imageIndex: 6 },
    { type: 'New Appraisals', date: 'March 12-13', title: 'New York Appraisal Event: Free Valuations...', imageIndex: 7 },
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section style={styles.outerWrapper}>
      <div style={{...styles.innerContainer, padding: isMobile ? '0 15px' : '0 30px'}}>
        
        {/* HEADER AREA */}
        <div style={{
          ...styles.header,
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? 'flex-start' : 'center',
          gap: isMobile ? '12px' : '0'
        }}>
          <h2 style={{...styles.title, fontSize: isMobile ? '24px' : '26px'}}>
            Heritage News <span style={styles.count}>(27)</span>
          </h2>
          <div style={{
            ...styles.links,
            flexDirection: isMobile ? 'column' : 'row',
            gap: isMobile ? '8px' : '15px'
          }}>
            <a href="#" style={{...styles.link, textDecoration: isMobile ? 'underline' : 'none'}}>Press Release</a>
            <a href="#" style={{...styles.link, textDecoration: isMobile ? 'underline' : 'none'}}>Intelligent Collector Magazine</a>
          </div>
        </div>

        <div style={styles.carouselWrapper}>
          {!isMobile && (
            <>
              <button onClick={() => scroll('left')} style={{ ...styles.navBtn, left: '-40px' }}>
                <span style={styles.arrowLeft}></span>
              </button>
              <button onClick={() => scroll('right')} style={{ ...styles.navBtn, right: '-40px' }}>
                <span style={styles.arrowRight}></span>
              </button>
            </>
          )}

          {/* SCROLLABLE GRID: Desktop 2-rows, Mobile 1-row scroll */}
          <div style={{
            ...styles.scrollContainer,
            overflowX: isMobile ? 'auto' : 'hidden'
          }} ref={scrollRef}>
            <div style={{
              ...styles.gridContainer,
              gridTemplateColumns: isMobile ? 'repeat(8, 280px)' : 'repeat(4, 330px)',
              width: isMobile ? 'max-content' : '100%',
              gridAutoFlow: isMobile ? 'column' : 'row'
            }}>
              {newsData.map((item, index) => (
                <NewsCard 
                  key={index} 
                  date={item.date} 
                  type={item.type}
                  title={item.title} 
                  imageIndex={item.imageIndex} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  outerWrapper: { 
    width: '100%', 
    backgroundColor: '#fff', 
    paddingTop: '50px', 
    paddingBottom: '25px', 
    /* BORDER REMOVED FOR CLEAN TRANSITION */
    borderTop: 'none' 
  },
  innerContainer: { maxWidth: '1440px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', marginBottom: '25px', borderBottom: '1px solid #eee', paddingBottom: '12px' },
  title: { fontWeight: '400', color: '#333', margin: 0 },
  count: { color: '#ccc', fontSize: '22px', marginLeft: '5px' },
  links: { display: 'flex' },
  link: { fontSize: '13px', color: '#0152be' },
  carouselWrapper: { position: 'relative' },
  scrollContainer: { scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' },
  gridContainer: { display: 'grid', columnGap: '20px', rowGap: '40px' },
  navBtn: { position: 'absolute', top: '50%', transform: 'translateY(-50%)', zIndex: 10, width: '45px', height: '45px', backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '50%', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  arrowLeft: { width: '12px', height: '12px', borderLeft: '2px solid #7c7c7c', borderTop: '2px solid #7c7c7c', transform: 'rotate(-45deg)' },
  arrowRight: { width: '12px', height: '12px', borderRight: '2px solid #7c7c7c', borderTop: '2px solid #7c7c7c', transform: 'rotate(45deg)' }
};