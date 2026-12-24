import { NextRequest, NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { enquirySchema, type EnquiryInput } from "@/lib/enquirySchema";

interface StoredEnquiry extends Omit<EnquiryInput, "website"> {
  referenceId: string;
  submittedAt: string;
  source: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `GEM-${year}-${suffix}`;
}

async function persistLocally(record: StoredEnquiry): Promise<boolean> {
  if (process.env.ENQUIRY_SAVE_LOCAL === "false") {
    return false;
  }

  try {
    await mkdir(DATA_DIR, { recursive: true });
    let existing: StoredEnquiry[] = [];
    try {
      const raw = await readFile(ENQUIRIES_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.unshift(record);
    await writeFile(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), "utf8");
    return true;
  } catch (err) {
    console.warn("[Enquiry API] Local persistence skipped:", err);
    return false;
  }
}

async function sendViaResend(record: StoredEnquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ENQUIRY_TO_EMAIL;
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL || "Gard Electro-Mech Enquiries <onboarding@resend.dev>";

  if (!apiKey || !toEmail) return false;

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0B1F3A; max-width: 600px;">
      <h2 style="margin-bottom: 4px;">New Business Enquiry — ${escapeHtml(record.referenceId)}</h2>
      <p style="color: #475569; margin-top: 0;">Submitted via the Gard Electro-Mech website on ${escapeHtml(record.submittedAt)}</p>
      <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
        <tr><td style="padding: 8px 12px; border: 1px solid #E2E8F0; font-weight: bold;">Customer Name</td><td style="padding: 8px 12px; border: 1px solid #E2E8F0;">${escapeHtml(record.customerName)}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #E2E8F0; font-weight: bold;">Company Name</td><td style="padding: 8px 12px; border: 1px solid #E2E8F0;">${escapeHtml(record.companyName || "—")}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #E2E8F0; font-weight: bold;">Phone Number</td><td style="padding: 8px 12px; border: 1px solid #E2E8F0;">${escapeHtml(record.phoneNumber)}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #E2E8F0; font-weight: bold;">Email Address</td><td style="padding: 8px 12px; border: 1px solid #E2E8F0;">${escapeHtml(record.email)}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #E2E8F0; font-weight: bold;">Product Interested In</td><td style="padding: 8px 12px; border: 1px solid #E2E8F0;">${escapeHtml(record.productInterested)}</td></tr>
        <tr><td style="padding: 8px 12px; border: 1px solid #E2E8F0; font-weight: bold;">Required Quantity</td><td style="padding: 8px 12px; border: 1px solid #E2E8F0;">${escapeHtml(record.requiredQuantity || "—")}</td></tr>
      </table>
      <h3 style="margin-top: 20px; margin-bottom: 6px;">Message</h3>
      <p style="white-space: pre-wrap; background: #F4F7FC; padding: 12px; border-radius: 8px; border: 1px solid #E2E8F0;">${escapeHtml(record.message)}</p>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: record.email,
        subject: `[${record.referenceId}] Enquiry for ${record.productInterested} — ${record.customerName}`,
        html,
      }),
    });
    return response.ok;
  } catch (err) {
    console.error("[Enquiry API] Resend dispatch failed:", err);
    return false;
  }
}

async function sendViaWebhook(record: StoredEnquiry): Promise<boolean> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhookUrl) return false;

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    });
    return response.ok;
  } catch (err) {
    console.error("[Enquiry API] Webhook dispatch failed:", err);
    return false;
  }
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload. Please try submitting again." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);

  if (!parsed.success) {
    // Honeypot triggered silently
    if (
      typeof body === "object" &&
      body !== null &&
      "website" in body &&
      typeof (body as { website?: unknown }).website === "string" &&
      (body as { website: string }).website.length > 0
    ) {
      return NextResponse.json({
        ok: true,
        referenceId: generateReferenceId(),
        message: "Thank you for contacting Gard Electro-Mech. Your enquiry has been received.",
      });
    }

    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }

    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const { website: _honeypot, ...cleanFields } = parsed.data;
  const referenceId = generateReferenceId();

  const record: StoredEnquiry = {
    ...cleanFields,
    referenceId,
    submittedAt: new Date().toISOString(),
    source: "website-enquiry-form",
  };

  const [savedLocally, emailSent, webhookSent] = await Promise.all([
    persistLocally(record),
    sendViaResend(record),
    sendViaWebhook(record),
  ]);

  const emailDispatched = emailSent || webhookSent;

  if (!savedLocally && !emailDispatched) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not record your enquiry right now. Please reach us directly via WhatsApp or email.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      savedLocally,
      emailDispatched,
      message:
        "Thank you for contacting Gard Electro-Mech. Your enquiry has been received and our team will respond shortly.",
    },
    { status: 201 }
  );
}
