"use client";
import React from "react";
import Link from "next/link";

export default function FooterDesignImageStyle() {
  return (
    <>
      {/* Top Cards Section */}
      <div className="bg-[#E6E8EE]">
      <div className="bg-[#0D1A47] text-white py-16 px-4 max-w-[1386px] mx-auto rounded-[50px]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((card, index) => (
            <div
              key={index}
              className={`rounded-lg p-6 text-white border border-[#27326D] transition-colors duration-300
              hover:bg-[#E65512] cursor-pointer`}
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-white/20 p-3 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6 text-white"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 10.5v9.75A1.5 1.5 0 006 21.75h3.75v-6h4.5v6H18a1.5 1.5 0 001.5-1.5V10.5"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold">Buy A Home</h3>
              </div>
              <p className="text-sm">
                ERP provides a complete leave HR. Upcoming holidays and
              </p>
            </div>
          ))}
        </div>

        {/* Footer Section */}
        <footer className="bg-[#0D1A47] text-white pb-6 px-4 mt-10">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Services */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Our Services</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/rent-properties" className="hover:text-[#F26A2E]">
                    Rent Properties
                  </Link>
                </li>
                <li>
                  <Link href="/buy-properties" className="hover:text-[#F26A2E]">
                    Buy Properties
                  </Link>
                </li>
                <li>
                  <Link href="/sell-properties" className="hover:text-[#F26A2E]">
                    Sell Properties
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-[#F26A2E]">
                    Our Products
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#F26A2E]">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Link */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Quick Link</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/properties" className="hover:text-[#F26A2E]">
                    All Properties
                  </Link>
                </li>
                <li>
                  <Link href="/authors" className="hover:text-[#F26A2E]">
                    All Authors
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="hover:text-[#F26A2E]">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-[#F26A2E]">
                    Our Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-[#F26A2E]">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Subscribe Newsletter</h3>
              <p className="text-sm mb-4">
                We understand that every challenge is an opportunity. We are here to seize it with a team of dedicated professionals and a culture of growth.
              </p>
              <div className="flex rounded overflow-hidden bg-white mb-2">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-2 text-black outline-none"
                />
                <button className="bg-[#F26A2E] text-white px-5">Sign Up</button>
              </div>
              <p className="text-xs text-gray-300 mt-2">
                By subscribing, you accept our terms.
              </p>
            </div>
          </div>
        </footer>
      </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#E6E8EE] text-center text-[#333333] text-sm py-4">
        © Copyright 2025 All Rights Reserved
      </div>
    </>
  );
}
