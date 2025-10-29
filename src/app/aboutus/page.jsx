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
} from "lucide-react"; // ✅ Added missing icons
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";

const cities = [
  { name: "New York", properties: "12 Properties", image: "/New-York.png" },
  { name: "Los Angeles", properties: "15 Properties", image: "/los-angeles.png" },
  { name: "Chicago", properties: "12 Properties", image: "/Chicago.png" },
  { name: "Houston", properties: "12 Properties", image: "/Houston.png" },
  { name: "San Diego", properties: "12 Properties", image: "/san-diego.png" },
  { name: "Columbus", properties: "12 Properties", image: "/Columbus.png" },
  { name: "New York", properties: "12 Properties", image: "/new-york-it.png" },
  { name: "Las Vegas", properties: "12 Properties", image: "/city-lasvegas.png" },
];

const services = [
  ["Dream Property Solutions", "Prestige Property Management"],
  ["Secure Property Partners", "Secure Property Partners"],
  ["Elite Realty Group", "Prime Property Consultants"],
  ["Horizon Realty Advisors", "Legacy Real Estate Services"],
];

const testimonials = [
  {
    name: "Robert Fox",
    company: "Prime Investments",
    rating: 4,
    text: "Real estate is a lucrative industry involving the buying, selling, and renting of properties. It encompasses both residential and commercial spaces.",
  },
  {
    name: "Jane Cooper",
    company: "Elite Realty",
    rating: 5,
    text: "Real estate is a lucrative industry that involves buying, selling, and managing residential and commercial properties effectively.",
  },
];

