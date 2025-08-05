"use client"

import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"

const pricingPlans = [
  {
    name: "Starter",
    price: "$0",
    features: [
      "Basic AI tools",
      "Up to 1 user",
      "Limited analytics",
      "Email support",
    ],
    buttonText: "Get Started",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    features: [
      "Full AI suite",
      "Up to 5 users",
      "Advanced analytics",
      "Priority support",
      "Custom branding",
    ],
    buttonText: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Contact Us",
    features: [
      "Unlimited users",
      "Dedicated AI tuning",
      "Custom integrations",
      "24/7 premium support",
      "Compliance assistance",
    ],
    buttonText: "Contact Sales",
    highlight: false,
  },
]

export default function PricingSection() {
  return (
    <section className="relative py-24 px-4 bg-gradient-to-br from-slate-950 via-purple-950 to-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Plans That Grow With You
        </motion.h2>
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
          Choose the plan that’s right for your business.
        </p>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative p-8 rounded-3xl border border-white/10 backdrop-blur-md shadow-xl bg-white/5 hover:border-purple-500 hover:shadow-2xl transition ${
                plan.highlight
                  ? "ring-2 ring-purple-500 scale-[1.02]"
                  : ""
              }`}
            >
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <p className="text-4xl font-extrabold mb-6">{plan.price}</p>

              <ul className="text-sm space-y-4 text-left mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 font-semibold text-white hover:opacity-90 transition">
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
