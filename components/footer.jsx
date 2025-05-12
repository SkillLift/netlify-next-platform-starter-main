import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">About Us</h3>
              <p className="text-sm">
                We curate the best deals from Amazon to help you make informed purchasing decisions.
              </p>
            </div>
            
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/categories" className="hover:text-white transition-colors">Categories</Link></li>
                {/* <li><Link href="/deals" className="hover:text-white transition-colors">Deals</Link></li> */}
                <li><Link href="/browse" className="hover:text-white transition-colors">Browse All</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/categories/electronics" className="hover:text-white transition-colors">Electronics</Link></li>
                <li><Link href="/categories/home-kitchen" className="hover:text-white transition-colors">Home & Kitchen</Link></li>
                <li><Link href="/categories/fashion" className="hover:text-white transition-colors">Fashion</Link></li>
                <li><Link href="/categories/books" className="hover:text-white transition-colors">Books</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">Policies</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/terms-and-conditions" className="hover:text-white transition-colors"> Terms & Conditions</Link></li>
                <li><Link href="/disclaimer" className="hover:text-white transition-colors"> Disclaimer</Link></li>
                <li><Link href="/cookie-policy-uk" className="hover:text-white transition-colors"> Cookie Policy (UK)</Link></li>
                <li><Link href="/privacy-statement-uk-2" className="hover:text-white transition-colors"> Privacy Statement (UK)</Link></li>
                <li><Link href="/faqs" className="hover:text-white transition-colors"> FAQs</Link></li>

              </ul>
            </div>
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">Connect</h3>
              <div className="flex space-x-4">
                <a href="https://www.facebook.com/groups/huge.bargains.uk.latest.discount.codes.deals" className="hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                {/* <a href="#" className="hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a> */}
                <a href="https://www.instagram.com/huge.bargains.uk/" className="hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                {/* <a href="#" className="hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </a> */}
              </div>
              <p className="mt-4 text-sm">
                Subscribe to our newsletter for the latest deals and updates.
              </p>
              <div className="mt-2 flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-l-lg text-gray-900 focus:outline-none"
                />
                <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-800 text-sm text-center">
            <p>© {new Date().getFullYear()} Huge Bargains UK. All rights reserved.</p>
            <p className="mt-2">
              As an Amazon Associate, we earn from qualifying purchases.
            </p>
          </div>
        </div>
      </footer>
    );
};
