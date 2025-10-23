import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary-600">Salaah</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-primary-600 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('features')} className="text-gray-700 hover:text-primary-600 transition-colors">
              Features
            </button>
            <button onClick={() => scrollToSection('community')} className="text-gray-700 hover:text-primary-600 transition-colors">
              Community
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-primary-600 transition-colors">
              Contact
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Join Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <button onClick={() => scrollToSection('about')} className="block text-gray-700 hover:text-primary-600 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('features')} className="block text-gray-700 hover:text-primary-600 transition-colors">
              Features
            </button>
            <button onClick={() => scrollToSection('community')} className="block text-gray-700 hover:text-primary-600 transition-colors">
              Community
            </button>
            <button onClick={() => scrollToSection('contact')} className="block text-gray-700 hover:text-primary-600 transition-colors">
              Contact
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Join Now
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
