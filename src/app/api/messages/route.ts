import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { content, senderId, receiverId } = await req.json();

    // Premium Core Feature: Moderated messaging system
    const message = {
      id: Math.random().toString(36).substr(2, 9),
      content,
      senderId,
      receiverId,
      status: 'PENDING_MODERATION', // Messages held in queue for approval
      timestamp: new Date().toISOString()
    };

    // In production: await supabase.from('messages').insert([message])

    return NextResponse.json({ 
      success: true, 
      message: "Message envoyé de manière sécurisée. Il est en file d'attente pour approbation par un modérateur ou selon l'option Wali-Connect.", 
      data: message 
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erreur de validation" }, { status: 400 });
  }
}

export async function GET() {
  // Mock fetching approved messages
  return NextResponse.json({
    success: true,
    data: [
      { id: '1', content: "Assalam Alaykoum, j'ai vu que nos critères correspondent quant au respect des piliers.", status: 'APPROVED', senderId: 2, receiverId: 1, timestamp: new Date().toISOString() }
    ]
  });
}
