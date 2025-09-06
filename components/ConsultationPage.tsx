'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, User, Phone, Mail, MapPin, Check, ChevronRight, ChevronLeft, Video, Building, ArrowLeft, Calendar as CalendarIcon, Users, CreditCard, Shield, DollarSign, CheckCircle } from 'lucide-react'
import Navigation from './Navigation'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Calendar as CalendarComponent } from './ui/calendar'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface ConsultationPageProps {
  navigate: (path: string) => void
}

interface FormData {
  consultationType: 'online' | 'in-person' | ''
  doctor: string
  date: Date | undefined
  timeSlot: string
  patientInfo: {
    name: string
    age: string
    gender: string
    phone: string
    email: string
    address: string
    condition: string
    symptoms: string
    previousTreatment: string
  }
  payment: {
    method: 'card' | 'upi' | 'netbanking' | ''
    cardNumber: string
    expiryDate: string
    cvv: string
    nameOnCard: string
    upiId: string
    isPaid: boolean
  }
}

const ConsultationPage: React.FC<ConsultationPageProps> = ({ navigate }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    consultationType: '',
    doctor: '',
    date: undefined,
    timeSlot: '',
    patientInfo: {
      name: '',
      age: '',
      gender: '',
      phone: '',
      email: '',
      address: '',
      condition: '',
      symptoms: '',
      previousTreatment: ''
    },
    payment: {
      method: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      nameOnCard: '',
      upiId: '',
      isPaid: false
    }
  })

  const doctors = [
    {
      id: 'dr-adesh-kumar-goyal',
      name: 'Dr. Adesh Kumar Goyal',
      specialty: 'Director & Lead Practitioner',
      experience: '25+ Years',
      specialties: ['Cardiac diseases', 'Gastro-hepatic disorders', 'Pain management', 'Chronic conditions'],
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
      availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00']
    },
    {
      id: 'dr-rajrani-goyal',
      name: 'Dr. Rajrani Goyal',
      specialty: 'Women\'s Health Specialist',
      experience: '15+ Years',
      specialties: ['PCOD/PCOS', 'Hormonal imbalances', 'Gynecological disorders', 'Infertility'],
      image: 'https://images.unsplash.com/photo-1594824388862-a366c7043f1f?auto=format&fit=crop&w=400&q=80',
      availableSlots: ['09:30', '10:30', '11:30', '14:30', '15:30', '16:30']
    },
    {
      id: 'dr-sparsh-goyal',
      name: 'Dr. Sparsh Goyal',
      specialty: 'Neurodevelopmental Specialist',
      experience: 'Rising Expert',
      specialties: ['Autism', 'ADHD', 'Speech delays', 'Developmental disorders'],
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
      availableSlots: ['10:00', '11:00', '12:00', '15:00', '16:00', '17:00']
    }
  ]

  const steps = [
    { number: 1, title: 'Consultation Type', description: 'Choose your preferred consultation method' },
    { number: 2, title: 'Select Doctor', description: 'Choose your preferred doctor' },
    { number: 3, title: 'Date & Time', description: 'Pick your appointment slot' },
    { number: 4, title: 'Patient Details', description: 'Provide your information' },
    { number: 5, title: 'Payment', description: 'Pay consultation fee' },
    { number: 6, title: 'Confirmation', description: 'Review and confirm booking' }
  ]

  const selectedDoctor = doctors.find(doc => doc.id === formData.doctor)

  const formatTime = (time: string) => {
    const hour = parseInt(time.split(':')[0])
    const minute = time.split(':')[1]
    const period = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour
    return `${displayHour}:${minute} ${period}`
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updatePatientInfo = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      patientInfo: {
        ...prev.patientInfo,
        [field]: value
      }
    }))
  }

  const updatePaymentInfo = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      payment: {
        ...prev.payment,
        [field]: value
      }
    }))
  }

  const processPayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        payment: {
          ...prev.payment,
          isPaid: true
        }
      }))
      // Move to next step after payment is processed
      nextStep()
    }, 2000)
  }

  const handleSubmit = () => {
    // Handle form submission
    console.log('Booking submitted:', formData)
    // You can add API call here
    alert('Consultation booked successfully! You will receive a confirmation email shortly.')
    navigate('/')
  }

  const isStepValid = (step: number) => {
    switch (step) {
      case 1: return formData.consultationType !== ''
      case 2: return formData.doctor !== ''
      case 3: return formData.date && formData.timeSlot !== ''
      case 4: return formData.patientInfo.name && formData.patientInfo.phone && formData.patientInfo.email
      case 5: return formData.payment.isPaid
      default: return true
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <Navigation />
      
      <main className="pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Button>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-emerald-700 mb-4">
              Book Your Consultation
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Schedule your appointment with our expert doctors for personalized Electro Homeopathic treatment
            </p>
          </motion.div>

          {/* Progress Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center justify-center space-x-2 overflow-x-auto pb-4">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className="flex flex-col items-center min-w-0">
                    <motion.div
                      className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold text-xs md:text-sm transition-all duration-300 ${
                        currentStep >= step.number
                          ? 'bg-emerald-600 text-white shadow-lg'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {currentStep > step.number ? (
                        <Check className="w-4 h-4 md:w-5 md:h-5" />
                      ) : (
                        step.number
                      )}
                    </motion.div>
                    <div className="mt-2 text-center">
                      <div className={`text-xs md:text-sm font-medium ${
                        currentStep >= step.number ? 'text-emerald-700' : 'text-gray-500'
                      }`}>
                        {step.title}
                      </div>
                      <div className="text-xs text-gray-400 max-w-20 hidden lg:block">
                        {step.description}
                      </div>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-8 md:w-12 h-0.5 mx-2 md:mx-4 transition-colors duration-300 ${
                      currentStep > step.number ? 'bg-emerald-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="max-w-4xl mx-auto shadow-2xl">
                <CardContent className="p-8">
                  {/* Step 1: Consultation Type */}
                  {currentStep === 1 && (
                    <div className="space-y-8">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                          Choose Your Consultation Type
                        </h2>
                        <p className="text-gray-600">
                          Select how you'd prefer to consult with our doctors
                        </p>
                      </div>
                      
                      <RadioGroup
                        value={formData.consultationType}
                        onValueChange={(value: 'online' | 'in-person') => 
                          setFormData(prev => ({ ...prev, consultationType: value }))
                        }
                        className="grid md:grid-cols-2 gap-6"
                      >
                        <motion.div whileHover={{ scale: 1.02 }}>
                          <Label
                            htmlFor="online"
                            className={`flex items-center space-x-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                              formData.consultationType === 'online'
                                ? 'border-emerald-500 bg-emerald-50'
                                : 'border-gray-200 hover:border-emerald-300'
                            }`}
                          >
                            <RadioGroupItem value="online" id="online" />
                            <div className="flex items-center space-x-4 flex-1">
                              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                                <Video className="w-6 h-6 text-emerald-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-lg">Online Consultation</h3>
                                <p className="text-gray-600">Video call from anywhere</p>
                                <p className="text-sm text-emerald-600 mt-1">
                                  Available globally • Safe & convenient
                                </p>
                              </div>
                            </div>
                          </Label>
                        </motion.div>
                        
                        <motion.div whileHover={{ scale: 1.02 }}>
                          <Label
                            htmlFor="in-person"
                            className={`flex items-center space-x-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                              formData.consultationType === 'in-person'
                                ? 'border-emerald-500 bg-emerald-50'
                                : 'border-gray-200 hover:border-emerald-300'
                            }`}
                          >
                            <RadioGroupItem value="in-person" id="in-person" />
                            <div className="flex items-center space-x-4 flex-1">
                              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                                <Building className="w-6 h-6 text-emerald-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-lg">In-Person Visit</h3>
                                <p className="text-gray-600">Visit our clinic</p>
                                <p className="text-sm text-emerald-600 mt-1">
                                  Face-to-face consultation • Complete examination
                                </p>
                              </div>
                            </div>
                          </Label>
                        </motion.div>
                      </RadioGroup>
                    </div>
                  )}

                  {/* Step 2: Select Doctor */}
                  {currentStep === 2 && (
                    <div className="space-y-8">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                          Choose Your Doctor
                        </h2>
                        <p className="text-gray-600">
                          Select the doctor best suited for your condition
                        </p>
                      </div>
                      
                      <div className="grid gap-6">
                        {doctors.map((doctor) => (
                          <motion.div
                            key={doctor.id}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                          >
                            <Label
                              htmlFor={doctor.id}
                              className={`flex items-center space-x-6 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                                formData.doctor === doctor.id
                                  ? 'border-emerald-500 bg-emerald-50'
                                  : 'border-gray-200 hover:border-emerald-300'
                              }`}
                            >
                              <RadioGroup
                                value={formData.doctor}
                                onValueChange={(value) => setFormData(prev => ({ ...prev, doctor: value }))}
                              >
                                <RadioGroupItem value={doctor.id} id={doctor.id} />
                              </RadioGroup>
                              
                              <ImageWithFallback
                                src={doctor.image}
                                alt={doctor.name}
                                className="w-16 h-16 rounded-full object-cover"
                              />
                              
                              <div className="flex-1">
                                <h3 className="font-bold text-lg text-gray-800">{doctor.name}</h3>
                                <p className="text-emerald-600 font-medium">{doctor.specialty}</p>
                                <p className="text-gray-500 text-sm mb-2">{doctor.experience}</p>
                                <div className="flex flex-wrap gap-2">
                                  {doctor.specialties.map((specialty, index) => (
                                    <span
                                      key={index}
                                      className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs"
                                    >
                                      {specialty}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </Label>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Date & Time */}
                  {currentStep === 3 && (
                    <div className="space-y-8">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                          Select Date & Time
                        </h2>
                        <p className="text-gray-600">
                          Choose your preferred appointment slot
                        </p>
                      </div>
                      
                      <div className="grid lg:grid-cols-2 gap-8">
                        {/* Calendar */}
                        <div>
                          <h3 className="text-lg font-semibold mb-4 flex items-center">
                            <CalendarIcon className="w-5 h-5 mr-2 text-emerald-600" />
                            Select Date
                          </h3>
                         <div className="border rounded-lg p-4">
  <CalendarComponent
    mode="single"
    selected={formData.date}
    onSelect={(date) =>
      setFormData((prev) => ({
        ...prev,
        date: date ?? undefined, // ensure date is handled safely
        timeSlot: '',
      }))
    }
    disabled={(date) => {
      const today = new Date()
      today.setHours(0, 0, 0, 0) // strip time
      return date < today || date.getDay() === 0 // disable past + Sundays
    }}
    className="rounded-md"
  />
</div>

                        </div>
                        
                        {/* Time Slots */}
                        <div>
                          <h3 className="text-lg font-semibold mb-4 flex items-center">
                            <Clock className="w-5 h-5 mr-2 text-emerald-600" />
                            Available Times
                          </h3>
                          {formData.date ? (
                            <div className="grid grid-cols-2 gap-3">
                              {selectedDoctor?.availableSlots.map((slot) => (
                                <motion.button
                                  key={slot}
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => setFormData(prev => ({ ...prev, timeSlot: slot }))}
                                  className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                                    formData.timeSlot === slot
                                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                                      : 'border-gray-200 hover:border-emerald-300 text-gray-700'
                                  }`}
                                >
                                  {formatTime(slot)}
                                </motion.button>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-12 text-gray-500">
                              <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                              <p>Please select a date first</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Patient Details */}
                  {currentStep === 4 && (
                    <div className="space-y-8">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                          Patient Information
                        </h2>
                        <p className="text-gray-600">
                          Please provide your details for the consultation
                        </p>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="name">Full Name *</Label>
                            <Input
                              id="name"
                              value={formData.patientInfo.name}
                              onChange={(e) => updatePatientInfo('name', e.target.value)}
                              placeholder="Enter your full name"
                            />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="age">Age *</Label>
                              <Input
                                id="age"
                                value={formData.patientInfo.age}
                                onChange={(e) => updatePatientInfo('age', e.target.value)}
                                placeholder="Age"
                              />
                            </div>
                            <div>
                              <Label htmlFor="gender">Gender *</Label>
                              <Select
                                value={formData.patientInfo.gender}
                                onValueChange={(value) => updatePatientInfo('gender', value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="male">Male</SelectItem>
                                  <SelectItem value="female">Female</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          
                          <div>
                            <Label htmlFor="phone">Phone Number *</Label>
                            <Input
                              id="phone"
                              value={formData.patientInfo.phone}
                              onChange={(e) => updatePatientInfo('phone', e.target.value)}
                              placeholder="Enter phone number"
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="email">Email Address *</Label>
                            <Input
                              id="email"
                              type="email"
                              value={formData.patientInfo.email}
                              onChange={(e) => updatePatientInfo('email', e.target.value)}
                              placeholder="Enter email address"
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="address">Address</Label>
                            <Textarea
                              id="address"
                              value={formData.patientInfo.address}
                              onChange={(e) => updatePatientInfo('address', e.target.value)}
                              placeholder="Enter your address"
                              rows={3}
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="condition">Primary Condition/Concern</Label>
                            <Input
                              id="condition"
                              value={formData.patientInfo.condition}
                              onChange={(e) => updatePatientInfo('condition', e.target.value)}
                              placeholder="e.g., Chronic pain, ADHD, PCOS"
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="symptoms">Current Symptoms</Label>
                            <Textarea
                              id="symptoms"
                              value={formData.patientInfo.symptoms}
                              onChange={(e) => updatePatientInfo('symptoms', e.target.value)}
                              placeholder="Describe your current symptoms"
                              rows={4}
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="previousTreatment">Previous Treatment History</Label>
                            <Textarea
                              id="previousTreatment"
                              value={formData.patientInfo.previousTreatment}
                              onChange={(e) => updatePatientInfo('previousTreatment', e.target.value)}
                              placeholder="Any previous treatments or medications"
                              rows={4}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 5: Payment */}
                  {currentStep === 5 && (
                    <div className="space-y-8">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                          Payment
                        </h2>
                        <p className="text-gray-600">
                          Complete your payment to confirm the consultation
                        </p>
                      </div>

                      {!formData.payment.isPaid ? (
                        <>
                          {/* Payment Summary */}
                          <Card className="bg-emerald-50 border-emerald-200">
                            <CardContent className="p-6">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center">
                                    <CreditCard className="w-6 h-6 text-white" />
                                  </div>
                                  <div>
                                    <h3 className="font-semibold text-lg">Consultation Fee</h3>
                                    <p className="text-gray-600">One-time payment for your consultation</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-3xl font-bold text-emerald-700">₹500</div>
                                  <p className="text-sm text-gray-500">Including all taxes</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Payment Method Selection */}
                          <div>
                            <h3 className="text-lg font-semibold mb-4">Select Payment Method</h3>
                            <RadioGroup
                              value={formData.payment.method}
                              onValueChange={(value: 'card' | 'upi' | 'netbanking') => 
                                updatePaymentInfo('method', value)
                              }
                              className="space-y-4"
                            >
                              <motion.div whileHover={{ scale: 1.01 }}>
                                <Label
                                  htmlFor="card"
                                  className={`flex items-center space-x-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                    formData.payment.method === 'card'
                                      ? 'border-emerald-500 bg-emerald-50'
                                      : 'border-gray-200 hover:border-emerald-300'
                                  }`}
                                >
                                  <RadioGroupItem value="card" id="card" />
                                  <CreditCard className="w-6 h-6 text-emerald-600" />
                                  <div>
                                    <h4 className="font-medium">Credit/Debit Card</h4>
                                    <p className="text-sm text-gray-500">Visa, Mastercard, RuPay</p>
                                  </div>
                                </Label>
                              </motion.div>

                              <motion.div whileHover={{ scale: 1.01 }}>
                                <Label
                                  htmlFor="upi"
                                  className={`flex items-center space-x-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                    formData.payment.method === 'upi'
                                      ? 'border-emerald-500 bg-emerald-50'
                                      : 'border-gray-200 hover:border-emerald-300'
                                  }`}
                                >
                                  <RadioGroupItem value="upi" id="upi" />
                                  <DollarSign className="w-6 h-6 text-emerald-600" />
                                  <div>
                                    <h4 className="font-medium">UPI Payment</h4>
                                    <p className="text-sm text-gray-500">PhonePe, GooglePay, Paytm</p>
                                  </div>
                                </Label>
                              </motion.div>

                              <motion.div whileHover={{ scale: 1.01 }}>
                                <Label
                                  htmlFor="netbanking"
                                  className={`flex items-center space-x-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                    formData.payment.method === 'netbanking'
                                      ? 'border-emerald-500 bg-emerald-50'
                                      : 'border-gray-200 hover:border-emerald-300'
                                  }`}
                                >
                                  <RadioGroupItem value="netbanking" id="netbanking" />
                                  <Building className="w-6 h-6 text-emerald-600" />
                                  <div>
                                    <h4 className="font-medium">Net Banking</h4>
                                    <p className="text-sm text-gray-500">All major banks supported</p>
                                  </div>
                                </Label>
                              </motion.div>
                            </RadioGroup>
                          </div>

                          {/* Payment Form */}
                          {formData.payment.method === 'card' && (
                            <div className="space-y-4">
                              <h4 className="font-medium">Card Details</h4>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                  <Label htmlFor="cardNumber">Card Number</Label>
                                  <Input
                                    id="cardNumber"
                                    value={formData.payment.cardNumber}
                                    onChange={(e) => updatePaymentInfo('cardNumber', e.target.value)}
                                    placeholder="1234 5678 9012 3456"
                                    maxLength={19}
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="expiryDate">Expiry Date</Label>
                                  <Input
                                    id="expiryDate"
                                    value={formData.payment.expiryDate}
                                    onChange={(e) => updatePaymentInfo('expiryDate', e.target.value)}
                                    placeholder="MM/YY"
                                    maxLength={5}
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="cvv">CVV</Label>
                                  <Input
                                    id="cvv"
                                    value={formData.payment.cvv}
                                    onChange={(e) => updatePaymentInfo('cvv', e.target.value)}
                                    placeholder="123"
                                    maxLength={3}
                                  />
                                </div>
                                <div className="md:col-span-2">
                                  <Label htmlFor="nameOnCard">Name on Card</Label>
                                  <Input
                                    id="nameOnCard"
                                    value={formData.payment.nameOnCard}
                                    onChange={(e) => updatePaymentInfo('nameOnCard', e.target.value)}
                                    placeholder="Enter name as on card"
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {formData.payment.method === 'upi' && (
                            <div className="space-y-4">
                              <h4 className="font-medium">UPI Details</h4>
                              <div>
                                <Label htmlFor="upiId">UPI ID</Label>
                                <Input
                                  id="upiId"
                                  value={formData.payment.upiId}
                                  onChange={(e) => updatePaymentInfo('upiId', e.target.value)}
                                  placeholder="yourname@paytm"
                                />
                              </div>
                            </div>
                          )}

                          {formData.payment.method === 'netbanking' && (
                            <div className="space-y-4">
                              <h4 className="font-medium">Net Banking</h4>
                              <p className="text-gray-600">
                                You will be redirected to your bank's website to complete the payment.
                              </p>
                            </div>
                          )}

                          {/* Security Note */}
                          <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                            <Shield className="w-5 h-5 text-green-600" />
                            <p className="text-sm text-gray-700">
                              Your payment information is secure and encrypted. We do not store your card details.
                            </p>
                          </div>

                          {/* Pay Button */}
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={processPayment}
                            disabled={!formData.payment.method}
                            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-lg font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:from-emerald-700 hover:to-teal-700 transition-all"
                          >
                            Pay ₹500 - Secure Payment
                          </motion.button>
                        </>
                      ) : (
                        <div className="text-center space-y-6">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto"
                          >
                            <CheckCircle className="w-10 h-10 text-green-600" />
                          </motion.div>
                          <div>
                            <h3 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h3>
                            <p className="text-gray-600">
                              Your payment of ₹500 has been processed successfully.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step 6: Confirmation */}
                  {currentStep === 6 && (
                    <div className="space-y-8">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                          Confirm Your Booking
                        </h2>
                        <p className="text-gray-600">
                          Please review your appointment details before confirming
                        </p>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-8">
                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center">
                              <User className="w-5 h-5 mr-2" />
                              Appointment Details
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                              <span className="font-medium">Type:</span>
                              <span className="capitalize">{formData.consultationType}</span>
                              {formData.consultationType === 'online' ? 
                                <Video className="w-4 h-4 text-emerald-600" /> : 
                                <Building className="w-4 h-4 text-emerald-600" />
                              }
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                              <span className="font-medium">Doctor:</span>
                              <span>{selectedDoctor?.name}</span>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                              <span className="font-medium">Date:</span>
                              <span>{formData.date?.toLocaleDateString('en-US', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}</span>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                              <span className="font-medium">Time:</span>
                              <span>{formatTime(formData.timeSlot)}</span>
                            </div>

                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="font-medium">Payment:</span>
                              <span className="text-green-600 font-medium">₹500 - Paid</span>
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center">
                              <Users className="w-5 h-5 mr-2" />
                              Patient Information
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                              <span className="font-medium">Name:</span>
                              <span>{formData.patientInfo.name}</span>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                              <span className="font-medium">Age:</span>
                              <span>{formData.patientInfo.age}</span>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                              <span className="font-medium">Phone:</span>
                              <span>{formData.patientInfo.phone}</span>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                              <span className="font-medium">Email:</span>
                              <span>{formData.patientInfo.email}</span>
                            </div>
                            
                            {formData.patientInfo.condition && (
                              <div className="flex items-start space-x-3">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                                <span className="font-medium">Condition:</span>
                                <span>{formData.patientInfo.condition}</span>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </div>

                      <div className="bg-emerald-50 p-6 rounded-lg">
                        <h3 className="font-semibold text-emerald-800 mb-2">Next Steps:</h3>
                        <ul className="space-y-2 text-emerald-700">
                          <li className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4" />
                            <span>You will receive a confirmation email within 5 minutes</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4" />
                            <span>Our medical executive will contact you within 24 hours</span>
                          </li>
                          {formData.consultationType === 'online' && (
                            <li className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4" />
                              <span>Video consultation link will be shared before your appointment</span>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-8 border-t">
                    <Button
                      onClick={prevStep}
                      disabled={currentStep === 1}
                      variant="outline"
                      className="flex items-center space-x-2"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </Button>
                    
                    {currentStep === steps.length ? (
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          onClick={handleSubmit}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center space-x-2"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Confirm Booking</span>
                        </Button>
                      </motion.div>
                    ) : (
                      <Button
                        onClick={nextStep}
                        disabled={!isStepValid(currentStep)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center space-x-2"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

export default ConsultationPage