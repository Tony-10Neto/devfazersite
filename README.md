# Dev Fazer - Website

Site oficial da Dev Fazer, empresa especializada em soluções tecnológicas sob medida para digitalização de processos empresariais.

## 🚀 Tecnologias

- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Framework CSS utilitário
- **React 19** - Biblioteca JavaScript para interfaces

## 📋 Funcionalidades

### 🎯 Foco em Captação de Leads
- **Formulários de contato** em múltiplas seções
- **Call-to-actions** estratégicos
- **Design conversional** otimizado
- **Navegação intuitiva** para conversão

### 🎨 Design Moderno e Minimalista
- **Paleta de cores da marca:**
  - `#6b21a8` (roxo profundo)
  - `#4c1d95` (roxo escuro)
  - `#a855f7` (roxo claro)
  - `#FFFFFF` (branco)
- **Logo personalizada** da marca
- **Ícones vetoriais** gratuitos
- **Layout responsivo** para todos os dispositivos
- **Animações suaves** e transições

### 📱 Seções do Site
1. **Hero Section** - Apresentação principal com formulário de captação
2. **Serviços** - 6 serviços principais com ícones
3. **Sobre** - História da empresa e valores
4. **Contato** - Informações e formulário de orçamento
5. **Footer** - Links e informações da empresa

## 🛠️ Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone [url-do-repositorio]

# Entre no diretório
cd devfazer-website

# Instale as dependências
npm install

# Execute o servidor de desenvolvimento
npm run dev
```

### Scripts Disponíveis
```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção
npm run start    # Servidor de produção
npm run lint     # Verificação de código
```

## 📦 Estrutura do Projeto

```
src/
├── app/
│   ├── globals.css      # Estilos globais
│   ├── layout.tsx       # Layout principal
│   └── page.tsx         # Página inicial
└── components/
    ├── Logo.tsx         # Componente do logo
    ├── Navigation.tsx   # Navegação
    ├── HeroSection.tsx  # Seção hero
    ├── ServicesSection.tsx # Seção de serviços
    ├── AboutSection.tsx # Seção sobre
    ├── ContactSection.tsx # Seção de contato
    └── Footer.tsx       # Rodapé
```

## 🎯 Estratégia de Conversão

### Pontos de Captação de Leads
1. **Hero Section** - Formulário de consultoria gratuita
2. **Serviços** - Botão "Solicitar Orçamento"
3. **Contato** - Formulário completo de orçamento

### Otimizações Implementadas
- **Formulários simples** e intuitivos
- **Call-to-actions** destacados
- **Informações de contato** sempre visíveis
- **Navegação clara** para conversão

## 🚀 Deploy

### Vercel (Recomendado)
```bash
# Instale o Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Outras Plataformas
- **Netlify** - Compatível com Next.js
- **Railway** - Deploy automático
- **AWS Amplify** - Integração com GitHub

## 📊 Analytics e Tracking

Para implementar analytics e tracking de leads:

1. **Google Analytics 4**
2. **Google Tag Manager**
3. **Facebook Pixel**
4. **LinkedIn Insight Tag**

## 🔧 Personalizações

### Cores da Marca
As cores estão definidas em `src/app/globals.css`:
```css
--primary: #6b21a8;
--primary-dark: #4c1d95;
--primary-light: #a855f7;
--accent: #ffffff;
```

### Conteúdo
- Edite os componentes em `src/components/`
- Atualize textos e informações de contato
- Adicione suas próprias imagens em `public/`

## 📞 Suporte

Para dúvidas ou suporte técnico:
- **E-mail:** contato@devfazer.com
- **Telefone:** (11) 99999-9999

---

© 2025 Dev Fazer. Todos os direitos reservados.
