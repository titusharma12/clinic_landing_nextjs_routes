'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Heart, Users, Award, Clock, ArrowLeft, CheckCircle, Star, Play, FileText, MessageCircle, Video, Stethoscope, Pill, TrendingUp, Baby, Eye, Phone, Mail, MapPin, Calendar, User, ArrowRight, ChevronRight, Sparkles, Zap, Target, Shield, Lightbulb, Activity, Award as AwardIcon, AlertCircle, Info, BookOpen, HelpCircle, ChevronDown, Sun, Moon, Clipboard, UserPlus, FlaskConical } from 'lucide-react'
import Navigation from './Navigation'
import Footer from './Footer'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { useRouter } from 'next/navigation'

interface AutismPageProps {
  navigate: (path: string) => void
}

const autismStats = [
  { value: "1 in 36", label: "Children Diagnosed with Autism", icon: Users, description: "Current diagnosis rate globally", gradient: "from-emerald-500 to-teal-600" },
  { value: "500+", label: "Cases Successfully Treated", icon: Brain, description: "At Sparsh Clinic", gradient: "from-blue-500 to-indigo-600" },
  { value: "90%", label: "Show Permanent Improvement", icon: TrendingUp, description: "With our treatment approach", gradient: "from-green-500 to-emerald-600" },
  { value: "0%", label: "Side Effects", icon: Shield, description: "100% natural treatment", gradient: "from-purple-500 to-pink-600" }
]

const autismSigns = [
  "Delayed speech or not talking at all",
  "Doesn't respond to their name",
  "Doesn't point or gesture to ask for things", 
  "Likes to play alone or doesn't mix well with others",
  "Avoids eye contact",
  "Repeats the same words or actions (like hand-flapping or spinning)",
  "Plays with parts of toys instead of the whole toy",
  "Walks on toes a lot",
  "Gets very focused on certain objects or topics",
  "Acts out aggressively or gets upset with small changes",
  "Has a hard time sitting still or paying attention"
]

const autismTypes = [
  {
    name: "Autistic Disorder",
    description: "Classic autism with significant challenges in communication and social interaction",
    severity: "Severe",
    color: "bg-red-100 text-red-700 border-red-200",
    icon: Brain
  },
  {
    name: "Asperger's Syndrome", 
    description: "Higher-functioning autism with average or above-average intelligence",
    severity: "Mild to Moderate",
    color: "bg-yellow-100 text-yellow-700 border-yellow-200",
    icon: Lightbulb
  },
  {
    name: "PDD-NOS",
    description: "Pervasive developmental disorder not otherwise specified - atypical autism",
    severity: "Variable",
    color: "bg-blue-100 text-blue-700 border-blue-200",
    icon: Activity
  },
  {
    name: "Childhood Disintegrative Disorder",
    description: "Late-onset autism with regression after normal development",
    severity: "Severe",
    color: "bg-purple-100 text-purple-700 border-purple-200",
    icon: Clock
  }
]

const brainAreas = [
  {
    name: "Prefrontal Cortex",
    icon: Brain,
    location: "Front of brain",
    normalFunction: "Focus, planning, behavior control",
    inAutism: "Poor connection → rigid, poor social skills",
    inADHD: "Smaller/slower → impulsivity, poor control",
    problems: "Autism: stuck on ideas, ADHD: can't focus",
    gradient: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200"
  },
  {
    name: "Amygdala", 
    icon: Heart,
    location: "Deep center",
    normalFunction: "Handles fear & emotion",
    inAutism: "Overactive in Autism → anxiety, social fear",
    inADHD: "Weak control → mood swings",
    problems: "Tantrums, aggression",
    gradient: "from-red-500 to-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200"
  },
  {
    name: "Basal Ganglia",
    icon: Activity,
    location: "Base of brain", 
    normalFunction: "Manages habits & movement",
    inAutism: "Wrong signals → repetitive behavior",
    inADHD: "Less reward → boredom",
    problems: "Autism: stimming, ADHD: hyperactivity",
    gradient: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200"
  },
  {
    name: "Cerebellum",
    icon: Target,
    location: "Back of brain",
    normalFunction: "Controls coordination, balance & timing",
    inAutism: "Different growth → clumsy, speech delay", 
    inADHD: "Poor timing → restlessness",
    problems: "Late speech, poor motor coordination",
    gradient: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200"
  },
  {
    name: "Thalamus",
    icon: Eye,
    location: "Deep center",
    normalFunction: "Acts like a gate for senses",
    inAutism: "Can't block noise/light/smell",
    inADHD: "Slow to react to stimuli", 
    problems: "Easily distracted",
    gradient: "from-yellow-500 to-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200"
  },
  {
    name: "Default Mode Network",
    icon: Lightbulb,
    location: "Midline inside",
    normalFunction: "Deals with imagination, self-thinking",
    inAutism: "Overactive when not needed",
    inADHD: "Doesn't turn off during tasks",
    problems: "Lost in thought, confusion in social cues",
    gradient: "from-indigo-500 to-indigo-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200"
  }
]

