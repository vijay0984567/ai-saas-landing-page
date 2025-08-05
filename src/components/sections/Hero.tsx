"use client"

import type React from "react"

import { motion } from "framer-motion"
import { ArrowRight, Play, Sparkles, Zap, TrendingUp, BarChart3 } from "lucide-react"
import Image from "next/image"

interface HeroSectionProps {
  headline?: string
  highlightedText?: string
  subheading?: string
  primaryCTA?: {
    text: string
    href: string
  }
  secondaryCTA?: {
    text: string
    href: string
  }
  dashboardImage?: string
}

const defaultProps: HeroSectionProps = {
  headline: "Unleash AI-Driven Growth for Your",
  highlightedText: "Brand",
  subheading:
    "Transform your marketing with our comprehensive AI suite. Automate campaigns, personalize customer experiences, and scale your business with intelligent insights.",
  primaryCTA: {
    text: "Try Free",
    href: "#signup",
  },
  secondaryCTA: {
    text: "Watch Demo",
    href: "#demo",
  },
  dashboardImage: "/hero-dashboard.png",
}

const FloatingCard = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{
      opacity: 1,
      y: 0,
      rotate: [0, 1, -1, 0],
    }}
    transition={{
      duration: 0.8,
      delay,
      rotate: {
        duration: 6,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    }}
    className={`absolute ${className}`}
  >
    {children}
  </motion.div>
)

export default function HeroSection(props: HeroSectionProps = {}) {
  const { headline, highlightedText, subheading, primaryCTA, secondaryCTA, dashboardImage } = {
    ...defaultProps,
    ...props,
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Glassmorphism Background Layers */}
      <div className="absolute inset-0">
        {/* Primary gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20" />

        {/* Secondary gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-tl from-cyan-500/10 via-transparent to-violet-500/10" />

        {/* Blur overlay */}
        <div className="absolute inset-0 backdrop-blur-[1px]" />

        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-pink-500/30 to-cyan-500/30 rounded-full blur-3xl"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left space-y-8"
          >
            {/* Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
              >
                <span className="text-white">{headline} </span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="relative inline-block"
                >
                  <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {highlightedText}
                  </span>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="absolute -top-2 -right-2"
                  >
                    <Sparkles className="w-6 h-6 text-yellow-400" />
                  </motion.div>
                </motion.span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed"
              >
                {subheading}
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              {/* Primary CTA */}
              <motion.a
                href={primaryCTA?.href}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                role="button"
                aria-label={`${primaryCTA?.text} - Start your free trial`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2">
                  {primaryCTA?.text}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </motion.a>

              {/* Secondary CTA */}
              <motion.a
                href={secondaryCTA?.href}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl hover:bg-white/20 transition-all duration-300"
                role="button"
                aria-label={`${secondaryCTA?.text} - View product demonstration`}
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                {secondaryCTA?.text}
              </motion.a>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-400"
            >
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span>AI-Powered</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span>Growth Focused</span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-400" />
                <span>Data-Driven</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Main Dashboard Card */}
            <div className="relative">
              {/* Neumorphic Glass Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl"
                style={{
                  boxShadow: `
                    0 8px 32px rgba(0, 0, 0, 0.3),
                    inset 0 1px 0 rgba(255, 255, 255, 0.2),
                    inset 0 -1px 0 rgba(0, 0, 0, 0.1)
                  `,
                }}
              >
                {/* Dashboard Image */}
                <div className="relative overflow-hidden rounded-2xl">
                  <Image
                    src={dashboardImage || ""}
                    alt="Dashboard Preview"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                    priority
                  />

                  {/* Overlay gradient for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>

                {/* Glowing effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl -z-10" />
              </motion.div>

              {/* Floating UI Elements */}
              <FloatingCard delay={1} className="top-16 -left-1 lg:-left-20">
                <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl p-3 shadow-lg">
                  <div className="flex items-center gap-2 text-white text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span>AI Active</span>
                  </div>
                </div>
              </FloatingCard>

              <FloatingCard delay={1.2} className="top-16 -right-4 lg:-right-14">
                <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl p-3 shadow-lg">
                  <div className="text-white text-sm">
                    <div className="font-semibold">+247%</div>
                    <div className="text-xs text-slate-300">Growth</div>
                  </div>
                </div>
              </FloatingCard>

              <FloatingCard delay={1.4} className="bottom-16 -left-4 lg:-left-16">
                <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl p-3 shadow-lg">
                  <div className="flex items-center gap-2 text-white text-sm">
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                    <span>Smart Insights</span>
                  </div>
                </div>
              </FloatingCard>

              <FloatingCard delay={1.6} className="bottom-16 -right-6 lg:-right-12">
                <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl p-4 shadow-lg">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-white" />
                  </div>
                </div>
              </FloatingCard>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent" />
    </section>
  )
}