const AboutUs = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <>
      {/* ====== TOP "ABOUT US" SECTION ====== */}
      <div className="relative  text-white py-24 overflow-hidden aboutus ">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="text-[80px] font-bold mb-4">About Us</h1>
          <div className="flex justify-center items-center space-x-2 text-gray-300 text-lg">
            <Link href="/" className="hover:text-[#E65512] transition">
              Home
            </Link>
            <span className="text-[#fff]">›</span>
            <span>About Us</span>
          </div>
        </div>
      </div>

      {/* ====== PRIME LOCATIONS SECTION ====== */}
      <div className="relative w-full py-20 bg-[#F5F6FA] overflow-hidden px-6 lg:px-20">
        <div className="relative max-w-[1200px] w-full mx-auto text-center">
          <div className="flex flex-col lg:flex-row justify-between items-center mb-10 gap-6">
            <div className="text-left">
              <h2 className="text-[32px] md:text-[40px] font-extrabold text-[#011143] mb-3">
                Search Properties in Prime Locations
              </h2>
              <p className="text-[#333333] mb-6 max-w-[500px]">
                There are many variations of passages of Lorem Ipsum available.
              </p>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-[#F15A24] hover:bg-[#d94f20] text-white font-semibold px-6 py-3 rounded-sm transition"
            >
              SEE ALL PROPERTIES <ArrowRight size={18} />
            </Link>
          </div>

          {/* CITY GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {cities.map((city, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 w-[270px]"
              >
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded overflow-hidden">
                    <Image src={city.image} alt={city.name} fill className="object-cover" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-[#0D1B2A] font-bold text-lg mb-1">
                      {city.name}
                    </h3>
                    <p className="text-[#F15A24] text-sm font-medium bg-[#FFF3EE] inline-block px-3 py-1 rounded-full">
                      {city.properties}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ====== ABOUT COMPANY SECTION ====== */}
      <div className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <div>
            <p className="text-[#E65512] font-semibold text-lg mb-3">About Us</p>
            <h2 className="text-[#011143] font-extrabold text-[32px] md:text-[40px] leading-tight mb-6">
              Welcoming you home,
              <br />
              <span className="text-[#011143]/90">
                where new memories begin.
              </span>
            </h2>
            <p className="text-[#333333] mb-8 leading-relaxed">
              Real estate is a lucrative industry that revolves around the buying,
              selling, and renting of properties. It covers a wide range of assets,
              including residential, commercial, and industrial properties.
            </p>

            {/* SERVICES GRID */}
            <div className="grid grid-cols-2 gap-y-4">
              {services.map(([left, right], idx) => (
                <React.Fragment key={idx}>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#F15A24]" />
                    <span className="text-[#011143] text-sm font-medium">
                      {left}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#F15A24]" />
                    <span className="text-[#011143] text-sm font-medium">
                      {right}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE IMAGES */}
          <div className="relative grid grid-cols-2 gap-4">
            {["/aaa.png", "/yyy.png", "/uuu.png", "/iii.png"].map((img, i) => (
              <div
                key={i}
                className="relative w-full h-[180px] md:h-[220px] rounded overflow-hidden"
              >
                <Image src={img} alt={`Property ${i + 1}`} fill className="object-cover" />
              </div>
            ))}

            {/* Circular Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white w-[160px] h-[160px] rounded-full shadow-md flex flex-col items-center justify-center">
              <h3 className="text-[#F15A24] text-[44px] font-extrabold leading-none">
                25+
              </h3>
              <p className="text-[#011143] text-center text-sm font-semibold">
                Years Experiences <br /> Of Real Estate Company
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ====== COUNTERS SECTION ====== */}
      <div className="w-full py-20 bg-[#011143] text-white">
        <div className="max-w-[1200px] w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: "/counter-icon1-1 1.png", count: "2K+", label: "Case Completed" },
            { icon: "/counter-icon1-2 1.png", count: "3K+", label: "Team Members" },
            { icon: "/counter-icon1-3 1.png", count: "1.9K+", label: "Clients are Happy" },
            { icon: "/counter-icon1-4 1.png", count: "1K+", label: "Award Wins" },
          ].map((item, i) => (
            <div key={i} className="flex items-center space-x-4">
              <img src={item.icon} alt={item.label} className="w-16 h-16 object-contain" />
              <div>
                <h3 className="text-[40px] font-bold">{item.count}</h3>
                <p className="text-base">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ====== WHY CHOOSE US SECTION ====== */}
      <div className="bg-white py-20">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col lg:flex-row gap-10">
          {/* Left Image */}
          <div className="flex flex-col gap-6 w-full lg:w-1/2">
            <img
              src="/making.png"
              alt="Building"
              className="rounded-xl w-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2">
            <h4 className="text-[#E65512] font-semibold mb-2">Why choose us</h4>
            <h2 className="text-[40px] font-bold text-[#011143] mb-4 leading-snug">
              Making Home Dreams Come True
            </h2>
            <p className="text-gray-600 mb-8">We offer perfect real estate services</p>

            <div className="space-y-6">
              {[
                {
                  title: "Property Management",
                  icon: "/Property Management.png",
                },
                {
                  title: "Mortgage Services",
                  icon: "/Mortgage Services.png",
                },
                {
                  title: "Financing made easy",
                  icon: "/Financing made easy.png",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center space-x-4 border-b border-gray-200 pb-4"
                >
                  <img src={item.icon} alt={item.title} className="w-20 h-15" />
                  <div>
                    <span
                      className={`font-bold text-lg ${
                        i === 0 ? "text-[#E65512]" : "text-[#011143]"
                      }`}
                    >
                      {item.title}
                    </span>
                    <p className="text-gray-600 text-sm mt-1">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit
                      perspiciatis adipisci quas facere a!
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ====== TESTIMONIAL SECTION ====== */}
      <div className="text-white py-20 px-4 sm:px-6 testimonial">
        <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT SIDE */}
          <div className="md:pr-8 slider-box">
            <p className="text-[#E65512] font-bold text-[16px] mb-2">
              Clients Testimonial
            </p>
            <h2 className="text-[32px] sm:text-[40px] font-bold text-[#011143] leading-tight mb-4">
              Your satisfaction is our <br /> top priority
            </h2>
            <p className="text-[#333333] mb-8 text-[16px] font-normal max-w-md">
              Real estate is a lucrative industry that involves buying, selling,
              and investing in properties. It encompasses residential and
              commercial properties, ensuring the best deals for clients.
            </p>
            <div className="flex gap-3">
              <button
                ref={prevRef}
                className="w-10 h-10 border border-[#FFE7DC] flex items-center justify-center text-[#E65512] rounded-md transition hover:bg-[#FFE7DC]/20"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                ref={nextRef}
                className="w-10 h-10 border border-[#FFE7DC] flex items-center justify-center text-[#E65512] rounded-md transition hover:bg-[#FFE7DC]/20"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative bg-[#E6E8EE] text-[#1D2C6A] p-8 sm:p-16 rounded-lg ml-[-100px]">
            <Swiper
              modules={[Navigation]}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              spaceBetween={30}
              slidesPerView={1}
              loop
            >
              {testimonials.map((t, i) => (
                <SwiperSlide key={i}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src="/user-img1 1.png"
                        alt={t.name}
                        className="w-16 h-16 object-contain rounded-full"
                      />
                      <div>
                        <h4 className="font-semibold text-[#E55C23]">
                          {t.name}
                        </h4>
                        <p className="text-sm text-gray-500">{t.company}</p>
                      </div>
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, index) => (
                        <Star
                          key={index}
                          size={18}
                          className={`${
                            index < t.rating ? "text-[#E55C23]" : "text-gray-300"
                          }`}
                          fill={index < t.rating ? "#E55C23" : "none"}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {t.text}
                  </p>
                </SwiperSlide>
              ))}
            </Swiper>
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

export default AboutUs;
