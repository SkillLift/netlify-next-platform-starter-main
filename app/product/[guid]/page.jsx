import { supabase } from '../../../supabaseClient';
import { notFound } from 'next/navigation';
import { ShoppingBag, Star } from 'lucide-react';

export async function generateStaticParams() {
  const { data, error } = await supabase
    .from('deals_web')
    .select('GUID');

  if (error) {
    console.error('Failed to fetch GUIDs:', error.message);
    return [];
  }

  return data.map((item) => ({ guid: item.GUID }));
}

async function getProduct(GUID) {
  const { data, error } = await supabase
    .from('deals_web')
    .select('*')
    .eq('GUID', GUID)
    .single();

  if (error) {
    console.error('Error fetching product:', error.message);
    return null;
  }

  return data;
}

export default async function ProductPage({ params: { guid } }) {
  const product = await getProduct(guid);

  if (!product) return notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Product Image */}
        <div className="bg-gray-100 p-6 rounded-2xl shadow-sm">
          <img
            src={product.productImage}
            alt={product.productTitle}
            className="w-full object-contain max-h-[400px] transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.productTitle}</h1>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-2xl font-semibold text-blue-600">£{product.productPrice}</span>
            <span className="text-sm text-green-600 bg-green-100 px-3 py-1 rounded-full font-medium">
              {product.discountPercentage}% OFF
            </span>
          </div>

          <p className="text-gray-600 mb-8">
            Get this product now with a limited-time deal. Prices and availability are subject to change.
          </p>

          <a
            href={product.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium px-6 py-3 rounded-xl transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            Buy on Amazon
          </a>
        </div>
      </div>

      {/* Additional Info (Optional) */}
      <div className="mt-16">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Why you&apos;ll love this product</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Top-rated by verified buyers</li>
          <li>Curated as part of our best deals</li>
          <li>Shipped directly from Amazon</li>
        </ul>
      </div>
    </div>
  );
}
