"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type Testimonial = {
  image: string;
  quote: string;
  name: string;
  role: string;
};

const testimonials: Testimonial[] = [
  {
    image: "/aarav.jpg",
    quote:
      "The ADmyBRAND AI Suite completely transformed our campaigns. From automation to real-time insights – it’s magic!",
    name: "Aarav Mehta",
    role: "CMO, FinEdge",
  },
  {
    image: "/ritika.jpg",
    quote:
      "I never imagined growth could be this easy. We launched 3x faster with zero dev time using their no-code templates!",
    name: "Ritika Singh",
    role: "Founder, GlowSkin",
  },
  {
    image: "/pranav.jpg",
    quote:
      "Brilliant features and seamless UX. Our conversions grew by 42% in the first month. Absolutely game-changing!",
    name: "Pranav Suri",
    role: "Growth Lead, SaaSBuddy",
  },
  {
    image: "/sneha.jpg",
    quote:
      "A powerful tool that saved us hours every week. The automation alone pays for itself!",
    name: "Sneha Reddy",
    role: "Marketing Director, BrightTech",
  },
  {
    image: "/rahul.jpg",
    quote:
      "From setup to support, it’s been effortless. Our team is more productive than ever.",
    name: "Rahul Kapoor",
    role: "Operations Head, ScaleOps",
  },
  {
    image: "/maya.jpg",
    quote:
      "The best investment we made this year. Data, insights, and automation in one beautiful dashboard.",
    name: "Maya Desai",
    role: "Product Manager, Zenly",
  },
];

const groupTestimonials = <T,>(arr: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );

const groupedTestimonials: Testimonial[][] = groupTestimonials(
  testimonials,
  3
);

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-slate-950 via-purple-950 to-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Loved by Innovators
        </motion.h2>
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
          Hear what modern teams are saying about our AI-powered marketing suite.
        </p>

        <div className="mt-16">
          <Swiper
            pagination={{ el: ".custom-pagination", clickable: true }}
            modules={[Pagination]}
            spaceBetween={40}
            slidesPerView={1}
          >
            {groupedTestimonials.map((group, idx) => (
              <SwiperSlide key={idx}>
                <div className="grid gap-8 md:grid-cols-3">
                  {group.map((testimonial, i) => (
                    <motion.div
                      key={testimonial.name}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: i * 0.2 }}
                      className="bg-white/10 border border-white/10 rounded-2xl p-6 hover:border-purple-500 transition text-left backdrop-blur-sm"
                    >
                      <div className="flex justify-center">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={64}
                          height={64}
                          className="rounded-full mb-4"
                        />
                      </div>
                      <Quote className="text-purple-400 w-6 h-6 mb-4 mx-auto" />
                      <p className="text-slate-300 mb-6 text-sm">
                        “{testimonial.quote}”
                      </p>
                      <h4 className="text-lg font-semibold">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-slate-400">{testimonial.role}</p>
                    </motion.div>
                  ))}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Pagination Dots */}
          <div className="custom-pagination mt-10 flex justify-center space-x-2" />
        </div>
      </div>
    </section>
  );
}
