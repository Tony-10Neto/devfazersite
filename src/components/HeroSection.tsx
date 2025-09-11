'use client';

import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { sendLeadNotification, sendWelcomeEmail } from '../lib/site-monitor';

export default function HeroSection() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    phone: '',
    service: ''
  });
  const [consent, setConsent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!consent) {
      alert('Por favor, aceite nossa Política de Privacidade para continuar.');
      return;
    }
    
    try {
      // Send lead notification
      await sendLeadNotification({
        ...formData,
        source: 'Hero Section - Consultoria Gratuita'
      });

      // Send welcome email
      await sendWelcomeEmail({
        ...formData,
        source: 'Hero Section - Consultoria Gratuita'
      });

      alert('Obrigado! Entraremos em contato em breve.');
      setFormData({ name: '', email: '', company: '', message: '', phone: '', service: '' });
      setConsent(false);
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      alert('Erro ao enviar formulário. Tente novamente.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section 
      id="home" 
      className="pt-20 pb-16 min-h-screen flex items-center bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800"
      aria-label="Seção principal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <article className="space-y-8">
            <header className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                {t('hero.title')}{' '}
                <span className="text-[#6b21a8]">{t('hero.titleHighlight')}</span>{' '}
                {t('hero.titleEnd')}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                {t('hero.subtitle')}
              </p>
            </header>

            <nav className="flex flex-col sm:flex-row gap-4" aria-label="Navegação principal">
              <a
                href="#services"
                className="bg-[#6b21a8] text-white px-8 py-4 rounded-lg hover:bg-[#4c1d95] transition-colors duration-200 font-semibold text-center"
                aria-label="Ver nossos serviços"
              >
                {t('hero.cta.services')}
              </a>
              <a
                href="#about"
                className="border-2 border-[#6b21a8] text-[#6b21a8] dark:text-[#6b21a8] px-8 py-4 rounded-lg hover:bg-[#6b21a8] hover:text-white transition-colors duration-200 font-semibold text-center"
                aria-label="Saiba mais sobre nós"
              >
                {t('hero.cta.about')}
              </a>
            </nav>

            <aside className="flex items-center space-x-8 text-sm text-gray-500 dark:text-gray-400" aria-label="Diferenciais">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#6b21a8] rounded-full" aria-hidden="true"></div>
                <span>{t('hero.features.custom')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#6b21a8] rounded-full" aria-hidden="true"></div>
                <span>{t('hero.features.ai')}</span>
              </div>
            </aside>
          </article>

          {/* Right Column - Lead Form */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {t('contact.form.title')}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('hero.form.name')} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder={t('hero.form.name')}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('hero.form.email')} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder={t('hero.form.email')}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('contact.form.phone')}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="+55 11 97630-9769"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('hero.form.company')}
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder={t('hero.form.company')}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('contact.form.service')}
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">{t('contact.form.service.select')}</option>
                  <option value="diagnostico">{t('services.diagnosis.title')}</option>
                  <option value="open-source">{t('services.opensource.title')}</option>
                  <option value="ia">{t('services.ai.title')}</option>
                  <option value="desenvolvimento">{t('services.custom.title')}</option>
                  <option value="suporte">{t('services.support.title')}</option>
                  <option value="consultoria">{t('services.consulting.title')}</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-colors resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder={t('contact.form.message')}
                />
              </div>

              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="consent"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-1 h-4 w-4 text-[#6b21a8] focus:ring-[#6b21a8] border-gray-300 rounded"
                />
                <label htmlFor="consent" className="text-sm text-gray-700 dark:text-gray-300">
                  Concordo com a{' '}
                  <a 
                    href="/politicas-privacidade" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[#6b21a8] hover:underline"
                  >
                    Política de Privacidade
                  </a>
                  {' '}e autorizo o tratamento dos meus dados pessoais para fins de contato e prestação de serviços.
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#6b21a8] text-white py-4 rounded-lg hover:bg-[#4c1d95] transition-colors duration-200 font-semibold text-lg"
              >
                {t('contact.form.submit')}
              </button>
            </form>

            <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
              {t('contact.form.required')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
} 