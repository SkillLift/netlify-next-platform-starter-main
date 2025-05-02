import { supabase } from '../../../supabaseClient';
import { notFound } from 'next/navigation';
import { ShoppingBag, Star } from 'lucide-react';
import '../../../styles/styles.css';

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

export default async function ProductPage({ params }) {
  const { guid } = await params; // ✅ Await the params as required by Next.js
  const product = await getProduct(guid);

  if (!product) return notFound();

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Product Image */}
        <div className="bg-base-200 p-6 rounded-2xl shadow-md">
          <img
            src={product.productImage}
            alt={product.productTitle}
            className="w-full h-auto max-h-[400px] object-contain rounded-xl transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold text-base-content mb-4">{product.productTitle}</h1>

          <div className="flex items-center gap-4 mb-4">
            <span className="text-3xl font-bold text-primary">£{product.productPrice}</span>
            <span className="badge badge-success text-sm">
              {product.discountPercentage}% OFF
            </span>
          </div>

          {/* <div className="flex items-center gap-1 mb-6 text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
            <span className="text-sm text-gray-500 ml-2">(Highly rated)</span>
          </div> */}

          <p className="text-base-content/80 mb-8 leading-relaxed">
            Get this product now with a limited-time deal. Prices and availability are subject to change.
          </p>

          <a
            href={product.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary text-white text-lg gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            Buy on Amazon
          </a>
        </div>
      </div>

      {/* Additional Information */}
      {/* <div className="mt-16">
        <h2 className="text-2xl font-semibold mb-4 text-base-content">Why you&apos;ll love this product</h2>
        <ul className="list-disc pl-6 text-base-content/80 space-y-2">
          <li>Top-rated by verified buyers</li>
          <li>Curated as part of our best deals</li>
          <li>Shipped directly from Amazon</li>
        </ul>
      </div> */}
    </div>
  );
}
