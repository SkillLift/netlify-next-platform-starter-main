import { supabase } from '../../../supabaseClient';
import { notFound } from 'next/navigation';
import ProductPageClient from './ProductPageClient';
import '../../../styles/styles.css';

async function getProduct(slug) {
  try {
    // Extract ID from slug for additional validation
    const idFromSlug = slug.split('-').pop();
    
    const { data, error } = await supabase
      .from('deals_web')
      .select('*')
      .eq('slug', slug)
      .eq('id', idFromSlug) // Double-check ID match
      .single();

    if (error || !data) {
      console.error('Product fetch error:', error?.message || 'No data found');
      return null;
    }

    return data;
  } catch (err) {
    console.error('Unexpected error:', err.message);
    return null;
  }
}

export default async function ProductPage({ params }) {
  const { slug } = params;
  
  // Validate slug format
  if (!slug || !/\d+$/.test(slug)) {
    return notFound();
  }

  const product = await getProduct(slug);

  if (!product) return notFound();

  return <ProductPageClient product={product} />;
}