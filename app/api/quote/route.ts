import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, company, email, phone, machine, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #ffffff; padding: 32px; border: 1px solid #1f2937;">
        <div style="border-bottom: 2px solid #1d6be5; padding-bottom: 16px; margin-bottom: 24px;">
          <h1 style="font-size: 28px; letter-spacing: 4px; color: #ffffff; margin: 0;">SED<span style="color: #1d6be5;">VIK</span></h1>
          <p style="color: #9ca3af; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; margin: 4px 0 0;">New Quote Request</p>
        </div>

        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; width: 140px;">Full Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #ffffff; font-size: 15px;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Company</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #ffffff; font-size: 15px;">${company || "—"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #1d6be5; font-size: 15px;"><a href="mailto:${email}" style="color: #1d6be5;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Phone</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #ffffff; font-size: 15px;">${phone || "—"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Machine Interest</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #1f2937; color: #ffffff; font-size: 15px;">${machine || "—"}</td>
          </tr>
          <tr>
            <td colspan="2" style="padding: 16px 0 8px; color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Requirements / Message</td>
          </tr>
          <tr>
            <td colspan="2" style="padding: 0 0 16px; color: #ffffff; font-size: 15px; line-height: 1.6; background: #111827; padding: 16px; border-left: 2px solid #1d6be5;">${message.replace(/\n/g, "<br/>")}</td>
          </tr>
        </table>

        <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #1f2937; color: #9ca3af; font-size: 11px;">
          Submitted via sedvik.com · ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Sedvik Quote Form" <${process.env.GMAIL_USER}>`,
      to: "sedvikind@gmail.com",
      replyTo: email,
      subject: `New Quote Request — ${name}${company ? ` (${company})` : ""}`,
      html,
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
