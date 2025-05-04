'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ShoppingBag, Clipboard } from 'lucide-react';  // Import Clipboard icon
import dayjs from 'dayjs';  // To format the date
import '../../../styles/styles.css';

export default function ProductPageClient({ product }) {
  const searchParams = useSearchParams();
  const shouldRedirect = searchParams.get('redirect') === 'true';

  const [countdown, setCountdown] = useState(5);
  const [copied, setCopied] = useState(false);  // State to track if coupon was copied

  useEffect(() => {
    if (!shouldRedirect) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          window.location.href = product.productUrl;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [shouldRedirect, product.productUrl]);

  // Function to handle copying the coupon code
  const handleCopyCoupon = () => {
    if (product.productCoupon) {
      navigator.clipboard.writeText(product.productCoupon).then(() => {
        setCopied(true);  // Set copied state to true when successful
        setTimeout(() => setCopied(false), 2000);  // Reset copied state after 2 seconds
      }).catch(() => {
        alert('Failed to copy the coupon. Please try again.');
      });
    }
  };

  return (
    <div className="relative max-w-5xl mx-auto px-4 py-12">
      {shouldRedirect && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-sm text-center">
            <h2 className="text-2xl font-bold mb-4">Redirecting to amazon...</h2>
            <p className="text-gray-700 mb-2">
              We are taking you to amazon in {countdown} second{countdown !== 1 ? 's' : ''}.
            </p>

            <p className="text-sm text-gray-500">{product.productTitle}</p>
          </div>
        </div>
      )}

      {/* Last Update Section */}
      <div className="mb-6 text-gray-600">
        <p className="text-lg font-semibold">Last Update: {dayjs(product.addedDateTime).format('MMMM D, YYYY [at] h:mm A')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div className="bg-gray-100 p-6 rounded-2xl shadow-sm">
          <img
            src={product.productImage}
            alt={product.productTitle}
            className="w-full object-contain max-h-[400px] transition-transform duration-300 hover:scale-105"
          />
        </div>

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

          {/* Copy Coupon Section */}
          {product.productCoupon && (
            <div className="mb-6 flex items-center gap-4">
              <span className="text-sm text-gray-700">Coupon Code: <strong>{product.productCoupon}</strong></span>
              <button
                onClick={handleCopyCoupon}
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
              >
                <Clipboard className="w-4 h-4" />
                {copied ? 'Copied!' : 'Copy Coupon'}
              </button>
            </div>
          )}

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

      
    </div>
  );
}
