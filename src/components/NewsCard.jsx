import React from 'react';
import n1 from '../assets/n1.png';

export default function NewsCard({ date, title, type }) {
  // We use a simple check for mobile to switch between side-by-side and stacked
  const isMobile = window.innerWidth < 768;

  return (
    <div style={{
      ...styles.card,
      flexDirection: isMobile ? 'column' : 'row', // Stack on mobile, side-by-side on desktop
      alignItems: isMobile ? 'flex-start' : 'flex-start',
    }}>
      {/* IMAGE SECTION */}
      <div style={{
        ...styles.imageWrapper,
        width: isMobile ? '100%' : '130px', // Full width on mobile to fit the stack
        height: isMobile ? '180px' : '100px',
      }}>
        <img src={n1} alt="News" style={styles.image} />
      </div>

      {/* CONTENT SECTION: Left aligned */}
      <div style={{
        ...styles.content,
        paddingTop: isMobile ? '10px' : '0px', // Space after image on mobile
      }}>
        <div style={styles.metaRow}>
          {type && <span style={styles.typeText}>{type}</span>}
          <span style={styles.date}>{date}</span>
        </div>
        {/* Title matches horizontal level by removing top margins */}
        <div style={styles.titleText}>{title}</div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: 'flex',
    gap: '15px',
    cursor: 'pointer',
    padding: '5px 0',
    width: '100%',
  },
  imageWrapper: {
    flexShrink: 0,
    backgroundColor: '#f5f5f5',
    overflow: 'hidden',
    borderRadius: '2px',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left', // Strict left alignment
    gap: '4px',
  },
  metaRow: {
    display: 'flex',
    gap: '8px',
    alignItems: 'baseline', // Align text to the bottom of the line for consistency
  },
  typeText: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#0152be',
  },
  date: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#0152be',
  },
  titleText: {
    fontSize: '13px',
    lineHeight: '1.4',
    color: '#333',
    fontWeight: '400',
    margin: 0, // Removes extra space to keep baseline level
    maxWidth: '100%',
    // Prevents text from pushing too far on desktop
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  }
};