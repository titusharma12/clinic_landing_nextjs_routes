'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, Stethoscope, Heart, Shield, Globe, ArrowRight, Send } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Input } from './ui/input'

interface FooterProps {
  navigate: (path: string) => void
}

const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Autism Treatment', path: '/autism' },
    { name: 'Online Consultation', path: '/consultation' },
  ]

  const services = [
    'Chronic Disease Treatment',
    'Autism & ADHD Therapy',
    'Cardiac Conditions',
    'Women\'s Health',
    'Pain Management',
    'Digestive Disorders'
  ]

  const clinicLocations = [
    {
      name: 'Tri Nagar Clinic',
      address: '2468/194, Onkar Nagar A, Tri Nagar, New Delhi 110035',
      phone: '+91 9268303031',
      hours: 'Mon-Sat: 9 AM - 7 PM'
    },
    {
      name: 'Rohini Clinic', 
      address: 'A2-154, Rohini Sector-8, New Delhi 110085',
      phone: '+91 9268303031',
      hours: 'Mon-Sat: 10 AM - 6 PM'
    }
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ]

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white transition-colors duration-300">
      {/* Newsletter Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="border-b border-gray-800 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Stay Connected for Health Tips</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                Subscribe to our newsletter and get the latest health tips, treatment updates, 
                and wellness advice delivered directly to your inbox.
              </p>
              <div className="flex items-center space-x-2 text-emerald-400">
                <Shield className="w-5 h-5" />
                <span className="text-sm">100% Privacy Protected • No Spam • Unsubscribe Anytime</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gray-800 dark:bg-gray-900 border border-gray-700 dark:border-gray-600">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="newsletter-email" className="block text-white font-medium mb-2">
                        Email Address
                      </label>
                      <Input
                        id="newsletter-email"
                        type="email"
                        placeholder="Enter your email address"
                        className="bg-gray-700 dark:bg-gray-800 border-gray-600 dark:border-gray-500 text-white placeholder-gray-400 focus:border-emerald-500 focus:ring-emerald-500"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="newsletter-name" className="block text-white font-medium mb-2">
                        Full Name (Optional)
                      </label>
                      <Input
                        id="newsletter-name"
                        type="text"
                        placeholder="Enter your full name"
                        className="bg-gray-700 dark:bg-gray-800 border-gray-600 dark:border-gray-500 text-white placeholder-gray-400 focus:border-emerald-500 focus:ring-emerald-500"
                      />
                    </div>

                    <Button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                      <Send className="w-5 h-5 mr-2" />
                      Subscribe to Newsletter
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Sparsh Clinic</h3>
                <p className="text-emerald-400 text-sm">Electro Homeopathic Healing</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed">
              Dedicated to natural healing through Electro Homeopathy. Over 25 years of experience 
              in treating chronic diseases and neurodevelopmental conditions with proven results.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Globe className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span>Serving patients across India and internationally</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Heart className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span>5+ Lakh patients successfully treated</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-gray-800 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-emerald-600 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h4 className="text-lg font-bold text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.button
                    onClick={() => navigate(link.path)}
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-2 text-gray-300 hover:text-emerald-400 transition-colors duration-300 group"
                  >
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    <span>{link.name}</span>
                  </motion.button>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-gray-800 dark:border-gray-700">
              <h5 className="text-white font-semibold mb-3">Our Services</h5>
              <ul className="space-y-2">
                {services.slice(0, 4).map((service, index) => (
                  <li key={index} className="text-gray-400 text-sm hover:text-emerald-400 transition-colors cursor-pointer">
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Clinic Locations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6 lg:col-span-2"
          >
            <h4 className="text-lg font-bold text-white">Our Clinic Locations</h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              {clinicLocations.map((location, index) => (
                <Card key={index} className="bg-gray-800 dark:bg-gray-900 border border-gray-700 dark:border-gray-600 hover:border-emerald-500 transition-all duration-300">
                  <CardContent className="p-6">
                    <h5 className="text-white font-semibold mb-4">{location.name}</h5>
                    
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-300 text-sm leading-relaxed">{location.address}</span>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                        <a 
                          href={`tel:${location.phone}`}
                          className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
                        >
                          {location.phone}
                        </a>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Clock className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                        <span className="text-gray-300 text-sm">{location.hours}</span>
                      </div>
                    </div>

                    <Button 
                      onClick={() => navigate('/consultation')}
                      className="w-full mt-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-sm py-2 rounded-lg transition-all duration-300"
                    >
                      Book Appointment
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Emergency Contact */}
            <Card className="bg-gradient-to-r from-emerald-600 to-teal-700 border-none">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-white font-bold mb-2">24/7 Emergency Support</h5>
                    <p className="text-emerald-100 text-sm">For urgent medical queries and consultation</p>
                  </div>
                  <div className="text-right">
                    <a 
                      href="tel:+919268303031"
                      className="text-white font-bold text-lg hover:text-emerald-200 transition-colors"
                    >
                      +91 9268303031
                    </a>
                    <p className="text-emerald-200 text-sm">Call Now</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 dark:border-gray-700 bg-gray-950 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} Sparsh Electro Homeopathic Clinic. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Licensed practice under Dr. Adesh Kumar Goyal (Reg. No. [Registration Number])
              </p>
            </div>
            
            <div className="flex items-center space-x-6 text-xs">
              <button className="text-gray-400 hover:text-emerald-400 transition-colors">Privacy Policy</button>
              <button className="text-gray-400 hover:text-emerald-400 transition-colors">Terms of Service</button>
              <button className="text-gray-400 hover:text-emerald-400 transition-colors">Medical Disclaimer</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer