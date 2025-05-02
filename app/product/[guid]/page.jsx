import { supabase } from '../../../supabaseClient';
import { notFound } from 'next/navigation';
import ProductPageClient from './ProductPageClient';
import '../../../styles/styles.css';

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
  const { guid } = params;
  const product = await getProduct(guid);

  if (!product) return notFound();

  return <ProductPageClient product={product} />;
}
