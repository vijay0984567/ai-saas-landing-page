"use client"

import { motion } from "framer-motion"
import { Brain, Rocket, ShieldCheck, Zap, BarChart, Settings } from "lucide-react"

const features = [
  {
    title: "AI-Powered Campaigns",
    description: "Automatically generate, test, and optimize marketing campaigns using cutting-edge AI models.",
    icon: Brain,
  },
  {
    title: "1-Click Automation",
    description: "Automate repetitive tasks with a single click to save time and increase productivity.",
    icon: Zap,
  },
  {
    title: "Enterprise-Grade Security",
    description: "All your data is secured using top-tier encryption and compliance standards.",
    icon: ShieldCheck,
  },
  {
    title: "Smart Insights",
    description: "Get real-time actionable insights to make smarter marketing decisions.",
    icon: BarChart,
  },
  {
    title: "Rapid Launch",
    description: "Launch your next campaign in minutes with pre-built AI templates.",
    icon: Rocket,
  },
  {
    title: "No-Code Customization",
    description: "Customize everything visually – no coding needed.",
    icon: Settings,
  },
]

export default function FeaturesSection() {
  return (
    <section className="relative py-24 min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Gradient Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20" />
        <div className="absolute inset-0 bg-gradient-to-tl from-cyan-500/10 via-transparent to-violet-500/10" />
        <div className="absolute inset-0 backdrop-blur-[1px]" />

        {/* Animated Orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-pink-500/30 to-cyan-500/30 rounded-full blur-3xl"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Powerful Features Built for Growth
        </motion.h2>
        <p className="mt-4 text-slate-300 max-w-2xl mx-auto text-lg">
          Everything you need to automate, analyze, and accelerate your marketing efforts – in one suite.
        </p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/5 p-6 rounded-xl shadow-xl backdrop-blur-md border border-white/10 hover:border-purple-400 hover:shadow-2xl transition"
            >
              <feature.icon className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
