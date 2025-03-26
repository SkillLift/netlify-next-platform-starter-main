"use client";

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '../../../supabaseClient';

async function fetchProductData(guid) {
  const { data, error } = await supabase
    .from('deals_web')
    .select('*')
    .eq('GUID', guid)
    .single();

  if (error) {
    console.error('Error fetching product:', error.message);
    return null;
  }

  return data;
}

export default function ProductPage() {
  const params = useParams();
  const { guid } = params;
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [buildTime] = useState(new Date().toLocaleString()); // Captures the build time once

  useEffect(() => {
    if (guid) {
      setIsLoading(true);
      fetchProductData(guid)
        .then(data => {
          setProduct(data);
          setIsLoading(false);
        })
        .catch(() => setIsLoading(false));
    }
  }, [guid]);

  if (isLoading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Discovering Amazing Deals...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={styles.errorContainer}>
        <div style={styles.errorContent}>
          <div style={styles.errorIcon}>😞</div>
          <h1 style={styles.errorTitle}>Deal Disappeared!</h1>
          <p style={styles.errorText}>
            This deal has either expired or flown away. Check out our latest offers!
          </p>
          <button
            style={styles.ctaButton}
            onClick={() => window.location.href = '/'}
          >
            Explore New Deals
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.productCard}>
        {/* Image Section */}
        <div style={styles.imageSection}>
          <div style={styles.discountBadge}>
            {product.discountPercentage}% OFF
          </div>
          <img
            src={product.productImage}
            alt={product.productTitle}
            style={styles.productImage}
          />
        </div>

        {/* Details Section */}
        <div style={styles.detailsSection}>
          <h1 style={styles.productTitle}>{product.productTitle}</h1>

          <div style={styles.priceContainer}>
            <div style={styles.priceWrapper}>
              <span style={styles.currentPrice}>
                £{product.productPrice.toFixed(2)}
              </span>
              <span style={styles.originalPrice}>
                £{product.originalPrice.toFixed(2)}
              </span>
            </div>
            <div style={styles.timerBadge}>
              📅 Current time: {buildTime}
            </div>
          </div>

          <p style={styles.dealDescription}>
            Limited-time offer! Get this exclusive deal before it&apos;s gone forever.
            Don&apos;t miss out on incredible savings!
          </p>

          <a
            href={product.productUrl}
            style={styles.buyButton}
            target="_blank"
            rel="noopener noreferrer"
          >
            🚀 Grab This Deal Now
          </a>

          <div style={styles.guaranteeBadge}>
            🔒 Safe & Secure Checkout | 24/7 Support
          </div>
        </div>
      </div>
    </div>
  );
}


const styles = {
  pageContainer: {
    minHeight: '100vh',
    backgroundColor: '#f5f6fa',
    padding: '2rem',
    fontFamily: "'Inter', sans-serif",
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #3498db',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: '1rem',
  },
  loadingText: {
    color: '#2d3436',
    fontSize: '1.2rem',
    fontWeight: '500',
  },
  errorContainer: {
    display: 'flex',
    minHeight: '100vh',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    backgroundColor: '#ffeef0',
  },
  errorContent: {
    textAlign: 'center',
    maxWidth: '600px',
    padding: '2rem',
    borderRadius: '16px',
    backgroundColor: 'white',
    boxShadow: '0 8px 32px rgba(0,0,0,0.05)',
  },
  errorIcon: {
    fontSize: '4rem',
    marginBottom: '1rem',
  },
  errorTitle: {
    fontSize: '2rem',
    color: '#ff4757',
    marginBottom: '1rem',
  },
  errorText: {
    color: '#57606f',
    fontSize: '1.1rem',
    marginBottom: '2rem',
    lineHeight: '1.6',
  },
  productCard: {
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: 'white',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 12px 24px rgba(0,0,0,0.08)',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2rem',
  },
  imageSection: {
    position: 'relative',
    padding: '2rem',
    backgroundColor: '#f8f9fa',
  },
  discountBadge: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    backgroundColor: '#ff4757',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '0.9rem',
  },
  productImage: {
    width: '100%',
    height: '500px',
    objectFit: 'contain',
    borderRadius: '12px',
  },
  detailsSection: {
    padding: '3rem 2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  productTitle: {
    fontSize: '2rem',
    color: '#2d3436',
    lineHeight: '1.3',
    marginBottom: '1rem',
  },
  priceContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  priceWrapper: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'baseline',
  },
  currentPrice: {
    fontSize: '2.5rem',
    color: '#2ecc71',
    fontWeight: '800',
  },
  originalPrice: {
    fontSize: '1.2rem',
    color: '#a4b0be',
    textDecoration: 'line-through',
  },
  timerBadge: {
    backgroundColor: '#f1f2f6',
    padding: '8px 16px',
    borderRadius: '8px',
    fontWeight: '600',
    color: '#57606f',
  },
  dealDescription: {
    color: '#57606f',
    fontSize: '1.1rem',
    lineHeight: '1.6',
    marginBottom: '1rem',
  },
  buyButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    backgroundColor: '#2ecc71',
    color: 'white',
    padding: '1.2rem 2rem',
    borderRadius: '12px',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: '1.1rem',
    transition: 'transform 0.2s, box-shadow 0.2s',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 12px rgba(46, 204, 113, 0.3)',
    },
  },
  guaranteeBadge: {
    backgroundColor: '#f1f2f6',
    padding: '12px',
    borderRadius: '8px',
    textAlign: 'center',
    color: '#57606f',
    fontWeight: '600',
    marginTop: 'auto',
  },
  ctaButton: {
    backgroundColor: '#2ecc71',
    color: 'white',
    padding: '1rem 2rem',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
    ':hover': {
      opacity: '0.9',
    },
  },
};

// Add this to your global CSS
const globalStyles = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;