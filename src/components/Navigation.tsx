'use client';

import React, { useState } from 'react';
import Logo from './Logo';
import LanguageThemeSelector from './LanguageThemeSelector';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const menuItems = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.courses'), href: '#courses' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Logo size="md" />
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 dark:text-gray-300 hover:text-[#6b21a8] dark:hover:text-[#6b21a8] transition-colors duration-200 font-medium"
              >
                {item.name}
              </a>
            ))}
            <LanguageThemeSelector />
            <a
              href="#contact"
              className="bg-[#6b21a8] text-white px-6 py-2 rounded-lg hover:bg-[#4c1d95] transition-colors duration-200 font-medium"
            >
              {t('nav.contactUs')}
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <LanguageThemeSelector />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
                              className="text-gray-700 dark:text-gray-300 hover:text-[#6b21a8] dark:hover:text-[#6b21a8] focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 dark:text-gray-300 hover:text-[#6b21a8] dark:hover:text-[#6b21a8] block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                className="bg-[#6b21a8] text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-[#4c1d95] transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.contactUs')}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
} 