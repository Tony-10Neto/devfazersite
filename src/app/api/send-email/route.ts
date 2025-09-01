import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    // Log the email request for debugging
    console.log('Email request:', { type, data });

    // For now, just return success without actually sending emails
    // This prevents the routesManifest error while keeping the API structure
    return NextResponse.json({
      success: true,
      messageId: `mock-${Date.now()}`,
      message: 'Email request logged successfully'
    });

  } catch (error) {
    console.error('Erro ao processar email:', error);
    return NextResponse.json(
      { error: 'Erro ao processar email' },
      { status: 500 }
    );
  }
} 