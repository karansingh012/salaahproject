import React from 'react'

const Community = () => {
  const images = [
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=400&fit=crop'
  ]

  return (
    <section id="community" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-primary-600">Community</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See the vibrant community that makes Salaah special
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl aspect-square group"
            >
              <img
                src={image}
                alt={`Community ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Join Our Growing Community</h3>
          <p className="text-xl text-primary-100 mb-6 max-w-2xl mx-auto">
            Be part of something bigger. Connect with individuals who share your values and aspirations.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Become a Member
          </button>
        </div>
      </div>
    </section>
  )
}

export default Community
