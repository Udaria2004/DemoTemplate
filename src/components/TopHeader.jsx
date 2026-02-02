import React, { useState, useEffect } from 'react';
import logoImg from '../assets/Logo.png';

export default function TopHeader({ onOpenMenu }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header style={styles.headerWrapper}>
      <div style={{
        ...styles.innerLockedContainer,
        height: isMobile ? '65px' : '115px', 
        padding: isMobile ? '0 20px' : '0 30px', // Increased mobile side padding
      }}>
        
        {/* LEFT: LOGO */}
        <div style={styles.logoSide}>
          <a href="/" style={styles.logoLink}>
            <img src={logoImg} alt="Logo" style={{
              ...styles.logoImage,
              height: isMobile ? '38px' : '100px',
              // Added margin to push it slightly to the right on mobile
              marginLeft: isMobile ? '5px' : '-75px' 
            }} />
          </a>
        </div>

        {/* RIGHT: ACTIONS */}
        <div style={styles.actionSide}>
          {isMobile && (
            <div style={styles.mobileActionGroup}>
              {/* Sign-In: Now black and smaller */}
              <span style={styles.mobileSignIn}>Sign-In</span>
              
              <div onClick={onOpenMenu} style={styles.hamburgerBtn}>
                <div style={styles.hamLine}></div>
                <div style={styles.hamLine}></div>
                <div style={styles.hamLine}></div>
              </div>
            </div>
          )}

          {!isMobile && (
            <div style={styles.desktopNav}>
              <span style={styles.welcomeText}>Welcome</span>
              <a href="#" style={styles.dLink}>Sign-In</a>
              <span style={styles.sep}>|</span>
              <a href="#" style={styles.dLink}>Register</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

const styles = {
  headerWrapper: {
    width: '100%',
    backgroundColor: '#fff',
    borderBottom: '1px solid #eee',
    boxSizing: 'border-box',
    position: 'relative',
    zIndex: 1000,
  },
  innerLockedContainer: {
    width: '100%', 
    maxWidth: '1440px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxSizing: 'border-box',
  },
  logoSide: { display: 'flex', alignItems: 'center' },
  logoLink: { display: 'flex', textDecoration: 'none' },
  logoImage: { width: 'auto', display: 'block' },
  
  mobileActionGroup: { display: 'flex', alignItems: 'center', gap: '12px' },
  // UPDATED: Black color and smaller font size
  mobileSignIn: { 
    color: '#000', 
    fontSize: '13px', 
    fontWeight: '500', 
    cursor: 'pointer',
    marginRight: '5px' 
  },

  hamburgerBtn: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '4px', 
    cursor: 'pointer', 
    padding: '5px' 
  },
  hamLine: { width: '22px', height: '2px', backgroundColor: '#333' },

  desktopNav: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px' },
  dLink: { color: '#333', textDecoration: 'underline' },
  welcomeText: { color: '#666' },
  sep: { color: '#ccc', margin: '0 5px' }
};