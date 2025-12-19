typescript
import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-primary-400 mb-4">Bloom & Wild</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Sustainable, science-backed skincare that delivers visible results while caring for your skin and the planet.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-200">
                <Youtube className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Product</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/cleansers" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Cleansers
                </Link>
              </li>
              <li>
                <Link href="/moisturizers" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Moisturizers
                </Link>
              </li>
              <li>
                <Link href="/serums" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Serums
                </Link>
              </li>
              <li>
                <Link href="/sunscreen" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Sunscreen
                </Link>
              </li>
              <li>
                <Link href="/bundles" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Skincare Sets
                </Link>
              </li>
              <li>
                <Link href="/new-arrivals" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="/science" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Our Science
                </Link>
              </li>
              <li>
                <Link href="/ingredients" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Ingredients
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/press" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Press
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/skin-quiz" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Skin Quiz
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Reviews
                </Link>
              </li>
            </ul>
            
            <div className="mt-6 space-y-2">
              <div className="flex items-center text-gray-300 text-sm">
                <Mail className="w-4 h-4 mr-2 text-primary-400" />
                <span>hello@bloomandwild.com</span>
              </div>
              <div className="flex items-center text-gray-300 text-sm">
                <Phone className="w-4 h-4 mr-2 text-primary-400" />
                <span>1-800-BLOOM-WD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-gray-400 text-sm">
                © {currentYear} Bloom & Wild. All rights reserved.
              </p>
              <div className="flex space-x-4">
                <Link href="/privacy" className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Terms of Service
                </Link>
                <Link href="/cookies" className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm">
                  Cookie Policy
                </Link>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <MapPin className="w-4 h-4 text-primary-400" />
              <span>Made with 🌱 in California</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}