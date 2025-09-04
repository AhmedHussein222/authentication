
import { NextResponse } from "next/server";
import { cookies } from 'next/headers'
import { createSession } from "@/app/lib/token";
 



export async function POST(request) {
  try {
    const loginData = await request.json();
    const upstreamResponse = await fetch(
      "https://api-yeshtery.dev.meetusvr.com/v1/yeshtery/token",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...loginData, isEmployee: true }),
      }
    );

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: upstreamResponse.status }
      );
    }

    const data = await upstreamResponse.json();
    const token = data?.token;

    if (token) {
      createSession(token)
      }

  } catch (error) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
