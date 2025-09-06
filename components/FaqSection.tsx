'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Zap, Heart, Eye, Shield, CheckCircle, Leaf, Globe, Users, Clock, Award, Star } from 'lucide-react'
import { Card, CardContent } from './ui/card'

const FaqSection = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const faqData = [
    {
      id: 1,
      icon: Zap,
      question: "What is Electro Homeopathy?",
      answer: "Electro Homeopathy is a purely plant-based system of medicine founded in the 19th century by Count Cesare Mattei in Italy. It uses spagyric essences (herbal extracts processed using ancient alchemical methods) from medicinal plants to restore homeostasis—the body's natural balance. The system focuses on cleansing the blood and lymphatic systems, boosting vitality, and supporting organ-level recovery.\n\nMattei named it \"Electro\" because the remedies act swiftly like electricity and \"Homeopathy\" because they aim to restore balance in bodily systems.",
      gradient: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200"
    },
    {
      id: 2,
      icon: Heart,
      question: "Is Electro Homeopathy different from Homeopathy?",
      answer: "Yes, Electro Homeopathy is fundamentally different from Classical Homeopathy in several ways:",
      gradient: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      comparison: {
        aspects: [
          {
            aspect: "Origin",
            homeopathy: "Germany (Dr. Hahnemann)",
            electroHomeopathy: "Italy (Count Mattei)"
          },
          {
            aspect: "Principle",
            homeopathy: "\"Like cures like\" (Similia Similibus Curantur)",
            electroHomeopathy: "\"Complex cures complex\" (Complexa Complexis Curantur)"
          },
          {
            aspect: "Remedies",
            homeopathy: "Single remedy, ultra-diluted",
            electroHomeopathy: "Multi-remedy, complex plant extracts"
          },
          {
            aspect: "Ingredients",
            homeopathy: "Animal, mineral, and plant-based",
            electroHomeopathy: "Only plant-based"
          },
          {
            aspect: "Processing",
            homeopathy: "Dilution and succussion",
            electroHomeopathy: "Spagyric extraction (4-stage purification of plants)"
          },
          {
            aspect: "Focus",
            homeopathy: "Energetic/constitutional",
            electroHomeopathy: "Tissue detox, organ repair, and blood-lymph purification"
          }
        ]
      }
    },
    {
      id: 3,
      icon: Eye,
      question: "What is Tongue Diagnosis?",
      answer: "Tongue diagnosis is a non-invasive diagnostic method rooted in ancient healing systems like Ayurveda, Traditional Chinese Medicine, and Electro Homeopathy. By observing the color, coating, shape, moisture, and texture of the tongue, practitioners can assess:\n\n• Digestive health\n• Organ imbalances\n• Lymphatic congestion\n• Nervous system irregularities\n\nThis technique helps customize Electro Homeopathic treatment plans precisely to the child's internal state.",
      gradient: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      id: 4,
      icon: Shield,
      question: "Is Electro Homeopathy a Legal Form of Practice in India?",
      answer: "• Electro Homeopathy is not yet a centrally recognized medical system under the Indian Constitution like Ayurveda, Homeopathy, or Allopathy.\n\n• However, there is no legal ban on practicing Electro Homeopathy. In fact:\n  ○ The Supreme Court of India (22 Jan 2015) clarified that there is no restriction on the practice of Electro Homeopathy.\n  ○ The Rajasthan Government officially recognized Electro Homeopathy as a medical system through a bill passed in 2018.\n  ○ The Ministry of Health & Family Welfare (GOI) formed an Inter-Departmental Committee (IDC) to evaluate its national recognition and safety.\n\n👉 At Sparsh Clinic, we work within all legal frameworks and maintain full transparency in treatment.",
      gradient: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      id: 5,
      icon: Leaf,
      question: "Are There Any Side Effects of Electro Homeopathy?",
      answer: "No. Electro Homeopathy is free from side effects when used under trained supervision. It is:\n\n• 100% plant-based\n• Free from toxins, steroids, or synthetic chemicals\n• Suitable for infants, children, and sensitive patients\n\nThe remedies are prepared through a multi-stage purification process (spagyric method) that ensures zero toxicity and high bioavailability.",
      gradient: "from-teal-500 to-cyan-600",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-200"
    }
  ]

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id)
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="inline-flex items-center justify-center p-3 mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"
        >
          <div className="bg-white rounded-full p-2">
            <Heart className="w-8 h-8 text-emerald-600" />
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-emerald-700 mb-6"
        >
          Frequently Asked Questions
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-xl text-gray-600 max-w-3xl mx-auto"
        >
          Everything you need to know about Electro Homeopathy and our treatment approach
        </motion.p>
      </div>

      <div className="space-y-6">
        {faqData.map((faq, index) => (
          <motion.div
            key={faq.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className={`overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${faq.borderColor} ${faq.bgColor}`}>
              <CardContent className="p-0">
                <motion.button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-8 text-left focus:outline-none focus:ring-4 focus:ring-emerald-500/20"
                  whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.5)" }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${faq.gradient} flex items-center justify-center shadow-lg`}>
                        <faq.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                          {faq.question}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <div className="flex space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <span className="text-sm text-gray-500">Expert Answer</span>
                        </div>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: openFaq === faq.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`w-12 h-12 rounded-full bg-gradient-to-r ${faq.gradient} flex items-center justify-center shadow-md`}
                    >
                      <ChevronDown className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>
                </motion.button>

                <AnimatePresence>
                  {openFaq === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8">
                        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 space-y-6">
                          {/* Answer Text */}
                          <div className="prose prose-lg max-w-none">
                            {faq.answer.split('\n').map((paragraph, pIndex) => (
                              <p key={pIndex} className="text-gray-700 leading-relaxed mb-4 last:mb-0">
                                {paragraph.startsWith('•') ? (
                                  <span className="flex items-start space-x-3">
                                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                                    <span>{paragraph.substring(1).trim()}</span>
                                  </span>
                                ) : paragraph.startsWith('○') ? (
                                  <span className="flex items-start space-x-3 ml-4">
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-3 flex-shrink-0" />
                                    <span>{paragraph.substring(1).trim()}</span>
                                  </span>
                                ) : (
                                  paragraph
                                )}
                              </p>
                            ))}
                          </div>

                          {/* Comparison Table for Homeopathy vs Electro Homeopathy */}
                          {faq.comparison && (
                            <div className="mt-8">
                              <h4 className="text-lg font-bold text-gray-800 mb-6 text-center">
                                Comparison: Homeopathy vs Electro Homeopathy
                              </h4>
                              <div className="overflow-x-auto">
                                <table className="w-full border-collapse rounded-xl overflow-hidden shadow-lg">
                                  <thead>
                                    <tr className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
                                      <th className="p-4 text-left font-semibold">Aspect</th>
                                      <th className="p-4 text-left font-semibold">Classical Homeopathy</th>
                                      <th className="p-4 text-left font-semibold">Electro Homeopathy</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {faq.comparison.aspects.map((row, rowIndex) => (
                                      <tr 
                                        key={rowIndex} 
                                        className={`${rowIndex % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-emerald-50 transition-colors duration-200`}
                                      >
                                        <td className="p-4 font-semibold text-gray-800 border-b border-gray-200">
                                          {row.aspect}
                                        </td>
                                        <td className="p-4 text-gray-700 border-b border-gray-200">
                                          {row.homeopathy}
                                        </td>
                                        <td className="p-4 text-gray-700 border-b border-gray-200">
                                          {row.electroHomeopathy}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}

                          {/* Additional Info for Legal Status */}
                          {faq.id === 4 && (
                            <div className="mt-6 p-6 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl border-l-4 border-green-500">
                              <div className="flex items-start space-x-3">
                                <Shield className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                                <div>
                                  <h5 className="font-bold text-green-800 mb-2">Our Commitment to Legal Practice</h5>
                                  <p className="text-green-700">
                                    At Sparsh Clinic, we operate with complete transparency and within all legal frameworks. 
                                    We maintain proper documentation and follow ethical guidelines while providing safe, 
                                    effective Electro Homeopathic treatments.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Additional Info for Safety */}
                          {faq.id === 5 && (
                            <div className="mt-6 grid md:grid-cols-3 gap-4">
                              <div className="bg-gradient-to-br from-teal-100 to-cyan-100 p-4 rounded-xl text-center">
                                <Leaf className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                                <h6 className="font-semibold text-teal-800 mb-1">100% Plant-Based</h6>
                                <p className="text-sm text-teal-700">Natural herbal extracts only</p>
                              </div>
                              <div className="bg-gradient-to-br from-emerald-100 to-green-100 p-4 rounded-xl text-center">
                                <Shield className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                                <h6 className="font-semibold text-emerald-800 mb-1">Zero Toxicity</h6>
                                <p className="text-sm text-emerald-700">Safe for all age groups</p>
                              </div>
                              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-4 rounded-xl text-center">
                                <Heart className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                                <h6 className="font-semibold text-blue-800 mb-1">No Side Effects</h6>
                                <p className="text-sm text-blue-700">Gentle and effective healing</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        viewport={{ once: true }}
        className="text-center mt-16"
      >
        <Card className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-0 shadow-2xl">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
            <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
              Our expert team is here to answer any additional questions about Electro Homeopathy 
              and how it can help you or your loved ones.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-emerald-700 px-8 py-3 rounded-full font-semibold hover:bg-emerald-50 transition-colors"
              >
                Contact Our Experts
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                Book a Consultation
              </motion.button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default FaqSection