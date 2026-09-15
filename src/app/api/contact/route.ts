import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message, botcheck } = body;

    // 1. Botcheck Honeypot: If filled by automated bot, fake success to fool spammer
    if (botcheck) {
      return NextResponse.json(
        { success: true, message: 'Message delivered.' },
        { status: 200 }
      );
    }

    // 2. Input Validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'Please enter your name.' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'Please write your message.' },
        { status: 400 }
      );
    }

    // 3. Web3Forms Access Key
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey || accessKey.trim().length === 0) {
      console.warn(
        '[Contact API] WEB3FORMS_ACCESS_KEY is not defined in .env.local. Get a free key at https://web3forms.com'
      );
      return NextResponse.json(
        {
          success: false,
          message:
            'Email delivery service is awaiting activation key. Please send an email directly to haryswork06@gmail.com.',
        },
        { status: 503 }
      );
    }

    // 4. Forward to Web3Forms API
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey.trim(),
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        subject: `New Portfolio Inquiry from ${name.trim()}`,
        from_name: 'MH Portfolio Website',
      }),
    });

    const data = await response.json();

    if (data.success) {
      return NextResponse.json(
        { success: true, message: 'Thank you! Your message has been sent successfully.' },
        { status: 200 }
      );
    } else {
      console.error('[Web3Forms API Error]', data);
      return NextResponse.json(
        { success: false, message: data.message || 'Failed to deliver message via provider.' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('[Contact API Internal Error]', error);
    return NextResponse.json(
      { success: false, message: 'An unexpected server error occurred. Please try again later.' },
      { status: 500 }
    );
  }
}
