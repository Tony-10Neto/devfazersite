'use client';

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function CoursesSection() {
  const { t, language } = useLanguage();

  const getDesc = (key: 'odooDevs' | 'fastapiMongo' | 'odooStudio') => {
    const pt = {
      odooDevs: 'Domine o Odoo como dev: módulos, personalizações e integrações para projetos reais.',
      fastapiMongo: 'Crie APIs rápidas e seguras com FastAPI e MongoDB, do zero ao deploy.',
      odooStudio: 'Construa apps sem código no Odoo Studio e acelere entregas no seu negócio.',
    } as const;
    const en = {
      odooDevs: 'Master Odoo as a developer: modules, customizations and real-world integrations.',
      fastapiMongo: 'Build fast, secure APIs with FastAPI and MongoDB, from zero to deploy.',
      odooStudio: 'Create no‑code apps in Odoo Studio and speed up delivery in your business.',
    } as const;
    const es = {
      odooDevs: 'Domina Odoo como dev: módulos, personalizaciones e integraciones reales.',
      fastapiMongo: 'Crea APIs rápidas y seguras con FastAPI y MongoDB, de cero al deploy.',
      odooStudio: 'Crea apps sin código en Odoo Studio y acelera las entregas en tu negocio.',
    } as const;
    const dict = language === 'en' ? en : language === 'es' ? es : pt;
    return dict[key];
  };

  const courses = [
    {
      title: t('courses.odooDevs'),
      href: 'https://www.udemy.com/course/odoo-erp-para-devs-completo/',
      desc: getDesc('odooDevs'),
    },
    {
      title: t('courses.fastapiMongo'),
      href: 'https://udemy.com/course/fastapi-com-mongodb/',
      desc: getDesc('fastapiMongo'),
    },
    {
      title: t('courses.odooStudio'),
      href: 'https://www.udemy.com/course/curso-de-odoo-studios',
      desc: getDesc('odooStudio'),
    },
  ];

  return (
    <section id="courses" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('courses.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {t('courses.subtitle')}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <a
              key={course.href}
              href={course.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className="flex h-full flex-col justify-between">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-[#6b21a8] transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{course.desc}</p>
                <span className="inline-flex items-center text-[#6b21a8] font-medium">
                  {t('courses.cta')}
                  <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}


