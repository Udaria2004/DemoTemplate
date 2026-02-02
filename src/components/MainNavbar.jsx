import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import jwolfImg from '../assets/jwolf.jpg'; 

// --- DESKTOP COMPONENTS (RE-INTEGRATED) ---
const DropdownItem = ({ label, hasSubArrow }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <li 
      style={{
        ...styles.dropdownItem,
        backgroundColor: isHovered ? '#e5e5e5' : 'transparent',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span>{label}</span>
      {hasSubArrow && <span style={styles.subChevron}></span>}
    </li>
  );
};

const NavItem = ({ label, hasArrow, dropdownItems, isButton = false }) => {
  const [isHovered, setIsHovered] = useState(false);

  const containerStyle = isButton 
    ? { ...styles.myHeritageBtn, width: '220px' } 
    : styles.navItem;

  return (
    <li 
      style={containerStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={isButton ? styles.btnContentWrapper : styles.contentWrapper}>
        <span style={isButton ? styles.btnText : styles.labelText}>{label}</span>
        {hasArrow && (
          <span style={{
            ...(isButton ? styles.chevronDownWhite : styles.chevronDown),
            transform: isHovered ? 'rotate(-135deg)' : 'rotate(45deg)',
            transition: 'transform 0.2s ease',
            marginTop: isHovered 
              ? (isButton ? '2px' : '2px') 
              : (isButton ? '-10px' : '-10px')
          }}></span>
        )}
        {!isButton && <div style={{ ...styles.animatedBar, width: isHovered ? '100%' : '0%' }} />}
      </div>

      <AnimatePresence>
        {isHovered && dropdownItems && (
          <motion.ul 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            style={{
              ...styles.dropdownMenu,
              right: isButton ? 0 : 'auto',
              left: isButton ? 'auto' : 0,
              minWidth: isButton ? '320px' : '300px'
            }}
          >
            {dropdownItems.map((item, i) => (
              <DropdownItem key={i} label={item.label} hasSubArrow={item.hasSubArrow} />
            ))}
            
            {isButton && (
              <div style={styles.expertFooter}>
                <img src={jwolfImg} alt="Jim Wolf" style={styles.expertAvatar} />
                <div style={styles.expertInfo}>
                  <p style={styles.expertName}>Sell With a Trusted Expert</p>
                  <p style={styles.expertTitle}>Jim Wolf | Director, Watches & Fine Timepieces</p>
                  <p style={styles.expertContact}>JWolf@HA.com | (214) 409-1659</p>
                </div>
              </div>
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

// --- MOBILE COMPONENTS ---
const MobileNavItem = ({ label, items, isOpen, onToggle }) => {
  return (
    <div style={styles.mobileItemWrapper}>
      <div style={styles.mobileLabelRow} onClick={onToggle}>
        <span style={styles.mobileLabelText}>{label}</span>
        {items && (
          <span style={{
            ...styles.mobileChevron,
            transform: isOpen ? 'rotate(-135deg)' : 'rotate(45deg)',
          }}></span>
        )}
      </div>
      <AnimatePresence>
        {isOpen && items && (
          <motion.ul 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={styles.mobileSubList}
          >
            {items.map((sub, i) => (
              <li key={i} style={styles.mobileSubItem}>{sub.label}</li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function MainNavbar({ isOpen, onClose }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [activeMobileIndex, setActiveMobileIndex] = useState(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { label: 'CATEGORIES', hasArrow: true, items: [{label: "Meet Our Experts"}, {label: "View All Categories"}, {label: "Art & Antiques", hasSubArrow: true}] },
    { label: 'AUCTIONS', hasArrow: true, items: [{label: "Auction Calendar"}, {label: "Current Auctions"}] },
    { label: 'BUY NOW', hasArrow: false },
    { label: 'SELL', hasArrow: true, items: [{label: "Inquire About Selling"}, {label: "Value Guides", hasSubArrow: true}] },
    { label: 'SERVICES', hasArrow: true, items: [{label: "Free Appraisal"}, {label: "Charity Services"}] },
    { label: 'RESOURCES', hasArrow: true, items: [{label: "Press Room", hasSubArrow: true}, {label: "Glossary", hasSubArrow: true}] },
  ];

  const myHeritageItems = [
    {label: "MyHeritage® Summary"}, {label: "MyTrackedLots"}, {label: "MyCollection®", hasSubArrow: true},
    {label: "Offers Made to Me"}, {label: "MyBids"}, {label: "MyProfile", hasSubArrow: true}
  ];

  // --- MOBILE VIEW ---
  if (isMobile) {
    return (
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            style={styles.mobileFullScreenOverlay}
          >
            <div style={styles.mobileHeader}>
              <span style={styles.mobileMenuTitle}>MENU</span>
              <button onClick={onClose} style={styles.closeBtn}>✕</button>
            </div>

            <div style={styles.mobileContent}>
              {navItems.map((item, index) => (
                <MobileNavItem 
                  key={index} 
                  label={item.label} 
                  items={item.items} 
                  isOpen={activeMobileIndex === index}
                  onToggle={() => setActiveMobileIndex(activeMobileIndex === index ? null : index)}
                />
              ))}
              <div style={styles.mobileHeritageBtn}>MyHeritage®</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // --- DESKTOP VIEW ---
  return (
    <div style={styles.outerWrapper}>
      <div style={styles.innerContainer}>
        <ul style={styles.navList}>
          {navItems.map((item, index) => (
            <NavItem 
              key={index} 
              label={item.label} 
              hasArrow={item.hasArrow} 
              dropdownItems={item.items} 
            />
          ))}
        </ul>
        <NavItem 
          label="MyHeritage" 
          hasArrow={true} 
          isButton={true} 
          dropdownItems={myHeritageItems} 
        />
      </div>
    </div>
  );
}

const styles = {
  // DESKTOP STYLES
  outerWrapper: { width: '100%', backgroundColor: '#ffffff', borderBottom: '1px solid #e5e5e5', position: 'relative', zIndex: 100 },
  innerContainer: { maxWidth: '1440px', margin: '0 auto', padding: '0px 30px 0 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '42px' },
  navList: { display: 'flex', listStyle: 'none', gap: '50px', margin: 0, padding: 0, alignItems: 'center', height: '100%' },
  navItem: { cursor: 'pointer', height: '100%', display: 'flex', alignItems: 'center', position: 'relative' },
  contentWrapper: { position: 'relative', display: 'flex', alignItems: 'center', gap: '8px', height: '100%' },
  labelText: { fontSize: '16px', fontWeight: '520', color: '#1a1a1a' },
  animatedBar: { position: 'absolute', bottom: '-1px', left: 0, height: '5px', backgroundColor: '#000000', transition: 'width 0.3s' },
  chevronDown: { width: '9px', height: '9px', borderRight: '1.5px solid #555', borderBottom: '1.5px solid #555', transform: 'rotate(45deg)', display: 'inline-block' },
  myHeritageBtn: { backgroundColor: '#0152be', color: 'white', height: '100%', cursor: 'pointer', position: 'relative', marginLeft: '-25px', display: 'flex', alignItems: 'center', marginTop: '1px' },
  btnContentWrapper: { width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 12px 0 15px', height: '100%' },
  btnText: { fontSize: '16px', fontWeight: '500' },
  chevronDownWhite: { width: '9px', height: '9px', borderRight: '2px solid white', borderBottom: '2px solid white', transform: 'rotate(45deg)', display: 'inline-block' },
  dropdownMenu: { position: 'absolute', top: '100%', backgroundColor: '#f2f2f2', listStyle: 'none', margin: 0, padding: '8px 0', boxShadow: '0 8px 16px rgba(0,0,0,0.1)', zIndex: 999 },
  dropdownItem: { padding: '8px 20px', fontSize: '15px', color: '#333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  subChevron: { width: '5px', height: '5px', borderRight: '1.5px solid #888', borderBottom: '1.5px solid #888', transform: 'rotate(-45deg)' },
  expertFooter: { padding: '12px', borderTop: '1px solid #ddd', backgroundColor: '#fff', display: 'flex', gap: '10px' },
  expertAvatar: { width: '60px', height: '75px', objectFit: 'cover', borderRadius: '2px' },
  expertInfo: { fontSize: '11px', color: '#333', lineHeight: '1.4' },
  expertName: { fontWeight: 'bold', margin: '0 0 2px 0', color: '#0152be', fontSize: '13px' },
  expertTitle: { margin: 0, color: '#444' },
  expertContact: { margin: '2px 0 0 0', color: '#666' },

  // MOBILE STYLES
  mobileFullScreenOverlay: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: '#fff', zIndex: 20000, display: 'flex', flexDirection: 'column', boxSizing: 'border-box' },
  mobileHeader: { padding: '20px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  mobileMenuTitle: { fontSize: '18px', fontWeight: '700', color: '#333' },
  closeBtn: { background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' },
  mobileContent: { flex: 1, overflowY: 'auto', padding: '10px 20px' },
  mobileItemWrapper: { borderBottom: '1px solid #f0f0f0' },
  mobileLabelRow: { padding: '18px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' },
  mobileLabelText: { fontSize: '16px', fontWeight: '600', color: '#1a1a1a' },
  mobileChevron: { width: '8px', height: '8px', borderRight: '2px solid #999', borderBottom: '2px solid #999', transform: 'rotate(45deg)' },
  mobileSubList: { listStyle: 'none', padding: '0 0 15px 15px', margin: 0, overflow: 'hidden' },
  mobileSubItem: { padding: '10px 0', fontSize: '15px', color: '#666' },
  mobileHeritageBtn: { marginTop: '30px', backgroundColor: '#0152be', color: '#fff', textAlign: 'center', padding: '15px', borderRadius: '4px', fontSize: '16px', fontWeight: '700' }
};