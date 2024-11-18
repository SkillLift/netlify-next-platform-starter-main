import { supabase } from '../../../supabaseClient';

// Fetch product data using Supabase and display the static date
export default async function ProductPage({ params }) {
  const { guid } = params; // Extract GUID from the dynamic route params

  if (!guid) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Error</h1>
        <p>Missing GUID parameter in the URL. Please try again.</p>
      </div>
    );
  }

  // Fetch product data from Supabase using the GUID
  const { data: product, error } = await supabase
    .from('deals_next')
    .select('*')
    .eq('GUID', guid)
    .single(); // Ensure we get only one product

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Product Not Found</h1>
        <p>The requested product could not be found. Please check the URL and try again.</p>
      </div>
    );
  }

  // Static Date (calculated once at build time)
  const currentDatetime = new Date().toLocaleString(); // Static Date (calculated at build)

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Product Details</h1>
      <p><strong>Current Local Time:</strong> {currentDatetime}</p> {/* Static Date */}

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
