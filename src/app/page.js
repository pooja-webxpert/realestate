"use client";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { useRef, useState } from "react";
import { ArrowRight, ArrowLeft, Star } from "lucide-react";
import {
  User,
  Mail,
  Calendar,
  Clock,
  Pencil,
} from "lucide-react";
const tabs = ["Rent", "Buy", "Sell"];

const cities = [
  { name: "New York", properties: "12 Properties", image: "/New-York.png" },
  { name: "Los Angeles", properties: "15 Properties", image: "/los-angeles.png" },
  { name: "Chicago", properties: "12 Properties", image: "/Chicago.png" },
  { name: "Houston", properties: "12 Properties", image: "/Houston.png" },
  { name: "San Diego", properties: "12 Properties", image: "/san-diego.png" },
  { name: "Columbus", properties: "12 Properties", image: "/Columbus.png" },
  { name: "New York", properties: "12 Properties", image: "/new -york-it.png" },
  { name: "Las Vegas", properties: "12 Properties", image: "/city-lasvegas.png" },
];
const testimonials = [
  {
    name: "Robert Fox",
    company: "Prime Investments",
    rating: 4,
    text: "Real estate is a lucrative industry involving the buying, selling, and renting of properties. It encompasses both residential and commercial spaces.",
    image: "/robert-fox.jpg", // replace with your image path
  },
  {
    name: "Jane Cooper",
    company: "Elite Realty",
    rating: 5,
    text: "Real estate is a lucrativ ind involves the buying selling and Real estate a is a lucrative indinvolves buyingrep pertiesen cos residentialreproperties. It encompasses residential Real estate a is a lucrative",
    image: "/jane-cooper.jpg",
  },
];

const properties = [
  {
    name: "Palm Harbor",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: 980,
  },
  {
    name: "Beverly Springfield",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: 980,
  },
  {
    name: "Faulkner Ave",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: 980,
  },
  {
    name: "St. Crystal",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: 980,
  },
  {
    name: "Cove Red",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: 980,
  },
  {
    name: "Tarpon Bay",
    price: "$4,500/Month",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 3,
    sqft: 980,
  },
];

const features = [
  {
    id: '01',
    title: 'Innovation',
    icon: '/Innovation.png',
  },
  {
    id: '02',
    title: 'Modern Design',
    icon: '/Modern Design.png',
  },
  {
    id: '03',
    title: 'Convenient Location',
    icon: '/Convenient Location.png',
  },
  {
    id: '04',
    title: 'Amazing View',
    icon: '/Amazing View.png',
  },
];

