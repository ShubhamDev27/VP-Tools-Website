import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: unknown };
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Enter a valid email address." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      email,
      submitted_at: new Date().toISOString(),
      message: "Thanks — you’re on the updates list.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Could not confirm your signup. Please refresh before trying again.",
      },
      { status: 400 }
    );
  }
}
