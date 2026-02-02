import React from 'react';

// Importing assets c1 through c8
import c1 from '../assets/c1.png';
import c2 from '../assets/c2.png';
import c3 from '../assets/c3.png';
import c4 from '../assets/c4.png';
import c5 from '../assets/c5.png';
import c6 from '../assets/c6.png';
import c7 from '../assets/c7.png';
import c8 from '../assets/c8.png';

const images = [c1, c2, c3, c4, c5, c6, c7, c8];


export default function AuctionCardPlaceholder({ index = 0 }) {
  // Selects the image based on the card's position in the grid.
  // This creates a static mapping, not a cycling animation.
  const auctionImg = images[index % images.length];

  return (
    <div style={styles.cardContainer}>
      {/* HEADER ROW: Matches layout in screenshot */}
      <div style={styles.cardHeader}>
        <div style={styles.headerLeft}>
          <h4 style={styles.auctionTitle}>Placeholder #{index + 1} Auction Name</h4>
        </div>
        {/* Right side with vertical separator */}
        <div style={styles.headerRight}>
          <p style={styles.dateText}>Feb 28 · 10:00 PM - Mar 01</p>
          <p style={styles.bidText}>Total Bids: $16,356,762</p>
        </div>
      </div>

      {/* MAIN IMAGE AREA: Black background with contained image */}
      <div style={styles.imageWrapper}>
        <img src={auctionImg} alt="Auction Item" style={styles.mainImage} />
      </div>
    </div>
  );
}

const styles = {
  cardContainer: {
    backgroundColor: '#fff',
    border: '1px solid #ddd', // Thin light gray border
    borderRadius: '4px', 
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px 15px',
    borderBottom: '1px solid #eee', // Separator between header and image
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: '1',
    paddingRight: '10px',
  },
  auctionTitle: {
    fontSize: '16px',
    fontWeight: '400', // Regular weight font
    color: '#333',
    margin: 0,
    lineHeight: '1.3',
  },
  headerRight: {
    textAlign: 'right',
    minWidth: '160px',
    borderLeft: '1px solid #eee', // The vertical separator line
    paddingLeft: '15px',
  },
  dateText: {
    fontSize: '12px',
    color: '#666', // Lighter gray for date
    margin: '0 0 3px 0',
  },
  bidText: {
    fontSize: '12px',
    color: '#333', // Darker color for bid amount
    fontWeight: '500',
    margin: 0,
  },
  imageWrapper: {
    backgroundColor: '#000', // Solid black background
    height: '260px', // Fixed height for consistency in the grid
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  mainImage: {
    maxHeight: '100%',
    maxWidth: '100%',
    objectFit: 'contain', // Ensures the entire image is visible without cropping
  }
};