'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Calendar, Music } from 'lucide-react'
import { useState } from 'react'

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    venue: '',
    services: [] as string[],
    budget: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    // TODO: Replace with your actual form submission endpoint
    // Example using Formspree:
    // const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // })

    // Simulate form submission
    setTimeout(() => {
      setStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        guestCount: '',
        venue: '',
        services: [],
        budget: '',
        message: ''
      })
      setTimeout(() => setStatus('idle'), 5000)
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleCheckboxChange = (service: string) => {
    const currentServices = formData.services
    if (currentServices.includes(service)) {
      setFormData({
        ...formData,
        services: currentServices.filter(s => s !== service)
      })
    } else {
      setFormData({
        ...formData,
        services: [...currentServices, service]
      })
    }
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Phone",
      value: "(203) 555-0456",
      link: "tel:+12035550456"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "celebrate@celebratelifeevents.com",
      link: "mailto:celebrate@celebratelifeevents.com"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Service Area",
      value: "Connecticut & Surrounding Areas",
      link: null
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="gradient-celebration text-white py-20">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-3xl mx-auto text-center"
          >
            <Calendar className="w-20 h-20 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Book Your Celebration
            </h1>
            <p className="text-xl text-gray-100">
              Let's create something unforgettable together. Fill out the form below and 
              we'll get back to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form & Info */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
              >
                <h2 className="text-2xl font-heading font-bold text-primary-700 mb-6">
                  Get In Touch
                </h2>
                <p className="text-gray-600 mb-8">
                  Prefer to talk? Give us a call or send an email. We respond to all 
                  inquiries within 24 hours.
                </p>

                <div className="space-y-6 mb-12">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start">
                      <div className="flex-shrink-0 w-12 h-12 gradient-celebration rounded-lg flex items-center justify-center text-white mr-4">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">{info.label}</p>
                        {info.link ? (
                          <a 
                            href={info.link} 
                            className="text-gray-900 font-semibold hover:text-primary-600 transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-gray-900 font-semibold">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-br from-primary-50 to-pink-50 p-6 rounded-xl">
                  <Music className="w-10 h-10 text-primary-600 mb-4" />
                  <h3 className="font-heading font-bold text-primary-700 mb-2">
                    Quick Response Guarantee
                  </h3>
                  <p className="text-gray-600 text-sm">
                    We know planning can be stressful. That's why we promise to respond to 
                    every inquiry within 24 hours with availability and pricing.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-gray-50 to-primary-50 p-8 rounded-2xl"
              >
                <h2 className="text-2xl font-heading font-bold text-primary-700 mb-6">
                  Event Details
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Info */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                        placeholder="John Smith"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                      placeholder="(203) 555-0123"
                    />
                  </div>

                  {/* Event Info */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="eventType" className="block text-sm font-semibold text-gray-700 mb-2">
                        Event Type *
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        required
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                      >
                        <option value="">Select event type</option>
                        <option value="wedding">Wedding</option>
                        <option value="corporate">Corporate Event</option>
                        <option value="private-party">Private Party</option>
                        <option value="cultural">Cultural Celebration</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="eventDate" className="block text-sm font-semibold text-gray-700 mb-2">
                        Event Date *
                      </label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        required
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="guestCount" className="block text-sm font-semibold text-gray-700 mb-2">
                        Estimated Guest Count
                      </label>
                      <input
                        type="text"
                        id="guestCount"
                        name="guestCount"
                        value={formData.guestCount}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                        placeholder="e.g., 150"
                      />
                    </div>

                    <div>
                      <label htmlFor="venue" className="block text-sm font-semibold text-gray-700 mb-2">
                        Venue/Location
                      </label>
                      <input
                        type="text"
                        id="venue"
                        name="venue"
                        value={formData.venue}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                        placeholder="Venue name or city"
                      />
                    </div>
                  </div>

                  {/* Services Interested In */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Services Interested In *
                    </label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        'DJ Services',
                        'Event Planning',
                        'Equipment Rental',
                        'Lighting',
                        'Pre-Marital Counseling',
                        'MC Services'
                      ].map((service) => (
                        <label key={service} className="flex items-center bg-white p-3 rounded-lg cursor-pointer hover:bg-primary-50 transition-colors">
                          <input
                            type="checkbox"
                            checked={formData.services.includes(service)}
                            onChange={() => handleCheckboxChange(service)}
                            className="mr-3 w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                          />
                          <span className="text-gray-700">{service}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-1000">Under $1,000</option>
                      <option value="1000-2000">$1,000 - $2,000</option>
                      <option value="2000-3500">$2,000 - $3,500</option>
                      <option value="3500-5000">$3,500 - $5,000</option>
                      <option value="over-5000">Over $5,000</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Tell Us About Your Event *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none bg-white"
                      placeholder="Share your vision, any special requests, music preferences, or questions you have..."
                    />
                  </div>

                  {status === 'success' && (
                    <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                      🎉 Thank you! We've received your booking request and will respond within 24 hours.
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                      Something went wrong. Please try again or contact us directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                  >
                    {status === 'sending' ? 'Sending...' : 'Submit Booking Request'}
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    By submitting, you agree to receive communication from Celebrate Life Events. 
                    We respect your privacy and will never share your information.
                  </p>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-pink-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-primary-700 mb-12 text-center">
              What Happens Next?
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "We Review",
                  description: "We'll review your request and check availability within 24 hours"
                },
                {
                  step: "2",
                  title: "Consultation Call",
                  description: "Schedule a call to discuss your vision, preferences, and pricing"
                },
                {
                  step: "3",
                  title: "Book & Celebrate",
                  description: "Sign contract, secure your date, and start planning your perfect event"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 gradient-celebration rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-primary-700 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
