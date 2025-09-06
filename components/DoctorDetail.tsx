'use client'
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, Award, Clock, Users, Heart } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface Doctor {
  id: string
  name: string
  title: string
  specialty: string
  experience: string
  image: string
  bio: string[]
  specializations: string[]
  achievements?: string[]
}

interface DoctorDetailProps {
  doctor: Doctor | null
  isOpen: boolean
  onClose: () => void
}

const DoctorDetail: React.FC<DoctorDetailProps> = ({ doctor, isOpen, onClose }) => {
  if (!doctor) return null

  const getIcon = (doctorId: string) => {
    switch (doctorId) {
      case 'adesh':
        return <Heart className="w-8 h-8 text-emerald-600" />
      case 'sparsh':
        return <Users className="w-8 h-8 text-emerald-600" />
      case 'rajrani':
        return <Award className="w-8 h-8 text-emerald-600" />
      default:
        return <Clock className="w-8 h-8 text-emerald-600" />
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-8 rounded-t-2xl">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="relative">
                    <ImageWithFallback
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-32 h-32 rounded-full object-cover border-4 border-white/20"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2">
                      {getIcon(doctor.id)}
                    </div>
                  </div>
                  
                  <div className="text-center md:text-left">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">{doctor.name}</h1>
                    <p className="text-xl text-emerald-100 mb-2">{doctor.title}</p>
                    <p className="text-emerald-200">{doctor.specialty}</p>
                    <div className="flex items-center justify-center md:justify-start mt-4 text-emerald-200">
                      <Clock className="w-5 h-5 mr-2" />
                      <span>{doctor.experience}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* Biography */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h2 className="text-2xl font-bold text-emerald-700 mb-4 flex items-center">
                  <Users className="w-6 h-6 mr-2" />
                  About {doctor.name.split(' ')[1]}
                </h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  {doctor.bio.map((paragraph, index) => (
                    <p key={index} className="text-lg">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </motion.div>

              {/* Specializations */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold text-emerald-700 mb-6 flex items-center">
                  <Award className="w-6 h-6 mr-2" />
                  Areas of Specialization
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {doctor.specializations.map((specialization, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="flex items-center space-x-3 p-4 bg-emerald-50 rounded-lg border border-emerald-200 hover:shadow-md transition-shadow"
                    >
                      <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{specialization}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Achievements (if available) */}
              {doctor.achievements && doctor.achievements.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-emerald-700 mb-6 flex items-center">
                    <Award className="w-6 h-6 mr-2" />
                    Key Achievements
                  </h3>
                  <div className="space-y-3">
                    {doctor.achievements.map((achievement, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                        className="flex items-start space-x-3 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg"
                      >
                        <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{achievement}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Call to Action */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 rounded-xl text-center"
              >
                <h3 className="text-xl font-bold mb-3">Book a Consultation</h3>
                <p className="mb-4 text-emerald-100">
                  Get personalized treatment from {doctor.name.split(' ')[1]} with over {doctor.experience} of expertise
                </p>
                <button className="bg-white text-emerald-700 px-8 py-3 rounded-full font-semibold hover:bg-emerald-50 transition-colors">
                  Schedule Appointment
                </button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default DoctorDetail