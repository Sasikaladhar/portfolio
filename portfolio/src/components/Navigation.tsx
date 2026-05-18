'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-gray-900">
            Portfolio
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            <span className="sr-only">Open menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <div className="hidden md:flex space-x-8">
            <Link href="#about" className="text-gray-700 hover:text-gray-900">
              About
            </Link>
            <Link href="#projects" className="text-gray-700 hover:text-gray-900">
              Projects
            </Link>
            <Link href="#skills" className="text-gray-700 hover:text-gray-900">
              Skills
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-gray-900">
              Blog
            </Link>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-3 space-y-1">
            <Link href="#about" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              About
            </Link>
            <Link href="#projects" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Projects
            </Link>
            <Link href="#skills" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Skills
            </Link>
            <Link href="/blog" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Blog
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
