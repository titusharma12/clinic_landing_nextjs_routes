'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Calendar, CheckCircle, ArrowRight, PlayCircle, Clock, Phone, Mail, MapPin, Star, TrendingUp, Eye, Shield, Globe, Heart, Users, Award, Stethoscope, Video, FileText, CreditCard, MessageCircle, Truck, Zap, Target, Quote, BookOpen, ArrowUpRight, Send, UserCheck, Timer, Headphones, Pill, Youtube, Map, Navigation2, ThumbsUp, Activity } from 'lucide-react'
import Navigation from './Navigation'
import Footer from './Footer'
import HeroCarousel from './HeroCarousel'
import FaqSection from './FaqSection'
import DoctorDetail from './DoctorDetail'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'

// Import data
import { doctorsData } from './data/doctors'
import { stats, whyChooseUsReasons, chronicConditions, neurodevelopmentalConditions } from './data/homePageData'
import { consultationSteps, clinicLocations } from './data/consultationData'
import { useRouter } from 'next/navigation'
interface HomePageProps {
  navigate: (path: string) => void
}

const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const router = useRouter();
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null)
  const [isDoctorDetailOpen, setIsDoctorDetailOpen] = useState(false)

  // Add fallbacks for undefined data
  const safeStats = stats || []
  const safeChronicConditions = chronicConditions || []
  const safeNeurodevelopmentalConditions = neurodevelopmentalConditions || []
  const safeWhyChooseUsReasons = whyChooseUsReasons || []
  const safeConsultationSteps = consultationSteps || []
  const safeDoctorsData = doctorsData || []

  const doctors = safeDoctorsData.map(doctor => ({
    name: doctor.name,
    specialty: doctor.title,
    description: doctor.description,
    image: doctor.image
  }))

  const handleDoctorClick = (doctorId: string) => {
    const doctor = safeDoctorsData.find(d => d.id === doctorId)
    if (doctor) {
      setSelectedDoctor(doctor)
      setIsDoctorDetailOpen(true)
    }
  }

  const handleDoctorPageNavigation = (doctorId: string) => {
   const doctor = (doctorsData || []).find(d => d.urlId === doctorId)
    if (doctor) {
      router.push(`/doctor?id=${doctorId}`)
      
    }
  }

  const closeDoctorDetail = () => {
    setIsDoctorDetailOpen(false)
    setSelectedDoctor(null)
  }

  // YouTube videos data
  const youtubeVideos = [
    {
      id: "dQw4w9WgXcQ", // Replace with actual video IDs
      title: "Patient Success Stories - Autism Treatment",
      description: "Watch real testimonials from families whose children have shown remarkable improvement through our Electro Homeopathic treatments.",
      thumbnail: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "dQw4w9WgXcQ", // Replace with actual video IDs
      title: "Tongue Diagnosis Technique by Dr. Adesh Kumar Goyal", 
      description: "Learn about our unique tongue diagnosis method that helps identify the root cause of various health conditions.",
      thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "dQw4w9WgXcQ", // Replace with actual video IDs
      title: "Inside Sparsh Clinic - A Tour of Our Facilities",
      description: "Take a virtual tour of our clinic and meet our team of dedicated healthcare professionals.",
      thumbnail: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=600&q=80"
    }
  ]



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <Navigation navigate={navigate} />
      
      <main className="pt-0">
        <HeroCarousel />

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-16 bg-white dark:bg-gray-800 shadow-lg -mt-20 relative z-10 mx-4 md:mx-8 rounded-2xl transition-colors duration-300"
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {safeStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-emerald-700 dark:text-emerald-400 mb-2">{stat.value}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-24 px-4"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-emerald-700 dark:text-emerald-400 mb-6"
              >
                Welcome to Sparsh Electro Homeopathic Clinic
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
              >
                Where ancient wisdom meets modern healing
              </motion.p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  Since its inception, our clinic has been devoted to helping patients find relief from chronic diseases, 
                  neurodevelopmental conditions, and unresolved health issues—especially those who have exhausted all other options. 
                  Under the expert guidance of <strong>Dr. Adesh Kumar Goyal</strong>, a highly respected practitioner with over 25 years of experience, 
                  Sparsh has successfully treated more than <strong>5 lakh patients</strong> across India and abroad.
                </p>
                
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  Dr. Goyal is renowned for his mastery of <strong>tongue diagnosis</strong>, a non-invasive yet powerful technique 
                  that helps identify the root cause of illness by analyzing subtle signs on the tongue—providing a gateway 
                  into the body's internal imbalances.
                </p>

                <div className="bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-xl border-l-4 border-emerald-600 dark:border-emerald-400">
                  <p className="text-emerald-800 dark:text-emerald-300 font-semibold italic text-lg">
                    "Panch tatva ka shareer, panch tatva se hi theek hota hai."
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400 mt-2">
                    The body, made of five elements, heals best through the five elements of nature.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="relative"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=600&q=80"
                  alt="Sparsh Clinic Interior"
                  className="rounded-2xl shadow-2xl w-full object-cover h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent rounded-2xl"></div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* YouTube Videos Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-24 bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-3 mb-8 bg-gradient-to-r from-red-600 to-pink-600 rounded-full"
              >
                <div className="bg-white rounded-full p-2">
                  <Youtube className="w-8 h-8 text-red-600" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-emerald-700 dark:text-emerald-400 mb-6">Watch Our Success Stories</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                See real patient testimonials and learn about our unique treatment approaches through these inspiring videos
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {youtubeVideos.map((video, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group"
                >
                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl hover:border-red-300 dark:hover:border-red-600 transition-all duration-300 overflow-hidden">
                    <CardContent className="p-0">
                      {/* Embedded YouTube Player */}
                      <div className="relative aspect-video bg-gray-900">
                        <iframe
                          src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1&controls=1&showinfo=0`}
                          title={video.title}
                          className="w-full h-full rounded-t-lg"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-red-600 text-white">
                            <Youtube className="w-3 h-3 mr-1" />
                            YouTube
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{video.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3">{video.description}</p>
                        
                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <ThumbsUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-sm text-gray-500 dark:text-gray-400">98% positive feedback</span>
                          </div>
                          <Button 
                            variant="outline"
                            size="sm"
                            className="border-red-200 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30"
                            onClick={() => window.open(`https://www.youtube.com/watch?v=${video.id}`, '_blank')}
                          >
                            <ArrowUpRight className="w-4 h-4 mr-1" />
                            Full Screen
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Button 
                onClick={() => window.open('https://www.youtube.com/@sparshclinic', '_blank')}
                className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-8 py-4 text-lg rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <Youtube className="w-6 h-6 mr-3" />
                Subscribe to Our Channel
              </Button>
            </motion.div>
          </div>
        </motion.div>



        {/* Google Maps Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-24 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/10 dark:to-teal-900/10 transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-3 mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"
              >
                <div className="bg-white rounded-full p-2">
                  <MapPin className="w-8 h-8 text-emerald-600" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-emerald-700 dark:text-emerald-400 mb-6">Visit Our Clinics</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                We have two convenient locations in Delhi to serve you better. Find us on the map and plan your visit.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {clinicLocations.map((location, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
                    <CardContent className="p-0">
                      {/* Google Maps Embed */}
                      <div className="relative h-64 bg-gray-200 dark:bg-gray-700 rounded-t-lg overflow-hidden">
                        <iframe
                          src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.0000000000005!2d77.1234567!3d28.6666667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s${encodeURIComponent(location.name)}!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin`}
                          className="w-full h-full"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title={`Map of ${location.name}`}
                        />
                        <div className="absolute top-4 right-4">
                          <Button
                            size="sm"
                            onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(location.address)}`, '_blank')}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg"
                          >
                            <Navigation2 className="w-4 h-4 mr-1" />
                            Directions
                          </Button>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{location.name}</h3>
                            <div className="flex items-start space-x-2 mb-3">
                              <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-1 flex-shrink-0" />
                              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{location.address}</p>
                            </div>
                          </div>
                          <Badge className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                            Open Now
                          </Badge>
                        </div>

                        <div className="space-y-3 mb-6">
                          <div className="flex items-center space-x-3">
                            <Phone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            <a 
                              href={`tel:${location.phone}`}
                              className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium transition-colors"
                            >
                              {location.phone}
                            </a>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-gray-600 dark:text-gray-300 text-sm">{location.timings}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                          <Button 
                            onClick={() => navigate('/consultation')}
                            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-full flex-1"
                          >
                            <Calendar className="w-4 h-4 mr-2" />
                            Book Appointment
                          </Button>
                          
                          <Button 
                            variant="outline"
                            onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(location.address)}`, '_blank')}
                            className="border-emerald-600 dark:border-emerald-500 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30"
                          >
                            <Map className="w-4 h-4 mr-2" />
                            View on Map
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl">
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Need Help Finding Us?</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Our team is here to help you locate our clinics and answer any questions about your visit.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Phone className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Call Us</h4>
                      <p className="text-emerald-600 dark:text-emerald-400 font-medium">+91 9268303031</p>
                    </div>

                    <div className="text-center">
                      <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Mail className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Email Us</h4>
                      <p className="text-emerald-600 dark:text-emerald-400 font-medium">info@sparshclinic.com</p>
                    </div>

                    <div className="text-center">
                      <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MessageCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">WhatsApp</h4>
                      <p className="text-emerald-600 dark:text-emerald-400 font-medium">Available 24/7</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>

        {/* Specializations Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-24 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/10 dark:to-teal-900/10 transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-3 mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"
              >
                <div className="bg-white rounded-full p-2">
                  <Stethoscope className="w-8 h-8 text-emerald-600" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-emerald-700 dark:text-emerald-400 mb-6">Our Specializations</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                We specialize in treating chronic conditions and neurodevelopmental disorders with personalized, 
                plant-based remedies that work at the cellular level.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">Chronic Conditions</h3>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-emerald-100 dark:border-emerald-700">
                  <ul className="space-y-4">
                    {safeChronicConditions.map((condition, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3 p-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors"
                      >
                        <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{condition}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">Neurodevelopmental Conditions</h3>
                  </div>
                  <div className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    <Brain className="w-4 h-4 mr-1" />
                    Dr. Sparsh's Specialty
                  </div>
                </div>
                
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-blue-100 dark:border-blue-700">
                  <ul className="space-y-4 mb-6">
                    {safeNeurodevelopmentalConditions.map((condition, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3 p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      >
                        <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{condition}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Prominent Autism Treatment Button */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-2xl text-white shadow-2xl"
                  >
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <Brain className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Autism & ADHD Treatment</h4>
                        <p className="text-blue-100 text-sm">500+ children successfully treated</p>
                      </div>
                    </div>
                    
                    <p className="text-blue-100 mb-6">
                      Our revolutionary approach has helped hundreds of children with autism, ADHD, and developmental delays 
                      achieve remarkable improvements in communication and behavior.
                    </p>
                    
                    <div className="flex flex-wrap gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/autism')}
                        className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all shadow-lg flex items-center space-x-2"
                      >
                        <Brain className="w-5 h-5" />
                        <span>View Complete Treatment Process</span>
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/consultation')}
                        className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-all flex items-center space-x-2"
                      >
                        <Calendar className="w-5 h-5" />
                        <span>Book Consultation</span>
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="text-center bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg transition-colors duration-300"
            >
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-w-4xl mx-auto">
                Our plant-based remedies, made from natural herbal extracts, activate the body's self-healing potential 
                and promote recovery at the cellular level. Each treatment is personalized based on the individual's symptoms 
                and underlying causes, making it both gentle and highly effective. From our perspective, a healthy body depends 
                on the balance between blood and lymph fluids. When these vital fluids are impure or disrupted, the body enters 
                a diseased state. Our medicines work by purifying these systems, restoring internal harmony, and addressing the illness at its source.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Doctors Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-24 px-4"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-3 mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"
              >
                <div className="bg-white rounded-full p-2">
                  <Users className="w-8 h-8 text-emerald-600" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-emerald-700 dark:text-emerald-400 mb-6">Meet Our Expert Doctors</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Our team of experienced doctors brings together decades of expertise in Electro Homeopathy and natural healing
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {safeDoctorsData.map((doctor, index) => (
                <motion.div
                  key={doctor.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group cursor-pointer"
                  onClick={() => handleDoctorPageNavigation(doctor.urlId)}
                >
                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl hover:border-emerald-300 dark:hover:border-emerald-600 transition-all duration-300 overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative">
                        <ImageWithFallback
                          src={doctor.image}
                          alt={doctor.name}
                          className="w-full h-64 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-xl font-bold text-white mb-1">{doctor.name}</h3>
                          <p className="text-emerald-200 text-sm">{doctor.title}</p>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{doctor.description}</p>
                        
                        <div className="space-y-3 mb-6">
                          <div className="flex items-center space-x-2">
                            <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">{doctor.experience}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Stethoscope className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {doctor.specializations && doctor.specializations.length > 0 
                                ? doctor.specializations.slice(0, 2).join(', ')
                                : doctor.specialty || 'Multiple Specializations'
                              }
                            </span>
                          </div>
                        </div>

                        <Button 
                          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white group-hover:scale-105 transition-all duration-300"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDoctorClick(doctor.id)
                          }}
                        >
                          <span>View Profile</span>
                          <ArrowUpRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-24 bg-gradient-to-br from-gray-50 to-emerald-50 dark:from-gray-800 dark:to-emerald-900/10 transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-3 mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"
              >
                <div className="bg-white rounded-full p-2">
                  <Shield className="w-8 h-8 text-emerald-600" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-emerald-700 dark:text-emerald-400 mb-6">Why Choose Sparsh Clinic?</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Discover what makes our approach to healing unique and effective for thousands of patients worldwide
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {safeWhyChooseUsReasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl hover:border-emerald-300 dark:hover:border-emerald-600 transition-all duration-300 h-full">
                    <CardContent className="p-8">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                          <reason.icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-4">{reason.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{reason.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Online Consultation Process */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-24 px-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-4 mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-2xl"
              >
                <div className="bg-white rounded-full p-3">
                  <Video className="w-8 h-8 text-blue-600" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-emerald-700 dark:text-emerald-400 mb-6">Online Consultation Process</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-8">
                Get expert medical advice from the comfort of your home through our seamless online consultation system. 
                Experience world-class healthcare without geographical boundaries.
              </p>
              
              <div className="flex justify-center items-center space-x-8 mb-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Video className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">HD Video Calls</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">100% Secure</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">24/7 Available</p>
                </div>
              </div>
            </div>

            {/* Enhanced Process Steps */}
            <div className="relative mb-16">
              {/* Connecting Line */}
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200 dark:from-blue-800 dark:via-indigo-800 dark:to-purple-800 transform -translate-y-1/2 z-0"></div>
              
              <div className="grid lg:grid-cols-4 gap-8 relative z-10">
                {safeConsultationSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -8, scale: 1.03 }}
                    className="relative group"
                  >
                    {/* Step Number Badge */}
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                      <div className={`w-12 h-12 bg-gradient-to-r ${
                        index === 0 ? 'from-blue-500 to-blue-600' :
                        index === 1 ? 'from-indigo-500 to-indigo-600' :
                        index === 2 ? 'from-purple-500 to-purple-600' :
                        'from-pink-500 to-pink-600'
                      } rounded-full flex items-center justify-center shadow-2xl border-4 border-white dark:border-gray-800`}>
                        <span className="text-white font-bold text-lg">{index + 1}</span>
                      </div>
                    </div>

                    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl hover:shadow-2xl hover:border-emerald-300 dark:hover:border-emerald-600 transition-all duration-300 pt-8">
                      <CardContent className="p-8 text-center">
                        <div className={`w-20 h-20 bg-gradient-to-r ${
                          index === 0 ? 'from-blue-500 to-blue-600' :
                          index === 1 ? 'from-indigo-500 to-indigo-600' :
                          index === 2 ? 'from-purple-500 to-purple-600' :
                          'from-pink-500 to-pink-600'
                        } rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-emerald-500/25 transition-all duration-300`}>
                          <step.icon className="w-10 h-10 text-white" />
                        </div>
                        
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                          {step.title}
                        </h3>
                        
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                          {step.description}
                        </p>

                        {/* Enhanced Features for each step */}
                        <div className="space-y-2">
                          {index === 0 && (
                            <div className="flex items-center justify-center space-x-2 text-sm text-blue-600 dark:text-blue-400">
                              <CheckCircle className="w-4 h-4" />
                              <span>Instant booking available</span>
                            </div>
                          )}
                          {index === 1 && (
                            <div className="flex items-center justify-center space-x-2 text-sm text-indigo-600 dark:text-indigo-400">
                              <Shield className="w-4 h-4" />
                              <span>HIPAA compliant & secure</span>
                            </div>
                          )}
                          {index === 2 && (
                            <div className="flex items-center justify-center space-x-2 text-sm text-purple-600 dark:text-purple-400">
                              <Headphones className="w-4 h-4" />
                              <span>Expert medical guidance</span>
                            </div>
                          )}
                          {index === 3 && (
                            <div className="flex items-center justify-center space-x-2 text-sm text-pink-600 dark:text-pink-400">
                              <Truck className="w-4 h-4" />
                              <span>Free home delivery</span>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Enhanced CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Card className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 border-none shadow-2xl overflow-hidden relative max-w-4xl mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10"></div>
                <CardContent className="p-12 relative z-10">
                  <div className="text-center">
                    <h3 className="text-3xl font-bold text-white mb-4">Ready to Begin Your Healing Journey?</h3>
                    <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                      Join thousands of patients who have experienced remarkable healing through our online consultations. 
                      Your transformation is just one click away.
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-6">
                      <Button 
                        onClick={() => navigate('/consultation')}
                        className="bg-white text-blue-700 hover:bg-blue-50 px-10 py-4 text-lg rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center space-x-3"
                      >
                        <Calendar className="w-6 h-6" />
                        <span>Book Online Consultation</span>
                      </Button>
                      
                      <Button 
                        variant="outline"
                        className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm px-10 py-4 text-lg rounded-full font-semibold flex items-center space-x-3"
                      >
                        <Phone className="w-6 h-6" />
                        <span>Call +91 9268303031</span>
                      </Button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-white font-semibold">5+ Lakh Patients Treated</p>
                        <p className="text-blue-100 text-sm">Worldwide trust & success</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Star className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-white font-semibold">98% Success Rate</p>
                        <p className="text-blue-100 text-sm">Proven treatment outcomes</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Award className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-white font-semibold">25+ Years Experience</p>
                        <p className="text-blue-100 text-sm">Expert medical care</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-24 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/10 dark:to-teal-900/10 transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-3 mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"
              >
                <div className="bg-white rounded-full p-2">
                  <Quote className="w-8 h-8 text-emerald-600" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-emerald-700 dark:text-emerald-400 mb-6">What Our Patients Say</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Real stories from thousands of patients who found healing and hope through our natural treatment approach
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Mrs. Priya Sharma",
                  condition: "Chronic Arthritis",
                  testimonial: "After 15 years of suffering from severe arthritis, Dr. Goyal's treatment gave me my life back. I can now walk pain-free and enjoy time with my grandchildren.",
                  rating: 5,
                  image: "https://images.unsplash.com/photo-1494790108755-2616b612b789?auto=format&fit=crop&w=400&q=80"
                },
                {
                  name: "Mr. Rajesh Kumar",
                  condition: "Diabetes & Hypertension",
                  testimonial: "My blood sugar and blood pressure are now completely normal without any allopathic medicines. The tongue diagnosis was incredibly accurate.",
                  rating: 5,
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                },
                {
                  name: "Mrs. Sunita Devi",
                  condition: "Child's Autism",
                  testimonial: "Our son Arjun has transformed completely. From being non-verbal, he now speaks clearly and plays with other children. Dr. Sparsh gave us our child back.",
                  rating: 5,
                  image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                    <CardContent className="p-8">
                      <div className="flex items-center space-x-4 mb-6">
                        <ImageWithFallback
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-full object-cover border-4 border-emerald-200 dark:border-emerald-700"
                        />
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                          <p className="text-emerald-600 dark:text-emerald-400 text-sm">{testimonial.condition}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      
                      <blockquote className="text-gray-700 dark:text-gray-300 italic leading-relaxed">
                        "{testimonial.testimonial}"
                      </blockquote>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-24 bg-gray-50 dark:bg-gray-800 transition-colors duration-300"
        >
          <FaqSection />
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="py-24 px-4"
        >
          <div className="max-w-4xl mx-auto text-center">
            <Card className="bg-gradient-to-r from-emerald-600 to-teal-700 border-none shadow-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-teal-600/10"></div>
              <CardContent className="p-12 relative z-10">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center justify-center p-4 mb-8 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
                >
                  <Zap className="w-8 h-8 text-white" />
                </motion.div>

                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Ready to Start Your Healing Journey?
                </h2>
                <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
                  Take the first step towards natural healing. Our expert doctors are ready to help you 
                  achieve optimal health through personalized Electro Homeopathic treatment.
                </p>

                <div className="flex flex-wrap justify-center gap-6">
                  <Button 
                    onClick={() => navigate('/consultation')}
                    className="bg-white text-emerald-700 hover:bg-emerald-50 px-8 py-4 text-lg rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <Calendar className="w-6 h-6 mr-3" />
                    Book Consultation
                  </Button>
                  
                  <Button 
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg rounded-full font-semibold backdrop-blur-sm"
                  >
                    <Phone className="w-6 h-6 mr-3" />
                    Call +91 9268303031
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </main>

      <Footer navigate={navigate} />

      {/* Doctor Detail Modal */}
      <DoctorDetail 
        doctor={selectedDoctor}
        isOpen={isDoctorDetailOpen}
        onClose={closeDoctorDetail}
      />
    </div>
  )
}

export default HomePage