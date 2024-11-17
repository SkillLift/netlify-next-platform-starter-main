import { supabase } from '../supabaseClient';

export const revalidate = 3600; // Revalidate every 60 seconds

// Fetch deals from Supabase
async function fetchDeals() {
  const { data, error } = await supabase
    .from('deals_next')
    .select('id, productTitle, originalPrice, productPrice, discountPercentage, productImage, productUrl, GUID') // Ensure GUID is included
    .order('addedDateTime', { ascending: false });

  if (error) {
    console.log('Error fetching deals:', error.message);
    return [];
  }

  return data;
}

export default async function HomePage() {
  const deals = await fetchDeals();

  const currentDateTime = new Date().toLocaleString(); // Get the current local date and time

  return (
    <div>
      <h1>Deals</h1>
      <p><strong>Current Local Time:</strong> {currentDateTime}</p> {/* Display current date and time */}
      <ul>
        {deals.map((deal) => (
          <li key={deal.id}>
            <p>Title: {deal.productTitle}</p>
            <p>Original Price: {deal.originalPrice}</p>
            <p>Discounted Price: {deal.productPrice}</p>
            <p>Discount: {deal.discountPercentage}%</p>
            <p>
              <a
                href={`/deals/${deal.GUID}`} // Ensure GUID is correctly passed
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
