import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import PropTypes from 'prop-types';

export default function ProductCard({ product }) {
  const {
    productTitle,
    productImage,
    productPrice,
    discountPercentage,
    productUrl
  } = product;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img
          src={productImage}
          alt={productTitle}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md">
          <Star className="w-5 h-5 text-blue-600" />
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{productTitle}</h3>
        <p className="text-gray-600 text-sm mb-4">Limited-time deal</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span className="ml-1 text-gray-600">{discountPercentage}% off</span>
          </div>
          <span className="text-2xl font-bold text-gray-900">${productPrice}</span>
        </div>

        <a
          href={productUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-block bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center"
        >
          View on Amazon
          <ExternalLink className="w-4 h-4 inline-block ml-2" />
        </a>
      </div>
    </div>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    productTitle: PropTypes.string,
    productImage: PropTypes.string,
    productPrice: PropTypes.number,
    discountPercentage: PropTypes.number,
    productUrl: PropTypes.string,
  }).isRequired,
};
