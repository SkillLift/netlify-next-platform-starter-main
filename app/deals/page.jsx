import { supabase } from '../../supabaseClient';
import '../../styles/styles.css';

// Function to truncate titles to a maximum of 5 words
function truncateTitle(title, wordLimit) {
  if (!title) return ''; // Add null check
  const words = title.split(' ');
  if (words.length <= wordLimit) return title;
  return words.slice(0, wordLimit).join(' ') + '...';
}

// Function to get a random label
function getRandomLabel() {
  const labels = [
    { label: 'New', className: 'label-new' },
    { label: 'Hot!', className: 'label-hot' },
    { label: 'Best choice', className: 'label-best' },
    { label: 'Sale', className: 'label-sale' }
  ];
  return labels[Math.floor(Math.random() * labels.length)];
}

// Fetch deals from Supabase
async function fetchDeals() {
  const { data, error } = await supabase
    .from('deals_next')
    .select(
      'id, productTitle, originalPrice, productPrice, discountPercentage, productImage, productUrl, GUID'
    )
    .order('addedDateTime', { ascending: false });

  if (error) {
    console.error('Error fetching deals:', error.message);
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
    <div className="homepage">
      <h1>Deals</h1>
      <p>
        <strong>Current Local Time:</strong> {currentDateTime}
      </p>
      <ul className="deal-list">
        {deals.map((deal) => {
          const { label, className } = getRandomLabel();
          return (
            <a key={deal.id} href={`/deals/${deal.GUID}`} className="deal-item-container">
              <div className="deal-item">
                {deal.productImage && (
                  <img
                    src={deal.productImage}
                    alt={deal.productTitle}
                  />
                )}
                <p className="deal-title">
                  {truncateTitle(deal.productTitle, 5)}
                </p>
                <div className="deal-prices">
                  <span className="original-price">£{deal.originalPrice}</span>
                  <span className="discounted-price">£{deal.productPrice}</span>
                </div>
                <hr />
              </div>
              <div className={`deal-label ${className}`}>
                {label}
              </div>
            </a>
          );
        })}
      </ul>
    </div>
  );
}
