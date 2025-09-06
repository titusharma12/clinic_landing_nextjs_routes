import { FileText, CreditCard, MessageCircle, Video, Truck } from 'lucide-react'

export const consultationSteps = [
  {
    number: 1,
    icon: FileText,
    title: "Share Your Basic Details",
    description: "To begin, kindly share the following information:",
    details: [
      "Guardian's Full Name",
      "Child's Full Name", 
      "Child's Age",
      "Symptoms",
      "Complete Address (with PIN code)"
    ],
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-700",
    duration: "2-3 minutes"
  },
  {
    number: 2,
    icon: CreditCard,
    title: "Pay the Consultation Fee",
    description: "Once your details are submitted, please proceed to pay the consultation fee:",
    details: ["₹500"],
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-50",
    textColor: "text-blue-700",
    duration: "1-2 minutes"
  },
  {
    number: 3,
    icon: MessageCircle,
    title: "Executive Will Connect With You",
    description: "Within 24 hours of completing Steps 1 & 2, a medical executive will reach out to you. They will:",
    details: [
      "Confirm your details",
      "Take some case history",
      "Request 3–4 short videos of your child"
    ],
    videoRequirements: [
      "📹 Name Response (calling the child's name)",
      "📹 Child doing any activity (e.g., playing, writing)",
      "📹 Speech/Verbal Status",
      "📹 Sensory issues or hyperactivity (if any)"
    ],
    color: "from-purple-500 to-pink-600",
    bgColor: "bg-purple-50",
    textColor: "text-purple-700",
    duration: "Within 24 hours"
  },
  {
    number: 4,
    icon: Video,
    title: "Doctor Consultation (Within 3 Working Days)",
    description: "After reviewing your child's case, our team will schedule a detailed video consultation with Dr. Sparsh or a senior doctor via Google Meet or Zoom within 3 working days.",
    details: [
      "Symptoms and concerns will be discussed",
      "All doubts will be taken",
      "A personalized treatment and therapy plan will be shared"
    ],
    color: "from-orange-500 to-red-600",
    bgColor: "bg-orange-50",
    textColor: "text-orange-700",
    duration: "45-60 minutes"
  },
  {
    number: 5,
    icon: Truck,
    title: "Medicine Dispatch & Guidance",
    description: "Once treatment is finalized, your child's medicines will be couriered to the provided address (India & select international locations).",
    details: [
      "A medical executive will contact you",
      "Dosage instructions and usage schedule will be clearly explained"
    ],
    color: "from-green-500 to-emerald-600",
    bgColor: "bg-green-50",
    textColor: "text-green-700",
    duration: "2-5 business days"
  }
]

export const clinicLocations = [
  {
    name: "Tri Nagar Branch",
    address: "2468/194, Onkar Nagar A, Tri Nagar, Delhi-110035",
    phone: "+91 9268303031",
    timings: "10:00 AM – 2:00 PM & 5:00 PM – 8:00 PM (Mon–Sat)"
  },
  {
    name: "Rohini Branch", 
    address: "A2/154, Sector 8, Rohini, Delhi-110085",
    phone: "+91 9268303031",
    timings: "10:00 AM – 2:00 PM & 5:00 PM – 8:00 PM (Mon–Sat)"
  }
]