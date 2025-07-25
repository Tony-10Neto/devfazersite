'use client';

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                {t('about.title')}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {t('about.subtitle')}
                <strong className="text-[#910142]"> {t('about.founders')}</strong>.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {t('about.name.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('about.name.description')}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {t('about.motivation.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('about.motivation.description')}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {t('about.mission.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('about.mission.description')}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Stats & Values */}
          <div className="space-y-8">
            <div className="bg-[#910142] p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-6">{t('about.values.title')}</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold">{t('about.values.innovation.title')}</h4>
                    <p className="text-sm opacity-90">{t('about.values.innovation.description')}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold">{t('about.values.agility.title')}</h4>
                    <p className="text-sm opacity-90">{t('about.values.agility.description')}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold">{t('about.values.value.title')}</h4>
                    <p className="text-sm opacity-90">{t('about.values.value.description')}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold">{t('about.values.client.title')}</h4>
                    <p className="text-sm opacity-90">{t('about.values.client.description')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600 text-center">
                <div className="text-3xl font-bold text-[#910142] mb-2">100%</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{t('about.stats.satisfaction')}</div>
              </div>
              <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600 text-center">
                <div className="text-3xl font-bold text-[#910142] mb-2">24h</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{t('about.stats.response')}</div>
              </div>
              <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600 text-center">
                <div className="text-3xl font-bold text-[#910142] mb-2">+50</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{t('about.stats.projects')}</div>
              </div>
              <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600 text-center">
                <div className="text-3xl font-bold text-[#910142] mb-2">5★</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{t('about.stats.rating')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 