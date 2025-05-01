'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../supabaseClient';
import { Star, ExternalLink } from 'lucide-react';

const ProductDetailPage = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  const guid = router.query?.guid; // Safely access the `guid` from `router.query`

  useEffect(() => {
    if (guid) {
      const fetchProductDetails = async () => {
        const { data, error } = await supabase
          .from('deals_web')
          .select('*')
          .eq('GUID', guid)
          .single(); // Fetch the product by GUID
        
        if (error) {
          console.error('Error fetching product details:', error.message);
        } else {
          setProduct(data);
        }
        
        setLoading(false);
      };

      fetchProductDetails();
    }
  }, [guid]); // Re-run when `guid` changes

  if (loading) return <div>Loading...</div>;

  if (!product) return <div>Product not found</div>;

  return (
    <div className="product-detail-page">
      <div className="product-image">
        <img src={product.productImage} alt={product.productTitle} />
      </div>
      <h2 className="product-title">{product.productTitle}</h2>
      <p className="product-description">{product.description || 'No description available'}</p>
      <div className="product-price">
        <span className="price">${product.productPrice}</span>
        <span className="discount">{product.discountPercentage}% off</span>
      </div>
      <div className="product-rating">
        <Star className="w-5 h-5 text-yellow-400" />
        <span>{product.rating || 'No rating available'}</span>
      </div>
      <a href={product.productUrl} target="_blank" rel="noopener noreferrer" className="view-on-amazon">
        View on Amazon
        <ExternalLink className="w-4 h-4 inline-block ml-2" />
      </a>
    </div>
  );
};

export default ProductDetailPage;
