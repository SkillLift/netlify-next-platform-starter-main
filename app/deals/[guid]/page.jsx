import { supabase } from '../../../supabaseClient';

export default async function ProductPage({ params }) {
  // Await the params to ensure the GUID is resolved
  const { guid } = await params; // Ensure params are awaited to properly extract the GUID

  // Check if guid is undefined and return an error message
  if (!guid) {
    console.error('GUID parameter is missing');
    return (
      <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Error</h1>
        <p>Missing GUID parameter in the URL. Please try again.</p>
      </div>
    );
  }

  // Query the Supabase table for the deal corresponding to the GUID
  const { data: product, error } = await supabase
    .from('deals_next')
    .select('*')
    .eq('GUID', guid) // Ensure the GUID column name matches your Supabase table
    .single(); // Expect a single product for the given GUID

  // Handle potential errors or missing product
  if (error || !product) {
    console.error('Error fetching product:', error?.message || 'Product not found');
    return (
      <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Product Not Found</h1>
        <p>The requested product could not be found. Please check the URL and try again.</p>
      </div>
    );
  }

  // Get the current datetime
  const currentDatetime = new Date().toLocaleString();

  // Render product details in a structured table format
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Product Details</h1>
      
      <table
        style={{
          width: '100%',
          maxWidth: '800px',
          margin: '0 auto',
          borderCollapse: 'collapse',
          border: '1px solid #ddd',
        }}
      >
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
              <a
                href={product.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#007bff', textDecoration: 'none' }}
              >
                View Product
              </a>
            </td>
          </tr>
          <tr>
            <th style={styles.th}>Product Image</th>
            <td style={styles.td}>
              <img
                src={product.productImage}
                alt={product.productTitle}
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </td>
          </tr>
          <tr>
            <th style={styles.th}>Created At</th>
            <td style={styles.td}>{currentDatetime}</td>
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
