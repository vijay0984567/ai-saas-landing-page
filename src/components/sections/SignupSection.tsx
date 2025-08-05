"use client"

import { FormEvent } from "react"
import { toast } from "react-toastify"

export default function SignupSection() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    toast.success("Thanks for signing up! 🎉")
  }

  return (
    <section
      id="signup"
      className="min-h-screen flex flex-col items-center justify-center px-4 py-16 bg-gradient-to-br from-purple-900 via-slate-900 to-black"
    >
      <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-center">
        Start Your Free Trial
      </h2>
      <form
        className="w-full max-w-md space-y-6"
        onSubmit={handleSubmit}
      >
        <input
          type="email"
          required
          placeholder="Enter your email"
          className="w-full px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          type="submit"
          className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 transition font-semibold text-lg"
        >
          Sign Up Free
        </button>
      </form>
    </section>
  )
}
