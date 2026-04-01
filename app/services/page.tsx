'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Music, Calendar, Lightbulb, Heart, CheckCircle, Mic, Volume2, Users } from 'lucide-react'

export default function Services() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const djServices = [
    "Wedding ceremonies & receptions",
    "Corporate events & galas",
    "Private parties & celebrations",
    "Cultural & family events",
    "Custom playlist curation",
    "Professional MC services",
    "Caribbean & African fusion specialties",
    "Multi-genre versatility"
  ]

  const planningServices = [
    "Full event coordination",
    "Vendor sourcing & management",
    "Timeline creation",
    "Budget planning",
    "Design consultation",
    "Day-of coordination",
    "Guest experience planning"
  ]

  const packages = [
    {
      name: "Classic Celebration",
      price: "$800 - $1,200",
      duration: "4 hours",
      features: [
        "Professional DJ performance",
        "Premium sound system",
        "Basic dance floor lighting",
        "Music consultation call",
        "Song request app access",
        "MC services"
      ]
    },
    {
      name: "Premium Experience",
      price: "$1,500 - $2,200",
      duration: "5 hours",
      features: [
        "All Classic features",
        "Uplighting (8-12 fixtures)",
        "2 wireless microphones",
        "Extended music consultation",
        "Custom playlist curation",
        "Photo-ready DJ setup",
        "Event timeline coordination"
      ],
      featured: true
    },
    {
      name: "Luxury Fusion",
      price: "$2,500 - $4,000",
      duration: "6+ hours",
      features: [
        "All Premium features",
        "Full lighting production",
        "Live percussion coordination",
        "Multi-room audio coverage",
        "Videographer coordination",
        "Rehearsal attendance",
        "Complete event management"
      ]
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
              Our Services
            </h1>
            <p className="text-xl text-gray-100">
              Professional entertainment and event services that create unforgettable celebrations
            </p>
          </motion.div>
        </div>
      </section>

      {/* DJOV Music Productions */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="flex items-center mb-6">
                <Music className="w-12 h-12 text-primary-600 mr-4" />
                <h2 className="text-3xl font-heading font-bold text-primary-700">
                  DJOV Music Productions
                </h2>
              </div>
              <p className="text-gray-600 text-lg mb-6">
                Over 30 years of professional DJ experience bringing energy, excellence, and 
                cultural authenticity to every celebration. Specializing in Caribbean and 
                African fusion sounds that move hearts and feet.
              </p>
              <ul className="space-y-3 mb-8">
                {djServices.map((service, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-primary-50 p-6 rounded-lg">
                <h4 className="font-heading font-bold text-primary-700 mb-2">
                  Musical Specialties
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['Dancehall', 'Reggae', 'Soca', 'Kompa', 'Afrobeats', 'Hip-Hop', 'R&B', 'Pop'].map((genre) => (
                    <span key={genre} className="bg-white px-3 py-1 rounded-full text-sm font-medium text-primary-600">
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-primary-200 to-secondary-200 h-96 rounded-2xl flex items-center justify-center"
            >
              <p className="text-gray-500">[DJ Performance / Equipment Image]</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DJ Packages */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-700 mb-4">
              DJ Service Packages
            </h2>
            <p className="text-xl text-gray-600">
              Choose the perfect package for your celebration
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-8 ${
                  pkg.featured ? 'ring-4 ring-secondary-500 transform scale-105 shadow-2xl' : 'shadow-lg'
                }`}
              >
                {pkg.featured && (
                  <div className="bg-secondary-500 text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-heading font-bold text-primary-700 mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gray-600 mb-2">{pkg.duration}</p>
                <p className="text-3xl font-bold text-secondary-600 mb-6">{pkg.price}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-secondary-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  href="/booking" 
                  className={`block text-center px-6 py-3 rounded-lg font-semibold transition-all ${
                    pkg.featured 
                      ? 'bg-secondary-500 text-white hover:bg-secondary-600' 
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  Book Now
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Rental */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="bg-gradient-to-br from-secondary-200 to-primary-200 h-96 rounded-2xl flex items-center justify-center order-2 md:order-1"
            >
              <p className="text-gray-500">[Equipment / Lighting Setup Image]</p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
              className="order-1 md:order-2"
            >
              <div className="flex items-center mb-6">
                <Volume2 className="w-12 h-12 text-primary-600 mr-4" />
                <h2 className="text-3xl font-heading font-bold text-primary-700">
                  Equipment & Lighting Rental
                </h2>
              </div>
              <p className="text-gray-600 text-lg mb-6">
                Professional-grade sound systems and lighting packages for events of all sizes.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-heading font-bold text-gray-900 mb-2">Sound Systems</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Small PA (100 guests): $250-$400</li>
                    <li>• Medium PA (200 guests): $450-$700</li>
                    <li>• Large PA (400+ guests): $800-$1,500</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-heading font-bold text-gray-900 mb-2">Lighting</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Dance floor package: $200-$350</li>
                    <li>• Uplighting (per fixture): $35-$50</li>
                    <li>• Moving head lights: $75-$125 each</li>
                    <li>• Full production: $600-$1,800</li>
                  </ul>
                </div>
                
                <div className="bg-secondary-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <strong>Special Discounts:</strong> 15% off when combined with DJ services • 
                    20% multi-day rentals • 25% for non-profits
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Event Planning */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="flex items-center mb-6">
                <Calendar className="w-12 h-12 text-primary-600 mr-4" />
                <h2 className="text-3xl font-heading font-bold text-primary-700">
                  Event Planning & Coordination
                </h2>
              </div>
              <p className="text-gray-600 text-lg mb-6">
                From concept to celebration, we handle every detail so you can enjoy your special day.
              </p>
              <ul className="space-y-3 mb-8">
                {planningServices.map((service, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <h4 className="font-bold text-gray-900 mb-1">Day-Of Coordination</h4>
                  <p className="text-sm text-gray-600 mb-2">$800 - $1,500</p>
                  <p className="text-sm text-gray-600">10-hour coverage on event day</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <h4 className="font-bold text-gray-900 mb-1">Partial Planning</h4>
                  <p className="text-sm text-gray-600 mb-2">$2,000 - $4,000</p>
                  <p className="text-sm text-gray-600">3-month planning support + day-of</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <h4 className="font-bold text-gray-900 mb-1">Full-Service Planning</h4>
                  <p className="text-sm text-gray-600 mb-2">$4,500 - $10,000+</p>
                  <p className="text-sm text-gray-600">Complete planning from start to finish</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-primary-200 to-secondary-200 h-96 rounded-2xl flex items-center justify-center"
            >
              <p className="text-gray-500">[Event Planning / Timeline Image]</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pre-Marital Counseling */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <Heart className="w-16 h-16 text-primary-600 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-700 mb-6">
                Pre-Marital Counseling & Coaching
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Build a strong foundation for your marriage with faith-based guidance and practical tools
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className="bg-primary-50 p-8 rounded-xl">
                  <h3 className="text-xl font-heading font-bold text-primary-700 mb-4">
                    Foundation Sessions
                  </h3>
                  <p className="text-2xl font-bold text-secondary-600 mb-4">$500 - $800</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• 4-session curriculum</li>
                    <li>• Communication & conflict tools</li>
                    <li>• Financial planning basics</li>
                    <li>• Faith-centered relationship building</li>
                    <li>• Workbook & resources</li>
                  </ul>
                </div>
                <div className="bg-secondary-50 p-8 rounded-xl">
                  <h3 className="text-xl font-heading font-bold text-primary-700 mb-4">
                    Comprehensive Prep
                  </h3>
                  <p className="text-2xl font-bold text-secondary-600 mb-4">$1,200 - $2,000</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• 8-session intensive program</li>
                    <li>• Personality assessments</li>
                    <li>• Extended family dynamics</li>
                    <li>• Intimacy & expectations</li>
                    <li>• Wedding planning stress management</li>
                    <li>• 6-month post-wedding check-in</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-celebration text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Ready to Start Planning?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Let's create an unforgettable celebration together. Book your consultation today.
            </p>
            <Link href="/booking" className="bg-white text-primary-700 px-10 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 inline-block shadow-xl hover:scale-105">
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
