'use client';

import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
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

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  const formVariants: Variants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        delay: 0.4
      }
    }
  };

  return (
    <section 
      id="home" 
      className="relative pt-20 pb-24 min-h-screen flex items-center overflow-hidden"
      aria-label="Seção principal"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gray-50 dark:bg-gray-800" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-40 -right-40 w-80 h-80 bg-[#6b21a8]/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          className="grid lg:grid-cols-2 gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column - Content */}
          <motion.article className="space-y-8" variants={itemVariants}>
            {/* Badge */}
            <motion.div 
              className="inline-flex items-center px-4 py-2 rounded-full border border-[#6b21a8]/20 bg-[#6b21a8]/5 text-[#6b21a8] text-sm font-medium"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="flex w-2 h-2 bg-[#6b21a8] rounded-full mr-2 animate-pulse" />
              Soluções Tecnológicas Inovadoras
            </motion.div>

            <motion.header className="space-y-6" variants={itemVariants}>
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
                {t('hero.title')}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6b21a8] to-[#a855f7] highlight">
                  {t('hero.titleHighlight')}
                </span>{' '}
                {t('hero.titleEnd')}
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
                {t('hero.subtitle')}
              </p>
            </motion.header>

            <motion.nav 
              className="flex flex-col sm:flex-row gap-4" 
              aria-label="Navegação principal"
              variants={itemVariants}
            >
              <motion.a
                href="#services"
                className="btn-primary cta-button group relative px-8 py-4 rounded-xl transition-all duration-300 font-semibold text-center text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
                aria-label="Ver nossos serviços"
                whileHover={{ 
                  y: -3, 
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">{t('hero.cta.services')}</span>
              </motion.a>
              
              <motion.a
                href="#about"
                className="btn-secondary group px-8 py-4 rounded-xl transition-all duration-300 font-semibold text-center text-lg"
                aria-label="Saiba mais sobre nós"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {t('hero.cta.about')}
              </motion.a>
            </motion.nav>

            <motion.aside 
              className="flex flex-wrap items-center gap-6 text-sm text-gray-500 dark:text-gray-400" 
              aria-label="Diferenciais"
              variants={itemVariants}
            >
              {[
                { text: t('hero.features.custom'), icon: "⚡" },
                { text: t('hero.features.ai'), icon: "🤖" },
                { text: "Entrega Rápida", icon: "🚀" },
                { text: "Suporte 24/7", icon: "🛡️" }
              ].map((feature, index) => (
                <motion.div 
                  key={feature.text}
                  className="flex items-center space-x-2 bg-white/50 dark:bg-gray-800/50 px-3 py-2 rounded-lg backdrop-blur-sm"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-lg">{feature.icon}</span>
                  <span className="font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </motion.aside>
          </motion.article>

          {/* Right Column - Lead Form */}
          <motion.div 
            className="relative"
            variants={formVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 card glass"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div 
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {t('contact.form.title')}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Descubra como podemos transformar seus processos
                </p>
              </motion.div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('hero.form.name')} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder={t('hero.form.name')}
                    />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('hero.form.email')} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder={t('hero.form.email')}
                    />
                  </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 }}
                  >
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('contact.form.phone')}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="+55 11 97630-9769"
                    />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0 }}
                  >
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t('hero.form.company')}
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder={t('hero.form.company')}
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                >
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('contact.form.service')}
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="">{t('contact.form.service.select')}</option>
                    <option value="diagnostico">{t('services.diagnosis.title')}</option>
                    <option value="open-source">{t('services.opensource.title')}</option>
                    <option value="ia">{t('services.ai.title')}</option>
                    <option value="desenvolvimento">{t('services.custom.title')}</option>
                    <option value="suporte">{t('services.support.title')}</option>
                    <option value="consultoria">{t('services.consulting.title')}</option>
                  </select>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-[#6b21a8] focus:border-transparent transition-all resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder={t('contact.form.message')}
                  />
                </motion.div>

                <motion.div 
                  className="flex items-start space-x-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 }}
                >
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
                      className="hero-privacy-link hover:underline"
                    >
                      Política de Privacidade
                    </a>
                    {' '}e autorizo o tratamento dos meus dados pessoais para fins de contato e prestação de serviços.
                  </label>
                </motion.div>

                <motion.button
                  type="submit"
                  className="hero-submit-btn w-full py-4 rounded-xl transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {t('contact.form.submit')}
                </motion.button>
              </form>

              <motion.p 
                className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                {t('contact.form.required')}
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
} 