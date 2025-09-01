import { NextRequest, NextResponse } from 'next/server';
import { getVisitorData } from '../../../lib/site-monitor';

export async function POST(request: NextRequest) {
  try {
    const visitorData = getVisitorData(request);
    
    // Log the access for monitoring purposes
    console.log('Acesso ao site:', {
      page: visitorData.page,
      ip: visitorData.ip,
      timestamp: visitorData.timestamp,
      userAgent: visitorData.userAgent?.substring(0, 100) // Truncate for security
    });
    
    return NextResponse.json({
      success: true,
      message: 'Acesso monitorado com sucesso',
      data: {
        page: visitorData.page,
        timestamp: visitorData.timestamp
      }
    });
    
  } catch (error) {
    console.error('Erro ao monitorar acesso:', error);
    return NextResponse.json(
      { error: 'Erro ao monitorar acesso' },
      { status: 500 }
    );
  }
} 