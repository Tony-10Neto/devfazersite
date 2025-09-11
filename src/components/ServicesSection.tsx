'use client';

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function ServicesSection() {
  const { t } = useLanguage();

  const services = [
    {
      title: t('services.diagnosis.title'),
      description: t('services.diagnosis.description'),
      bullets: [
        'Desenvolvimento Web Full-Stack',
        'APIs RESTful e GraphQL',
        'Microserviços',
        'Arquitetura Limpa',
      ],
      badgeClass: 'bg-[#ede9fe] text-[#6b21a8]',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: t('services.opensource.title'),
      description: t('services.opensource.description'),
      bullets: [
        'Odoo & soluções open source',
        'Customização de módulos',
        'Deploy e observabilidade',
        'Boas práticas de segurança',
      ],
      badgeClass: 'bg-[#dcfce7] text-[#166534]',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: t('services.ai.title'),
      description: t('services.ai.description'),
      bullets: [
        'Machine Learning aplicado',
        'NLP e Chatbots',
        'OCR e automações inteligentes',
        'Integração com sistemas',
      ],
      badgeClass: 'bg-[#fee2e2] text-[#991b1b]',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: t('services.custom.title'),
      description: t('services.custom.description'),
      bullets: [
        'Sistemas sob medida',
        'Painéis e automações',
        'Integração entre plataformas',
        'UX focado no negócio',
      ],
      badgeClass: 'bg-[#ffedd5] text-[#9a3412]',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: t('services.support.title'),
      description: t('services.support.description'),
      bullets: [
        'SLA e monitoramento',
        'Atualizações e correções',
        'Observabilidade e alertas',
        'Time especializado',
      ],
      badgeClass: 'bg-[#e0f2fe] text-[#075985]',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: t('services.consulting.title'),
      description: t('services.consulting.description'),
      bullets: [
        'Workshops e imersões',
        'Descoberta e priorização',
        'Roadmap de entrega',
        'Resultados mensuráveis',
      ],
      badgeClass: 'bg-[#f3e8ff] text-[#6b21a8]',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300 group"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-4 ${service.badgeClass}`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                {service.description}
              </p>
              {service.bullets && (
                <ul className="space-y-2 mb-6">
                  {service.bullets.map((b, i) => (
                    <li key={i} className="flex items-start text-gray-700 dark:text-gray-300">
                      <span className="mt-2 mr-3 inline-block w-2 h-2 rounded-full bg-[#6b21a8]"></span>
                      <span className="text-sm">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              <a href="#contact" className="inline-flex items-center text-[#6b21a8] font-semibold">
                Saiba Mais
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center bg-[#6b21a8] text-white px-8 py-4 rounded-lg hover:bg-[#4c1d95] transition-colors duration-200 font-semibold text-lg"
          >
            {t('services.cta')}
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
} 