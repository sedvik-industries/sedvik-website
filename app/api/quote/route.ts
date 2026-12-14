import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTS = [".pdf", ".dwg", ".dxf", ".step", ".stp", ".png", ".jpg", ".jpeg"];

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120) || "drawing.pdf";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, company, email, phone, machine, message, attribution, attachment } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const attachments: { filename: string; content: Buffer; contentType?: string }[] = [];
    let attachmentLabel = "None";

    if (attachment && attachment.filename && attachment.contentBase64) {
      const cleanName = sanitizeFilename(String(attachment.filename));
      const lower = cleanName.toLowerCase();
      if (!ALLOWED_EXTS.some((ext) => lower.endsWith(ext))) {
        return NextResponse.json(
          { error: "Unsupported drawing file type. Use PDF, DWG, DXF, STEP, PNG, or JPG." },
          { status: 400 }
        );
      }
      const buf = Buffer.from(String(attachment.contentBase64), "base64");
      if (buf.length > MAX_ATTACHMENT_BYTES) {
        return NextResponse.json(
          { error: "Drawing file exceeds 5 MB limit." },
          { status: 400 }
        );
      }
      attachments.push({
        filename: cleanName,
        content: buf,
        contentType:
          typeof attachment.contentType === "string"
            ? attachment.contentType
            : "application/octet-stream",
      });
      attachmentLabel = `${escapeHtml(cleanName)} (${Math.max(1, Math.round(buf.length / 1024))} KB)`;
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    const safeName = escapeHtml(name);
    const safeCompany = escapeHtml(company || "-");
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "-");
    const safeMachine = escapeHtml(machine || "-");
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

    const attrChannel = escapeHtml(attribution?.traffic_channel || "direct");
    const attrSource = escapeHtml(attribution?.utm_source || "(direct)");
    const attrMedium = escapeHtml(attribution?.utm_medium || "(none)");
    const attrCampaign = escapeHtml(attribution?.utm_campaign || "(none)");
    const attrAiSource = escapeHtml(attribution?.ai_source || "none");
    const attrLanding = escapeHtml(attribution?.landing_page || "/");
    const attrPage = escapeHtml(attribution?.submitted_from_path || "/");
    const attrTrigger = escapeHtml(attribution?.trigger_location || "unknown");

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #ffffff; padding: 32px; border: 1px solid #1f2937;">
        <div style="border-bottom: 2px solid #1d6be5; padding-bottom: 16px; margin-bottom: 24px;">
          <h1 style="font-size: 28px; letter-spacing: 4px; color: #ffffff; margin: 0;">SED<span style="color: #1d6be5;">VIK</span></h1>
          <p style="color: #9ca3af; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; margin: 4px 0 0;">New Quote Request</p>
        </div>

        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; width: 150px;">Full Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #ffffff; font-size: 15px;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Company</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #ffffff; font-size: 15px;">${safeCompany}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #1d6be5; font-size: 15px;"><a href="mailto:${safeEmail}" style="color: #1d6be5;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Phone</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #ffffff; font-size: 15px;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Machine / Product</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #ffffff; font-size: 15px;">${safeMachine}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Drawing Attached</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #60a5fa; font-size: 14px;">${attachmentLabel}</td>
          </tr>
          <tr>
            <td colspan="2" style="padding: 16px 0 8px; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Requirements / Message</td>
          </tr>
          <tr>
            <td colspan="2" style="padding: 16px; color: #ffffff; font-size: 15px; line-height: 1.6; background: #111827; border-left: 2px solid #1d6be5;">${safeMessage}</td>
          </tr>
        </table>

        <div style="margin-top: 24px; padding: 14px 16px; background: #111827; border: 1px solid #1f2937; font-size: 12px; color: #9ca3af; line-height: 1.7;">
          <strong style="color: #60a5fa; text-transform: uppercase; letter-spacing: 1px;">Lead Source &amp; Attribution</strong><br/>
          Channel: <span style="color: #ffffff;">${attrChannel}</span> · Source/Medium: <span style="color: #ffffff;">${attrSource} / ${attrMedium}</span><br/>
          Campaign: <span style="color: #ffffff;">${attrCampaign}</span> · AI Source: <span style="color: #ffffff;">${attrAiSource}</span><br/>
          Landing Page: <span style="color: #ffffff;">${attrLanding}</span> · Submitted From: <span style="color: #ffffff;">${attrPage}</span> (${attrTrigger})
        </div>

        <div style="margin-top: 20px; padding-top: 14px; border-top: 1px solid #1f2937; color: #9ca3af; font-size: 11px;">
          Submitted via sedvik.com · ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Sedvik Quote Form" <${process.env.GMAIL_USER}>`,
      to: "sedvikind@gmail.com",
      replyTo: String(email),
      subject: `New Quote Request - ${String(name)}${company ? ` (${String(company)})` : ""}`,
      html,
      attachments,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Quote email error:", err);
    return NextResponse.json(
      { error: "Failed to send. Please try again." },
      { status: 500 }
    );
  }
}
