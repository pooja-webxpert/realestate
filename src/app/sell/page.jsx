"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  BedDouble,
  Bath,
  Home,
  User,
  Mail,
  Pencil,
} from "lucide-react";

const Sell = () => {
  // Brokerage calculator state
  const [value, setValue] = useState(1000);
  const brokerFee = (value * 0.01).toFixed(0); // 1% brokerage

  return (
    <>
      {/* ====== HERO SECTION ====== */}
      <div className="relative text-white py-24 overflow-hidden aboutus">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="text-[80px] font-bold mb-4">Sell</h1>
          <div className="flex justify-center items-center space-x-2 text-gray-300 text-lg">
            <Link href="/" className="hover:text-[#E65512] transition">
              Home
            </Link>
            <span className="text-[#fff]">›</span>
            <span>Sell</span>
          </div>
        </div>
      </div>

      {/* ====== HOW IT WORKS ====== */}
      <div className="w-full bg-[#FFEFE8] pt-20 pb-40">
        <div className="max-w-[1000px] mx-auto text-center px-6">
          <h2 className="text-[36px] font-extrabold text-[#011143] mb-2">
            How It Works
          </h2>
          <p className="text-[#333333] max-w-[600px] mx-auto mb-12 text-[15px] leading-relaxed">
            A great platform to buy, sell, and rent your properties <br />
            without any agents or commissions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mt-10">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[90px] h-[90px]">
                <img
                  src="/eco.png"
                  alt="Evaluate"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#333333] font-semibold text-lg mb-2 mt-4">
                Evaluate Property
              </h3>
              <p className="text-[#333333] text-sm max-w-[260px]">
                Start by checking your property value or browsing available
                listings near you.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[90px] h-[90px]">
                <img
                  src="/main.png"
                  alt="Meeting"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#333333] font-semibold text-lg mb-2 mt-4">
                Meeting with Agent
              </h3>
              <p className="text-[#333333] text-sm max-w-[260px]">
                Get connected with verified agents who guide you through the
                entire process.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[90px] h-[90px]">
                <img
                  src="/close.png"
                  alt="Deal"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-[#333333] font-semibold text-lg mb-2 mt-4">
                Close the Deal
              </h3>
              <p className="text-[#333333] text-sm max-w-[260px]">
                Finalize paperwork easily and move into your dream property
                quickly.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ====== BROKERAGE CALCULATOR ====== */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-[40px] font-bold text-[#001858] mb-3">
            Brokerage Calculator
          </h2>
          <p className="text-gray-500 max-w-[450px] mx-auto mb-10">
            A great platform to buy, sell and rent your properties without any
            agent or commissions.
          </p>

          <div className="bg-[#ffffff] text-white max-w-[600px] border border-[#CECECE] mx-auto p-6">
            <div className="flex justify-between text-[#333333] text-sm mb-3 font-semibold">
              <span>Min $ 1000</span>
              <span>Min $ 200000</span>
            </div>

            <input
              type="range"
              min="1000"
              max="200000"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              className="w-full h-1 bg-gray-400 rounded-lg appearance-none cursor-pointer accent-[#E65512]"
            />

            <div className="flex justify-between items-center mt-6">
              <div>
                <p className="text-[#333333] text-sm font-semibold">Total Value ($)</p>
                <p className="text-[#E65512] font-semibold">
                  ${value.toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[#333333] text-sm">Broker Fees ($)</p>
                <p className="text-[#E65512] font-semibold">${brokerFee}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== APPOINTMENT FORM ====== */}
      <div className="flex items-center justify-center p-20 appointment bg-[#F8F8F8]">
        <div className="max-w-[1200px] w-full mx-auto">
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

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <User className="w-5 h-5 absolute top-3 right-3 text-[#333333]" />
              </div>

              <div className="relative">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <Mail className="w-5 h-5 absolute top-3 right-3 text-[#333333]" />
              </div>

              <div className="relative">
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="relative">
                <input
                  type="time"
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div className="relative">
              <textarea
                placeholder="Write Message"
                className="w-full px-4 py-3 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500 h-32 resize-none"
              />
              <Pencil className="w-5 h-5 absolute top-3 right-3 text-[#333333]" />
            </div>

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

export default Sell;