const treatmentBenefits = [
  {
    title: "Targets the Root Cause—Not Just the Symptoms",
    description: "Children with autism or ADHD often suffer from toxic overload, gut-brain axis dysfunction, nervous system imbalances, and chronic inflammation. Electro Homeopathy cleanses and balances the entire system without using chemicals or steroids.",
    icon: Target,
    benefits: ["Detoxifies heavy metals", "Balances nervous system", "Reduces inflammation", "Chemical-free approach"],
    gradient: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200"
  },
  {
    title: "Deep Detox & Systemic Healing", 
    description: "We use plant-based remedies like Scrofoloso, Angiotico, and Linfatico to detoxify the lymphatic system, liver, and gut, clearing hidden inflammation and promoting brain clarity.",
    icon: Sparkles,
    benefits: ["Lymphatic system detox", "Liver cleansing", "Gut health improvement", "Brain clarity enhancement"],
    gradient: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200"
  },
  {
    title: "Calms Hyperactivity & Restores Focus",
    description: "Electro Homeopathic nerve tonics like Nervo 1 and Nervo 2 calm the overactive nervous system, improve sleep quality, and boost concentration without sedation.",
    icon: Heart,
    benefits: ["Natural calming effect", "Improved sleep quality", "Enhanced concentration", "No drowsiness or dependency"],
    gradient: "from-pink-500 to-rose-600",
    bgColor: "bg-pink-50",
    borderColor: "border-pink-200"
  },
  {
    title: "Supports Brain-Gut-Immune Connection",
    description: "We use custom combinations to strengthen digestion, improve gut flora, and regulate immune responses, often resulting in fewer meltdowns and greater emotional stability.",
    icon: Shield,
    benefits: ["Strengthened digestion", "Improved gut flora", "Regulated immune response", "Emotional stability"],
    gradient: "from-purple-500 to-violet-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200"
  }
]

const treatmentOutcomes = [
  { text: "90% of children showed permanent improvement", icon: TrendingUp },
  { text: "Significant reduction in self-stimulatory behavior", icon: Activity }, 
  { text: "Better eye contact and name response", icon: Eye },
  { text: "Enhanced communication and social interaction", icon: MessageCircle },
  { text: "Reduction in aggression", icon: Shield },
  { text: "Better cognition", icon: Brain },
  { text: "Toilet training", icon: Baby },
  { text: "Develop speech", icon: FileText },
  { text: "Gut issues clear", icon: Heart }
]

const autismFAQs = [
  {
    question: "Why Does Autism Happen?",
    answer: "Right now, doctors don't know exactly what causes autism. But we do know this:\n• It's not the parents' fault\n• It's not caused by vaccines\n• It's not caused by lactose, gluten or casein\n• It's not caused by screen time\n• It's not caused by poor gut or low immunity",
    icon: HelpCircle,
    gradient: "from-blue-500 to-indigo-600"
  },
  {
    question: "Can children with autism become normal as they grow?",
    answer: "With the right diagnosis and consistent treatment, autism symptoms can reduce significantly, allowing the child to function more independently and confidently. In many cases, mild symptoms become manageable, and some children may even outgrow certain challenges over time.\n\nAt Sparsh Clinic, we focus on helping your child reach their full potential, step by step.",
    icon: TrendingUp,
    gradient: "from-green-500 to-emerald-600"
  },
  {
    question: "Can autism appear after age 3?",
    answer: "Most signs of autism appear by age 2–3, but some kids seem to develop normally and then lose speech or social skills later — this is called regressive autism.\n\nIf you notice sudden changes, early help can still make a big difference.",
    icon: Clock,
    gradient: "from-orange-500 to-red-600"
  },
  {
    question: "How can I help my child speak?",
    answer: "Our treatment boosts brain neuroplasticity, helping your child understand and express better. We also guide parents with easy home techniques. Many children move from no speech to words and sentences with time and support.",
    icon: MessageCircle,
    gradient: "from-purple-500 to-pink-600"
  },
  {
    question: "Is your treatment safe for children?",
    answer: "Yes, our treatment is 100% natural, non-invasive without any chemicals or preservatives and specially designed to be safe and gentle for children with Autism, ADHD, and developmental delays.",
    icon: Shield,
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    question: "How long before we see improvement?",
    answer: "Every child is unique. Initial improvements may be seen in 4–6 weeks, while deeper healing typically requires consistent treatment and follow-up.",
    icon: Calendar,
    gradient: "from-blue-500 to-cyan-600"
  }
]

