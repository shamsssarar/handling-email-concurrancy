// src/app/api/send-email/route.ts
import { NextResponse } from 'next/server';
import { sendOrderConfirmationEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // This executes only after the delay period set by QStash
    await sendOrderConfirmationEmail(body);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending email from queue:', error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}