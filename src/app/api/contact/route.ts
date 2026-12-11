import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "GOOGLE_SHEETS_WEBHOOK_URL is not set yet. Deploy google-apps-script/Code.gs on Jeel's Portfolio Sheet and add the Web App URL to .env.local.",
        },
        { status: 503 }
      );
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
      redirect: "follow",
    });

    const rawBody = await upstream.text();
    let parsedBody: { ok?: boolean; error?: string } | null = null;
    try {
      parsedBody = rawBody ? JSON.parse(rawBody) : null;
    } catch {
      parsedBody = null;
    }

    const contentType = upstream.headers.get("content-type") || "";
    if (!upstream.ok || parsedBody?.ok === false || contentType.includes("text/html")) {
      console.error("Contact webhook error:", upstream.status, parsedBody?.error || rawBody.slice(0, 200));
      return NextResponse.json(
        { ok: false, error: "Could not save your message to Google Sheets. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error submitting form. Please try again." },
      { status: 500 }
    );
  }
}