// Detailed autism treatment steps
const autismTreatmentSteps = [
  {
    step: 1,
    title: "Initial Assessment & Consultation",
    description: "Comprehensive evaluation of the child's current condition, developmental history, and behavioral patterns.",
    icon: Clipboard,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=600&q=80",
    details: [
      "Detailed medical history review",
      "Behavioral assessment questionnaire",
      "Parent-child interaction observation",
      "Tongue diagnosis examination",
      "Customized treatment plan development"
    ],
    duration: "60-90 minutes",
    color: "from-blue-500 to-indigo-600"
  },
  {
    step: 2,
    title: "Personalized Medicine Preparation",
    description: "Custom electro-homeopathic remedies prepared based on individual constitutional analysis.",
    icon: FlaskConical,
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=600&q=80",
    details: [
      "Constitutional remedy selection",
      "Potency determination based on age",
      "Combination therapy preparation",
      "Quality control and testing",
      "Packaging with detailed instructions"
    ],
    duration: "24-48 hours",
    color: "from-emerald-500 to-teal-600"
  },
  {
    step: 3,
    title: "Treatment Initiation & Monitoring",
    description: "Begin the treatment protocol with close monitoring and regular follow-ups to track progress.",
    icon: Activity,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80",
    details: [
      "Treatment protocol explanation",
      "Dosage schedule and timing",
      "Progress tracking tools",
      "Weekly phone consultations",
      "Immediate support for concerns"
    ],
    duration: "Ongoing",
    color: "from-purple-500 to-pink-600"
  },
  {
    step: 4,
    title: "Progress Evaluation & Adjustment",
    description: "Regular assessment of improvement and treatment modification based on the child's response.",
    icon: TrendingUp,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=600&q=80",
    details: [
      "Monthly progress evaluation",
      "Treatment protocol adjustments",
      "Behavioral milestone tracking",
      "Communication development assessment",
      "Social interaction improvement monitoring"
    ],
    duration: "Monthly reviews",
    color: "from-orange-500 to-red-600"
  },
  {
    step: 5,
    title: "Long-term Support & Maintenance",
    description: "Continued support with maintenance therapy and lifestyle guidance for sustained improvement.",
    icon: UserPlus,
    image: "https://images.unsplash.com/photo-1559757175-27a4262c0a46?auto=format&fit=crop&w=600&q=80",
    details: [
      "Maintenance dosage protocols",
      "Dietary and lifestyle recommendations",
      "Educational support strategies",
      "Family counseling sessions",
      "Long-term developmental planning"
    ],
    duration: "6-12 months",
    color: "from-green-500 to-emerald-600"
  }
]

