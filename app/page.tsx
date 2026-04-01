'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Music, Calendar, Sparkles, Heart, Lightbulb, Users, Star } from 'lucide-react'

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const services = [
    {
      icon: <Music className="w-12 h-12" />,
      title: "DJOV Music Productions",
      description: "Professional DJ services with Caribbean & African fusion specialties"
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      title: "Event Planning",
      description: "Full-service event coordination from concept to celebration"
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "Equipment & Lighting",
      description: "Professional sound systems and stunning lighting rentals"
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Pre-Marital Counseling",
      description: "Faith-based guidance for couples preparing for marriage"
    }
  ]

  const whyChoose = [
    {
      icon: <Star className="w-8 h-8" />,
      title: "30+ Years Experience",
      description: "Decades of excellence in music and celebrations"
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: "Cultural Fusion",
      description: "Authentic Caribbean & African music expertise"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Faith-Centered",
      description: "Values-driven service with spiritual sensitivity"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Personalized",
      description: "Every celebration tailored to your unique vision"
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative gradient-celebration text-white section-padding overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <h1 className="text-5xl md:text-7xl font-heading font-extrabold mb-6">
                Celebrating Life's
                <span className="block text-secondary-400">Moments</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-100 mb-8">
                Through Music, Light, and Experience
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/booking" className="btn-secondary text-center">
                  Book Your Event
                </Link>
                <Link href="/services" className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-center">
                  Explore Services
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-24 fill-white">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Our Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-4xl md:text-5xl font-heading font-bold text-primary-700 mb-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              What We Do
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-600 max-w-3xl mx-auto"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
            >
              From weddings to celebrations, we create experiences that move hearts
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-primary-50 to-secondary-50 p-6 rounded-2xl hover:shadow-2xl transition-all duration-300 border border-primary-100"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-primary-600 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary-700 mb-4">
              Why Celebrate With Us
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {whyChoose.map((item, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md text-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full text-primary-600 mb-4">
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

      {/* Featured: DJOV Music */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                FEATURED SERVICE
              </div>
              <h2 className="text-4xl font-heading font-bold text-primary-700 mb-4">
                DJOV Music Productions
              </h2>
              <p className="text-xl text-gray-600 mb-6">
                Over 30 years of professional DJ experience specializing in Caribbean and 
                African fusion — from dancehall and reggae to kompa and soca.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Wedding receptions & ceremonies',
                  'Corporate events & parties',
                  'Cultural celebrations',
                  'Custom playlist curation',
                  'Professional MC services',
                  'Authentic Caribbean-African fusion'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-secondary-500 rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/services" className="btn-primary">
                Explore DJ Services
              </Link>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-primary-200 to-secondary-200 h-96 rounded-2xl flex items-center justify-center"
            >
              <p className="text-gray-500">[DJ Performance Image]</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding gradient-celebration text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                Love Stories
              </h2>
              <p className="text-xl text-gray-100">
                Hear from couples and celebrators
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  quote: "DJOV made our wedding unforgettable! The music selection was perfect, and he understood our cultural blend beautifully.",
                  author: "Marcus & Aisha",
                  event: "Wedding Reception"
                },
                {
                  quote: "Professional, energetic, and so much fun! Our guests are still talking about how amazing the DJ was.",
                  author: "Jennifer Rodriguez",
                  event: "Corporate Gala"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white/10 backdrop-blur-sm p-8 rounded-xl"
                >
                  <p className="text-lg italic mb-6">
                    "{testimonial.quote}"
                  </p>
                  <div className="border-t border-white/20 pt-4">
                    <p className="font-semibold text-white">{testimonial.author}</p>
                    <p className="text-gray-200 text-sm">{testimonial.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              Let's Celebrate Together
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Ready to create an unforgettable experience? Book your event today and let's make magic happen.
            </p>
            <Link href="/booking" className="bg-white text-secondary-700 px-10 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 inline-block shadow-xl hover:scale-105">
              Book Your Celebration
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
