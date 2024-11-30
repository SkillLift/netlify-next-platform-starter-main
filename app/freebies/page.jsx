'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import '../../styles/styles.css';

// Fetch the top 20-30 deals with the highest discount percentage
const fetchFreebieDeals = async () => {
  const { data, error } = await supabase
    .from('deals_next')
    .select('id, productTitle, originalPrice, productPrice, discountPercentage, productImage, productUrl, GUID')
    .order('discountPercentage', { ascending: false }) // Sorting by discountPercentage (highest first)
    .limit(30); // Limiting to 30 deals (you can adjust this between 20-30 as needed)

  if (error) {
    console.error('Error fetching freebies:', error.message);
    return [];
  }

  return data;
};

const FreebiesPage = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDeals = async () => {
      const freebieDeals = await fetchFreebieDeals();
      setDeals(freebieDeals);
      setLoading(false);
    };

    loadDeals();
  }, []);

  if (loading) {
    return <p>Loading freebies...</p>;
  }

  return (
    <div className="homepage">
      <h1>Freebies</h1>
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

export default FreebiesPage;
