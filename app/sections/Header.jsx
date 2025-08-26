"use client";
import React from "react";
import "../globals.css";
import Link from "next/link";
import "tailwindcss";
import { useState } from "react";
function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState("en");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  return (
    <>
      <section className="w-screen h-[50px] font-[18px] bg-sky-400 text-white flex justify-center items-center text-sm sm:text-base text-center">
        <p className="font-[700]">
          Download our App and save 50% on all items for your first order!
        </p>
      </section>
      <section className="flex justify-center w-[100vw]">
        <div className="flex flex-col sm:flex-row justify-between items-center w-[95%]">
          {/* Logo + Search */}
          <div className="flex flex-col items-center w-full gap-0 sm:flex-row lg:w-auto">
            <img
              src={"/logo.png"}
              width={200}
              height={60}
              alt="logo"
              className="object-contain md:w-[150px]"
            />
            <div className="w-full sm:w-[350px] md:w-[302px] md:me-1">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-4 py-2 text-gray-700 border border-gray-400 rounded-md focus:outline-none "
              />
            </div>
          </div>
          <div className="flex flex-col justify-around sm:flex-row">
            <div className="flex items-center justify-center my-2 border-r-2 border-gray-400 pe-2 md:p-0">
              {/* Wrapper with relative positioning for overlap */}
              <div className="relative flex">
                {/* English Button */}
                <button
                  onClick={() => setLanguage("en")}
                  className={`w-28 sm:w-32 h-9 sm:h-10 rounded-full transition-all duration-300 z-10 md:w-23 lg:w-32 ${
                    language === "en"
                      ? "bg-[#ff4401] text-white border border-[#ff4401]"
                      : "bg-transparent text-[#ff4401] border border-[#ff4401]"
                  }`} // overlap
                  style={{ marginRight: "-22px" }}
                >
                  <span
                    className="bg-white rounded-full me-2"
                    style={{
                      height: "8px",
                      width: "8px",
                      display: "inline-flex",
                    }}
                  ></span>
                  English
                </button>

                {/* Arabic Button */}
                <button
                  onClick={() => setLanguage("ar")}
                  className={`w-28 sm:w-32 h-9 sm:h-10 rounded-full transition-all duration-300 z-20 md:w-24 lg:w-32 ${
                    language === "ar"
                      ? "bg-[#ff4401] text-white border border-[#ff4401]"
                      : "bg-transparent text-[#ff4401] border border-[#ff4401]"
                  }`}
                >
                  عربي{" "}
                  <span
                    className="bg-white rounded-full ms-1"
                    style={{
                      height: "8px",
                      width: "8px",
                      display: "inline-flex",
                    }}
                  ></span>
                </button>
              </div>

              {/* Separator dot (kept as is) */}
              <span
                className="bg-white rounded-full ms-3"
                style={{
                  height: "10px",
                  width: "10px",
                  display: "inline-flex",
                }}
              ></span>
            </div>

            <div className="flex gap-1 button-2 ps-2 pe-2 md:flex-col lg:flex-row">
              <button className="from-[#FF9900] bg-linear-to-b to-[#FF6100] w-35 h-10 rounded-4xl m-auto flex justify-center items-center text-white shadow-lg/20 shadow-black ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="me-2"
                  fill="white"
                  width="24"
                  height="16"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.822 18.096c-3.439-.794-6.64-1.49-5.09-4.418 4.72-8.912 1.251-13.678-3.732-13.678-5.082 0-8.464 4.949-3.732 13.678 1.597 2.945-1.725 3.641-5.09 4.418-3.073.71-3.188 2.236-3.178 4.904l.004 1h23.99l.004-.969c.012-2.688-.092-4.222-3.176-4.935z" />
                </svg>
                Login
              </button>
              <button className="border-[#FF4401] border-2 font-[700] w-40 h-10 rounded-4xl m-auto flex justify-center items-center text-[#FF4401] gap-1 hover:bg-[#b4b4b433]">
                <span className="font-[20px] ">Cart </span>
                <img src="/shopping-cart.png" alt="" />
                <span className="bg-[#FF4401] text-white ms-2 font-[20px] rounded-4xl p-1 ps-2 pe-2 text-sm ">
                  99
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section>
        <nav className="bg-[#F9FAFB] ">
          <div className="flex justify-between items-center font-semibold h-[88px] w-full px-12">
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6 gap-[40px]">
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex gap-10 text-gray-700 hover:text-blue-600 focus:outline-none"
                >
                  Shop All{" "}
                  <div className="icon">
                    <img src="/down.png" width={28} height={28} alt="" />
                  </div>
                </button>

                {dropdownOpen && (
                  <div className="absolute z-10 mt-2 bg-white border rounded-lg shadow-lg w-80">
                    <Link
                      href="#"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Web Development
                    </Link>
                    <Link
                      href="#"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      SEO
                    </Link>
                    <a
                      href="#"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Marketing
                    </a>
                  </div>
                )}
              </div>
              <Link
                href="/sections/pages/home"
                className="text-gray-700 hover:text-blue-600"
              >
                Home
              </Link>
              <Link
                href="/sections/pages/about"
                className="text-gray-700 hover:text-blue-600"
              >
                About
              </Link>
              <a href="#" className="text-gray-700 hover:text-blue-600">
                Contact
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 focus:outline-none"
              >
                ☰
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="px-4 pb-4 space-y-2 md:hidden">
              <Link
                href="/sections/pages/home"
                className="block text-gray-700 hover:text-blue-600"
              >
                Home
              </Link>
              <a href="#" className="block text-gray-700 hover:text-blue-600">
                About
              </a>

              {/* Mobile Dropdown */}
              <div className="pt-2 border-t border-gray-200">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-full text-left text-gray-700 hover:text-blue-600"
                >
                  Services ⌄
                </button>
                {dropdownOpen && (
                  <div className="mt-1 ml-4 space-y-1">
                    <a
                      href="#"
                      className="block text-gray-600 hover:text-blue-600"
                    >
                      Web Development
                    </a>
                    <a
                      href="#"
                      className="block text-gray-600 hover:text-blue-600"
                    >
                      SEO
                    </a>
                    <a
                      href="#"
                      className="block text-gray-600 hover:text-blue-600"
                    >
                      Marketing
                    </a>
                  </div>
                )}
              </div>

              <a href="#" className="block text-gray-700 hover:text-blue-600">
                Contact
              </a>
            </div>
          )}
        </nav>
      </section>
    </>
  );
}

export default Header;