const successStories = [
  {
    name: "Arjun, Age 4",
    condition: "Severe Autism with Speech Delay",
    beforeImage: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=400&q=80",
    afterImage: "https://images.unsplash.com/photo-1544125387-6aa4e6e0c207?auto=format&fit=crop&w=400&q=80",
    improvement: "Started speaking in 3 months, now attends regular school",
    timeline: "6 months treatment",
    testimonial: "Our son Arjun has transformed completely. From being non-verbal and isolated, he now speaks in sentences and plays with other children. Dr. Sparsh's treatment gave us our child back.",
    progress: 90,
    beforeSymptoms: ["Non-verbal", "Isolated behavior", "No eye contact", "Repetitive movements"],
    afterImprovements: ["Speaking in sentences", "Playing with peers", "Good eye contact", "Reduced stimming"]
  },
  {
    name: "Priya, Age 6",
    condition: "ADHD with Behavioral Issues",
    beforeImage: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=400&q=80",
    afterImage: "https://images.unsplash.com/photo-1520637836862-4d197d17c15a?auto=format&fit=crop&w=400&q=80",
    improvement: "Reduced hyperactivity, improved focus and academic performance",
    timeline: "4 months treatment",
    testimonial: "Priya's constant hyperactivity made life difficult for the whole family. After starting treatment with Dr. Sparsh, she became calmer, started focusing on studies, and her behavior improved dramatically.",
    progress: 85,
    beforeSymptoms: ["Extreme hyperactivity", "Poor concentration", "Aggressive behavior", "Academic struggles"],
    afterImprovements: ["Calm demeanor", "Better focus", "Controlled behavior", "Academic improvement"]
  },
  {
    name: "Rohit, Age 8",
    condition: "Autism with Sensory Issues",
    beforeImage: "https://images.unsplash.com/photo-1519340333755-56e9c1d6d750?auto=format&fit=crop&w=400&q=80",
    afterImage: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80",
    improvement: "Significant reduction in sensory sensitivity, better social interaction",
    timeline: "8 months treatment",
    testimonial: "Rohit couldn't bear loud sounds or bright lights. He's now comfortable in social settings, plays with friends, and his sensory issues have reduced by 80%. We're so grateful to Dr. Sparsh.",
    progress: 88,
    beforeSymptoms: ["Sensory overload", "Social isolation", "Sound sensitivity", "Light sensitivity"],
    afterImprovements: ["Sensory tolerance", "Social engagement", "Normal sound response", "Light adaptation"]
  }
]

