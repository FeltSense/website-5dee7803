import Link from 'next/link'

export default function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 py-20 sm:py-28">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Transform Your Skin,{' '}
              <span className="bg-gradient-to-r from-white to-green-200 bg-clip-text text-transparent">
                Transform Your Life
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-white/90 sm:text-xl">
              Join thousands who've discovered the perfect balance of luxury and sustainability. 
              Start your personalized skincare journey today and see visible results in just 30 days.
            </p>
          </div>
          
          <div className="flex flex-col items-center space-y-4">
            <Link 
              href="#pricing"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-12 py-4 text-lg font-semibold text-primary-600 shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-white/50 sm:px-16 sm:py-5 sm:text-xl"
            >
              <span className="relative z-10">Start Your Skincare Journey</span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-50 to-amber-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            </Link>
            
            <p className="text-sm text-white/80">
              ✨ 30-day money-back guarantee • Free shipping on orders over $50
            </p>
          </div>
        </div>
      </div>
      
      <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
      <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full bg-secondary-400/20 blur-3xl"></div>
    </section>
  )
}