import { supabase } from '../supabaseClient';
import '../styles/styles.css';
import { ShoppingBag, Star, TrendingUp, Heart, Gift, Coffee, Headphones, Watch, Laptop, Camera } from 'lucide-react';
import Link from "next/link"; // Import Link from next/link
import { products } from './products';
import ProductCard from '../components/ProductCard';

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
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-8 tracking-tight">
              Discover Amazing Products
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
              Curated selection of the best products on Amazon, handpicked just for you.
              Get exclusive deals and recommendations.
            </p>
            <div className="flex justify-center gap-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Start Shopping
              </button>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-colors flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                View Trending
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Best Sellers</h3>
              <p className="text-gray-600">Discover top-rated products loved by thousands</p>
            </div>
            <div className="text-center p-6">
              <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Curated Selection</h3>
              <p className="text-gray-600">Hand-picked products just for you</p>
            </div>
            <div className="text-center p-6">
              <Gift className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Special Deals</h3>
              <p className="text-gray-600">Exclusive discounts and offers</p>
            </div>
          </div>
        </div>
      </section>
      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {deals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">
            Start Shopping Today
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers and discover amazing products at great prices.
          </p><Link href="/browse">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center gap-2">
              <Coffee className="w-5 h-5" />
              Browse All Products
            </button>
          </Link>
        </div>
      </section>
    </>
  );
}

// ✅ Enable ISR (Revalidate every 1 hour)
export const revalidate = 3600;
