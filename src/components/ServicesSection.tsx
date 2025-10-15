'use client';

import { motion, Variants } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

export default function ServicesSection() {
  const { t } = useLanguage();

  const services = [
    {
      title: t('services.diagnosis.title'),
      description: t('services.diagnosis.description'),
      bullets: [
        'Análise de processos atuais',
        'Identificação de gargalos',
        'Mapeamento de oportunidades',
        'Relatório estratégico',
      ],
      badgeClass: 'bg-gradient-to-br from-[#ede9fe] to-[#ddd6fe] text-[#6b21a8]',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: t('services.opensource.title'),
      description: t('services.opensource.description'),
      bullets: [
        'Implementação Odoo ERP',
        'Customização de módulos',
        'Migração de sistemas',
        'Treinamento da equipe',
      ],
      badgeClass: 'bg-gradient-to-br from-[#dcfce7] to-[#bbf7d0] text-[#166534]',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: t('services.ai.title'),
      description: t('services.ai.description'),
      bullets: [
        'Chatbots inteligentes',
        'OCR e análise de documentos',
        'Automação de processos',
        'Análise preditiva',
      ],
      badgeClass: 'bg-gradient-to-br from-[#fee2e2] to-[#fecaca] text-[#991b1b]',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: t('services.custom.title'),
      description: t('services.custom.description'),
      bullets: [
        'Sistemas web completos',
        'Aplicações mobile',
        'Integrações API',
        'Dashboards executivos',
      ],
      badgeClass: 'bg-gradient-to-br from-[#ffedd5] to-[#fed7aa] text-[#9a3412]',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: t('services.support.title'),
      description: t('services.support.description'),
      bullets: [
        'Suporte 24/7',
        'Monitoramento proativo',
        'Atualizações de segurança',
        'Backup e recuperação',
      ],
      badgeClass: 'bg-gradient-to-br from-[#e0f2fe] to-[#bae6fd] text-[#075985]',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: t('services.consulting.title'),
      description: t('services.consulting.description'),
      bullets: [
        'Metodologias ágeis',
        'Sprints de descoberta',
        'MVP e validação',
        'Escalabilidade estratégica',
      ],
      badgeClass: 'bg-gradient-to-br from-[#f3e8ff] to-[#e9d5ff] text-[#6b21a8]',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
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

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-gray-800 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236b21a8' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center px-4 py-2 rounded-full border border-[#6b21a8]/20 bg-[#6b21a8]/5 text-[#6b21a8] text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="flex w-2 h-2 bg-[#6b21a8] rounded-full mr-2 animate-pulse" />
            Equipe todos os times
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            {t('services.subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden"
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Hover background effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-[#6b21a8]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                layoutId={`service-bg-${index}`}
              />
              
              <div className="relative z-10">
                {/* Icon */}
                <motion.div 
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${service.badgeClass} shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {service.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-[#6b21a8] transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6 text-base">
                  {service.description}
                </p>
                
                {/* Features list */}
                {service.bullets && (
                  <ul className="space-y-3 mb-6">
                    {service.bullets.map((bullet, i) => (
                      <motion.li 
                        key={i} 
                        className="flex items-start text-gray-700 dark:text-gray-300"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * i, duration: 0.5 }}
                      >
                        <motion.span 
                          className="mt-2 mr-3 inline-block w-2 h-2 rounded-full bg-[#6b21a8] flex-shrink-0"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 * i + 0.2, type: "spring", stiffness: 400 }}
                        />
                        <span className="text-sm font-medium">{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                )}
                
                {/* CTA Link */}
                <motion.a 
                  href="#contact" 
                  className="inline-flex items-center text-[#6b21a8] font-semibold hover:text-[#4c1d95] transition-colors duration-200 group/link"
                  whileHover={{ x: 5 }}
                >
                  Saiba Mais
                  <motion.svg 
                    className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </motion.svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center bg-gradient-to-r from-[#6b21a8] to-[#a855f7] text-white px-10 py-5 rounded-2xl hover:from-[#4c1d95] hover:to-[#6b21a8] transition-all duration-300 font-semibold text-lg shadow-xl hover:shadow-2xl"
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t('services.cta')}
            <motion.svg 
              className="ml-3 w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
} 