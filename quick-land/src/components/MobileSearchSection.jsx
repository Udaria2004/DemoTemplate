import React, { useState, useEffect } from 'react';

export default function MobileSearchSection() {
  // 1. ADDED SAME LOGIC AS NAVBAR: Track mobile state
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 2. RESPONSIVE GATEKEEPER: Only render on mobile
  if (!isMobile) return null;

  return (
    <div style={styles.wrapper}>
      {/* SEARCH ROW: Added top/bottom padding for the button and input */}
      <div style={styles.searchRow}>
        <input 
          type="text" 
          placeholder="Search by Keyword" 
          style={styles.input} 
        />
        <button style={styles.searchBtn}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </div>

      {/* BROWSE LINK: Smaller font and extra padding as requested */}
      <div style={styles.browseWrapper}>
        <div style={styles.browseLink}>
          <span style={styles.browseText}>or Browse</span>
          <span style={styles.chevron}></span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { 
    width: '100%', 
    // INCREASED SECTION PADDING: To give search/browse room
    padding: '25px 15px 15px 15px', 
    backgroundColor: '#fff', 
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 10 
  },
  searchRow: { 
    display: 'flex', 
    width: '100%', 
    height: '44px', // Taller row for better "top and bottom" button padding feel
  },
  input: { 
    flex: 1, 
    padding: '0 15px', 
    border: '1.5px solid #ddd', 
    borderRadius: '4px 0 0 4px', 
    fontSize: '16px', 
    outline: 'none', 
    color: '#333' 
  },
  searchBtn: { 
    backgroundColor: '#0152be', 
    width: '54px', // Slightly wider for a better square look
    border: 'none', 
    borderRadius: '0 4px 4px 0', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    cursor: 'pointer' 
  },
  browseWrapper: { 
    display: 'flex', 
    justifyContent: 'flex-end', 
    // INCREASED SPACE for the "or Browse" button area
    paddingTop: '18px',
    paddingBottom: '5px' 
  },
  browseLink: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: '6px', 
    cursor: 'pointer' 
  },
  browseText: { 
    color: '#666', 
    fontSize: '12.5px', // SMALLER FONT as requested
    fontWeight: '400' 
  },
  chevron: { 
    width: '6px', 
    height: '6px', 
    borderRight: '1.5px solid #666', 
    borderBottom: '1.5px solid #666', 
    transform: 'rotate(45deg)', 
    marginTop: '-3px' 
  }
};