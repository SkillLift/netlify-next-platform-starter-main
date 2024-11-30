// Add the "use client" directive to mark this as a client component
'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import '../../styles/styles.css';

// Fetch the latest 50 deals from Supabase
const fetchFeaturedDeals = async () => {
  const { data, error } = await supabase
    .from('deals_next')
    .select('id, productTitle, originalPrice, productPrice, discountPercentage, productImage, productUrl, GUID')
    .order('addedDateTime', { ascending: false }) // Sorting by addedDateTime
    .limit(50); // Limiting to 50 deals

  if (error) {
    console.error('Error fetching featured deals:', error.message);
    return [];
  }
  return data;
};

const FeaturedPage = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDeals = async () => {
      const featuredDeals = await fetchFeaturedDeals();
      setDeals(featuredDeals);
      setLoading(false);
    };

    loadDeals();
  }, []);

  if (loading) {
    return <p>Loading featured deals...</p>;
  }

  return (
    <div className="homepage">
      <h1>Featured Deals</h1>
      <ul className="deal-list">
        {deals.map((deal) => (
          <a key={deal.id} href={`/deals/${deal.GUID}`} className="deal-item-container">
            <div className="deal-item">
              {deal.productImage && <img src={deal.productImage} alt={deal.productTitle} />}
              <p className="deal-title">{deal.productTitle}</p>
              <div className="deal-prices">
                <span className="original-price">£{deal.originalPrice}</span>
                <span className="discounted-price">£{deal.productPrice}</span>
              </div>
            </div>
          </a>
        ))}
      </ul>
    </div>
  );
};

export default FeaturedPage;
