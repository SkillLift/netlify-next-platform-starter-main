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
}

// Product Page Component
export default async function ProductPage({ params }) {
  const { guid } = params; // Get GUID from URL params
  const product = await fetchProductData(guid); // Fetch product data using the GUID

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Product Not Found</h1>
        <p>The requested product could not be found. Please check the URL and try again.</p>
      </div>
    );
  }

  const currentDateTime = new Date().toLocaleString(); // Get current server time

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Product Details</h1>
      <p><strong>Current Local Time:</strong> {currentDateTime}</p> {/* Display static date */}

      <table style={{ width: '100%', maxWidth: '800px', margin: '0 auto', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
        <tbody>
          <tr>
            <th style={styles.th}>Title</th>
            <td style={styles.td}>{product.productTitle}</td>
          </tr>
          <tr>
            <th style={styles.th}>Original Price</th>
            <td style={styles.td}>£{product.originalPrice.toFixed(2)}</td>
          </tr>
          <tr>
            <th style={styles.th}>Discounted Price</th>
            <td style={styles.td}>£{product.productPrice.toFixed(2)}</td>
          </tr>
          <tr>
            <th style={styles.th}>Discount Percentage</th>
            <td style={styles.td}>{product.discountPercentage}%</td>
          </tr>
          <tr>
            <th style={styles.th}>Product URL</th>
            <td style={styles.td}>
              <a href={product.productUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none' }}>
                View Product
              </a>
            </td>
          </tr>
          <tr>
            <th style={styles.th}>Product Image</th>
            <td style={styles.td}>
              <img src={product.productImage} alt={product.productTitle} style={{ maxWidth: '100%', height: 'auto' }} />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  th: {
    textAlign: 'left',
    backgroundColor: '#f8f8f8',
    padding: '10px',
    border: '1px solid #ddd',
    width: '30%',
  },
  td: {
    padding: '10px',
    border: '1px solid #ddd',
  },
};
