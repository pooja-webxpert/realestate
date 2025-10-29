"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Star,
  User,
  Mail,
  Pencil,
  MapPin,
  BedDouble,
  Bath,
  Home,
} from "lucide-react";

const properties = [
  {
    id: 1,
    title: "Palm Harbor",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: "980 sqft",
    image: "/harbor.png",
  },
  {
    id: 2,
    title: "Beverly Springfield",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: "980 sqft",
    image: "/springfield.png",
  },
  {
    id: 3,
    title: "Faulkner Ave",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: "980 sqft",
    image: "/faulkneree.png",
  },
  {
    id: 4,
    title: "St. Crystal",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: "980 sqft",
    image: "/crystal.png",
  },
  {
    id: 5,
    title: "Cove Red",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: "980 sqft",
    image: "/month-red.png",
  },
  {
    id: 6,
    title: "Tarpon Bay",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: "980 sqft",
    image: "/tarbon-by.png",
  },
];

const Buy = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <>
      {/* ====== ABOUT US SECTION ====== */}
      <div className="relative text-white py-24 overflow-hidden aboutus">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="text-[80px] font-bold mb-4">Buy</h1>
          <div className="flex justify-center items-center space-x-2 text-gray-300 text-lg">
            <Link href="/" className="hover:text-[#E65512] transition">
              Home
            </Link>
             <span className="text-[#fff]">›</span>
            <span>Buy</span>
          </div>
        </div>
      </div>

      {/* ====== FEATURED PROPERTIES ====== */}
      <div className="w-full py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-[40px] font-bold text-[#011143] mb-2">
            Featured Properties
          </h2>
          <p className="text-[16px]  mx-auto mb-12 text-[#333333] font-normal leading-relaxed">
            Real estate is a lucrative industry that involves buying, selling, and renting properties.
            Explore some of our most popular and hand-picked homes below.
          </p>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {properties.map((item) => (
    <div
      key={item.id}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-transparent hover:border-[#E65512] group"
    >
      {/* ===== IMAGE SECTION ===== */}
      <div className="relative w-full h-[230px] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-[#E65512] text-white text-sm px-3 py-1 rounded">
          Popular
        </div>
      </div>

      {/* ===== CONTENT SECTION ===== */}
      <div className="text-left p-5 bg-[#E6E8EE]">
        <h3 className="text-[#011143] font-semibold text-[16px] mb-2">
          {item.price}
        </h3>
        <h2 className="text-[#011143] text-lg font-bold mb-1">
          {item.title}
        </h2>
        <p className="text-gray-500 text-sm flex items-center gap-1 mb-4">
          <MapPin size={14} className="text-[#E65512]" />
          {item.address}
        </p>

        <div className="flex items-center justify-between text-gray-500 text-sm border-t pt-3">
          <div className="flex items-center gap-1">
            <BedDouble size={15} className="text-[#E65512]" />
            <span>{item.beds} beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath size={15} className="text-[#E65512]" />
            <span>{item.baths} baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Home size={15} className="text-[#E65512]" />
            <span>{item.sqft}</span>
          </div>
        </div>
      </div>
    </div>
  ))}
</div>

        </div>
      </div>

      {/* ====== HOW IT WORKS ====== */}
      <div className="w-full bg-white pt-20 pb-40 ">
        <div className="max-w-[1000px] mx-auto text-center px-6">
          <h2 className="text-[36px] font-extrabold text-[#011143] mb-2">
            How It Works
          </h2>
          <p className="text-gray-500 max-w-[600px] mx-auto mb-12 text-[15px] leading-relaxed">
            A great platform to buy, sell, and rent your properties without any agents or commissions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mt-10">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[90px] h-[90px]">
                <img
                  src="/Evaluate.png"
                  alt="Evaluate"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#011143] font-semibold text-lg mb-2 mt-4">
                Evaluate Property
              </h3>
              <p className="text-gray-500 text-sm max-w-[260px]">
                Start by checking your property value or browsing available listings near you.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[90px] h-[90px]">
                <img
                  src="/Meeting.png"
                  alt="Meeting"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#011143] font-semibold text-lg mb-2 mt-4">
                Meeting with Agent
              </h3>
              <p className="text-gray-500 text-sm max-w-[260px]">
                Get connected with verified agents who guide you through the entire process.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[90px] h-[90px]">
                <img
                  src="/Deal.png"
                  alt="Deal"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#011143] font-semibold text-lg mb-2 mt-4">
                Close the Deal
              </h3>
              <p className="text-gray-500 text-sm max-w-[260px]">
                Finalize paperwork easily and move into your dream property quickly.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* ====== APPOINTMENT FORM ====== */}
            <div className="flex items-center justify-center p-20 appointment">
              <div className="max-w-[1200px] w-full mx-auto">
                {/* Header */}
                <div className="text-center mb-10">
                  <p className="text-base text-[#E65512] font-bold">
                    Fill up the form quickly
                  </p>
                  <h2 className="text-[#011143] font-bold text-[40px]">
                    Get Appointment
                  </h2>
                  <p className="text-[#333333] mt-2 text-base">
                    Real estate is a lucrative industry involving buying, selling and
                    renting of properties.<br /> It’s where dreams meet reality.
                  </p>
                </div>
      
                {/* Form */}
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
                    {/* Name */}
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full px-4 py-3 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <User className="w-5 h-5 absolute top-3 right-3 text-[#333333]" />
                    </div>
      
                    {/* Email */}
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full px-4 py-3 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <Mail className="w-5 h-5 absolute top-3 right-3 text-[#333333]" />
                    </div>
      
                    {/* Date */}
                    <div className="relative">
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
      
                    {/* Time */}
                    <div className="relative">
                      <input
                        type="time"
                        className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>
      
                  {/* Message */}
                  <div className="relative">
                    <textarea
                      placeholder="Write Message"
                      className="w-full px-4 py-3 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500 h-32 resize-none"
                    />
                    <Pencil className="w-5 h-5 absolute top-3 right-3 text-[#333333]" />
                  </div>
      
                  {/* Button */}
                  <div className="text-center pt-4">
                    <button
                      type="submit"
                      className="bg-[#E65512] hover:bg-orange-700 text-white px-6 py-3 rounded font-semibold transition"
                    >
                      GET AN SCHEDULE →
                    </button>
                  </div>
                </form>
              </div>
            </div>
    </>
  );
};

export default Buy;
