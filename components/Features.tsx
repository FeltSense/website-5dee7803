import { Leaf, FlaskConical, Calendar, RefreshCw, Package } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Leaf,
      title: '100% Natural & Sustainable',
      description: 'Pure botanical ingredients sourced ethically from nature, ensuring your skin gets the gentlest yet most effective care.',
      gradient: 'from-secondary-500 to-secondary-600'
    },
    {
      icon: FlaskConical,
      title: 'Clinically Proven Formulations',
      description: 'Every product is backed by rigorous scientific research and dermatologist testing for guaranteed safety and efficacy.',
      gradient: 'from-primary-500 to-primary-600'
    },
    {
      icon: Calendar,
      title: 'Visible Results in 30 Days',
      description: 'Experience noticeable improvements in skin texture, tone, and radiance within just one month of consistent use.',
      gradient: 'from-accent-500 to-accent-600'
    },
    {
      icon: RefreshCw,
      title: 'Customizable Subscription',
      description: 'Personalized skincare routine delivered to your door. Adjust frequency, swap products, or pause anytime.',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: Package,
      title: 'Zero-Waste Packaging',
      description: 'Completely plastic-free, biodegradable packaging that protects your products while protecting our planet.',
      gradient: 'from-teal-500 to-teal-600'
    }
  ]

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose 
            <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent"> Bloom & Wild</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the perfect harmony of nature and science in every product, 
            designed to transform your skincare routine while caring for our planet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-primary-200"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-secondary-50/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.gradient} mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {feature.description}
                </p>
                
                <div className="mt-6 w-12 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-full border border-primary-200">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full border-2 border-white"></div>
              <div className="w-8 h-8 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-full border-2 border-white"></div>
              <div className="w-8 h-8 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full border-2 border-white"></div>
            </div>
            <span className="text-gray-700 font-medium">Trusted by 50,000+ customers worldwide</span>
          </div>
        </div>
      </div>
    </section>
  )
}