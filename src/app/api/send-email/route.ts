import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { 
  SMTP_CONFIG, 
  createLeadEmail, 
  createWelcomeEmail, 
  createSiteAccessNotification,
  EmailData 
} from '../../../lib/email';

// Create transporter
const transporter = nodemailer.createTransport(SMTP_CONFIG);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    let emailConfig;

    switch (type) {
      case 'lead':
        emailConfig = createLeadEmail(data as EmailData);
        break;
      case 'welcome':
        emailConfig = createWelcomeEmail(data as EmailData);
        break;
      case 'site-access':
        emailConfig = createSiteAccessNotification(data);
        break;
      default:
        return NextResponse.json(
          { error: 'Tipo de email inválido' },
          { status: 400 }
        );
    }

    // Send email
    const info = await transporter.sendMail({
      from: emailConfig.from,
      to: emailConfig.to,
      subject: emailConfig.subject,
      html: emailConfig.html,
      text: emailConfig.text,
    });

    console.log('Email enviado:', info.messageId);

    return NextResponse.json({
      success: true,
      messageId: info.messageId,
      message: 'Email enviado com sucesso'
    });

  } catch (error) {
    console.error('Erro ao enviar email:', error);
    return NextResponse.json(
      { error: 'Erro ao enviar email' },
      { status: 500 }
    );
  }
} 