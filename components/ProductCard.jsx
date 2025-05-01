// components/ProductCard.jsx
import Link from 'next/link';
import { Star, ExternalLink } from 'lucide-react';

export default function ProductCard({ product }) {
  const {
    productTitle,
    productImage,
    productPrice,
    discountPercentage,
    GUID,
  } = product;

  return (
    <div className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 w-full max-w-xs">
      <div className="relative bg-gray-100">
        <img
          src={productImage}
          alt={productTitle}
          className="w-full h-auto object-contain max-h-48 mx-auto"
        />
        <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md">
          <Star className="w-5 h-5 text-blue-600" />
        </div>
      </div>

      <div className="flex flex-col justify-between flex-grow p-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate" title={productTitle}>
            {productTitle}
          </h3>
          <p className="text-gray-600 text-sm mb-3">Limited-time deal</p>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="ml-1 text-gray-600">{discountPercentage}% off</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">£{productPrice}</span>
          </div>
        </div>

        <Link
          href={`/product/${GUID}`}
          className="w-full inline-block bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center mt-auto"
        >
          View Details
          <ExternalLink className="w-4 h-4 inline-block ml-2" />
        </Link>
      </div>
    </div>
  );
}
