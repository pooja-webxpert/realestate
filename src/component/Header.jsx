"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoveRight, Menu, X } from "lucide-react";

const Header = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Buy", href: "/buy" },
    { name: "Rent", href: "/rent" },
    { name: "Sell", href: "/sell" },
    { name: "Projects", href: "/projects" },
    { name: "About Us", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header className=" w-full bg-white shadow-md z-50">
      <div className="w-full max-w-[1200px] mx-auto flex justify-between items-center py-6  ">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <img src="/logo.png" alt="Logo" width={180} height={40} />
        </Link>

        {/* Contact Info (hidden on small screens) */}
        <div className="flex items-center gap-8">
          <a
            href="tel:3204567234"
            className="flex items-center gap-2 group transition-all hover:opacity-80"
          >
            <img src="/call.png" alt="Call" width={35} height={35} />
            <div>
              <p className="text-base font-semibold text-[#0A1D3B] group-hover:text-[#EB5E28]">
                320 4567 234
              </p>
              <p className="text-base text-[#333333] group-hover:text-[#EB5E28]">
                info@example.com
              </p>
            </div>
          </a>

          <div className="w-[1px] h-10 bg-gray-300"></div>

          <a
            href="https://www.google.com/maps?q=Stadium+Market,+Mirpur+Road+No+11"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group transition-all hover:opacity-80"
          >
            <img src="/address .png" alt="Address" width={35} height={35} />
            <div>
              <p className="text-base font-semibold text-[#0A1D3B] group-hover:text-[#EB5E28]">
                Stadium Market
              </p>
              <p className="text-base text-[#333333] group-hover:text-[#EB5E28]">
                Mirpur Road No 11
              </p>
            </div>
          </a>
        </div>

        {/* Hamburger toggle (show on md and below) */}
        <div className="block md:hidden">
          <button onClick={() => setMenuOpen(true)}>
            <Menu className="w-7 h-7 text-[#011659]" />
          </button>
        </div>
      </div>

      {/* Desktop Menu (hidden on md and below) */}
      <div className="bg-[#011659] header-bottum">
        <nav className="hidden lg:flex justify-between items-center max-w-[1200px] mx-auto">
          <div className="flex items-center text-white font-medium text-base">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-4 transition-all ${
                    isActive
                      ? "bg-[#EB5E28] text-white"
                      : "hover:bg-[#FF7A50] text-white"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <Link href="/quote">
            <button className="bg-[#EB5E28] text-white text-sm font-semibold px-4 py-4 flex items-center gap-2 hover:bg-[#d94f1b] transition-all duration-300">
              GET A QUOTE <MoveRight className="w-4 h-4" />
            </button>
          </Link>
        </nav>
      </div>

      {/* ===== Slide-in Mobile Menu (from right side) ===== */}
      {/* Background overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      {/* Slide menu */}
      <div
        className={`fixed top-0 right-0 h-full bg-[#011659] text-white z-50 transform transition-transform duration-300 ease-in-out
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
          w-full sm:w-3/4 max-w-[300px]`}
      >
        <div className="flex justify-between items-center p-4 border-b border-white/20">
          <p className="text-lg font-semibold">Menu</p>
          <button onClick={() => setMenuOpen(false)}>
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="flex flex-col mt-4 space-y-2 px-4">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-3 py-3 rounded-md transition-all ${
                  isActive ? "bg-[#EB5E28]" : "hover:bg-[#FF7A50] text-white"
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          <Link href="/quote" onClick={() => setMenuOpen(false)}>
            <button className="bg-[#EB5E28] w-full text-white text-sm font-semibold px-6 py-3 flex items-center justify-center gap-2 hover:bg-[#d94f1b] transition-all duration-300 mt-4 rounded-md">
              GET A QUOTE <MoveRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
