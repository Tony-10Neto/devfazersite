// Email configuration for Dev Fazer

export interface EmailData {
  name: string;
  email: string;
  company?: string;
  message?: string;
  service?: string;
  phone?: string;
  source: string;
}

export interface EmailConfig {
  from: string;
  to: string[];
  subject: string;
  html: string;
  text: string;
}

// SMTP Configuration
export const SMTP_CONFIG = {
  host: 'email-smtp.us-east-1.amazonaws.com',
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: 'AKIA54UO4IUZRTVPLI5D',
    pass: 'BCDt/cx25I7tvBr2J113Gz58oJ7hCkG7OHWuk5bwCCld',
  },
};

// Email addresses
export const EMAIL_ADDRESSES = {
  from: 'contato@devfazer.com.br',
  noreply: 'noreply@devfazer.com.br',
  contact: 'contato@devfazer.com.br',
  daniel: 'danielpontesnery@gmail.com',
};

// Email templates
export const createLeadEmail = (data: EmailData): EmailConfig => {
  const subject = `Novo Lead - ${data.name} - ${data.source}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Novo Lead - Dev Fazer</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #910142; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #910142; }
        .value { margin-left: 10px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎯 Novo Lead Capturado</h1>
          <p>Dev Fazer - Soluções Tecnológicas</p>
        </div>
        
        <div class="content">
          <h2>Informações do Lead</h2>
          
          <div class="field">
            <span class="label">Nome:</span>
            <span class="value">${data.name}</span>
          </div>
          
          <div class="field">
            <span class="label">Email:</span>
            <span class="value">${data.email}</span>
          </div>
          
          ${data.company ? `
          <div class="field">
            <span class="label">Empresa:</span>
            <span class="value">${data.company}</span>
          </div>
          ` : ''}
          
          ${data.phone ? `
          <div class="field">
            <span class="label">Telefone:</span>
            <span class="value">${data.phone}</span>
          </div>
          ` : ''}
          
          ${data.service ? `
          <div class="field">
            <span class="label">Serviço de Interesse:</span>
            <span class="value">${data.service}</span>
          </div>
          ` : ''}
          
          ${data.message ? `
          <div class="field">
            <span class="label">Mensagem:</span>
            <div class="value">${data.message}</div>
          </div>
          ` : ''}
          
          <div class="field">
            <span class="label">Origem:</span>
            <span class="value">${data.source}</span>
          </div>
          
          <div class="field">
            <span class="label">Data/Hora:</span>
            <span class="value">${new Date().toLocaleString('pt-BR')}</span>
          </div>
        </div>
        
        <div class="footer">
          <p>Este email foi enviado automaticamente pelo sistema de leads da Dev Fazer.</p>
          <p>© 2025 Dev Fazer. Todos os direitos reservados.</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  const text = `
Novo Lead - Dev Fazer

Nome: ${data.name}
Email: ${data.email}
${data.company ? `Empresa: ${data.company}` : ''}
${data.phone ? `Telefone: ${data.phone}` : ''}
${data.service ? `Serviço de Interesse: ${data.service}` : ''}
${data.message ? `Mensagem: ${data.message}` : ''}
Origem: ${data.source}
Data/Hora: ${new Date().toLocaleString('pt-BR')}

---
Dev Fazer - Soluções Tecnológicas
© 2025 Dev Fazer. Todos os direitos reservados.
  `;
  
  return {
    from: EMAIL_ADDRESSES.from,
    to: [EMAIL_ADDRESSES.contact, EMAIL_ADDRESSES.daniel],
    subject,
    html,
    text,
  };
};

export const createWelcomeEmail = (data: EmailData): EmailConfig => {
  const subject = 'Obrigado por entrar em contato - Dev Fazer';
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Bem-vindo - Dev Fazer</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #910142; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        .cta { background-color: #910142; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Olá, ${data.name}! 👋</h1>
          <p>Dev Fazer - Soluções Tecnológicas</p>
        </div>
        
        <div class="content">
          <h2>Obrigado por entrar em contato conosco!</h2>
          
          <p>Recebemos sua solicitação e estamos muito felizes com seu interesse em nossas soluções tecnológicas.</p>
          
          <p><strong>O que acontece agora?</strong></p>
          <ul>
            <li>Nossa equipe analisará sua solicitação</li>
            <li>Entraremos em contato em até 24 horas úteis</li>
            <li>Apresentaremos uma proposta personalizada</li>
          </ul>
          
          <p><strong>Nossos Serviços:</strong></p>
          <ul>
            <li>🔍 Diagnóstico de Processos</li>
            <li>💻 Desenvolvimento Sob Medida</li>
            <li>🤖 Integrações com IA</li>
            <li>📊 Soluções Open Source</li>
            <li>🛠️ Suporte Técnico</li>
            <li>⚡ Consultoria Ágil</li>
          </ul>
          
          <p><strong>Horário de Atendimento:</strong><br>
          Segunda a Sexta: 9h às 18h<br>
          Sábado e Domingo: Fechado</p>
          
          <p><strong>Contato:</strong><br>
          Email: contato@devfazer.com.br<br>
          Telefone: +55 11 97630-9769</p>
          
          <p>Agradecemos sua confiança!</p>
          
          <p>Atenciosamente,<br>
          <strong>Equipe Dev Fazer</strong></p>
        </div>
        
        <div class="footer">
          <p>© 2025 Dev Fazer. Todos os direitos reservados.</p>
          <p>Este email foi enviado para ${data.email}</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  const text = `
Olá, ${data.name}!

Obrigado por entrar em contato conosco!

Recebemos sua solicitação e estamos muito felizes com seu interesse em nossas soluções tecnológicas.

O que acontece agora?
- Nossa equipe analisará sua solicitação
- Entraremos em contato em até 24 horas úteis
- Apresentaremos uma proposta personalizada

Nossos Serviços:
- Diagnóstico de Processos
- Desenvolvimento Sob Medida
- Integrações com IA
- Soluções Open Source
- Suporte Técnico
- Consultoria Ágil

Horário de Atendimento:
Segunda a Sexta: 9h às 18h
Sábado e Domingo: Fechado

Contato:
Email: contato@devfazer.com.br
Telefone: +55 11 97630-9769

Agradecemos sua confiança!

Atenciosamente,
Equipe Dev Fazer

---
© 2025 Dev Fazer. Todos os direitos reservados.
  `;
  
  return {
    from: EMAIL_ADDRESSES.from,
    to: [data.email],
    subject,
    html,
    text,
  };
};

export const createSiteAccessNotification = (visitorData: {
  ip: string;
  userAgent: string;
  referer?: string;
  page: string;
  timestamp: string;
}): EmailConfig => {
  const subject = `🔍 Novo Acesso ao Site - ${visitorData.page}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Novo Acesso - Dev Fazer</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #910142; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #910142; }
        .value { margin-left: 10px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔍 Novo Acesso ao Site</h1>
          <p>Dev Fazer - Monitoramento</p>
        </div>
        
        <div class="content">
          <h2>Detalhes do Acesso</h2>
          
          <div class="field">
            <span class="label">Página:</span>
            <span class="value">${visitorData.page}</span>
          </div>
          
          <div class="field">
            <span class="label">IP:</span>
            <span class="value">${visitorData.ip}</span>
          </div>
          
          <div class="field">
            <span class="label">User Agent:</span>
            <span class="value">${visitorData.userAgent}</span>
          </div>
          
          ${visitorData.referer ? `
          <div class="field">
            <span class="label">Referer:</span>
            <span class="value">${visitorData.referer}</span>
          </div>
          ` : ''}
          
          <div class="field">
            <span class="label">Data/Hora:</span>
            <span class="value">${visitorData.timestamp}</span>
          </div>
        </div>
        
        <div class="footer">
          <p>Este email foi enviado automaticamente pelo sistema de monitoramento da Dev Fazer.</p>
          <p>© 2025 Dev Fazer. Todos os direitos reservados.</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  const text = `
Novo Acesso ao Site - Dev Fazer

Página: ${visitorData.page}
IP: ${visitorData.ip}
User Agent: ${visitorData.userAgent}
${visitorData.referer ? `Referer: ${visitorData.referer}` : ''}
Data/Hora: ${visitorData.timestamp}

---
Dev Fazer - Monitoramento
© 2025 Dev Fazer. Todos os direitos reservados.
  `;
  
  return {
    from: EMAIL_ADDRESSES.noreply,
    to: [EMAIL_ADDRESSES.daniel],
    subject,
    html,
    text,
  };
}; 