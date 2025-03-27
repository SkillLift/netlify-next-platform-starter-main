import { supabase } from '../supabaseClient';
import '../styles/styles.css';

// Dynamically load mobile stylesheet
if (typeof window !== 'undefined') {
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  if (isMobile) {
    import('../styles/style_ph.css');
  }
}

// Truncate title function
function truncateTitle(title, wordLimit) {
  if (!title) return '';
  const words = title.split(' ');
  return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : title;
}

// Get a random label
function getRandomLabel() {
  const labels = [
    { label: 'New', className: 'label-new' },
    { label: 'Hot!', className: 'label-hot' },
    { label: 'Best choice', className: 'label-best' },
    { label: 'Sale', className: 'label-sale' }
  ];
  return labels[Math.floor(Math.random() * labels.length)];
}

// ✅ Fetch latest 20 deals (no date filter)
async function fetchDeals() {
  const { data, error } = await supabase
    .from('deals_web')
    .select('id, productTitle, originalPrice, productPrice, discountPercentage, productImage, productUrl, GUID, addedDateTime')
    .order('addedDateTime', { ascending: false }) // Latest deals first
    .limit(20); // Fetch only the last 20 deals

  if (error) {
    console.error('Error fetching deals:', error.message);
    return [];
  }

  return data;
}

// ✅ Server Component with ISR
export default async function HomePage() {
  const deals = await fetchDeals(); // Fetch latest 20 deals
  const currentDateTime = new Date().toLocaleString();

  return (
    <div className="homepage">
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
                  <img src={deal.productImage} alt={deal.productTitle} />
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

// ✅ Enable ISR (Revalidate every 1 hour)
export const revalidate = 3600;
