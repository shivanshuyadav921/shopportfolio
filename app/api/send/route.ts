import { NextResponse } from "next/server";

const MAX_BODY_SIZE = 15 * 1024 * 1024;
const MAX_FILE_SIZE = 4 * 1024 * 1024;
const MAX_FILES = 3;
const ALLOWED_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg", ".dwg", ".dxf", ".step", ".stp"];
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX = 5;

interface FilePayload {
  name: string;
  size: number;
  type: string;
  base64: string;
}

interface RFQPayload {
  name: string;
  company?: string;
  email?: string;
  phone?: string;
  requirements: string;
  files?: FilePayload[];
  website_url?: string;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

function sanitize(input: string, maxLength = 2000): string {
  return input.replace(/[<>]/g, "").trim().slice(0, maxLength);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidExtension(filename: string): boolean {
  const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));
  return ALLOWED_EXTENSIONS.includes(ext);
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const contentLength = request.headers.get("content-length");
    if (contentLength && Number(contentLength) > MAX_BODY_SIZE) {
      return NextResponse.json({ error: "Request body too large." }, { status: 413 });
    }

    const body: RFQPayload = await request.json();
    if (body.website_url) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const name = sanitize(body.name || "", 160);
    const company = sanitize(body.company || "Not provided", 180);
    const email = sanitize(body.email || "", 180);
    const phone = sanitize(body.phone || "", 80);
    const requirements = sanitize(body.requirements || "", 3000);

    if (!name || !requirements || (!email && !phone)) {
      return NextResponse.json(
        { error: "Name, phone or email, and requirements are required." },
        { status: 400 }
      );
    }

    if (email && !isValidEmail(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const files = body.files || [];
    if (files.length > MAX_FILES) {
      return NextResponse.json({ error: `Maximum ${MAX_FILES} files allowed.` }, { status: 400 });
    }

    const attachments = [];
    for (const file of files) {
      if (!isValidExtension(file.name)) {
        return NextResponse.json(
          { error: `File "${file.name}" has an unsupported format.` },
          { status: 400 }
        );
      }

      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: `File "${file.name}" exceeds the 4MB limit.` },
          { status: 400 }
        );
      }

      const base64Content = file.base64.includes(",") ? file.base64.split(",")[1] : file.base64;
      attachments.push({
        filename: file.name.replace(/[^a-zA-Z0-9._-]/g, "_"),
        content: base64Content,
      });
    }

    console.log("[RFQ_SUBMISSION]", {
      timestamp: new Date().toISOString(),
      name,
      company,
      email,
      phone,
      requirements: requirements.slice(0, 200),
      fileCount: files.length,
      fileNames: files.map((file) => file.name),
      ip,
    });

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
    }

    const emailPayload: Record<string, unknown> = {
      from: "Prema RFQ Engine <onboarding@resend.dev>",
      to: ["shivanshuy921@gmail.com"],
      subject: `RFQ: ${name}${company !== "Not provided" ? ` - ${company}` : ""}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #111317;">
          <div style="border: 1px solid #d3d9e1; border-radius: 8px; overflow: hidden;">
            <div style="background: #111317; color: #ffffff; padding: 22px 26px;">
              <h1 style="font-size: 20px; margin: 0;">New Quote Request</h1>
              <p style="margin: 8px 0 0; color: #c9d2dc;">Prema Engineering Works website inquiry</p>
            </div>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 14px 18px; border-bottom: 1px solid #e4e8ee; font-weight: 700;">Name</td><td style="padding: 14px 18px; border-bottom: 1px solid #e4e8ee;">${escapeHtml(name)}</td></tr>
              <tr><td style="padding: 14px 18px; border-bottom: 1px solid #e4e8ee; font-weight: 700;">Company</td><td style="padding: 14px 18px; border-bottom: 1px solid #e4e8ee;">${escapeHtml(company)}</td></tr>
              <tr><td style="padding: 14px 18px; border-bottom: 1px solid #e4e8ee; font-weight: 700;">Phone</td><td style="padding: 14px 18px; border-bottom: 1px solid #e4e8ee;">${escapeHtml(phone || "Not provided")}</td></tr>
              <tr><td style="padding: 14px 18px; border-bottom: 1px solid #e4e8ee; font-weight: 700;">Email</td><td style="padding: 14px 18px; border-bottom: 1px solid #e4e8ee;">${escapeHtml(email || "Not provided")}</td></tr>
              <tr><td style="padding: 14px 18px; font-weight: 700; vertical-align: top;">Requirement</td><td style="padding: 14px 18px; white-space: pre-wrap;">${escapeHtml(requirements)}</td></tr>
            </table>
            <div style="background: #f4f6f8; padding: 16px 18px; font-size: 13px;">
              ${files.length} file(s) attached
            </div>
          </div>
        </div>
      `,
    };

    if (email) {
      emailPayload.reply_to = email;
    }

    if (attachments.length > 0) {
      emailPayload.attachments = attachments;
    }

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    if (resendResponse.ok) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const errorData = await resendResponse.text();
    console.error("[RFQ_EMAIL_ERROR]", errorData);
    return NextResponse.json({ error: "Failed to send. Please try calling directly." }, { status: 500 });
  } catch (error) {
    console.error("[RFQ_SERVER_ERROR]", error);
    return NextResponse.json({ error: "Server error. Please try calling directly." }, { status: 500 });
  }
}
