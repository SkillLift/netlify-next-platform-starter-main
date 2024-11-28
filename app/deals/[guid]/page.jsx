// Import Supabase client
import { supabase } from '../../../supabaseClient'; // Adjust path as needed

// Fetch deals from Supabase
async function fetchDeals() {
  const { data, error } = await supabase
    .from('deals_next')
    .select(
      'id, productTitle, originalPrice, productPrice, discountPercentage, productImage, productUrl, GUID'
    )
    .order('addedDateTime', { ascending: false });

  if (error) {
    console.log('Error fetching deals:', error.message);
    return [];
  }

  return data;
}

// Fetch product data from Supabase based on GUID
async function fetchProductData(guid) {
  const { data, error } = await supabase
    .from('deals_next')
    .select(
      'id, productTitle, originalPrice, productPrice, discountPercentage, productImage, productUrl, GUID'
    )
    .eq('GUID', guid)
    .single(); // Fetch only a single product by GUID

  if (error) {
    console.log('Error fetching product data:', error.message);
    return null;
  }

  return data;
}

// Generate Static Params for ISR (use GUID for dynamic paths)
export async function generateStaticParams() {
  const deals = await fetchDeals();  // Now fetchDeals is available

  return deals.map((deal) => ({
    guid: deal.GUID, // Use GUID for dynamic paths
  }));
}export default async function ProductPage({ params }) {
  const { guid } = params;
  const product = await fetchProductData(guid);

  if (!product) {
    return (
      <div style={styles.errorContainer}>
        <h1 style={styles.errorTitle}>Product Not Found</h1>
        <p style={styles.errorText}>
          We couldn't find the product you're looking for. Please check the URL or browse other deals.
        </p>
      </div>
    );
  }

  const currentDateTime = new Date().toLocaleString();

  return (
    <div style={styles.pageContainer}>
      <div style={styles.header}>
        <h1 style={styles.pageTitle}>{product.productTitle}</h1>
        <p style={styles.timestamp}>Current Local Time: {currentDateTime}</p>
      </div>

      <div style={styles.productSection}>
        {/* Product Image */}
        <div style={styles.imageContainer}>
          <img
            src={product.productImage}
            alt={product.productTitle}
            style={styles.productImage}
          />
        </div>

        {/* Product Details */}
        <div style={styles.detailsContainer}>
          <h2 style={styles.price}>
            £{product.productPrice.toFixed(2)}{' '}
            <span style={styles.originalPrice}>
              (Original: £{product.originalPrice.toFixed(2)})
            </span>
          </h2>
          <p style={styles.discount}>
            Save {product.discountPercentage}%!
          </p>
          <p style={styles.description}>
            Get this amazing deal before it’s gone. Click the button below to purchase.
          </p>
          <a
            href={product.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.buyButton}
          >
            Buy Now
          </a>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    fontFamily: 'Open Sans, Arial, sans-serif',
    padding: '20px',
    backgroundColor: '#f8f8f8',
    minHeight: '100vh',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  pageTitle: {
    fontSize: '2.5rem',
    color: '#333',
    marginBottom: '10px',
  },
  timestamp: {
    fontSize: '1rem',
    color: '#777',
  },
  productSection: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
  },
  imageContainer: {
    flex: '1 1 50%',
    maxHeight: '500px',
    backgroundColor: '#f4f4f4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
  },
  detailsContainer: {
    flex: '1 1 50%',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  price: {
    fontSize: '2rem',
    color: '#007bff',
    marginBottom: '10px',
  },
  originalPrice: {
    fontSize: '1rem',
    color: '#999',
    textDecoration: 'line-through',
  },
  discount: {
    fontSize: '1.2rem',
    color: '#28a745',
    marginBottom: '20px',
  },
  description: {
    fontSize: '1rem',
    color: '#555',
    marginBottom: '30px',
  },
  buyButton: {
    display: 'inline-block',
    padding: '15px 30px',
    fontSize: '1rem',
    color: '#fff',
    backgroundColor: '#007bff',
    textDecoration: 'none',
    textAlign: 'center',
    borderRadius: '5px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
    transition: 'background-color 0.3s',
  },
  buyButtonHover: {
    backgroundColor: '#0056b3',
  },
  errorContainer: {
    textAlign: 'center',
    padding: '20px',
    marginTop: '50px',
    fontFamily: 'Open Sans, Arial, sans-serif',
    backgroundColor: '#ffe6e6',
    color: '#cc0000',
    borderRadius: '8px',
    maxWidth: '600px',
    margin: '50px auto',
  },
  errorTitle: {
    fontSize: '1.8rem',
    marginBottom: '10px',
  },
  errorText: {
    fontSize: '1rem',
  },
  
};
