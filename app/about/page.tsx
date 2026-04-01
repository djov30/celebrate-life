'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Music, Heart, Star, Users, Sparkles, Award } from 'lucide-react'

export default function About() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const values = [
    {
      icon: <Music className="w-10 h-10" />,
      title: "Excellence",
      description: "Professional quality in every performance, every event, every moment"
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Faith-Centered",
      description: "Operating with integrity and kingdom principles in all we do"
    },
    {
      icon: <Star className="w-10 h-10" />,
      title: "Cultural Authenticity",
      description: "Honoring Caribbean and African heritage with authentic music and respect"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Personal Connection",
      description: "Building relationships, not just playlists — your celebration, your way"
    }
  ]

  const milestones = [
    { year: "1990s", event: "DJOV begins professional DJ career" },
    { year: "2000s", event: "Established as Connecticut's Caribbean fusion expert" },
    { year: "2010s", event: "Expanded to full event services" },
    { year: "2020", event: "Kirk & Sidney unite businesses under Kingdom Holdings" },
    { year: "2024", event: "Over 1,000 celebrations and counting" }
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
              About Celebrate Life
            </h1>
            <p className="text-xl text-gray-100">
              Three decades of music, joy, and unforgettable celebrations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-700 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 text-lg">
                <p>
                  Celebrate Life Events was born from a passion for music and a heart for 
                  creating meaningful moments. What started as DJOV spinning records at local 
                  parties has grown into a full-service entertainment and event company.
                </p>
                <p>
                  For over 30 years, we've specialized in Caribbean and African fusion music — 
                  from dancehall and reggae to kompa and Afrobeats — bringing authentic cultural 
                  energy to weddings, celebrations, and events across Connecticut.
                </p>
                <p>
                  We're not just DJs or event planners — we're celebrators of life's most 
                  important moments. We believe every event deserves excellence, every couple 
                  deserves their perfect day, and every celebration should be unforgettable.
                </p>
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
              <p className="text-gray-500">[DJOV Performance Photo]</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DJOV - The Brand */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-pink-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="inline-block bg-primary-600 text-white px-8 py-3 rounded-full text-2xl font-bold mb-6">
                DJOV
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-700 mb-6">
                More Than a DJ — A Cultural Experience
              </h2>
              <p className="text-xl text-gray-600">
                DJOV Music Productions brings authentic Caribbean and African fusion to every event. 
                With roots in Jamaican-Haitian musical traditions and decades of professional 
                experience, DJOV creates soundscapes that honor heritage while keeping dance floors packed.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "30+ Years Experience",
                description: "Professional DJ career spanning three decades"
              },
              {
                title: "Caribbean-African Fusion",
                description: "Authentic expertise in dancehall, reggae, kompa, soca, and Afrobeats"
              },
              {
                title: "1,000+ Events",
                description: "Weddings, parties, and celebrations across Connecticut"
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg text-center"
              >
                <h3 className="text-xl font-heading font-bold text-primary-700 mb-2">
                  {stat.title}
                </h3>
                <p className="text-gray-600">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-700 mb-4">
              Leadership
            </h2>
            <p className="text-xl text-gray-600">
              Faith-centered partnership in life and business
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="bg-gradient-to-br from-primary-50 to-pink-50 rounded-2xl p-8 md:p-12"
            >
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1">
                  <div className="bg-gradient-to-br from-primary-200 to-secondary-200 w-48 h-48 rounded-full mx-auto flex items-center justify-center">
                    <p className="text-gray-500 text-center">[Kirk & Sidney Photo]</p>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h3 className="text-2xl font-heading font-bold text-primary-700 mb-2">
                    Kirk & Sidney Reynolds
                  </h3>
                  <p className="text-secondary-600 font-semibold mb-4">
                    Founders & Partners
                  </p>
                  <div className="space-y-3 text-gray-600">
                    <p>
                      Kirk brings over 30 years of professional DJ experience as DJOV, specializing 
                      in Caribbean and African fusion music. His passion for creating unforgettable 
                      celebrations is matched only by his commitment to excellence.
                    </p>
                    <p>
                      Sidney provides strategic operations leadership and client experience expertise, 
                      ensuring every event runs seamlessly from planning to execution.
                    </p>
                    <p>
                      Together, they've built Celebrate Life Events on a foundation of faith, 
                      integrity, and a genuine love for bringing joy to people's most important moments.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-700 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide every celebration
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full text-primary-600 mb-4 shadow-lg">
                  {value.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-700 mb-4">
              Our Journey
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                className="flex items-center mb-8"
              >
                <div className="flex-shrink-0 w-24 text-right mr-8">
                  <span className="text-2xl font-bold text-primary-600">{milestone.year}</span>
                </div>
                <div className="flex-shrink-0 w-4 h-4 bg-secondary-500 rounded-full mr-6"></div>
                <div className="flex-1 bg-gradient-to-r from-primary-50 to-transparent p-4 rounded-lg">
                  <p className="text-gray-700 font-medium">{milestone.event}</p>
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
              Let's Celebrate Together
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Ready to create your own unforgettable celebration? Let's talk about your vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="bg-white text-primary-700 px-10 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 inline-block shadow-xl">
                Book Your Event
              </Link>
              <Link href="/services" className="border-2 border-white text-white px-10 py-4 rounded-lg font-bold hover:bg-white hover:text-primary-700 transition-all duration-300 inline-block">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
