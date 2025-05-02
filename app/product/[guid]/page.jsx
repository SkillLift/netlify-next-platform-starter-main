// app/product/[guid]/page.jsx
import { supabase } from '../../../supabaseClient';
import { notFound } from 'next/navigation';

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
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{product.productTitle}</h1>
      <img
        src={product.productImage}
        alt={product.productTitle}
        className="w-full h-auto object-contain max-h-64 mb-4"
      />
      <div className="text-xl font-semibold text-gray-900">£{product.productPrice}</div>
      <div className="text-sm text-green-600">{product.discountPercentage}% OFF</div>
      <a href={product.productUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Buy Now
      </a>
    </div>
  );
}
