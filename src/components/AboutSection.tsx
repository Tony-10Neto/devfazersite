'use client';

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('about.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
          <p className="text-lg font-semibold text-[#910142] mt-2">
            {t('about.founders')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Story */}
          <div className="space-y-8">
            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {t('about.name.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {t('about.name.description')}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {t('about.motivation.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {t('about.motivation.description')}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {t('about.mission.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {t('about.mission.description')}
              </p>
            </div>
          </div>

          {/* Right Column - Values & Stats */}
          <div className="space-y-8">
            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {t('about.values.title')}
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-[#910142] mb-2">
                    {t('about.values.innovation.title')}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {t('about.values.innovation.description')}
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[#910142] mb-2">
                    {t('about.values.agility.title')}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {t('about.values.agility.description')}
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[#910142] mb-2">
                    {t('about.values.value.title')}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {t('about.values.value.description')}
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[#910142] mb-2">
                    {t('about.values.client.title')}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {t('about.values.client.description')}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Nossos Números
              </h3>
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600 text-center">
                  <div className="text-3xl font-bold text-[#910142] mb-2">100%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{t('about.stats.satisfaction')}</div>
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
      </div>
    </section>
  );
} 