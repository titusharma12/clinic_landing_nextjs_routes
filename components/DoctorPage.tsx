'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Phone, Calendar, Award, BookOpen, Heart, Star, CheckCircle, Clock, Users, Mail, MapPin, Video, MessageCircle, Stethoscope, Brain, Shield, Globe, Target, TrendingUp, Eye } from 'lucide-react'
import Navigation from './Navigation'
import Footer from './Footer'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { doctorsData } from './data/doctors'
import { useSearchParams } from 'next/navigation'

interface DoctorPageProps {
  navigate: (path: string) => void
  params?: { doctorId: string }
}

const DoctorPage: React.FC<DoctorPageProps> = ({ navigate, params }) => {
  const [activeTab, setActiveTab] = useState('overview')
  
  // Extract doctorId from URL or params
  const params2 = useSearchParams();
  const doctorId = params2.get('id') 
 

  console.log("Navigating to doctor with ID:", doctorId);
  
  // Find doctor by URL ID with fallback
  const doctor = (doctorsData || []).find(d => d.urlId === doctorId)

  if (!doctor) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Navigation navigate={navigate} />
        <div className="pt-32 pb-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Doctor Not Found</h1>
            <p className="text-gray-600 dark:text-gray-300 mb-8">The doctor profile you're looking for doesn't exist.</p>
            <Button onClick={() => navigate('/')} className="bg-emerald-600 hover:bg-emerald-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Safe access to doctor data with fallbacks
  const doctorSpecializations = doctor.specializations || []
  const doctorAchievements = doctor.achievements || []
  const doctorPatientsHealed =  "Thousands"

  const achievements = [
    { icon: Users, text: `${doctorPatientsHealed}+ patients healed`, color: "text-emerald-600 dark:text-emerald-400" },
    { icon: Award, text: doctor.experience || "Experienced Practitioner", color: "text-blue-600 dark:text-blue-400" },
    { icon: Star, text: "4.9/5 patient rating", color: "text-yellow-600 dark:text-yellow-400" },
    { icon: Globe, text: "International patients", color: "text-purple-600 dark:text-purple-400" }
  ]

  const testimonials =  [
    {
      name: "Mrs. Priya Sharma",
      condition: "Chronic Arthritis",
      testimonial: "Dr. " + doctor.name.split(' ').pop() + "'s treatment changed my life completely. The natural approach worked where everything else failed.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b789?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Mr. Rajesh Kumar", 
      condition: "Diabetes Management",
      testimonial: "Excellent diagnosis and treatment. The doctor's attention to detail and personalized care is remarkable.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
    }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navigation navigate={navigate} />
      
      <main className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/50 transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </motion.div>

          {/* Doctor Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border border-emerald-200 dark:border-emerald-700 shadow-xl overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Doctor Image */}
                  <div className="lg:col-span-1">
                    <div className="relative h-96 lg:h-full">
                      <ImageWithFallback
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    </div>
                  </div>
                  
                  {/* Doctor Info */}
                  <div className="lg:col-span-2 p-8 lg:p-12">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">{doctor.name}</h1>
                        <p className="text-xl text-emerald-700 dark:text-emerald-400 mb-4">{doctor.title}</p>
                        <div className="flex flex-wrap gap-3 mb-6">
                          {doctorSpecializations.slice(0, 3).map((spec, index) => (
                            <Badge key={index} className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-600">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="flex items-center justify-end space-x-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          ))}
                          <span className="text-gray-600 dark:text-gray-400 ml-2">(4.9)</span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Based on 1,200+ reviews</p>
                      </div>
                    </div>

                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                      {doctor.description}
                    </p>

                    {/* Achievements */}
                    <div className="grid md:grid-cols-2 gap-4 mb-8">
                      {achievements.map((achievement, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                          className="flex items-center space-x-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                        >
                          <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
                          <span className="text-gray-700 dark:text-gray-300 font-medium">{achievement.text}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4">
                      <Button 
                        onClick={() => navigate('/consultation')}
                        className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-3 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <Calendar className="w-5 h-5 mr-3" />
                        Book Consultation
                      </Button>
                      
                      <Button 
                        variant="outline"
                        className="border-2 border-emerald-600 dark:border-emerald-500 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 px-8 py-3 text-lg rounded-full transition-all duration-300"
                      >
                        <Phone className="w-5 h-5 mr-3" />
                        Call Now
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Detailed Information Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
                <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-emerald-600 data-[state=active]:text-white">Overview</TabsTrigger>
                <TabsTrigger value="expertise" className="rounded-lg data-[state=active]:bg-emerald-600 data-[state=active]:text-white">Expertise</TabsTrigger>
                <TabsTrigger value="approach" className="rounded-lg data-[state=active]:bg-emerald-600 data-[state=active]:text-white">Approach</TabsTrigger>
                <TabsTrigger value="testimonials" className="rounded-lg data-[state=active]:bg-emerald-600 data-[state=active]:text-white">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3 text-emerald-700 dark:text-emerald-400">
                        <BookOpen className="w-6 h-6" />
                        Professional Background
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-gray-700 dark:text-gray-300">{doctor.experience}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-gray-700 dark:text-gray-300">{doctorPatientsHealed}+ patients successfully treated</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Stethoscope className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-gray-700 dark:text-gray-300">Certified Electro Homeopath</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-gray-700 dark:text-gray-300">International patient consultations</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3 text-emerald-700 dark:text-emerald-400">
                        <Clock className="w-6 h-6" />
                        Consultation Hours
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 dark:text-gray-300">Monday - Friday</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-medium">9:00 AM - 7:00 PM</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 dark:text-gray-300">Saturday</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-medium">10:00 AM - 5:00 PM</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 dark:text-gray-300">Sunday</span>
                          <span className="text-gray-500 dark:text-gray-400">Emergency Only</span>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Available consultation modes:</p>
                        <div className="flex flex-wrap gap-2">
                          <Badge className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
                            <Video className="w-3 h-3 mr-1" />
                            Video Call
                          </Badge>
                          <Badge className="bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300">
                            <Phone className="w-3 h-3 mr-1" />
                            Phone Call
                          </Badge>
                          <Badge className="bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300">
                            <Users className="w-3 h-3 mr-1" />
                            In-Person
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="expertise" className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3 text-emerald-700 dark:text-emerald-400">
                        <Target className="w-6 h-6" />
                        Specializations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {doctorSpecializations.map((spec, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-700">
                            <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-gray-700 dark:text-gray-300">{spec}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3 text-emerald-700 dark:text-emerald-400">
                        <TrendingUp className="w-6 h-6" />
                        Treatment Success Rates
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { condition: "Chronic Pain", rate: 95 },
                          { condition: "Digestive Issues", rate: 92 },
                          { condition: "Cardiac Conditions", rate: 88 },
                          { condition: "Respiratory Problems", rate: 90 }
                        ].map((item, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-gray-700 dark:text-gray-300">{item.condition}</span>
                              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{item.rate}%</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${item.rate}%` }}
                                transition={{ duration: 1, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className="bg-gradient-to-r from-emerald-500 to-teal-600 h-2 rounded-full"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="approach" className="space-y-8">
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3 text-emerald-700 dark:text-emerald-400">
                      <Heart className="w-6 h-6" />
                      Treatment Philosophy & Approach
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                      { "Dr. " + doctor.name.split(' ')[1] + " believes in treating the root cause of illness rather than just managing symptoms. Using the principles of Electro Homeopathy, every treatment is personalized to the individual's unique constitution and health needs."}
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-bold text-gray-900 dark:text-white">Key Treatment Principles:</h4>
                        {[
                          "Holistic assessment of patient's overall health",
                          "Natural, plant-based remedies only", 
                          "Personalized treatment protocols",
                          "Regular monitoring and adjustments",
                          "Patient education and lifestyle guidance"
                        ].map((principle, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                            <span className="text-gray-700 dark:text-gray-300">{principle}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="font-bold text-gray-900 dark:text-white">Consultation Process:</h4>
                        {[
                          "Detailed health history review",
                          "Comprehensive tongue diagnosis",
                          "Constitutional analysis",
                          "Treatment plan development",
                          "Follow-up and progress tracking"
                        ].map((step, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <div className="w-6 h-6 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 rounded-full flex items-center justify-center text-sm font-semibold">
                              {index + 1}
                            </div>
                            <span className="text-gray-700 dark:text-gray-300">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="testimonials" className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {testimonials.map((testimonial, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      viewport={{ once: true }}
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
              </TabsContent>
            </Tabs>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-16"
          >
            <Card className="bg-gradient-to-r from-emerald-600 to-teal-700 border-none shadow-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-teal-600/10"></div>
              <CardContent className="p-12 text-center relative z-10">
                <h3 className="text-3xl font-bold text-white mb-6">
                  Ready to Start Your Healing Journey with {doctor.name.split(' ')[1]}?
                </h3>
                <p className="text-xl text-emerald-100 mb-8">
                  Book your consultation today and take the first step towards natural healing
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
          </motion.div>
        </div>
      </main>

      <Footer navigate={navigate} />
    </div>
  )
}

export default DoctorPage