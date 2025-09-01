import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    // Log the email request for debugging
    console.log('Email request received:', { type, data });

    // Simulate email sending
    const messageId = `email-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Return success response
    return NextResponse.json({
      success: true,
      messageId,
      message: 'Email request processed successfully'
    });

  } catch (error) {
    console.error('Error processing email request:', error);
    return NextResponse.json(
      { error: 'Error processing email request' },
      { status: 500 }
    );
  }
} 