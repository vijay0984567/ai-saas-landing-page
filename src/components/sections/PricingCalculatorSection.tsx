"use client"

import { useState } from "react"
import { motion } from "framer-motion"

export default function PricingCalculatorSection() {
  const [users, setUsers] = useState(1)
  const [analytics, setAnalytics] = useState(false)
  const [support, setSupport] = useState("standard")

  const calculatePrice = () => {
    let base = 20
    base += users * 10
    if (analytics) base += 30
    if (support === "priority") base += 40
    if (support === "premium") base += 70
    return base
  }

  return (
    <section className="py-24 bg-gradient-to-br from-[#1f013d] via-[#190031] to-[#120029] text-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <motion.h2
          className="text-4xl font-bold sm:text-5xl mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Interactive Pricing Calculator
        </motion.h2>

        <p className="text-slate-300 mb-12">
          Customize your needs and see your price in real-time.
        </p>

        <div className="grid gap-8 md:grid-cols-2 bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl">
          {/* Inputs */}
          <div className="space-y-6 text-left">
            <div>
              <label className="block mb-2">👥 Number of users: {users}</label>
              <input
                type="range"
                min={1}
                max={100}
                value={users}
                onChange={(e) => setUsers(Number(e.target.value))}
                className="w-full accent-purple-400"
              />
            </div>

            <div>
              <label className="block mb-2">📊 Include Advanced Analytics?</label>
              <input
                type="checkbox"
                checked={analytics}
                onChange={() => setAnalytics(!analytics)}
              />{" "}
              Yes
            </div>

            <div>
              <label className="block mb-2">📞 Support Level:</label>
              <select
                value={support}
                onChange={(e) => setSupport(e.target.value)}
                className="w-full bg-black/60 text-white border border-white/20 rounded-lg p-2"
              >
                <option value="standard">Standard</option>
                <option value="priority">Priority</option>
                <option value="premium">Premium</option>
              </select>
            </div>
          </div>

          {/* Output */}
          <div className="flex flex-col items-center justify-center text-3xl font-bold">
            <p className="text-slate-300 text-lg mb-4">Estimated Monthly Price</p>
            <motion.div
              key={calculatePrice()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-purple-400"
            >
              ${calculatePrice()}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
