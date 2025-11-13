'use client'

import { useState, useEffect } from 'react'
import { Sprout, Zap, Paintbrush, Sparkles, Wind, Trees, Fence, Hammer, Mountain, Layers } from 'lucide-react'
import { ServiceCard } from '@/components/ui/service-card'
import { AnimatedBackground } from '@/components/ui/animated-background'
import './landing.css'

export default function Home() {
  const [zipPlaceholder, setZipPlaceholder] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('Select service')
  const [zipPulse, setZipPulse] = useState(false)

  useEffect(() => {
    const text = 'Enter your ZIP code'
    let charIndex = 0

    const typeEffect = () => {
      if (charIndex <= text.length) {
        setZipPlaceholder(text.substring(0, charIndex))
        setIsTyping(charIndex < text.length)
        charIndex++
        setTimeout(typeEffect, 100)
      } else {
        setIsTyping(false)
      }
    }

    typeEffect()
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isDropdownOpen && !(event.target as Element).closest('.dropdown-container')) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isDropdownOpen])

  const handleServiceSelect = (serviceName: string) => {
    setSelectedService(serviceName)
    setIsDropdownOpen(false)

    // Trigger ZIP animation
    setZipPulse(true)

    // Focus on ZIP input
    setTimeout(() => {
      const zipInput = document.getElementById('zip-input')
      if (zipInput) {
        zipInput.focus()
      }
    }, 100)

    // Remove pulse after animation
    setTimeout(() => setZipPulse(false), 600)
  }

  const services = [
    { name: 'Landscaping', icon: Sprout, featured: true },
    {
      name: 'Plumbing',
      icon: (props: any) => (
        <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="10" y="2" width="4" height="12" rx="1"/>
          <ellipse cx="12" cy="16" rx="6" ry="3"/>
          <path d="M6 16v2c0 2 2.5 4 6 4s6-2 6-4v-2"/>
        </svg>
      ),
      featured: true
    },
    { name: 'Electrical', icon: Zap, featured: false },
    {
      name: 'Remodeling',
      icon: (props: any) => (
        <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12l9-9 9 9"/>
          <path d="M5 10v11h5v-6h4v6h5V10"/>
          <path d="M9 21V15h6v6"/>
        </svg>
      ),
      featured: true
    },
    {
      name: 'Roofing',
      icon: (props: any) => (
        <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12l9-9 9 9" strokeWidth="2.5"/>
          <path d="M5 14v7h14v-7"/>
        </svg>
      ),
      featured: false
    },
    { name: 'Painting', icon: Paintbrush, featured: false },
    { name: 'Cleaning', icon: Sparkles, featured: false },
    { name: 'HVAC', icon: Wind, featured: true },
    {
      name: 'Windows',
      icon: (props: any) => (
        <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <line x1="12" y1="3" x2="12" y2="21"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
        </svg>
      ),
      featured: false
    },
    { name: 'Concrete', icon: Layers, featured: false },
    { name: 'Tree Service', icon: Trees, featured: false },
    { name: 'Fencing', icon: Fence, featured: false },
    { name: 'Handyperson', icon: Hammer, featured: false },
    {
      name: 'Lawn Care',
      icon: (props: any) => (
        <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M5 20 Q 6 15, 7 8"/>
          <path d="M9 20 Q 10 13, 11 6"/>
          <path d="M13 20 Q 14 12, 15 5"/>
          <path d="M17 20 Q 18 14, 19 9"/>
          <line x1="3" y1="20" x2="21" y2="20" strokeWidth="2.5"/>
        </svg>
      ),
      featured: false
    },
    { name: 'Hardscaping', icon: Mountain, featured: false },
    { name: 'Flooring', icon: Layers, featured: false },
  ]

  const chicagoNeighborhoods = [
    'Edison Park', 'Sauganash', 'Norwood Park', 'Beverly', 'Mount Greenwood',
    'Lincoln Park', 'Lakeview', 'Logan Square', 'Wicker Park', 'Bucktown',
    'Lincoln Square', 'Andersonville', 'Hyde Park', 'South Loop', 'West Loop',
    'River North', 'Gold Coast', 'Old Town', 'Roscoe Village', 'North Center'
  ]

  return (
    <div className="min-h-screen bg-white w-full">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#c8d5b9] border-b border-[#a3be8c] px-6 md:px-12 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="/" className="text-xl font-medium text-[#2d5016] tracking-tight cursor-pointer hover:opacity-80 transition-opacity duration-300">
            Renoa
          </a>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#how" className="text-[#2d5016] hover:text-[#1f3a0f] hover:scale-[1.02] transition-all duration-300 ease-out font-semibold text-sm">
              How it works
            </a>
            <a href="#services" className="text-[#2d5016] hover:text-[#1f3a0f] hover:scale-[1.02] transition-all duration-300 ease-out font-semibold text-sm">
              Services
            </a>
            <a href="#about" className="text-[#2d5016] hover:text-[#1f3a0f] hover:scale-[1.02] transition-all duration-300 ease-out font-semibold text-sm">
              About
            </a>
            <button suppressHydrationWarning className="px-5 py-2 border-2 border-[#2d5016] text-[#2d5016] rounded-full hover:bg-[#2d5016] hover:text-white hover:scale-[1.02] hover:shadow-lg transition-all duration-300 ease-out font-medium text-sm">
              For Professionals
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-start justify-center bg-gradient-to-b from-[#ebe8df] via-[#c8d5b9] to-[#a3be8c] pt-24 pb-0 px-6 overflow-hidden">
        <AnimatedBackground />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-[#2d5016] mb-6 leading-tight tracking-tight animate-appear opacity-0">
              Get matched with trusted contractors in seconds
            </h1>
            <p className="text-base md:text-xl text-[#5a6c57] mb-8 font-medium max-w-2xl mx-auto animate-appear opacity-0 delay-200">
              Stop wasting time on quotes - let AI match you instantly with verified professionals without any obligations
            </p>

            {/* Lead Form */}
            <div id="hero-form" className="bg-white/30 backdrop-blur-md rounded-3xl p-3 md:p-4 shadow-2xl mb-6 mx-auto max-w-2xl animate-appear-zoom opacity-0 delay-400">
              <form onSubmit={(e) => { e.preventDefault(); alert('Form submitted! This would connect to your backend.'); }} className="flex flex-col md:flex-row gap-2">
                <div className="relative flex-1 dropdown-container">
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full px-4 py-3 pr-10 border-2 border-white/40 rounded-xl hover:border-[#a3be8c] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#a3be8c]/50 focus:border-[#a3be8c] transition-all duration-300 ease-out bg-white/25 backdrop-blur-md text-gray-800 font-semibold text-sm text-center cursor-pointer shadow-md"
                  >
                    {selectedService}
                  </button>
                  <svg className={`absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#a3be8c] pointer-events-none transition-transform duration-300 ease-out ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>

                  {isDropdownOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-[9998]"
                        onClick={() => setIsDropdownOpen(false)}
                      ></div>
                      <div className="absolute top-full mt-2 left-0 right-0 z-[9999] bg-white shadow-2xl border-2 border-[#a3be8c] rounded-2xl p-3">
                        <div className="grid grid-cols-2 gap-2">
                          {services.map((service) => {
                            const Icon = service.icon
                            return (
                              <div
                                key={service.name}
                                onClick={() => handleServiceSelect(service.name)}
                                className="py-3 px-4 hover:bg-[#c8d5b9] rounded-lg transition-all duration-200 cursor-pointer font-semibold text-sm text-[#2d5016] hover:text-white flex items-center gap-2"
                              >
                                <Icon className="w-5 h-5 text-[#a3be8c]" />
                                {service.name}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <div className="relative flex-1">
                  <input
                    id="zip-input"
                    suppressHydrationWarning
                    type="text"
                    placeholder={zipPlaceholder}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ease-out bg-white/25 backdrop-blur-md font-normal text-gray-900 placeholder:text-gray-500 text-sm shadow-md ${
                      zipPulse
                        ? 'border-[#2d5016] ring-2 ring-[#a3be8c]/50 scale-105 animate-pulse-border'
                        : 'border-white/40 focus:border-[#a3be8c] hover:border-[#a3be8c] hover:shadow-lg focus:ring-[#a3be8c]/50'
                    } ${isTyping ? 'typing-cursor' : ''}`}
                    required
                    pattern="[0-9]{5}"
                    maxLength={5}
                  />
                </div>
                <button suppressHydrationWarning type="submit" className="px-6 py-3 bg-[#2d5016] text-white rounded-xl hover:bg-[#1f3a0f] hover:scale-[1.02] hover:shadow-xl transition-all duration-300 ease-out font-medium shadow-lg text-sm">
                  Continue
                </button>
              </form>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 text-xs text-gray-700 justify-center mt-4 mb-8 animate-appear opacity-0 delay-600">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#2d5016]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold">Verified Professionals</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#2d5016]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold">Instant Matching</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#2d5016]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold">100% Secure</span>
              </div>
            </div>

            {/* Service Grid */}
            <div className="max-w-[1600px] mx-auto mt-8 px-16 animate-appear opacity-0 delay-800">
              <div className="grid grid-cols-4 lg:grid-cols-8 gap-x-16 gap-y-4">
                {services.map((service) => (
                  <ServiceCard
                    key={service.name}
                    Icon={service.icon}
                    name={service.name}
                    onSelect={handleServiceSelect}
                  />
                ))}
              </div>
            </div>

            {/* Chicago Neighborhoods */}
            <div className="mt-12 mb-[-6rem] w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden">
              <div className="inline-block mx-auto">
                <h2 className="text-lg font-bold text-[#2d5016] mb-4 tracking-tight text-center px-6 py-2 border border-[#a3be8c]/30 rounded-lg inline-block">
                  Serving Chicago Neighborhoods
                </h2>
              </div>
              <div className="relative overflow-hidden w-full mt-4">
                <div className="flex gap-4 animate-scroll-left">
                  {/* Duplicate neighborhoods for seamless infinite loop */}
                  {[...chicagoNeighborhoods, ...chicagoNeighborhoods, ...chicagoNeighborhoods, ...chicagoNeighborhoods].map((hood, index) => (
                    <span
                      key={`${hood}-${index}`}
                      className="text-[#2d5016] text-sm font-semibold whitespace-nowrap flex-shrink-0"
                    >
                      {hood}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gradient Transition */}
      <div className="h-56 bg-gradient-to-b from-[#a3be8c]/100 via-[#c8d5b9]/60 via-30% via-[#e8ede0]/30 via-60% to-white/0"></div>

      {/* How It Works */}
      <section id="how" className="bg-white px-6 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center w-full text-[#2d5016] mb-12 tracking-tight">
            How It Works
          </h2>
          <div className="flex justify-center items-center gap-10">
            <div className="w-[320px] h-[320px] bg-[#c8d5b9]/30 border border-[#a3be8c]/20 rounded-3xl p-8 hover:bg-[#c8d5b9]/50 transition-all duration-300 flex flex-col items-center text-center flex-shrink-0 flex-grow-0">
              <div className="w-16 h-16 bg-[#c8d5b9] rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg className="w-8 h-8 text-[#2d5016]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#2d5016] mb-4 text-center">Tell Us What You Need</h3>
              <p className="text-gray-700 leading-relaxed font-semibold text-sm text-center">Share your project details and requirements</p>
              <div className="text-4xl font-bold text-[#a3be8c]/40 text-center mt-4">1</div>
            </div>
            <div className="w-[384px] h-[320px] bg-[#c8d5b9]/30 border border-[#a3be8c]/20 rounded-3xl p-8 hover:bg-[#c8d5b9]/50 transition-all duration-300 flex flex-col items-center text-center flex-shrink-0 flex-grow-0">
              <div className="w-16 h-16 bg-[#c8d5b9] rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg className="w-8 h-8 text-[#2d5016]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#2d5016] mb-4 text-center">Get Matched Instantly</h3>
              <p className="text-gray-700 leading-relaxed font-semibold text-sm text-center">Our AI identifies the ideal contractor for your specific needs</p>
              <div className="text-4xl font-bold text-[#a3be8c]/40 text-center mt-4">2</div>
            </div>
            <div className="w-[320px] h-[320px] bg-[#c8d5b9]/30 border border-[#a3be8c]/20 rounded-3xl p-8 hover:bg-[#c8d5b9]/50 transition-all duration-300 flex flex-col items-center text-center flex-shrink-0 flex-grow-0">
              <div className="w-16 h-16 bg-[#c8d5b9] rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg className="w-8 h-8 text-[#2d5016]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#2d5016] mb-4 text-center">Hire with Confidence</h3>
              <p className="text-gray-700 leading-relaxed font-semibold text-sm text-center">Book your service and experience exceptional results</p>
              <div className="text-4xl font-bold text-[#a3be8c]/40 text-center mt-4">3</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2d5016] text-white px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="text-xl font-medium mb-2 tracking-tight">
              Renoa
            </div>
            <p className="text-white/80 mb-6 font-normal text-sm">
              Connecting homeowners with trusted professionals
            </p>
            <div className="text-xs text-white/60 font-normal">
              © 2025 Renoa. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}