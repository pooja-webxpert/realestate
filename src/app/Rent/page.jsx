"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, BedDouble, Bath, Home, User, Mail, Pencil } from "lucide-react";

const properties = [
  {
    id: 1,
    title: "Palm Harbor",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/plm-bg.png",
  },
  {
    id: 2,
    title: "Beverly Springfield",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/beverly.png",
  },
  {
    id: 3,
    title: "Faulkner Ave",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/faulkner.png",
  },
  {
    id: 4,
    title: "St. Crystal",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/st-crystal.png",
  },
  {
    id: 5,
    title: "Cove Red",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/covered.png",
  },
  {
    id: 6,
    title: "Tarpon Bay",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/tarbon.png",
  },
  {
    id: 7,
    title: "Palm Harbor",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/palm.png",
  },
  {
    id: 8,
    title: "Beverly Springfield",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/beverly-fg .png",
  },
  {
    id: 9,
    title: "Faulkner Ave",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/smiller.png",
  },
  {
    id: 10,
    title: "St. Crystal",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/seveller.png",
  },
  {
    id: 11,
    title: "Cove Red",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/har-bor.png",
  },
  {
    id: 12,
    title: "Tarpon Bay",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    price: "$4,500/Month",
    beds: 4,
    baths: 3,
    area: "980 sqft",
    image: "/bay-se.png",
  },
];

const Rent = () => {
  return (
    <>
      {/* ====== TOP SECTION ====== */}
      <div className="relative text-white py-24 overflow-hidden aboutus bg-[#011143]">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="text-[80px] font-bold mb-4">Rent</h1>
          <div className="flex justify-center items-center space-x-2 text-gray-300 text-lg">
            <Link href="/" className="hover:text-[#E65512] transition">
              Home
            </Link>
             <span className="text-[#fff]">›</span>
            <span>Rent</span>
          </div>
        </div>
      </div>

      {/* ====== PROPERTIES SECTION ====== */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4">
          {/* SECTION TITLE */}
          <div className="text-center mb-12">
            <p className="text-[#E65512] font-semibold mb-2">Our Properties</p>
            <h2 className="text-[#011143] text-4xl font-bold">
              Making Your Dream Home a Reality
            </h2>
          </div>

          {/* PROPERTY GRID */}
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  {properties.map((item) => (
    <div
      key={item.id}
      className="bg-white rounded-2xl overflow-hidden border border-transparent hover:border-[#E65512] transition-all duration-300 group"
    >
      {/* Image */}
      <div className="relative w-full h-56 overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
        <span className="absolute top-3 left-3 bg-[#E65512] text-white text-sm font-semibold px-3 py-1 rounded">
          Popular
        </span>
      </div>

      {/* Content */}
      <div className="p-6 bg-[#E6E8EE]">
        <p className="text-[#011143] font-semibold text-lg mb-1">
          {item.price}
        </p>
        <h3 className="text-xl font-bold text-[#011143] mb-1">
          {item.title}
        </h3>
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPin size={16} className="mr-1" />
          {item.address}
        </div>

        <div className="flex items-center justify-between text-gray-500 text-sm border-t pt-4">
          <div className="flex items-center gap-1">
            <BedDouble size={16} /> {item.beds} beds
          </div>
          <div className="flex items-center gap-1">
            <Bath size={16} /> {item.baths} baths
          </div>
          <div className="flex items-center gap-1">
            <Home size={16} /> {item.area}
          </div>
        </div>
      </div>
    </div>
  ))}
</div>


          {/* PAGINATION */}
          <div className="flex justify-center mt-12">
            <div className="flex items-center gap-2">
              <button className="px-3 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100">
                &lt;
              </button>
              {[1, 2, 3, "...", 10].map((num, index) => (
                <button
                  key={index}
                  className={`px-4 py-2 rounded-full border ${
                    num === 2
                      ? "bg-[#E65512] text-white border-[#E65512]"
                      : "border-gray-300 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {num}
                </button>
              ))}
              <button className="px-3 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100">
                &gt;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====== APPOINTMENT FORM ====== */}
      <div className="flex items-center justify-center p-20 appointment bg-[#F8F8F8]">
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
              renting of properties.
              <br /> It’s where dreams meet reality.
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

export default Rent;
