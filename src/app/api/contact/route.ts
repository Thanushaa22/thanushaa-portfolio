import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contactSchema";
import { checkRateLimit } from "@/lib/rateLimit";
import { PROFILE } from "@/data/profile";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "anonymous";

    const rate = checkRateLimit(ip, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many requests. Please wait ${rate.retryAfterSec} seconds before submitting again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        }
      );
    }

    const body = await req.json();

    // Honeypot spam check
    if (typeof body?.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Spam verification failed." },
        { status: 400 }
      );
    }

    // Timing check to deter automated bot submissions (< 1.5s)
    if (
      typeof body?.startedAt === "number" &&
      Date.now() - body.startedAt < 1500
    ) {
      return NextResponse.json(
        { ok: false, error: "Submission was too fast. Please try again." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message || "Invalid contact submission.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Portfolio Contact <onboarding@resend.dev>";

    if (!apiKey) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "Email service credentials are not configured. Set RESEND_API_KEY in .env.local (or Vercel Environment Variables) to enable live email delivery.",
          missingEnv: ["RESEND_API_KEY"],
          fallbackEmail: toEmail,
        },
        { status: 503 }
      );
    }

    const data = parsed.data;
    const resend = new Resend(apiKey);

    const { error: sendError, data: sendData } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject: `[Portfolio] ${data.intent} — ${data.name}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #111111;">
          <h2 style="margin-bottom: 8px;">New Portfolio Enquiry</h2>
          <p><strong>Intent:</strong> ${escapeHtml(data.intent)}</p>
          <p><strong>Area of Interest:</strong> ${escapeHtml(data.area)}</p>
          <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
          <p><strong>Company:</strong> ${escapeHtml(data.company || "Not specified")}</p>
          <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(data.phone || "Not provided")}</p>
          <hr style="border: 0; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
          <p><strong>Opportunity Details:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(data.opportunityDetails)}</p>
        </div>
      `,
    });

    if (sendError) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: sendError.message || "Email provider rejected the request.",
          fallbackEmail: toEmail,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      messageId: sendData?.id ?? null,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error processing your enquiry." },
      { status: 500 }
    );
  }
}
