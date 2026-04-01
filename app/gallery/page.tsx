'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Gallery() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const categories = [
    { name: "Weddings", count: 45 },
    { name: "Corporate Events", count: 28 },
    { name: "Private Parties", count: 52 },
    { name: "Cultural Celebrations", count: 34 }
  ]

  const events = [
    {
      title: "Marcus & Aisha's Wedding",
      category: "Wedding",
      location: "Hartford, CT",
      description: "Caribbean-fusion celebration with 200 guests"
    },
    {
      title: "TechCorp Annual Gala",
      category: "Corporate",
      location: "New Haven, CT",
      description: "Upscale corporate event with live entertainment"
    },
    {
      title: "Rodriguez 50th Anniversary",
      category: "Private Party",
      location: "Stamford, CT",
      description: "Multi-generational celebration blending cultures"
    },
    {
      title: "Haitian Independence Celebration",
      category: "Cultural Event",
      location: "Bridgeport, CT",
      description: "Traditional kompa and modern fusion"
    },
    {
      title: "Sarah & David's Reception",
      category: "Wedding",
      location: "Greenwich, CT",
      description: "Elegant ballroom celebration with uplighting"
    },
    {
      title: "Johnson Family Reunion",
      category: "Private Party",
      location: "Norwalk, CT",
      description: "Outdoor celebration with Caribbean vibes"
    }
  ]

  const testimonials = [
    {
      quote: "DJOV absolutely made our wedding! The music was perfect, the energy was incredible, and our dance floor was packed all night. He perfectly blended our Caribbean roots with modern hits.",
      author: "Marcus & Aisha Thompson",
      event: "Wedding Reception, 2024"
    },
    {
      quote: "Professional, punctual, and so much fun! Our corporate gala was elevated by the amazing music selection and seamless transitions. Highly recommend!",
      author: "Jennifer Martinez",
      event: "Corporate Gala, 2023"
    },
    {
      quote: "We wanted authentic kompa and reggae for our celebration, and DJOV delivered beyond our expectations. His cultural expertise and passion showed in every song.",
      author: "Jean-Pierre & Marie",
      event: "Anniversary Party, 2024"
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
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Event Gallery
            </h1>
            <p className="text-xl text-gray-100">
              See the joy, energy, and unforgettable moments we've created
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-primary-50 to-secondary-50 p-6 rounded-xl text-center hover:shadow-lg transition-shadow cursor-pointer"
              >
                <h3 className="text-2xl font-bold text-primary-700 mb-1">{category.count}</h3>
                <p className="text-gray-600 font-medium">{category.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events Grid */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary-700 mb-4">
              Recent Celebrations
            </h2>
            <p className="text-xl text-gray-600">
              Every event tells a unique story
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: (index % 3) * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
              >
                {/* Image Placeholder */}
                <div className="bg-gradient-to-br from-primary-200 to-secondary-200 h-64 flex items-center justify-center">
                  <p className="text-gray-500 text-center px-4">[Event Photo]<br/>{event.title}</p>
                </div>
                
                {/* Event Details */}
                <div className="p-6">
                  <span className="text-xs font-semibold text-secondary-600 bg-secondary-50 px-3 py-1 rounded-full">
                    {event.category}
                  </span>
                  <h3 className="text-xl font-heading font-bold text-primary-700 mt-3 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">{event.location}</p>
                  <p className="text-gray-600">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Highlights Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary-700 mb-4">
              Experience the Energy
            </h2>
            <p className="text-xl text-gray-600">
              See and hear what makes our events unforgettable
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[1, 2].map((index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.2 }}
                className="bg-gradient-to-br from-primary-100 to-secondary-100 aspect-video rounded-2xl flex items-center justify-center"
              >
                <p className="text-gray-500">[Event Video Highlight {index}]</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-pink-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary-700 mb-4">
              What Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <p className="text-gray-600 italic mb-6">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-heading font-bold text-primary-700">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-celebration text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Ready to Create Your Own Memories?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Let's make your celebration the next one in our gallery
            </p>
            <Link href="/booking" className="bg-white text-primary-700 px-10 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 inline-block shadow-xl hover:scale-105">
              Book Your Event
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
