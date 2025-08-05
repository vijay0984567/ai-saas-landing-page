"use client"

import { motion } from "framer-motion"

const blogPosts = [
  {
    title: "5 Ways AI is Revolutionizing Digital Marketing",
    excerpt: "Explore how AI tools like ADmyBRAND are streamlining workflows, boosting conversions, and reducing costs.",
    link: "#",
    date: "Aug 5, 2025",
  },
  {
    title: "Getting Started with ADmyBRAND AI Suite",
    excerpt: "Learn how to onboard your team, set up campaigns, and use analytics in less than 10 minutes.",
    link: "#",
    date: "Aug 3, 2025",
  },
  {
    title: "AI vs Manual Marketing: Real Cost Comparison",
    excerpt: "See detailed stats comparing traditional marketing efforts vs. AI-assisted automation.",
    link: "#",
    date: "Aug 1, 2025",
  },
]

export default function BlogSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#2a0055] via-[#3d0075] to-[#1e003a] text-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <motion.h2
          className="text-4xl font-bold sm:text-5xl mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          From Our Blog
        </motion.h2>
        <p className="text-slate-300 mb-12 max-w-xl mx-auto">
          Learn how to grow faster with AI-driven marketing strategies and success stories.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, idx) => (
            <motion.div
              key={idx}
              className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 text-left transition duration-300"
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-xs text-purple-300 mb-1">{post.date}</p>
              <h3 className="text-lg font-semibold mb-2 text-white">{post.title}</h3>
              <p className="text-sm text-slate-300 mb-4">{post.excerpt}</p>
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:underline text-sm font-medium"
              >
                Read More →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
