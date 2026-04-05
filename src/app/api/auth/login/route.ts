import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (email === "admin@demo.com" && password === "admin123") {
      const response = NextResponse.json({ success: true, message: "Login successful" });
      response.cookies.set('zawaj_session', 'authenticated', { 
        path: '/', 
        maxAge: 86400, 
        httpOnly: true 
      });
      return response;
    }
    
    return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
