// Import Supabase client
import { supabase } from '../supabaseClient';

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

// Generate Static Params for ISR
export async function generateStaticParams() {
  const deals = await fetchDeals();

  return deals.map((deal) => ({
    dealId: deal.id.toString(),
  }));
}

// Home Page Component
export default async function HomePage() {
  const deals = await fetchDeals(); // Fetch deals at build time
  const currentDateTime = new Date().toLocaleString(); // Get current server time

  return (
    <div>
      <h1>Deals</h1>
      <p>
        <strong>Current Local Time:</strong> {currentDateTime}
      </p>
      <ul>
        {deals.map((deal) => (
          <li key={deal.id}>
            <p>Title: {deal.productTitle}</p>
            <p>Original Price: {deal.originalPrice}</p>
            <p>Discounted Price: {deal.productPrice}</p>
            <p>Discount: {deal.discountPercentage}%</p>
            {deal.productImage && (
              <img
                src={deal.productImage}
                alt={deal.productTitle}
                style={{ maxWidth: '200px', marginBottom: '10px' }}
              />
            )}
            <p>
              <a
                href={`/deals/${deal.GUID}`}
                style={{ color: '#007bff', textDecoration: 'none' }}
              >
                View Product
              </a>
            </p>
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}
