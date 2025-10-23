import React from 'react'

const About = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 md:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-primary-200 rounded-2xl transform rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop"
                alt="Community gathering"
                className="relative rounded-2xl shadow-xl w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-primary-600">Salaah</span>
            </h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Salaah is more than just a community—it's a movement towards collective growth and spiritual enlightenment. We bring together individuals who are committed to personal development and making a positive impact in the world.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Through regular gatherings, educational programs, and community initiatives, we create spaces where people can learn, grow, and support each other on their journey towards becoming their best selves.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
                <div className="text-sm text-gray-600">Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">100+</div>
                <div className="text-sm text-gray-600">Events</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">10+</div>
                <div className="text-sm text-gray-600">Programs</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
