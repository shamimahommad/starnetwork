"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/star-logo.png"
              alt="STAR NETWORK Logo"
              width={50}
              height={50}
              className="object-contain"
            />
            <span className="text-2xl font-bold text-primary">
              {process.env.NEXT_PUBLIC_SITE_NAME || "STAR NETWORK"}
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              href="/packages"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Packages
            </Link>
            <Link
              href="/coverage"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Coverage
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/support"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Support
            </Link>
            <Link
              href="/speedtest"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Speed Test
            </Link>
            <Link
              href="/blog"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/faq"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/subscribe"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Subscribe
            </Link>
            <Link
              href="/pay-bill"
              className="gradient-button text-white px-6 py-2 rounded-xl"
            >
              Pay Bill
            </Link>
            <Link
              href="/ftp"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              FTP
            </Link>
          </div>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link
              href="/"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/packages"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Packages
            </Link>
            <Link
              href="/coverage"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Coverage
            </Link>
            <Link
              href="/about"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/support"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Support
            </Link>
            <Link
              href="/speedtest"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Speed Test
            </Link>
            <Link
              href="/blog"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Blog
            </Link>
            <Link
              href="/faq"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              FAQ
            </Link>
            <Link
              href="/subscribe"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Subscribe
            </Link>
            <Link
              href="/pay-bill"
              className="block gradient-button text-white px-6 py-2 rounded-xl text-center"
              onClick={() => setIsOpen(false)}
            >
              Pay Bill
            </Link>
            <Link
              href="/ftp"
              className="block text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              FTP
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

