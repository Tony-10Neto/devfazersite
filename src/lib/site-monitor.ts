// Site monitoring service

export interface VisitorData {
  ip: string;
  userAgent: string;
  referer?: string;
  page: string;
  timestamp: string;
  language?: string;
  timezone?: string;
  screenResolution?: string;
}

export const getVisitorData = (request: Request): VisitorData => {
  const url = new URL(request.url);
  const headers = request.headers;
  
  return {
    ip: headers.get('x-forwarded-for') || 
        headers.get('x-real-ip') || 
        headers.get('cf-connecting-ip') || 
        'unknown',
    userAgent: headers.get('user-agent') || 'unknown',
    referer: headers.get('referer') || undefined,
    page: url.pathname,
    timestamp: new Date().toISOString(),
    language: headers.get('accept-language') || undefined,
    timezone: headers.get('x-timezone') || undefined,
    screenResolution: headers.get('x-screen-resolution') || undefined,
  };
};

export const sendSiteAccessNotification = async (visitorData: VisitorData) => {
  try {
    // Verificar se estamos no ambiente do servidor
    if (typeof window === 'undefined') {
      console.log('Monitoramento de acesso executado no servidor');
      return true;
    }

    const baseUrl = window.location.origin;
    const response = await fetch(`${baseUrl}/api/send-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'site-access',
        data: visitorData,
      }),
    });

    if (!response.ok) {
      console.error('Erro ao enviar notificação de acesso:', response.statusText);
      return false;
    }

    const result = await response.json();
    console.log('Notificação de acesso enviada:', result.messageId);
    return true;
  } catch (error) {
    console.error('Erro ao enviar notificação de acesso:', error);
    return false;
  }
};

export const sendLeadNotification = async (leadData: {
  name: string;
  email: string;
  company?: string;
  message?: string;
  service?: string;
  phone?: string;
  source: string;
}) => {
  try {
    // Verificar se estamos no ambiente do servidor
    if (typeof window === 'undefined') {
      console.log('Notificação de lead executada no servidor');
      return true;
    }

    const baseUrl = window.location.origin;
    const response = await fetch(`${baseUrl}/api/send-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'lead',
        data: leadData,
      }),
    });

    if (!response.ok) {
      console.error('Erro ao enviar notificação de lead:', response.statusText);
      return false;
    }

    const result = await response.json();
    console.log('Notificação de lead enviada:', result.messageId);
    return true;
  } catch (error) {
    console.error('Erro ao enviar notificação de lead:', error);
    return false;
  }
};

export const sendWelcomeEmail = async (leadData: {
  name: string;
  email: string;
  company?: string;
  message?: string;
  service?: string;
  phone?: string;
  source: string;
}) => {
  try {
    // Verificar se estamos no ambiente do servidor
    if (typeof window === 'undefined') {
      console.log('Email de boas-vindas executado no servidor');
      return true;
    }

    const baseUrl = window.location.origin;
    const response = await fetch(`${baseUrl}/api/send-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'welcome',
        data: leadData,
      }),
    });

    if (!response.ok) {
      console.error('Erro ao enviar email de boas-vindas:', response.statusText);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Erro ao enviar email de boas-vindas:', error);
    return false;
  }
}; 