const AutismPage = () => {
  const [selectedBrainArea, setSelectedBrainArea] = useState<number | null>(null)
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navigation  />
      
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
              onClick={() => router.push('/')}
              className="flex items-center space-x-2 border-emerald-200 dark:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Button>
          </motion.div>

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/50 dark:to-teal-900/50 px-8 py-4 rounded-full mb-8 border border-emerald-200 dark:border-emerald-700">
              <Sparkles className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mr-3" />
              <span className="text-emerald-700 dark:text-emerald-300 font-semibold text-lg">Revolutionary Autism & ADHD Treatment</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gray-900 dark:text-white">Understanding & Treating</span><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600">
                Autism & ADHD
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
              1 in 36 children is diagnosed with autism - a condition we're learning more about every day. 
              Discover our comprehensive approach to natural healing and transformation.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/consultation')}
                className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white px-10 py-4 rounded-full font-semibold text-lg shadow-2xl hover:shadow-emerald-500/25 transition-all flex items-center space-x-3 border border-emerald-500/20"
              >
                <Zap className="w-6 h-6" />
                <span>Begin Your Child's Healing Journey</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 px-10 py-4 rounded-full font-semibold text-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition-all flex items-center space-x-3"
              >
                <Play className="w-6 h-6" />
                <span>Watch Success Stories</span>
              </motion.button>
            </div>

            {/* Enhanced Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {autismStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center group"
                >
                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-600 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className={`w-16 h-16 bg-gradient-to-r ${stat.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl group-hover:shadow-emerald-500/25 transition-all duration-300`}>
                        <stat.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</div>
                      <p className="text-gray-600 dark:text-gray-400 font-medium mb-2">{stat.label}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">{stat.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* What is Autism Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-4 mb-8 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/50 dark:to-teal-900/50 rounded-full border border-emerald-200 dark:border-emerald-700"
              >
                <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-full p-3">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                What is Autism?
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
                Understanding autism as a neurodevelopmental difference, not a disease
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Understanding Autism</h3>
                    <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                      <p>
                        Autism is a condition that affects how a person understands the world, talks, plays, and connects with others. 
                        It's not a disease – it's a neurodevelopmental difference. That means the brain works in a unique way.
                      </p>
                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-700">
                          <h4 className="font-semibold text-emerald-700 dark:text-emerald-400 mb-2">People with autism might:</h4>
                          <ul className="text-sm space-y-1">
                            <li>• Communicate differently</li>
                            <li>• Find social situations hard</li>
                            <li>• Repeat certain behaviors</li>
                            <li>• Prefer routines</li>
                          </ul>
                        </div>
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-700">
                          <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">Important to remember:</h4>
                          <p className="text-sm">Every person with autism is different. Some may need a lot of support, others may need little to none at all.</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Early Signs to Watch For</h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-6">Autism can be seen in kids as early as 2 or 3 years old. Watch for these signs:</p>
                    <div className="space-y-3 max-h-80 overflow-y-auto">
                      {autismSigns.map((sign, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.05 }}
                          viewport={{ once: true }}
                          className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <AlertCircle className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300 text-sm">{sign}</span>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Types of Autism */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">Types of Autism Spectrum Disorder</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {autismTypes.map((type, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                  >
                    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-600 hover:shadow-xl transition-all duration-300 h-full">
                      <CardContent className="p-6">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <type.icon className="w-6 h-6 text-white" />
                          </div>
                          <h4 className="font-bold text-gray-900 dark:text-white mb-2">{type.name}</h4>
                          <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{type.description}</p>
                          <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${type.color} dark:bg-opacity-20`}>
                            {type.severity}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Brain Understanding Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-24 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/10 dark:to-teal-900/10 rounded-3xl p-8 md:p-12"
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-4 mb-8 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-800/50 dark:to-teal-800/50 rounded-full border border-emerald-200 dark:border-emerald-700"
              >
                <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-full p-3">
                  <Brain className="w-8 h-8 text-white" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Let's Understand Autism
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-4">
                Understand It's Not Misbehavior — It's the Brain's Wiring
              </p>
              <p className="text-lg text-gray-500 dark:text-gray-400 max-w-3xl mx-auto">
                Which Brain Part Controls What — And What Happens in Autism & ADHD
              </p>
            </div>

            {/* Interactive Brain Areas */}
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="grid md:grid-cols-2 gap-6">
                  {brainAreas.map((area, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02 }}
                      className="cursor-pointer"
                      onClick={() => setSelectedBrainArea(selectedBrainArea === index ? null : index)}
                    >
                      <Card className={`${area.bgColor} dark:bg-gray-800 border ${area.borderColor} dark:border-gray-700 transition-all duration-300 ${
                        selectedBrainArea === index 
                          ? 'ring-2 ring-emerald-500 shadow-2xl shadow-emerald-500/20' 
                          : 'hover:shadow-xl'
                      }`}>
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4 mb-4">
                            <div className={`w-12 h-12 bg-gradient-to-r ${area.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                              <area.icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="font-bold text-gray-900 dark:text-white">{area.name}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{area.location}</p>
                            </div>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 text-sm mb-3">{area.normalFunction}</p>
                          
                          {selectedBrainArea === index && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-600"
                            >
                              <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-700">
                                <h4 className="text-red-700 dark:text-red-400 font-semibold text-sm mb-1">In Autism:</h4>
                                <p className="text-red-600 dark:text-red-300 text-xs">{area.inAutism}</p>
                              </div>
                              <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg border border-orange-200 dark:border-orange-700">
                                <h4 className="text-orange-700 dark:text-orange-400 font-semibold text-sm mb-1">In ADHD:</h4>
                                <p className="text-orange-600 dark:text-orange-300 text-xs">{area.inADHD}</p>
                              </div>
                              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg border border-yellow-200 dark:border-yellow-700">
                                <h4 className="text-yellow-700 dark:text-yellow-400 font-semibold text-sm mb-1">Problems Caused:</h4>
                                <p className="text-yellow-600 dark:text-yellow-300 text-xs">{area.problems}</p>
                              </div>
                            </motion.div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1">
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl sticky top-8">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-4 text-center">What Parents Can Do</h3>
                    <div className="space-y-4">
                      {[
                        "Use therapies and medicines to help balance the brain and nervous system",
                        "Electro-homeopathy, calming exercises, and routine help the nervous system relax", 
                        "Use movement, rewards, and breaks for ADHD kids to keep them engaged",
                        "For Autism, help the child through repetition and sensory-friendly activities",
                        "Support their emotional growth with love, structure, and patience"
                      ].map((tip, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 flex-shrink-0" />
                          <p className="text-gray-700 dark:text-gray-300 text-sm">{tip}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>

          {/* Autism Treatment Steps Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-3 mb-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
              >
                <div className="bg-white rounded-full p-2">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-emerald-700 dark:text-emerald-400 mb-6">Our Complete Treatment Process</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
                Our comprehensive 5-step approach to treating Autism Spectrum Disorder using natural Electro Homeopathic methods. 
                Each step is carefully designed to address the unique needs of every child.
              </p>
            </div>

            <div className="space-y-16">
              {autismTreatmentSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300">
                      <CardContent className="p-8">
                        <div className="flex items-center space-x-4 mb-6">
                          <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center shadow-lg`}>
                            <step.icon className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-3 mb-2">
                              <span className="text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-1 rounded-full">
                                Step {step.step}
                              </span>
                              <span className="text-sm text-gray-500 dark:text-gray-400">{step.duration}</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{step.title}</h3>
                          </div>
                        </div>

                        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                          {step.description}
                        </p>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-900 dark:text-white">What's Included:</h4>
                          <ul className="space-y-2">
                            {step.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-center space-x-3">
                                <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                                <span className="text-gray-600 dark:text-gray-300">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {index === autismTreatmentSteps.length - 1 && (
                          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
                            <div className="flex flex-wrap gap-4">
                              <Button 
                                onClick={() => router.push('/consultation')}
                                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full"
                              >
                                <Calendar className="w-5 h-5 mr-2" />
                                Book Consultation Now
                              </Button>
                              <Button 
                                variant="outline"
                                onClick={() => window.open('tel:+919268303031', '_self')}
                                className="border-emerald-600 dark:border-emerald-500 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-full"
                              >
                                <Phone className="w-5 h-5 mr-2" />
                                Call +91 9268303031
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>

                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <ImageWithFallback
                        src={step.image}
                        alt={step.title}
                        className="rounded-2xl shadow-2xl w-full object-cover h-80"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${step.color} opacity-20 rounded-2xl`}></div>
                      <div className="absolute top-4 left-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center shadow-lg`}>
                          <span className="text-white font-bold text-lg">{step.step}</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Success Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="mt-20"
            >
              <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-none shadow-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
                <CardContent className="p-12 relative z-10">
                  <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold text-white mb-4">Autism Treatment Success Rates</h3>
                    <p className="text-blue-100 text-lg">
                      Our evidence-based approach has helped hundreds of children with autism achieve remarkable progress
                    </p>
                  </div>

                  <div className="grid md:grid-cols-4 gap-8">
                    {[
                      { icon: Brain, label: "Communication Improvement", value: "85%" },
                      { icon: Heart, label: "Social Interaction", value: "78%" },
                      { icon: Activity, label: "Behavioral Progress", value: "82%" },
                      { icon: Users, label: "Overall Development", value: "80%" }
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="text-center"
                      >
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                          <stat.icon className="w-8 h-8 text-white" />
                        </div>
                        <h4 className="text-2xl font-bold text-white mb-2">{stat.value}</h4>
                        <p className="text-blue-100 text-sm">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Treatment Benefits Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-4 mb-8 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/50 dark:to-teal-900/50 rounded-full border border-emerald-200 dark:border-emerald-700"
              >
                <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-full p-3">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                How Electro Homeopathy
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                  Supports Recovery
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
                A Natural, Gentle Approach to Unlock Your Child's Full Potential
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              {treatmentBenefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className={`${benefit.bgColor} dark:bg-gray-800 border ${benefit.borderColor} dark:border-gray-700 hover:shadow-xl transition-all duration-300 h-full`}>
                    <CardContent className="p-8">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className={`w-16 h-16 bg-gradient-to-r ${benefit.gradient} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl`}>
                          <benefit.icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{benefit.title}</h3>
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{benefit.description}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {benefit.benefits.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex items-center space-x-2 p-2 bg-white dark:bg-gray-700/50 rounded-lg border border-emerald-200 dark:border-emerald-700">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                            <span className="text-emerald-700 dark:text-emerald-400 text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Treatment Outcomes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Card className="bg-gradient-to-r from-emerald-600 to-teal-700 border border-emerald-500 shadow-2xl">
                <CardContent className="p-12">
                  <h3 className="text-3xl font-bold text-white mb-6">Proven Treatment Outcomes</h3>
                  <p className="text-emerald-100 mb-8 text-lg max-w-3xl mx-auto">
                    At Sparsh Clinic, we have successfully treated over 500 cases of autism and ADHD using our natural 
                    Electro Homeopathic approach. Here are the improvements reported by our patients:
                  </p>
                  <div className="grid md:grid-cols-3 gap-6">
                    {treatmentOutcomes.map((outcome, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: index * 0.05 }}
                        viewport={{ once: true }}
                        className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20"
                      >
                        <div className="flex items-center space-x-3">
                          <outcome.icon className="w-5 h-5 text-emerald-300 flex-shrink-0" />
                          <span className="text-white text-sm">{outcome.text}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Success Stories Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-24 bg-gradient-to-br from-gray-50 to-emerald-50 dark:from-gray-800 dark:to-emerald-900/10 rounded-3xl p-8 md:p-12"
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-4 mb-8 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-800/50 dark:to-teal-800/50 rounded-full border border-emerald-200 dark:border-emerald-700"
              >
                <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-full p-3">
                  <AwardIcon className="w-8 h-8 text-white" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Real Success Stories
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Witness the remarkable transformations of children who have found hope and healing
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {successStories.map((story, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group"
                >
                  <Card className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                    <CardHeader className="text-center pb-4">
                      <div className="relative mb-6">
                        <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-2">{story.name}</h3>
                        <p className="text-emerald-600 dark:text-emerald-400 font-semibold mb-6">{story.condition}</p>
                        
                        <div className="flex justify-center space-x-8 mb-6">
                          <div className="text-center">
                            <div className="relative">
                              <ImageWithFallback
                                src={story.beforeImage}
                                alt={`${story.name} before treatment`}
                                className="w-28 h-28 rounded-full object-cover mx-auto mb-3 border-4 border-red-300 shadow-xl"
                              />
                              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center border-2 border-white">
                                <span className="text-white text-xs font-bold">B</span>
                              </div>
                            </div>
                            <span className="text-xs text-red-600 dark:text-red-400 font-medium">Before</span>
                          </div>
                          
                          <div className="flex items-center">
                            <ArrowRight className="w-8 h-8 text-emerald-500 animate-pulse" />
                          </div>
                          
                          <div className="text-center">
                            <div className="relative">
                              <ImageWithFallback
                                src={story.afterImage}
                                alt={`${story.name} after treatment`}
                                className="w-28 h-28 rounded-full object-cover mx-auto mb-3 border-4 border-emerald-300 shadow-xl"
                              />
                              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white">
                                <span className="text-white text-xs font-bold">A</span>
                              </div>
                            </div>
                            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">After</span>
                          </div>
                        </div>

                        <div className="mb-6">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
                            <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{story.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 border border-gray-300 dark:border-gray-600">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${story.progress}%` }}
                              transition={{ duration: 2, delay: index * 0.3 }}
                              viewport={{ once: true }}
                              className="bg-gradient-to-r from-emerald-500 to-teal-600 h-4 rounded-full flex items-center justify-end pr-2"
                            >
                              <div className="w-2 h-2 bg-white rounded-full shadow-lg"></div>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4 p-6">
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-200 dark:border-red-700">
                          <h4 className="font-semibold text-red-700 dark:text-red-400 mb-2 text-sm">Before:</h4>
                          <ul className="space-y-1">
                            {story.beforeSymptoms.map((symptom, i) => (
                              <li key={i} className="text-xs text-red-600 dark:text-red-300 flex items-center">
                                <div className="w-1 h-1 bg-red-500 rounded-full mr-2"></div>
                                {symptom}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-700">
                          <h4 className="font-semibold text-emerald-700 dark:text-emerald-400 mb-2 text-sm">After:</h4>
                          <ul className="space-y-1">
                            {story.afterImprovements.map((improvement, i) => (
                              <li key={i} className="text-xs text-emerald-600 dark:text-emerald-300 flex items-center">
                                <CheckCircle className="w-2 h-2 text-emerald-500 mr-2" />
                                {improvement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-700">
                        <h4 className="font-semibold text-emerald-700 dark:text-emerald-400 mb-2 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Improvement:
                        </h4>
                        <p className="text-emerald-600 dark:text-emerald-300 text-sm">{story.improvement}</p>
                      </div>
                      
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-700">
                        <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2 flex items-center">
                          <Clock className="w-4 h-4 mr-2" />
                          Timeline:
                        </h4>
                        <p className="text-blue-600 dark:text-blue-300 text-sm">{story.timeline}</p>
                      </div>
                      
                      <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl border border-gray-200 dark:border-gray-600">
                        <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center">
                          <Heart className="w-4 h-4 mr-2" />
                          Parent's Words:
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 italic text-sm">"{story.testimonial}"</p>
                      </div>

                      <div className="flex items-center justify-center pt-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-4 mb-8 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/50 dark:to-teal-900/50 rounded-full border border-emerald-200 dark:border-emerald-700"
              >
                <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-full p-3">
                  <HelpCircle className="w-8 h-8 text-white" />
                </div>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Autism & ADHD FAQ
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Common questions about autism, ADHD, and our treatment approach
              </p>
            </div>

            <div className="space-y-6">
              {autismFAQs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-600 hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-0">
                      <motion.button
                        onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                        className="w-full p-8 text-left focus:outline-none hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
                        whileHover={{ backgroundColor: "rgba(236, 253, 245, 0.3)" }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-6">
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${faq.gradient} flex items-center justify-center shadow-lg`}>
                              <faq.icon className="w-8 h-8 text-white" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                {faq.question}
                              </h3>
                            </div>
                          </div>
                          <motion.div
                            animate={{ rotate: openFAQ === index ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center shadow-md"
                          >
                            <ChevronDown className="w-6 h-6 text-white" />
                          </motion.div>
                        </div>
                      </motion.button>

                      {openFAQ === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-8 pb-8">
                            <div className="bg-gray-50 dark:bg-gray-700/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-600">
                              <div className="prose prose-lg max-w-none">
                                {faq.answer.split('\n').map((paragraph, pIndex) => (
                                  <p key={pIndex} className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 last:mb-0">
                                    {paragraph.startsWith('•') ? (
                                      <span className="flex items-start space-x-3">
                                        <CheckCircle className="w-5 h-5 text-emerald-500 mt-1 flex-shrink-0" />
                                        <span>{paragraph.substring(1).trim()}</span>
                                      </span>
                                    ) : (
                                      paragraph
                                    )}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="p-12 bg-gradient-to-br from-emerald-600 to-teal-700 border border-emerald-500 shadow-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-teal-600/10"></div>
              <CardContent className="p-0 space-y-8 relative z-10">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center justify-center p-4 mb-8 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
                >
                  <Lightbulb className="w-8 h-8 text-white" />
                </motion.div>

                <div>
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    Don't Wait – Act Early!
                  </h2>
                  <p className="text-xl text-emerald-100 mb-8 max-w-3xl mx-auto leading-relaxed">
                    If you're concerned about your child's development, talk to our expert team. 
                    Early intervention leads to better long-term results. Every child deserves a chance to live a happy, fulfilling life.
                  </p>
                  <p className="text-lg text-emerald-200 mb-8">
                    <strong className="text-white">You are not alone</strong> – support is available at Sparsh.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-6 mb-8">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push('/consultation')}
                    className="bg-white text-emerald-700 px-12 py-5 rounded-full font-semibold text-lg shadow-2xl hover:shadow-white/25 transition-all flex items-center space-x-3"
                  >
                    <Calendar className="w-6 h-6" />
                    <span>Talk to Our Expert Team</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="border-2 border-white text-white px-12 py-5 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors flex items-center space-x-3"
                  >
                    <Phone className="w-6 h-6" />
                    <span>Call +91 9268303031</span>
                  </motion.button>
                </div>

                {/* Contact Information */}
                <div className="grid md:grid-cols-2 gap-8 mt-12">
                  <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-white mb-4">New Delhi - Tri Nagar</h3>
                      <div className="space-y-2 text-emerald-100">
                        <p>2468/194, Onkar Nagar A, Tri Nagar</p>
                        <p>New Delhi 110035</p>
                        <p className="flex items-center"><Phone className="w-4 h-4 mr-2" /> +91 9268303031</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-white mb-4">New Delhi - Rohini</h3>
                      <div className="space-y-2 text-emerald-100">
                        <p>A2-154, Rohini Sector-8</p>
                        <p>New Delhi 110085</p>
                        <p className="flex items-center"><Phone className="w-4 h-4 mr-2" /> +91 9268303031</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="text-center pt-8">
                  <p className="text-emerald-200">
                    <strong className="text-white">Remember:</strong> Early support, understanding, and love can go a long way. ❤️
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>

      <Footer  />
    </div>
  )
}

export default AutismPage