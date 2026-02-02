import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MobileAccordion = ({ title, links }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={styles.accordionItem}>
      <div style={styles.accordionHeader} onClick={() => setIsOpen(!isOpen)}>
        <span style={styles.accordionTitle}>{title}</span>
        <span style={{
          ...styles.accordionChevron,
          transform: isOpen ? 'rotate(-135deg)' : 'rotate(45deg)',
          marginTop: isOpen ? '4px' : '-4px'
        }}></span>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.ul 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: 'auto', opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }} 
            style={styles.mobileLinkList}
          >
            {links.map((link, i) => (
              <li key={i} style={styles.mobileLinkItem}>{link}</li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function Footer() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sections = [
    { title: 'HERITAGE OFFICES', links: ['Amsterdam', 'Beverly Hills', 'Brussels', 'Chicago', 'Dallas', 'Europe', 'Geneva', 'Hong Kong', 'London', 'Munich', 'New York City', 'Palm Beach', 'Paris', 'Tokyo'] },
    { title: 'COMPANY INFO', links: ['About Us', 'Careers', 'Apprenticeship Program', 'Plan a Visit to Heritage', 'Media/Public Relations', 'Paid Appraisals', 'Trusts and Estates', 'Expert Witness Services', 'Charity Services', 'Texas Auctioneer License Notice'] },
    { title: 'HELP', links: ['Contact Us', 'About Consigning', 'Meet our Experts', 'Feedback or Report a Problem', 'Order our Auction Catalogs', 'Bidding Tutorial', 'Website Tips', 'Privacy Policy', 'Cookie Notice', 'Website Use Agreement', 'Terms and Conditions of Auction', 'SMS Terms & Conditions', 'Accessibility Options', 'Sitemap'] }
  ];

  return (
    <footer style={{
      ...styles.footerContainer,
      padding: isMobile ? '0' : '60px 30px 40px 30px' // Desktop padding from Code 1
    }}>
      <div style={{
        ...styles.footerContent,
        flexDirection: isMobile ? 'column' : 'row',
        gap: isMobile ? '0' : '60px' // Desktop gap from Code 1
      }}>
        
        {/* HEADQUARTERS BLOCK */}
        <div style={{
          ...styles.headquartersColumn,
          padding: isMobile ? '0px 20px 30px 20px' : '0',
          flex: isMobile ? 'none' : '1.2'
        }}>
          {!isMobile && <div style={styles.hqImagePlaceholder} />}
          
          <div style={styles.addressSection}>
            <div style={{
              ...styles.addressBlock,
              borderTop: isMobile ? '4px solid #eee' : 'none', // Mobile divider from Code 2
              paddingTop: isMobile ? '25px' : '0'
            }}>
              <p style={styles.boldLabel}>Mailing Address:</p>
              <p>PO Box 619999</p>
              <p>Dallas, TX 75261-6199</p>
            </div>
            
            <div style={styles.addressBlock}>
              <p style={styles.boldLabel}>
                {isMobile && <span style={styles.mapIcon}>📍 </span>}
                Street Address:
              </p>
              <p style={styles.linkBlue}>2801 W. Airport Freeway</p>
              <p>Dallas, Texas 75261-4127</p>
              <p style={styles.subText}>(Northwest corner of W. Airport Freeway [HWY-183] & Valley View Lane)</p>
            </div>
          </div>

          <div style={styles.contactBlock}>
            <p>877-HERITAGE (437-4824)</p>
            <p>(214) 528-3500</p>
            <p>Fax: (214) 409-1425</p>
          </div>
        </div>

        {/* LINKS SECTION */}
        {isMobile ? (
          <div style={styles.mobileAccordionWrapper}>
            {sections.map((section, index) => (
              <MobileAccordion key={index} title={section.title} links={section.links} />
            ))}
          </div>
        ) : (
          sections.map((section, index) => (
            <div key={index} style={styles.linkColumn}>
              <h4 style={styles.columnTitle}>{section.title}</h4>
              <ul style={styles.linkList}>
                {section.links.map((link, i) => <li key={i} style={styles.linkItem}>{link}</li>)}
              </ul>
            </div>
          ))
        )}
      </div>

      <div style={styles.bottomBar}>
        <div style={{
          ...styles.socialContainer, 
          flexDirection: isMobile ? 'column' : 'row', 
          gap: isMobile ? '30px' : '0'
        }}>
          <div style={styles.socialIcons}>
            {['f', 'X', 'ig', 'in', 'yt'].map((icon) => (
              <div key={icon} style={styles.socialCircle}>{icon}</div>
            ))}
          </div>
          <div style={styles.legalBlock}>
            <p style={styles.copyright}>© 2026 Heritage Auctions | All Rights Reserved</p>
            {isMobile && (
              <div style={styles.mobileBadges}>
                <div style={styles.appBadge}>App Store</div>
                <div style={styles.appBadge}>Google Play</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footerContainer: { width: '100%', backgroundColor: '#fff', boxSizing: 'border-box' },
  footerContent: { maxWidth: '1440px', margin: '0 auto', display: 'flex' },
  headquartersColumn: { display: 'flex', flexDirection: 'column' },
  hqImagePlaceholder: { width: '100%', height: '160px', backgroundColor: '#e5e5e5', marginBottom: '25px' },
  addressSection: { display: 'flex', flexDirection: 'column', gap: '20px' },
  addressBlock: { fontSize: '13px', lineHeight: '1.8', color: '#666' },
  boldLabel: { fontWeight: '700', color: '#333', margin: 0 },
  linkBlue: { color: '#0152be', textDecoration: 'none' },
  subText: { fontSize: '12px', color: '#999', marginTop: '4px' },
  contactBlock: { fontSize: '13px', color: '#333', lineHeight: '2', marginTop: '20px' },
  linkColumn: { flex: '1' },
  columnTitle: { fontSize: '15px', fontWeight: '700', marginBottom: '25px', color: '#333' },
  linkList: { listStyle: 'none', padding: 0 },
  linkItem: { fontSize: '13px', color: '#666', marginBottom: '12px', cursor: 'pointer' },
  mobileAccordionWrapper: { backgroundColor: '#f2f2f2', borderTop: '1px solid #eee' },
  accordionItem: { backgroundColor: '#fff', borderBottom: '1px solid #eee' },
  accordionHeader: { padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  accordionTitle: { fontSize: '15px', color: '#333' },
  accordionChevron: { width: '8px', height: '8px', borderRight: '1.5px solid #666', borderBottom: '1.5px solid #666', transform: 'rotate(45deg)' },
  mobileLinkList: { listStyle: 'none', padding: '0 20px 15px 20px', margin: 0 },
  mobileLinkItem: { padding: '10px 0', fontSize: '14px', color: '#666' },
  bottomBar: { borderTop: '1px solid #eee', padding: '40px 20px', maxWidth: '1440px', margin: '0 auto' },
  socialContainer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  socialIcons: { display: 'flex', gap: '15px' },
  socialCircle: { width: '35px', height: '35px', backgroundColor: '#333', color: '#fff', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  legalBlock: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' },
  copyright: { fontSize: '13px', color: '#999' },
  mobileBadges: { display: 'flex', gap: '10px' },
  appBadge: { backgroundColor: '#000', color: '#fff', padding: '8px 15px', borderRadius: '4px', fontSize: '12px' },
  mapIcon: { color: '#ea4335' }
};