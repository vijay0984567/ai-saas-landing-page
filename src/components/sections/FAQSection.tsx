"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What is ADmyBRAND AI Suite?",
    answer:
      "ADmyBRAND AI Suite is an all-in-one marketing automation platform that uses artificial intelligence to help marketers design, launch, and optimize campaigns with minimal effort. It combines data-driven insights, content generation, and smart analytics to make your marketing smarter and more effective.",
  },
  {
    question: "Can I use it without coding experience?",
    answer:
      "Absolutely. ADmyBRAND AI Suite is designed for both technical and non-technical users. With its intuitive drag-and-drop interfaces, pre-built templates, and intelligent recommendations, anyone can launch a professional campaign without writing a single line of code.",
  },
  {
    question: "How secure is my data?",
    answer:
      "Security is our top priority. We use industry-standard encryption, secure servers, and regular audits to ensure your data is protected at all times. You own your data, and we never share it with third parties without your explicit consent.",
  },
  {
    question: "Do you offer custom enterprise solutions?",
    answer:
      "Yes. For larger organizations or specific use-cases, we offer tailored enterprise solutions with dedicated onboarding, support, custom integrations, and feature enhancements. Contact our enterprise team to discuss your requirements.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-gradient-to-b from-[#180030] via-[#1f003c] to-[#140026] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold sm:text-5xl mb-4">Frequently Asked Questions</h2>
        <p className="text-slate-400 mb-12">Everything you need to know before getting started.</p>

        <div className="space-y-4 text-left">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-lg transition-all duration-300 p-6 cursor-pointer bg-[#240542] hover:bg-[#2f0860]`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                <span className="text-xl text-purple-300">{openIndex === index ? "−" : "+"}</span>
              </div>
              {openIndex === index && (
                <p className="mt-4 text-slate-300">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
