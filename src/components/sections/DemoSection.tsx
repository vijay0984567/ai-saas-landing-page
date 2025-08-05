"use client"

export default function DemoSection() {
  return (
    <section
      id="demo"
      className="min-h-screen flex flex-col items-center justify-center px-4 py-16 bg-gradient-to-br from-black via-slate-900 to-purple-900"
    >
      <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-center">
        Watch the Demo
      </h2>
      <div className="w-full max-w-4xl aspect-video shadow-2xl rounded-2xl overflow-hidden border border-white/20">
        <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/QZHjTPC6kfU"
          title="Demo Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  )
}
