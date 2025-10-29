"use client";

import Image from "next/image";
import Link from "next/link";
import { User, Mail, Pencil } from "lucide-react"; // ✅ Added missing imports

const Projects = () => {
  return (
    <>
      {/* ====== TOP SECTION ====== */}
      <div className="relative text-white py-24 overflow-hidden aboutus bg-[#011143]">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center">
          <h1 className="text-[80px] font-bold mb-4">Projects</h1>
          <div className="flex justify-center items-center space-x-2 text-gray-300 text-lg">
            <Link href="/" className="hover:text-[#E65512] transition">
              Home
            </Link>
            <span className="text-[#fff]">›</span>
          </div>
        </div>
      </div>

      {/* ====== FIRST SECTION (Property Categories) ====== */}
      <div className="bg-[#ffffff] py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* ====== Top Row (2 items) ====== */}
          <div className="grid md:grid-cols-2 gap-10 mb-10">
            {[
              { img: "/town-home.png", title: "Townhome", subtitle: "20 Properties" },
              { img: "/house.png", title: "Houses", subtitle: "50 Properties" },
            ].map((item, i) => (
              <div key={i}>
                <div className="relative w-full h-[360px]">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="text-center py-4">
                  <h3 className="text-[#011143] font-bold text-[25px]">{item.title}</h3>
                  <p className="text-[#011143] text-[18px] text-lg">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ====== Bottom Row (3 items) ====== */}
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { img: "/studio.png", title: "Studio", subtitle: "20 Properties" },
              { img: "/Apartments.png", title: "Apartments", subtitle: "20 Properties" },
              { img: "/Offices.png", title: "Offices", subtitle: "20 Properties" },
            ].map((item, i) => (
              <div key={i}>
                <div className="relative w-full h-[337px]">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="text-center py-4">
                  <h3 className="text-[#011143] font-bold text-[25px]">{item.title}</h3>
                  <p className="text-[#011143] text-[18px] text-lg">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ====== ORANGE CTA SECTION ====== */}
      <div className="relative w-full flex flex-col lg:flex-row items-stretch">
        {/* ===== Left Background Area (40%) ===== */}
        <div
          className="relative w-full lg:w-[40%] bg-cover bg-center bg-no-repeat flex items-center justify-center py-24"
          style={{ backgroundImage: "url('/bg-image.jpg')" }}
        >
          {/* Orange Box */}
          <div className="bg-[#E65512] text-white p-28 z-10 shadow-lg lg:ml-auto lg:mr-[-80px] relative rounded-tr-[30px] rounded-br-[30px]">
            <p className="text-base font-bold mb-3 tracking-wide">
              Have a project in mind?
            </p>
            <h2 className="text-[40px] font-bold mb-5 leading-snug">
              Your dream home,<br />our commitment
            </h2>
            <p className="text-white/90 mb-8 text-[16px] font-normal leading-relaxed">
              At Realestics, we believe a home is more than just walls and windows —
              it’s where life begins and memories are made. Every detail, from design
              to delivery, is crafted with care to match your lifestyle. With quality
              construction, modern amenities, and trusted service, we are committed to
              turning your dream home into reality.
            </p>
            <button className="bg-white text-[#E65512] px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition relative z-50">
              GET AN SCHEDULE →
            </button>
          </div>
        </div>

        {/* ===== Right Image Area (60%) ===== */}
        <div className="relative w-full lg:w-[60%] h-[670px] overflow-hidden mt-[50px]">
          <Image
            src="/commitment.png"
            alt="Team discussing plans"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* ====== IMAGE GRID SECTION ====== */}
      <section className="w-full bg-white py-16 px-6 lg:px-12 pb-32">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-[20px] items-stretch">
          {/* ===== LEFT SIDE (Tall Image) ===== */}
          <div className="relative rounded-2xl overflow-hidden h-[609px] w-[386px] flex-shrink-0">
            <Image
              src="/Masking.png"
              alt="Main Building"
              fill
              sizes="(max-width: 768px) 100vw, 386px"
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* ===== CENTER (TWO STACKED IMAGES) ===== */}
          <div className="flex flex-col gap-[20px] flex-1">
            <div className="flex-col sm:flex-row gap-[20px]">
              <div className="relative h-[295px] rounded-2xl overflow-hidden">
                <Image
                  src="/home-town.png"
                  alt="Modern Villa"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative h-[295px] rounded-2xl overflow-hidden mt-4">
                <Image
                  src="/Meets.png"
                  alt="Luxury House"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* ===== RIGHT SIDE (Tall Image) ===== */}
          <div className="relative rounded-2xl overflow-hidden h-[609px] w-[386px] flex-shrink-0">
            <Image
              src="/Masking.png"
              alt="Main Building"
              fill
              sizes="(max-width: 768px) 100vw, 386px"
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* ====== APPOINTMENT FORM SECTION ====== */}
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

export default Projects;
