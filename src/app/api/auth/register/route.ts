import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set('zawaj_session', 'authenticated', { 
    path: '/', 
    maxAge: 86400, 
    httpOnly: true 
  });
  return response;
}
