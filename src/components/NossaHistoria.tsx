'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

export default function NossaHistoria() {
  const { t } = useLanguage();
  const [expandedItem, setExpandedItem] = useState<number | null>(0); // Primeiro item expandido por padrão

  // Items da timeline/accordion - Nossa História
  const timelineItems = [
    {
      id: 0,
      title: t('about.name.title'),
      description: t('about.name.description'),
      icon: "🎯",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      id: 1,
      title: t('about.motivation.title'),
      description: t('about.motivation.description'),
      icon: "💡",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: t('about.mission.title'),
      description: t('about.mission.description'),
      icon: "🚀",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  // Cards de valores - estrutura em grid compacta
  const valuesCards = [
    {
      title: t('about.values.innovation.title'),
      description: t('about.values.innovation.description'),
      icon: "🚀",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: t('about.values.agility.title'),
      description: t('about.values.agility.description'),
      icon: "⚡",
      color: "from-yellow-500 to-orange-500"
    },
    {
      title: t('about.values.value.title'),
      description: t('about.values.value.description'),
      icon: "💎",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: t('about.values.client.title'),
      description: t('about.values.client.description'),
      icon: "🎯",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const toggleItem = (id: number) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  return (
    <section 
      id="about" 
      className="relative overflow-hidden"
      aria-labelledby="nossahistoria-heading"
    >
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-900" />
      {/* Background decorations - mantendo a identidade visual */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-1/4 -left-40 w-80 h-80 bg-[#6b21a8]/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 -right-40 w-80 h-80 bg-[#a855f7]/3 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity
          }}
        />
      </div>

      {/* Container principal com max-width consistente */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Header da seção */}
        <motion.div 
          className="text-center mb-16"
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
            Com a confiança de empresas em crescimento
          </motion.div>
          
          <h2 
            id="nossahistoria-heading"
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            {t('about.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            {t('about.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          
          {/* Timeline - Nossa História */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Sobre Nós
            </h3>
            
            <div className="space-y-4">
              {timelineItems.map((item) => (
                <div 
                  key={item.id}
                  className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl shadow-md border border-gray-200/50 dark:border-gray-600/50 overflow-hidden"
                >
                  {/* Botão do accordion - acessível */}
                  <button
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={expandedItem === item.id}
                    aria-controls={`timeline-panel-${item.id}`}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/50 dark:hover:bg-gray-600/50 transition-all duration-300 focus:outline-none cursor-pointer"
                  >
                    <div className="flex items-center space-x-4">
                      <motion.div 
                        className={`flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white text-xl shadow-lg`}
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        {item.icon}
                      </motion.div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Clique para {expandedItem === item.id ? 'recolher' : 'expandir'}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedItem === item.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-[#6b21a8] text-xl"
                    >
                      ↓
                    </motion.div>
                  </button>

                  {/* Painel expansível com animação */}
                  <AnimatePresence>
                    {expandedItem === item.id && (
                      <motion.div
                        id={`timeline-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`timeline-button-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6">
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Grid de Cards - Nossos Valores */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              {t('about.values.title')}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {valuesCards.map((value, index) => (
                <motion.div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 h-auto min-h-[140px] flex flex-col justify-between border border-gray-200/50 dark:border-gray-600/50 hover:shadow-lg transition-shadow duration-150"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -2, scale: 1.02, transition: { duration: 0.1 } }}
                >
                  <div className="flex items-start space-x-3 mb-4">
                    <motion.div 
                      className={`flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center text-white text-lg shadow-md`}
                      whileHover={{ scale: 1.1, rotate: 5, transition: { duration: 0.1 } }}
                    >
                      {value.icon}
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-lg font-semibold text-[#6b21a8] mb-2">
                        {value.title}
                      </h4>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed flex-grow">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA opcional para seção de valores */}
            <motion.div 
              className="text-center mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Valores que norteiam cada projeto da DevFazer
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Seção de estatísticas (mantida do componente original) */}
        <motion.div 
          className="bg-gradient-to-r from-[#6b21a8]/5 via-transparent to-[#a855f7]/5 rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {t('about.stats.title')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Números que demonstram nosso comprometimento e qualidade
            </p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {[
              { value: "100%", label: t('about.stats.satisfaction'), sublabel: "Clientes Satisfeitos" },
              { value: "10+", label: t('about.stats.projects'), sublabel: "Entregues com Sucesso" },
              { value: "4.8★", label: t('about.stats.rating'), sublabel: "Avaliação Média" },
              { value: "3", label: t('about.stats.clients'), sublabel: t('about.stats.clients.note') },
              { value: "+600", label: t('about.stats.students'), sublabel: "Na Udemy" },
              { value: "3", label: t('about.stats.courses'), sublabel: "Publicados" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-600/50 text-center group hover:shadow-xl transition-shadow duration-150"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.05, transition: { duration: 0.1 } }}
              >
                <motion.div 
                  className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6b21a8] to-[#a855f7] mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 400 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {stat.sublabel}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

