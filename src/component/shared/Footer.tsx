import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
                <span className="text-white text-xl font-bold">M</span>
              </div>
              <span className="text-xl font-semibold text-gray-900">Mathematica</span>
            </div>
            <p className="text-gray-600 text-sm">Putalisadok, Kathmandu</p>
            <p className="text-gray-600 text-sm">01 - 7777777</p>
            <p className="text-gray-600 text-sm">info@mth.edu.np</p>
          </div>

          {/* About Section */}
          <div>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/admission" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Admission
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Facilities
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Section */}
          <div>
            <ul className="space-y-3">
              <li>
                <Link href="/achievements" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Terms of Sevice
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Section */}
          <div>
            <ul className="space-y-3">
              <li>
                <Link href="/help" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/mail" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Mail Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-end items-center gap-1 mb-8">
          <span className="text-gray-600 text-sm mr-2">Socials</span>
          <Link 
            href="https://facebook.com" 
            target="_blank"
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5 text-blue-600" fill="currentColor" />
          </Link>
          <Link 
            href="https://instagram.com" 
            target="_blank"
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5 text-pink-600" />
          </Link>
          <Link 
            href="https://youtube.com" 
            target="_blank"
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
            aria-label="YouTube"
          >
            <Youtube className="w-5 h-5 text-red-600" fill="currentColor" />
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-xs flex items-center justify-center gap-1">
            <span className="inline-block w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center text-[10px]">©</span>
            <span>2025 - Mathematica | Powered by Void Nepal</span>
          </p>
        </div>
      </div>
    </footer>
  );
}