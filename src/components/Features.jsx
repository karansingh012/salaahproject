import React from 'react'
import { Users, BookOpen, Heart, Sparkles } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Community Growth',
    description: 'Join a vibrant community of like-minded individuals committed to personal and collective growth.',
    color: 'bg-blue-500'
  },
  {
    icon: BookOpen,
    title: 'Educational Programs',
    description: 'Access diverse learning opportunities including workshops, seminars, and mentorship programs.',
    color: 'bg-purple-500'
  },
  {
    icon: Heart,
    title: 'Spiritual Development',
    description: 'Deepen your spiritual practice through guided sessions and community support.',
    color: 'bg-pink-500'
  },
  {
    icon: Sparkles,
    title: 'Personal Excellence',
    description: 'Unlock your potential with resources and guidance tailored to your personal journey.',
    color: 'bg-amber-500'
  }
]

const Features = () => {
  return (
    <section id="features" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What We Offer
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the pillars that make Salaah a transformative community
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className={`${feature.color} w-14 h-14 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Features
