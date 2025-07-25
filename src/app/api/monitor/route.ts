import { NextRequest, NextResponse } from 'next/server';
import { getVisitorData, sendSiteAccessNotification } from '../../../lib/site-monitor';

export async function POST(request: NextRequest) {
  try {
    const visitorData = getVisitorData(request);
    
    // Send notification email
    await sendSiteAccessNotification(visitorData);
    
    return NextResponse.json({
      success: true,
      message: 'Acesso monitorado com sucesso',
      data: visitorData
    });
    
  } catch (error) {
    console.error('Erro ao monitorar acesso:', error);
    return NextResponse.json(
      { error: 'Erro ao monitorar acesso' },
      { status: 500 }
    );
  }
} 