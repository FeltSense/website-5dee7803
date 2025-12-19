import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "Bloom & Wild's serum has transformed my skin completely. The science-backed formula delivers exactly what it promises - visible results with ingredients I can trust.",
      name: "Sarah Mitchell",
      role: "Wellness Blogger",
      image: "/images/testimonial-press-mentions-0-1766156434910.jpg",
      rating: 5
    },
    {
      id: 2,
      quote: "Finally found a skincare brand that cares about the planet as much as I do. Their sustainable packaging and natural ingredients make me feel good about my choices.",
      name: "Emily Chen",
      role: "Environmental Advocate",
      image: "/images/testimonial-press-mentions-1-1766156435143.jpg",
      rating: 5
    },
    {
      id: 3,
      quote: "The luxury feel without the guilt. These products are gentle on my sensitive skin and the results speak for themselves. My go-to skincare routine now.",
      name: "Jessica Rodriguez",
      role: "Beauty Editor",
      image: "/images/testimonial-press-mentions-2-1766156435462.jpg",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-pink-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real stories from real people who've experienced the transformative power of our sustainable skincare
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent-500 text-accent-500"
                  />
                ))}
              </div>
              
              <blockquote className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="flex items-center">
                <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4 ring-2 ring-primary-500/20">
                  <Image
                    src={testimonial.image}
                    alt={`${testimonial.name} testimonial`}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-primary-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-white rounded-full px-6 py-3 shadow-md">
            <div className="flex -space-x-2 mr-4">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-white">
                  <Image
                    src={testimonial.image}
                    alt="Customer"
                    fill
                    className="object-cover"
                    sizes="32px"
                  />
                </div>
              ))}
            </div>
            <span className="text-sm font-medium text-gray-700">
              Join 10,000+ happy customers
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}