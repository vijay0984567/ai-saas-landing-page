"use client";

import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0F031E] text-gray-300 py-12 px-4 md:px-12 lg:px-32">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-600 pb-8">
        <div>
          <h4 className="text-white font-bold text-lg mb-2">ADmyBRAND</h4>
          <p className="text-sm">Empowering marketers and founders with AI automation and intelligent tools to scale faster.</p>
        </div>
        <div>
          <h4 className="text-white font-bold text-lg mb-2">Links</h4>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">Features</li>
            <li className="hover:text-white cursor-pointer">Pricing</li>
            <li className="hover:text-white cursor-pointer">Testimonials</li>
            <li className="hover:text-white cursor-pointer">FAQs</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-lg mb-2">Follow Us</h4>
          <div className="flex space-x-4">
            <FaTwitter className="cursor-pointer hover:text-white" />
            <FaFacebookF className="cursor-pointer hover:text-white" />
            <FaInstagram className="cursor-pointer hover:text-white" />
            <FaLinkedinIn className="cursor-pointer hover:text-white" />
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold text-lg mb-2">Contact</h4>
          <p>Email: support@admybrand.ai</p>
          <p>Phone: +91 9876543210</p>
          <p>Address: Bangalore, India</p>
        </div>
      </div>
      <div className="text-center text-sm pt-6 text-gray-500">
        &copy; {new Date().getFullYear()} ADmyBRAND. All rights reserved.
      </div>
    </footer>
  );
}
