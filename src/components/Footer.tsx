'use client';

import { motion, Variants } from 'framer-motion';
import Logo from './Logo';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  // TODO: verificar uso real - essas variáveis podem ser utilizadas em futuras funcionalidades do footer
  // const socialLinks = [
  //   {
  //     name: "LinkedIn",
  //     href: "https://www.linkedin.com/company/dev-fazer",
  //     icon: (
  //       <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
  //         <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  //       </svg>
  //     )
  //   },
  //   {
  //     name: "Instagram",
  //     href: "https://instagram.com/devfazer",
  //     icon: (
  //       <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
  //         <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10z"/>
  //         <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z"/>
  //         <circle cx="17.5" cy="6.5" r="1.5"/>
  //       </svg>
  //     )
  //   },
  //   {
  //     name: "WhatsApp",
  //     href: "https://wa.me/5511976309769",
  //     icon: (
  //       <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
  //         <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
  //       </svg>
  //     )
  //   }
  // ];

  // TODO: verificar uso real - quick links podem ser utilizados em seção de links rápidos
  // const quickLinks = [
  //   { name: t('services.diagnosis.title'), href: "#services" },
  //   { name: t('services.opensource.title'), href: "#services" },
  //   { name: t('services.ai.title'), href: "#services" },
  //   { name: t('services.custom.title'), href: "#services" },
  //   { name: t('services.support.title'), href: "#services" },
  //   { name: t('services.consulting.title'), href: "#services" }
  // ];

  // TODO: verificar uso real - informações de contato podem ser utilizadas em seção de contato
  // const contactInfo = [
  //   {
  //     icon: (
  //       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  //       </svg>
  //     ),
  //     label: "E-mail",
  //     value: "contato@devfazer.com",
  //     href: "mailto:contato@devfazer.com"
  //   },
  //   {
  //     icon: (
  //       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  //       </svg>
  //     ),
  //     label: "Telefone",
  //     value: "+55 11 97630-9769",
  //     href: "tel:+5511976309769"
  //   },
  //   {
  //     icon: (
  //       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  //       </svg>
  //     ),
  //     label: "Localização",
  //     value: "São Paulo, SP - Brasil",
  //     href: null
  //   }
  // ];

  const legalLinks = [
    { name: "Política de Privacidade", href: "/politicas-privacidade" },
    { name: "Termos de Uso", href: "/termos-uso" },
    { name: "Termos e Serviços", href: "/termos-servicos" },
    { name: "Exclusão de Dados", href: "/exclusao-dados" }
  ];

  return (
    <footer className="text-white relative overflow-hidden footer-content">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-gray-600 to-gray-900 dark:from-gray-900 dark:via-[#4c1d95] dark:to-gray-900" />
      
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#a855f7]/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0]
          }}
          transition={{ 
            duration: 35,
            repeat: Infinity
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          className="grid lg:grid-cols-4 md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Company Info */}
          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <motion.div 
              className="mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Logo size="md" className="mb-4" />
            </motion.div>
            
            <p className="footer-description mb-8 max-w-md leading-relaxed text-lg">
              {t('footer.description')}
            </p>
            
            {/* Newsletter/CTA */}
            <motion.div 
              className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h4 className="text-lg font-semibold mb-2 text-white">Vamos Criar Juntos?</h4>
              <p className="footer-cta-text text-sm mb-4">Transforme sua ideia em realidade. Começamos hoje.</p>
              <motion.a
                href="#contact"
                className="inline-flex items-center bg-gradient-to-r from-[#6b21a8] to-[#a855f7] text-white px-6 py-2.5 rounded-lg hover:from-[#4c1d95] hover:to-[#6b21a8] transition-all duration-300 font-medium text-sm btn-primary"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Iniciar Projeto
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </motion.div>
          </motion.div>

        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          className="footer-bottom border-t border-white/10 mt-12 pt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            <motion.p 
              className="text-gray-200 text-sm"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              {t('footer.copyright')}
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-6 text-sm"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              {legalLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="text-gray-200 hover:text-white transition-colors duration-300 relative group footer-link"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
                  whileHover={{ y: -2 }}
                >
                  {link.name}
                  <motion.span 
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#6b21a8] to-[#a855f7] group-hover:w-full transition-all duration-300"
                    layoutId={`link-underline-${index}`}
                  />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
} 