export default function Home() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <>
      {/* HERO SECTION */}
      <div
        className=" w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/banner.png')` }}
      >


        <div className=" flex items-center justify-center min-h-screen px-6 text-white">
          <div className="max-w-[1200px] w-full mx-auto flex  items-center justify-between gap-10 pt-36 banner-outer">
            <div className=" banner-content">
              <p className="uppercase tracking-widest text-sm mb-4 text-white/70">
                Your Luxury Residence
              </p>

              <h1 className="text-[70px] font-extrabold leading-tight mb-6">
                Top Notch Living <br />
                <span className="font-bold">Space For Life</span>
              </h1>

              <p className="text-sm md:text-lg mb-8 text-white/90">
                Explore millions of homes, tailored recommendations, and the perfect
                match for your lifestyle.
              </p>

              <Link
                href="#"
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 transition uppercase"
              >
                Discover More →
              </Link>
            </div>

            <div className=" flex justify-end banner-image">
              <div className="relative rounded-full overflow-hidden shadow-lg w-[400px] h-[400px] ">
                <Image
                  src="/banner-export.png"
                  alt="Video Preview"
                  fill
                  className="object-none  "
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PRIME LOCATIONS SECTION */}
      <div className="relative w-full py-20 bg-[#F5F6FA] overflow-hidden pr-20 pl-20 search-properties">
        <div className="relative max-w-[1200px] w-full mx-auto text-center">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-[40px] font-extrabold text-[#011143] mb-3 ">
                Search Properties in Prime Locations
              </h2>
              <p className="text-[#333333] mb-10 text-justify">
                There are many variations of passages of Lorem Ipsum available.
              </p>
            </div>
            <div>
              <Link
                href="#"
                className="inline-flex items-center gap-2 bg-[#F15A24] hover:bg-[#d94f20] text-white font-semibold px-6 py-3 rounded-sm transition"
              >
                SEE ALL PROPERTIES <ArrowRight size={18} />
              </Link>
            </div>
          </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
  {cities.map((city, index) => (
    <div
      key={index}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-4 w-[270px] border border-transparent hover:border-[#F15A24] group"
    >
      <div className="flex items-center gap-4">
        {/* IMAGE */}
        <div className="relative w-16 h-16 rounded overflow-hidden">
          <Image
            src={city.image}
            alt={city.name}
            fill
            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        </div>

        {/* TEXT */}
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
       
      {/* COUNTERS SECTION */}
      <div className="relative w-full py-20  overflow-hidden slider-icnon bg-[#011143]">
        <div className="max-w-[1200px] w-full mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* 1. Case Completed */}
            <div className="flex items-center text-white space-x-4">
              <div className=" flex items-center justify-center rounded-full">
                <img
                  src="/counter-icon1-1 1.png"
                  alt="Case Completed"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <div>
                <h3 className="text-[40px] font-bold">2K+</h3>
                <p className="text-base font-normal">Case Completed</p>
              </div>
            </div>

            {/* 2. Team Members */}
            <div className="flex items-center text-white space-x-4">
              <div className=" flex items-center justify-center rounded-full">
                <img
                  src="/counter-icon1-2 1.png"
                  alt="Team Members"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <div>
                <h3 className="text-[40px] font-bold">3K+</h3>
                <p className="text-base font-normal">Team Members</p>
              </div>
            </div>

            {/* 3. Clients are Happy */}
            <div className="flex items-center text-white space-x-4">
              <div className=" flex items-center justify-center rounded-full">
                <img
                  src="/counter-icon1-3 1.png"
                  alt="Clients are Happy"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <div>
                <h3 className="text-[40px] font-bold">1.9K+</h3>
                <p className="text-base font-normal">Clients are Happy</p>
              </div>
            </div>

            {/* 4. Award Wins */}
            <div className="flex items-center text-white space-x-4">
              <div className="  flex items-center justify-center rounded-full">
                <img
                  src="/counter-icon1-4 1.png"
                  alt="Award Wins"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <div>
                <h3 className="text-[40px] font-bold">1K+</h3>
                <p className="text-base font-normal">Award Wins</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US SECTION */}
      <div className="bg-white py-20">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col lg:flex-row gap-10">

          {/* Left Images */}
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
            <h2 className="text-[40px] font-bold text-[#011143] leading-snug mb-4">
              Making Home Dreams Come True
            </h2>
            <p className="text-gray-600 mb-8">We offer perfect real estate services</p>

            {/* Services List */}
            <div className="space-y-6">

              {/* Active Item */}
              <div className="flex items-center space-x-4 border-b border-gray-200 pb-4">
                <div className=" rounded-full flex items-center justify-center">
                  <img
                    src="/Property Management.png"
                    alt="Property"
                    className="w-20 h-15"
                  />
                </div>
                <div className="">
                  <span className="font-bold text-lg text-[#E65512]">
                    Property Management
                  </span>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit
                    perspiciatis adipisci quas facere a!
                  </p>
                </div>
              </div>

              {/* Mortgage Services */}
              <div className="flex items-center space-x-4 border-b border-gray-200 pb-4">
                <div className="  rounded-full flex items-center justify-center">
                  <img
                    src="/Mortgage Services.png"
                    alt="Mortgage"
                    className="w-20 h-15"
                  />
                </div>
                <div className="">
                  <span className="text-[#011143] font-bold text-lg">
                    Mortgage Services
                  </span>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit
                    perspiciatis adipisci quas facere a!
                  </p>
                </div>
              </div>

              {/* Financing Made Easy */}
              <div className="flex items-center space-x-4 border-b border-gray-200 pb-4">
                <div className="rounded-full flex items-center justify-center">
                  <img
                    src="/Financing made easy.png"
                    alt="Finance"
                    className="w-20 h-15"
                  />
                </div>
                <div className="">
                  <span className="text-[#011143] font-bold text-lg">
                    Financing made easy
                  </span>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit
                    perspiciatis adipisci quas facere a!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TABS SECTION */}
      <div className="our-properties">
      <div className="max-w-[1200px] mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold mb-8 text-center text-[#011143]">
          Explore by Category
        </h2>
       <div className="flex justify-center gap-4 mb-12 max-w-[340px] mx-auto bg-white p-2">
  {tabs.map((tab) => (
    <button
      key={tab}
      onClick={() => setActiveTab(tab)}
      className={`px-6 py-3 font-semibold rounded-md transition ${
        activeTab === tab ? "bg-[#F15A24] text-white" : ""
      }`}
    >
      {tab}
    </button>
  ))}
</div>


        {/* Properties list filtered by active tab (dummy here, all same) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {properties.map((property, idx) => (
    <div
      key={idx}
      className="rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer bg-white border border-transparent hover:border-[#F15A24] group"
    >
      {/* ===== IMAGE SECTION ===== */}
      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src="/Mask-harber.png"
          alt={property.name}
          fill
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
      </div>

      {/* ===== CONTENT SECTION ===== */}
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1 text-[#011143]">
          {property.name}
        </h3>
        <p className="text-[#F15A24] font-semibold mb-2">
          {property.price}
        </p>
        <p className="text-gray-600 text-sm mb-3">{property.address}</p>
        <div className="flex gap-4 text-gray-500 text-sm">
          <span>{property.beds} Beds</span>
          <span>{property.baths} Baths</span>
          <span>{property.sqft} Sqft</span>
        </div>
      </div>
    </div>
  ))}
</div>
      </div>
      </div>
        <div className="explore-grid ">
      <div className="max-w-[1200px] mx-auto bg-white pt-30 mb-40">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
        {/* Left Content */}
        <div className="space-y-6 explore-property ">
          <h2 className="text-[40px] font-bold text-[#011143]">Property <br />Highlights</h2>
          <p className="text-[#333333] text-[16px]">
            Search and explore properties directly <br /> on our interactive map.
          </p>
          <button className="bg-[#E65512] text-white px-6 py-3 rounded hover:bg-orange-600 transition">
            DISCOVER MORE →
          </button>
        </div>

        {/* Right Cards */}
        <div
  className="grid grid-cols-1 md:grid-cols-3"
  style={{ marginTop: "150px", marginLeft: "-85px" }}
>
          {/* Card 1 */}
         <div className="relative h-100 group overflow-hidden">
  <Image
    src="/01. Modern Exterior.png"
    alt="Modern Exterior"
    layout="fill"
    objectFit="cover"
    className="transition-all duration-500 group-hover:opacity-60"
  />
  {/* Hover background overlay */}
  <div className="absolute inset-0 bg-[#011247] opacity-0 group-hover:opacity-70 transition-all duration-500"></div>

  {/* Text */}
  <div className="absolute top-4 left-4 text-white text-sm font-semibold transition-colors duration-300 group-hover:text-white">
    01. Modern Exterior
  </div>
</div>


          {/* Card 2 */}
        {/* Card 2 */}
<div className="relative h-100 group overflow-hidden">
  <Image
    src="/02. Cozy Interior.png"
    alt="Cozy Interior"
    layout="fill"
    objectFit="cover"
    className="transition-all duration-500 group-hover:opacity-60"
  />
  {/* Hover overlay */}
  <div className="absolute inset-0 bg-[#011247] opacity-0 group-hover:opacity-70 transition-all duration-500"></div>

  {/* Text */}
  <div className="absolute top-4 left-4 text-white text-sm font-semibold transition-colors duration-300 group-hover:text-white">
    02. Cozy Interior
  </div>
</div>

{/* Card 3 */}
<div className="relative h-100 group overflow-hidden">
  <Image
    src="/02. Cozy Interior .png"
    alt="Quiet Area"
    layout="fill"
    objectFit="cover"
    className="transition-all duration-500 group-hover:opacity-60"
  />
  {/* Hover overlay */}
  <div className="absolute inset-0 bg-[#011247] opacity-0 group-hover:opacity-70 transition-all duration-500"></div>

  {/* Text */}
  <div className="absolute top-4 left-4 text-white text-sm font-semibold transition-colors duration-300 group-hover:text-white">
    03. Quiet Area
  </div>
</div>

        </div>
      </div>

      {/* Bottom Features */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
        {features.map((feature) => (
          <div key={feature.id} className="relative text-justify">
            <div className="flex  mb-4">
              <Image src={feature.icon} alt={feature.title} width={40} height={40} />
            </div>
       <h3
  className="text-[160px] font-bold text-[#011143] absolute top-0 left-1/2 -translate-x-1/2"
  style={{
    WebkitTextStroke: "2px #FFEFE8",
    color: "transparent",
  }}
>
  {feature.id}
</h3>

            <h4 className="text-xl font-semibold text-[#011143] relative z-10">{feature.title}</h4>
            <p className="text-[#333333] text-base font-normal relative z-10">
             Te vix unum oratio. Autem semper per no, pri legimus qualisque te. Modus feugait qui ne, te esse
            </p>
          </div>
        ))}
      </div>
    </div>
    </div>
     <div className="text-white py-20 px-4 sm:px-6 testimonial">
      <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT SIDE */}
        <div className="md:pr-8 slider-box ">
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
        <div className="relative bg-[#E6E8EE] text-[#1D2C6A]  sm:p-8 rounded-lg ml-[-100px]">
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
      <div className="flex items-center justify-center p-20 appointment">
  <div className="max-w-[1200px] w-full mx-auto"> 
    {/* Header */}
    <div className="text-center">
      <p className="text-base text-[#E65512] font-bold">Fillup the form quickly</p>
      <h2 className="text-[#011143] font-bold text-[40px]">Get Appointment</h2>
      <p className="text-[#333333] mt-2 text-base">
        Real estate is a lucrative ind involves the buying selling and repoperties.<br /> 
        It Real estate is a lucrative ind involves. Real estate is a lucrative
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
            defaultValue="2025-02-13"
            className="w-full px-4 py-3  border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500 pr-2"
          />
          
        </div>

        {/* Time */}
        <div className="relative">
          <input
            type="time"
            defaultValue="15:00"
            className="w-full px-4 py-3 pr-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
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
}
