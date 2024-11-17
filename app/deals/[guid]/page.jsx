import { supabase } from '../../../supabaseClient';

export default async function ProductPage({ params }) {
  const { guid } = params; // Extract GUID from URL parameters

  // Fetch product details from Supabase
  const { data: product, error } = await supabase
    .from('deals_next')
    .select('*')
    .eq('id', guid) // Assuming 'id' is your GUID column
    .single();

  if (error || !product) {
    console.error('Error fetching product:', error?.message || 'Product not found');
    return (
      <div>
        <h1>Product Not Found</h1>
        <p>We couldn’t find the product you’re looking for.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Product Details</h1>
      <table
        style={{
          width: '100%',
          maxWidth: '600px',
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
            <td style={styles.td}>${product.originalPrice}</td>
          </tr>
          <tr>
            <th style={styles.th}>Discounted Price</th>
            <td style={styles.td}>${product.productPrice}</td>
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
                Buy Now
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
    },
    td: {
      padding: '10px',
      border: '1px solid #ddd',
    },
  };