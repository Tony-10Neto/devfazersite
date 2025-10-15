'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'pt' | 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  pt: {
    // Site info
    'site.title': 'Dev Fazer - Soluções Tecnológicas Sob Medida',
    'site.description': 'Transformamos processos empresariais com soluções tecnológicas inovadoras',

    // Navigation
    'nav.home': 'Início',
    'nav.services': 'Serviços',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.contactUs': 'Fale Conosco',
    'nav.courses': 'Cursos',

    // Hero Section
    'hero.title': 'Transforme seus',
    'hero.titleHighlight': 'processos',
    'hero.titleEnd': 'com tecnologia',
    'hero.subtitle': 'Soluções sob medida para digitalizar sua empresa com velocidade e tecnologia acessível. Deixe a Dev Fazer fazer a diferença no seu negócio.',
    'hero.cta.services': 'Nossos Serviços',
    'hero.cta.about': 'Nossa História',
    'hero.features.custom': 'Desenvolvimento Sob Medida',
    'hero.features.ai': 'Integração com IA',
    'hero.form.title': 'Solicite Consultoria Gratuita',
    'hero.form.subtitle': 'Descubra como podemos transformar seus processos',
    'hero.form.name': 'Nome Completo',
    'hero.form.email': 'E-mail',
    'hero.form.company': 'Empresa',
    'hero.form.message': 'Como podemos ajudar?',
    'hero.form.submit': 'Solicitar Consultoria Gratuita',
    'hero.form.required': 'Campos obrigatórios. Seus dados estão seguros conosco.',

    // Services Section
    'services.title': 'Nossos Serviços',
    'services.subtitle': 'Oferecemos soluções completas para digitalizar e otimizar seus processos empresariais',
    'services.cta': 'Solicitar Orçamento',
    'services.diagnosis.title': 'Diagnóstico de Processos',
    'services.diagnosis.description': 'Analisamos seus processos atuais e identificamos oportunidades de melhoria e digitalização.',
    'services.opensource.title': 'Soluções Open Source',
    'services.opensource.description': 'Implementamos e personalizamos sistemas como Odoo e outras soluções open source.',
    'services.ai.title': 'Integrações com IA',
    'services.ai.description': 'Chatbots, OCR, automações inteligentes e outras soluções com inteligência artificial.',
    'services.custom.title': 'Desenvolvimento Sob Medida',
    'services.custom.description': 'Sistemas e aplicações desenvolvidos especificamente para suas necessidades.',
    'services.support.title': 'Suporte Técnico',
    'services.support.description': 'Manutenção, atualizações e suporte contínuo para garantir o funcionamento perfeito.',
    'services.consulting.title': 'Consultoria Ágil',
    'services.consulting.description': 'Metodologias ágeis para entregas rápidas e resultados mensuráveis.',

    // Courses Section
    'courses.title': 'Cursos',
    'courses.subtitle': 'Aprenda com nossos cursos práticos e diretos ao ponto',
    'courses.cta': 'Ver curso',
    'courses.odooDevs': 'Odoo ERP para Devs (Completo)',
    'courses.fastapiMongo': 'FastAPI com MongoDB',
    'courses.odooStudio': 'Curso de Odoo Studio',

    // About Section
    'about.title': 'Nossa História',
    'about.subtitle': 'A DevFazer nasceu em 2025, fruto da nossa inquietação e da grande demanda de freelances. Decidimos internalizar nossos talentos para atender a diversas empresas e ajudá-las em suas transformações digitais. Montando uma equipe multidisciplinar para atender variados clientes.',
    'about.name.title': 'O Significado do Nosso Nome',
    'about.name.description': 'O nome "DevFazer" carrega um significado especial - é um trocadilho criativo que combina "Dev" (desenvolvedor) com "Fazer", formando "Deve Fazer". Esta escolha reflete nosso compromisso fundamental: entregar valor real aos nossos clientes.',
    'about.motivation.title': 'Nossa Motivação',
    'about.motivation.description': 'A DevFazer surgiu de uma inquietação com o mercado atual. Observamos oportunidades de melhorias e inovação que poderiam transformar a maneira como as empresas utilizam a tecnologia.',
    'about.mission.title': 'Nossa Missão',
    'about.mission.description': 'Utilizar nossa expertise acumulada para desenvolver soluções tecnológicas que realmente façam a diferença. Focamos em criar impacto positivo e tangível para nossos clientes, transformando desafios em oportunidades de crescimento.',
    'about.values.title': 'Nossos Valores',
    'about.values.innovation.title': 'Inovação Constante',
    'about.values.innovation.description': 'Sempre buscando as melhores tecnologias e soluções',
    'about.values.agility.title': 'Agilidade Real',
    'about.values.agility.description': 'Entregas rápidas e resultados mensuráveis',
    'about.values.value.title': 'Valor Justo',
    'about.values.value.description': 'Preços acessíveis para soluções de qualidade',
    'about.values.client.title': 'Foco no Cliente',
    'about.values.client.description': 'Soluções personalizadas para cada necessidade',
    'about.stats.satisfaction': 'Satisfação do Cliente',
    'about.stats.projects': 'Projetos Entregues',
    'about.stats.rating': 'Avaliação Média',
    'about.stats.title': 'Nossos Números',
    'about.stats.clients': 'Clientes Ativos',
    'about.stats.clients.note': '1 da Europa',
    'about.stats.students': 'Alunos na Udemy',
    'about.stats.courses': 'Cursos Criados',

    // Contact Section
    'contact.title': 'Pronto para Começar?',
    'contact.subtitle': 'Fale conosco hoje mesmo. Nossa equipe está preparada para criar a solução ideal para suas necessidades específicas.',
    'contact.info.title': 'Informações de Contato',
    'contact.info.email': 'E-mail',
    'contact.info.phone': 'Telefone',
    'contact.info.location': 'Localização',
    'contact.hours.title': 'Horário de Atendimento',
    'contact.hours.weekdays': 'Segunda a Sexta:',
    'contact.hours.saturday': 'Sábado:',
    'contact.hours.sunday': 'Domingo:',
    'contact.hours.weekdaysTime': '9h às 18h',
    'contact.hours.saturdayTime': 'Fechado',
    'contact.hours.sundayTime': 'Fechado',
    'contact.social.title': 'Redes Sociais',
    'contact.form.title': 'Solicite um Orçamento',
    'contact.form.phone': 'Telefone',
    'contact.form.service': 'Serviço de Interesse',
    'contact.form.service.select': 'Selecione um serviço',
    'contact.form.message': 'Descreva sua necessidade',
    'contact.form.submit': 'Iniciar Conversa',
    'contact.form.required': 'Seus dados são protegidos. Resposta em até 24h.',

    // Footer
    'footer.description': 'Transformamos processos empresariais com soluções tecnológicas inovadoras. Digitalização, IA e desenvolvimento sob medida para sua empresa.',
    'footer.services': 'Serviços',
    'footer.contact': 'Contato',
    'footer.resources': 'Recursos',
    'footer.copyright': '© 2025 Dev Fazer. Todos os direitos reservados.',

    // Language names
    'lang.pt': 'Português',
    'lang.en': 'English',
    'lang.es': 'Español',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.contactUs': 'Contact Us',
    'nav.courses': 'Courses',

    // Hero Section
    'hero.title': 'Transform your',
    'hero.titleHighlight': 'processes',
    'hero.titleEnd': 'with technology',
    'hero.subtitle': 'Custom solutions to digitize your company with speed and accessible technology. Let Dev Fazer make a difference in your business.',
    'hero.cta.services': 'Our Services',
    'hero.cta.about': 'Our Story',
    'hero.features.custom': 'Custom Development',
    'hero.features.ai': 'AI Integration',
    'hero.form.title': 'Request Free Consultation',
    'hero.form.subtitle': 'Discover how we can transform your processes',
    'hero.form.name': 'Full Name',
    'hero.form.email': 'Email',
    'hero.form.company': 'Company',
    'hero.form.message': 'How can we help?',
    'hero.form.submit': 'Request Free Consultation',
    'hero.form.required': 'Required fields. Your data is safe with us.',

    // Services Section
    'services.title': 'Our Services',
    'services.subtitle': 'We offer complete solutions to digitize and optimize your business processes',
    'services.cta': 'Request Quote',
    'services.diagnosis.title': 'Process Diagnosis',
    'services.diagnosis.description': 'We analyze your current processes and identify improvement and digitization opportunities.',
    'services.opensource.title': 'Open Source Solutions',
    'services.opensource.description': 'We implement and customize systems like Odoo and other open source solutions.',
    'services.ai.title': 'AI Integrations',
    'services.ai.description': 'Chatbots, OCR, intelligent automations and other solutions with artificial intelligence.',
    'services.custom.title': 'Custom Development',
    'services.custom.description': 'Systems and applications developed specifically for your needs.',
    'services.support.title': 'Technical Support',
    'services.support.description': 'Maintenance, updates and continuous support to ensure perfect operation.',
    'services.consulting.title': 'Agile Consulting',
    'services.consulting.description': 'Agile methodologies for fast deliveries and measurable results.',

    // Courses Section
    'courses.title': 'Courses',
    'courses.subtitle': 'Learn with our practical, straight-to-the-point courses',
    'courses.cta': 'View course',
    'courses.odooDevs': 'Odoo ERP for Devs (Complete)',
    'courses.fastapiMongo': 'FastAPI with MongoDB',
    'courses.odooStudio': 'Odoo Studio Course',

    // About Section
    'about.title': 'Our Story',
    'about.subtitle': 'DevFazer was born in 2025, as a result of our restlessness and the high demand for freelancers. We decided to internalize our talents to serve various companies and help them in their digital transformations. We assembled a multidisciplinary team to serve a diverse range of clients.',
    'about.name.title': 'The Meaning of Our Name',
    'about.name.description': 'The name "DevFazer" carries a special meaning - it\'s a creative pun that combines "Dev" (developer) with "Fazer", forming "Must Do". This choice reflects our fundamental commitment: to deliver real value to our clients.',
    'about.motivation.title': 'Our Motivation',
    'about.motivation.description': 'DevFazer emerged from a concern with the current market. We observed opportunities for improvement and innovation that could transform the way companies use technology.',
    'about.mission.title': 'Our Mission',
    'about.mission.description': 'To use our accumulated expertise to develop technological solutions that really make a difference. We focus on creating positive and tangible impact for our clients, transforming challenges into growth opportunities.',
    'about.values.title': 'Our Values',
    'about.values.innovation.title': 'Constant Innovation',
    'about.values.innovation.description': 'Always seeking the best technologies and solutions',
    'about.values.agility.title': 'Real Agility',
    'about.values.agility.description': 'Fast deliveries and measurable results',
    'about.values.value.title': 'Fair Value',
    'about.values.value.description': 'Affordable prices for quality solutions',
    'about.values.client.title': 'Client Focus',
    'about.values.client.description': 'Personalized solutions for each need',
    'about.stats.satisfaction': 'Client Satisfaction',
    'about.stats.projects': 'Delivered Projects',
    'about.stats.rating': 'Average Rating',
    'about.stats.title': 'Our Numbers',
    'about.stats.clients': 'Active Clients',
    'about.stats.clients.note': '1 from Europe',
    'about.stats.students': 'Students on Udemy',
    'about.stats.courses': 'Courses Created',

    // Contact Section
    'contact.title': 'Let\'s Talk?',
    'contact.subtitle': 'We are ready to transform your processes. Get in touch and discover how we can help your company.',
    'contact.info.title': 'Contact Information',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Phone',
    'contact.info.location': 'Location',
    'contact.hours.title': 'Business Hours',
    'contact.hours.weekdays': 'Monday to Friday:',
    'contact.hours.saturday': 'Saturday:',
    'contact.hours.sunday': 'Sunday:',
    'contact.hours.weekdaysTime': '9am to 6pm',
    'contact.hours.saturdayTime': 'Closed',
    'contact.hours.sundayTime': 'Closed',
    'contact.social.title': 'Social Media',
    'contact.form.title': 'Request a Quote',
    'contact.form.phone': 'Phone',
    'contact.form.service': 'Service of Interest',
    'contact.form.service.select': 'Select a service',
    'contact.form.message': 'Describe your need',
    'contact.form.submit': 'Send Request',
    'contact.form.required': 'Required fields. Your data is safe with us.',

    // Footer
    'footer.description': 'We transform business processes with innovative technological solutions. Digitization, AI and custom development for your company.',
    'footer.services': 'Services',
    'footer.contact': 'Contact',
    'footer.resources': 'Resources',
    'footer.copyright': '© 2025 Dev Fazer. All rights reserved.',

    // Language names
    'lang.pt': 'Português',
    'lang.en': 'English',
    'lang.es': 'Español',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.services': 'Servicios',
    'nav.about': 'Acerca de',
    'nav.contact': 'Contacto',
    'nav.contactUs': 'Contáctanos',
    'nav.courses': 'Cursos',

    // Hero Section
    'hero.title': 'Transforma tus',
    'hero.titleHighlight': 'procesos',
    'hero.titleEnd': 'con tecnología',
    'hero.subtitle': 'Soluciones a medida para digitalizar tu empresa con velocidad y tecnología accesible. Deja que Dev Fazer haga la diferencia en tu negocio.',
    'hero.cta.services': 'Nuestros Servicios',
    'hero.cta.about': 'Nuestra Historia',
    'hero.features.custom': 'Desarrollo a Medida',
    'hero.features.ai': 'Integración con IA',
    'hero.form.title': 'Solicita Consultoría Gratuita',
    'hero.form.subtitle': 'Descubre cómo podemos transformar tus procesos',
    'hero.form.name': 'Nombre Completo',
    'hero.form.email': 'Correo Electrónico',
    'hero.form.company': 'Empresa',
    'hero.form.message': '¿Cómo podemos ayudar?',
    'hero.form.submit': 'Solicitar Consultoría Gratuita',
    'hero.form.required': 'Campos obligatorios. Tus datos están seguros con nosotros.',

    // Services Section
    'services.title': 'Nuestros Servicios',
    'services.subtitle': 'Ofrecemos soluciones completas para digitalizar y optimizar tus procesos empresariales',
    'services.cta': 'Solicitar Cotización',
    'services.diagnosis.title': 'Diagnóstico de Procesos',
    'services.diagnosis.description': 'Analizamos tus procesos actuales e identificamos oportunidades de mejora y digitalización.',
    'services.opensource.title': 'Soluciones Open Source',
    'services.opensource.description': 'Implementamos y personalizamos sistemas como Odoo y otras soluciones open source.',
    'services.ai.title': 'Integraciones con IA',
    'services.ai.description': 'Chatbots, OCR, automatizaciones inteligentes y otras soluciones con inteligencia artificial.',
    'services.custom.title': 'Desarrollo a Medida',
    'services.custom.description': 'Sistemas y aplicaciones desarrollados específicamente para tus necesidades.',
    'services.support.title': 'Soporte Técnico',
    'services.support.description': 'Mantenimiento, actualizaciones y soporte continuo para garantizar el funcionamiento perfecto.',
    'services.consulting.title': 'Consultoría Ágil',
    'services.consulting.description': 'Metodologías ágiles para entregas rápidas y resultados medibles.',

    // Courses Section
    'courses.title': 'Cursos',
    'courses.subtitle': 'Aprende con nuestros cursos prácticos y directos al punto',
    'courses.cta': 'Ver curso',
    'courses.odooDevs': 'Odoo ERP para Devs (Completo)',
    'courses.fastapiMongo': 'FastAPI con MongoDB',
    'courses.odooStudio': 'Curso de Odoo Studio',

    // About Section
    'about.title': 'Nuestra Historia',
    'about.subtitle': 'DevFazer nació en 2025, como resultado de nuestra inquietud y la alta demanda de freelancers. Decidimos internalizar nuestros talentos para servir a diversas empresas y ayudarlas en sus transformaciones digitales. Formamos un equipo multidisciplinario para atender a una variedad de clientes.',
    'about.name.title': 'El Significado de Nuestro Nombre',
    'about.name.description': 'El nombre "DevFazer" lleva un significado especial - es un juego de palabras creativo que combina "Dev" (desarrollador) con "Fazer", formando "Debe Hacer". Esta elección refleja nuestro compromiso fundamental: entregar valor real a nuestros clientes.',
    'about.motivation.title': 'Nuestra Motivación',
    'about.motivation.description': 'DevFazer surgió de una inquietud con el mercado actual. Observamos oportunidades de mejoras e innovación que podrían transformar la manera en que las empresas utilizan la tecnología.',
    'about.mission.title': 'Nuestra Misión',
    'about.mission.description': 'Utilizar nuestra experiencia acumulada para desarrollar soluciones tecnológicas que realmente hagan la diferencia. Nos enfocamos en crear impacto positivo y tangible para nuestros clientes, transformando desafíos en oportunidades de crecimiento.',
    'about.values.title': 'Nuestros Valores',
    'about.values.innovation.title': 'Innovación Constante',
    'about.values.innovation.description': 'Siempre buscando las mejores tecnologías y soluciones',
    'about.values.agility.title': 'Agilidad Real',
    'about.values.agility.description': 'Entregas rápidas y resultados medibles',
    'about.values.value.title': 'Valor Justo',
    'about.values.value.description': 'Precios accesibles para soluciones de calidad',
    'about.values.client.title': 'Enfoque en el Cliente',
    'about.values.client.description': 'Soluciones personalizadas para cada necesidad',
    'about.stats.satisfaction': 'Satisfacción del Cliente',
    'about.stats.projects': 'Proyectos Entregados',
    'about.stats.rating': 'Calificación Promedio',
    'about.stats.title': 'Nuestros Números',
    'about.stats.clients': 'Clientes Activos',
    'about.stats.clients.note': '1 de Europa',
    'about.stats.students': 'Estudiantes en Udemy',
    'about.stats.courses': 'Cursos Creados',

    // Contact Section
    'contact.title': '¿Hablemos?',
    'contact.subtitle': 'Estamos listos para transformar tus procesos. Ponte en contacto y descubre cómo podemos ayudar a tu empresa.',
    'contact.info.title': 'Información de Contacto',
    'contact.info.email': 'Correo Electrónico',
    'contact.info.phone': 'Teléfono',
    'contact.info.location': 'Ubicación',
    'contact.hours.title': 'Horario de Atención',
    'contact.hours.weekdays': 'Lunes a Viernes:',
    'contact.hours.saturday': 'Sábado:',
    'contact.hours.sunday': 'Domingo:',
    'contact.hours.weekdaysTime': '9h a 18h',
    'contact.hours.saturdayTime': 'Cerrado',
    'contact.hours.sundayTime': 'Cerrado',
    'contact.social.title': 'Redes Sociales',
    'contact.form.title': 'Solicitar Cotización',
    'contact.form.phone': 'Teléfono',
    'contact.form.service': 'Servicio de Interés',
    'contact.form.service.select': 'Selecciona un servicio',
    'contact.form.message': 'Describe tu necesidad',
    'contact.form.submit': 'Enviar Solicitud',
    'contact.form.required': 'Campos obligatorios. Tus datos están seguros con nosotros.',

    // Footer
    'footer.description': 'Transformamos procesos empresariales con soluciones tecnológicas innovadoras. Digitalización, IA y desarrollo a medida para tu empresa.',
    'footer.services': 'Servicios',
    'footer.contact': 'Contacto',
    'footer.resources': 'Recursos',
    'footer.copyright': '© 2025 Dev Fazer. Todos los derechos reservados.',

    // Language names
    'lang.pt': 'Português',
    'lang.en': 'English',
    'lang.es': 'Español',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('pt');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  const contextValue: LanguageContextType = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
} 