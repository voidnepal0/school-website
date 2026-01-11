import Link from "next/link";
import React from "react";

const NavBar = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-12 py-4 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white border-2 border-black rounded-lg flex items-center justify-center">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 17L12 22L22 17"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 12L12 17L22 12"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-xl font-semibold text-gray-900">
            Mathematica
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          <Link
            href="/"
            className="text-indigo-600 font-medium hover:text-indigo-700 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-gray-700 font-medium hover:text-gray-900 transition-colors"
          >
            About Us
          </Link>
          <Link
            href="/facilities"
            className="text-gray-700 font-medium hover:text-gray-900 transition-colors"
          >
            Facilities
          </Link>
          <Link
            href="/academics"
            className="text-gray-700 font-medium hover:text-gray-900 transition-colors"
          >
            Academics
          </Link>
          <Link
            href="/admissions"
            className="text-gray-700 font-medium hover:text-gray-900 transition-colors"
          >
            Admissions
          </Link>
          <Link
            href="/contact"
            className="text-gray-700 font-medium hover:text-gray-900 transition-colors"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
