'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Music, Sparkles, CheckCircle, Calendar, Users } from 'lucide-react'

export default function Weddings() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const weddingServices = [
    "Ceremony music & coordination",
    "Cocktail hour entertainment",
    "Reception DJ & MC services",
    "Grand entrance coordination",
    "First dance spotlight",
    "Parent dances & special moments",
    "Bouquet & garter toss",
    "Custom playlist creation",
    "Song request app for guests",
    "Wireless microphones for toasts",
    "Professional lighting design",
    "Timeline management"
  ]

  const packages = [
    {
      name: "Classic Wedding",
      price: "$1,200 - $1,800",
      duration: "5 hours",
      ideal: "Perfect for intimate weddings",
      features: [
        "Ceremony music setup",
        "Cocktail hour sound",
        "Reception DJ (4 hours)",
        "Professional MC services",
        "Basic uplighting (8 fixtures)",
        "2 wireless microphones",
        "Music planning consultation",
        "Song request app",
        "Professional sound system",
        "Setup & breakdown"
      ]
    },
    {
      name: "Premium Wedding",
      price: "$2,200 - $3,000",
      duration: "6 hours",
      ideal: "Most popular choice",
      features: [
        "All Classic features",
        "Extended reception time (5 hours)",
        "Premium uplighting (12-16 fixtures)",
        "Monogram projection",
        "Enhanced sound system",
        "Photo-ready DJ booth",
        "Rehearsal attendance",
        "Extended music consultation",
        "Custom playlist curation",
        "Videographer coordination",
        "Guest interaction activities"
      ],
      featured: true
    },
    {
      name: "Luxury Wedding",
      price: "$3,500 - $5,000+",
      duration: "8+ hours",
      ideal: "Ultimate celebration experience",
      features: [
        "All Premium features",
        "Full day coverage (8+ hours)",
        "Complete lighting production",
        "Multiple room coverage",
        "Live musician coordination",
        "Cold sparklers for grand entrance",
        "Dance floor effects",
        "Custom intro videos",
        "Ceremony rehearsal",
        "Day-before venue visit",
        "Dedicated planning calls",
        "Complete timeline management"
      ]
    }
  ]

  const timeline = [
    {
      time: "Ceremony",
      description: "Prelude music, processional, and recessional perfectly timed"
    },
    {
      time: "Cocktail Hour",
      description: "Background music setting the mood for conversation"
    },
    {
      time: "Grand Entrance",
      description: "High-energy introduction with lighting effects"
    },
    {
      time: "First Dance",
      description: "Spotlight moment with perfect sound and lighting"
    },
    {
      time: "Dinner",
      description: "Elegant background music during meal service"
    },
    {
      time: "Special Dances",
      description: "Parent dances, toasts, and meaningful moments"
    },
    {
      time: "Dance Party",
      description: "High-energy celebration keeping the dance floor packed"
    },
    {
      time: "Send-Off",
      description: "Perfect final song for your memorable exit"
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-100 via-purple-100 to-primary-100 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-white/40"></div>
        <div className="container-custom relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-3xl mx-auto text-center"
          >
            <Heart className="w-20 h-20 text-primary-600 mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-primary-700 mb-6">
              Your Perfect
              <span className="block text-secondary-600">Wedding Day</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Professional DJ services that transform your celebration into an unforgettable experience
            </p>
            <Link href="/booking" className="btn-primary">
              Book Your Wedding
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us for Your Wedding */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary-700 mb-6">
              Why Couples Choose Us
            </h2>
            <p className="text-xl text-gray-600">
              Over 30 years of creating magical wedding moments with expertise, 
              professionalism, and heart
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Music className="w-10 h-10" />,
                title: "Musical Expertise",
                description: "Seamlessly blend genres and cultures, specializing in Caribbean and African fusion"
              },
              {
                icon: <Heart className="w-10 h-10" />,
                title: "Personalized Service",
                description: "Every wedding is unique. We tailor music and flow to your love story"
              },
              {
                icon: <Sparkles className="w-10 h-10" />,
                title: "Flawless Execution",
                description: "Professional MC services, perfect timing, and seamless transitions"
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Guest Engagement",
                description: "We read the room and keep your dance floor packed all night"
              },
              {
                icon: <Calendar className="w-10 h-10" />,
                title: "Timeline Management",
                description: "Every moment coordinated perfectly from first dance to last song"
              },
              {
                icon: <CheckCircle className="w-10 h-10" />,
                title: "Reliable & Professional",
                description: "Licensed, insured, and always prepared with backup equipment"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-primary-50 to-pink-50 p-6 rounded-xl text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full text-primary-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-heading font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Packages */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary-700 mb-4">
              Wedding Packages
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
                    ⭐ Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-heading font-bold text-primary-700 mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gray-600 text-sm mb-1">{pkg.duration}</p>
                <p className="text-sm text-primary-600 font-semibold mb-4">{pkg.ideal}</p>
                <p className="text-3xl font-bold text-secondary-600 mb-6">{pkg.price}</p>
                <ul className="space-y-2 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-secondary-500 mr-2 mt-0.5 flex-shrink-0" />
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
                  Book This Package
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              All packages include professional equipment, setup/breakdown, and liability insurance
            </p>
            <p className="text-sm text-gray-500">
              Custom packages available • Travel fees may apply for venues 50+ miles from Connecticut
            </p>
          </div>
        </div>
      </section>

      {/* Your Wedding Timeline */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary-700 mb-4">
              Your Wedding Day Timeline
            </h2>
            <p className="text-xl text-gray-600">
              Every moment perfectly orchestrated
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start bg-gradient-to-r from-primary-50 to-pink-50 p-6 rounded-xl"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-primary-700 mb-1">
                      {item.time}
                    </h3>
                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="section-padding bg-gradient-to-br from-primary-100 to-secondary-100">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-heading font-bold text-primary-700 mb-8 text-center">
              What's Included
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {weddingServices.map((service, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: (index % 6) * 0.05 }}
                  className="flex items-center bg-white p-4 rounded-lg shadow-md"
                >
                  <CheckCircle className="w-6 h-6 text-secondary-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{service}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-heading font-bold text-primary-700 mb-12 text-center">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-6">
              {[
                {
                  q: "Do you take song requests from guests?",
                  a: "Absolutely! We provide a song request app that guests can use during the reception. We balance requests with keeping the dance floor energy high."
                },
                {
                  q: "Can you play Caribbean and African music?",
                  a: "Yes! We specialize in Caribbean-African fusion including dancehall, reggae, soca, kompa, and Afrobeats. It's our passion and expertise."
                },
                {
                  q: "What's your backup plan?",
                  a: "We always bring backup equipment including extra speakers, microphones, and a backup laptop with all music files. We're fully prepared for any situation."
                },
                {
                  q: "How far in advance should we book?",
                  a: "We recommend booking 9-12 months in advance for peak wedding season (May-October). However, we can accommodate last-minute bookings based on availability."
                },
                {
                  q: "Do you offer planning meetings?",
                  a: "Yes! All packages include at least one detailed planning consultation. Premium and Luxury packages include multiple meetings and rehearsal attendance."
                },
                {
                  q: "What if we want music during cocktail hour and dinner?",
                  a: "All our wedding packages include music for cocktail hour and dinner. We create the perfect ambiance for each part of your celebration."
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 p-6 rounded-lg"
                >
                  <h3 className="text-lg font-heading font-bold text-primary-700 mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-gray-600">
                    {faq.a}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-celebration text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <Heart className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Let's Make Your Wedding Unforgettable
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Schedule a consultation to discuss your vision and get a custom quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="bg-white text-primary-700 px-10 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 inline-block shadow-xl">
                Book Your Wedding
              </Link>
              <Link href="/about" className="border-2 border-white text-white px-10 py-4 rounded-lg font-bold hover:bg-white hover:text-primary-700 transition-all duration-300 inline-block">
                Meet DJOV
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
