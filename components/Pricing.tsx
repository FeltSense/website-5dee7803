'use client'

import { Check, Sparkles, Star } from 'lucide-react'
import Link from 'next/link'

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-gradient-to-br from-rose-50 via-white to-emerald-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Limited Early Access
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Reserve Your Spot
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Be among the first to experience our revolutionary skincare collection. 
            Join our founding members and secure exclusive early access.
          </p>
        </div>

        <div className="relative max-w-md mx-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-3xl blur-xl opacity-20 transform rotate-2"></div>
          <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transform hover:scale-105 transition-all duration-300">
            <div className="absolute top-0 right-0 bg-gradient-to-l from-accent-500 to-accent-400 text-white px-6 py-3 rounded-bl-2xl">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-semibold">Founding Member</span>
              </div>
            </div>

            <div className="p-8 pt-16">
              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-5xl font-bold text-gray-900">$29</span>
                  <span className="text-gray-500 text-lg">one-time</span>
                </div>
                <p className="text-gray-600">Pre-order deposit • Full credit toward first order</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-secondary-100 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-secondary-600" />
                  </div>
                  <span className="text-gray-700">Exclusive 30% discount on all products</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-secondary-100 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-secondary-600" />
                  </div>
                  <span className="text-gray-700">First access to our complete skincare line</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-secondary-100 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-secondary-600" />
                  </div>
                  <span className="text-gray-700">Personalized skincare consultation</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-secondary-100 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-secondary-600" />
                  </div>
                  <span className="text-gray-700">Limited edition welcome kit included</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-secondary-100 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-secondary-600" />
                  </div>
                  <span className="text-gray-700">Lifetime member benefits & early access</span>
                </div>
              </div>

              <Link 
                href="https://buy.stripe.com/prod_TJtceEOGnyYvh1"
                className="block w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-4 px-6 rounded-xl text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Pre-Order for $29
              </Link>

              <div className="text-center mt-6">
                <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-secondary-500 rounded-full animate-pulse"></span>
                  Join 847+ others • Only 153 spots remaining
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm max-w-lg mx-auto">
            Your pre-order secures your founding member status. Launch expected Q2 2024. 
            100% satisfaction guaranteed or full refund.
          </p>
        </div>
      </div>
    </section>
  )
}