typescript
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Eye, Heart } from 'lucide-react'

export default function Gallery() {
  const [hoveredImage, setHoveredImage] = useState<number | null>(null)

  const galleryImages = [
    {
      id: 1,
      src: '/gallery/skincare-routine-1.jpg',
      alt: 'Natural skincare routine with botanical ingredients',
      title: 'Botanical Essence Collection',
      category: 'Skincare'
    },
    {
      id: 2,
      src: '/gallery/natural-ingredients-2.jpg',
      alt: 'Organic plant extracts and natural ingredients',
      title: 'Pure Natural Extracts',
      category: 'Ingredients'
    },
    {
      id: 3,
      src: '/gallery/sustainable-packaging-3.jpg',
      alt: 'Eco-friendly sustainable packaging design',
      title: 'Sustainable Packaging',
      category: 'Sustainability'
    },
    {
      id: 4,
      src: '/gallery/glowing-skin-4.jpg',
      alt: 'Radiant glowing skin after skincare treatment',
      title: 'Radiant Results',
      category: 'Results'
    },
    {
      id: 5,
      src: '/gallery/laboratory-5.jpg',
      alt: 'Science laboratory developing natural skincare',
      title: 'Scientific Innovation',
      category: 'Science'
    },
    {
      id: 6,
      src: '/gallery/botanical-garden-6.jpg',
      alt: 'Botanical garden with natural skincare ingredients',
      title: 'Nature\'s Laboratory',
      category: 'Nature'
    },
    {
      id: 7,
      src: '/gallery/skincare-texture-7.jpg',
      alt: 'Luxurious skincare product texture and application',
      title: 'Luxurious Textures',
      category: 'Products'
    },
    {
      id: 8,
      src: '/gallery/eco-beauty-8.jpg',
      alt: 'Eco-conscious beauty routine with natural products',
      title: 'Conscious Beauty',
      category: 'Lifestyle'
    }
  ]

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-slate-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Work
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the beauty of science-backed skincare through our gallery of natural ingredients, 
            sustainable practices, and the radiant results they deliver.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                index % 3 === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
              } ${index === 4 ? 'lg:col-span-2 xl:col-span-2' : ''}`}
              onMouseEnter={() => setHoveredImage(image.id)}
              onMouseLeave={() => setHoveredImage(null)}
            >
              <div className="aspect-square relative">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover transition-all duration-700 ${
                    hoveredImage === image.id ? 'scale-110' : 'scale-100'
                  }`}
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-500 ${
                  hoveredImage === image.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex space-x-4">
                      <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-primary-500 hover:scale-110 transition-all duration-300">
                        <Eye size={20} />
                      </button>
                      <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-secondary-500 hover:scale-110 transition-all duration-300">
                        <Heart size={20} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`absolute bottom-0 left-0 right-0 p-6 text-white transform transition-all duration-500 ${
                  hoveredImage === image.id ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                }`}>
                  <span className="inline-block px-3 py-1 bg-primary-500/80 backdrop-blur-sm rounded-full text-xs font-medium mb-2">
                    {image.category}
                  </span>
                  <h3 className="text-lg font-semibold">{image.title}</h3>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                    hoveredImage === image.id 
                      ? 'bg-white/90 text-gray-900 transform scale-110' 
                      : 'bg-primary-500/80 text-white backdrop-blur-sm'
                  }`}>
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className="group px-8 py-4 bg-gradient-to-r from-primary-500 to-pink-600 text-white font-semibold rounded-xl hover:from-primary-600 hover:to-pink-700 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
            <span className="flex items-center space-x-2">
              <span>View All Products</span>
              <Eye size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}