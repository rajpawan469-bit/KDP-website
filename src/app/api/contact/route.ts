import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().min(2).max(100),
  companyName: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(7).max(20),
  country: z.string().min(1),
  eventType: z.enum(["on-site", "virtual", "hybrid", "roadshow", "seminar", "webinar", "tradeshow", "other"]),
  estimatedAttendees: z.string().min(1),
  preferredDate: z.string().min(1),
  budgetRange: z.string().optional(),
  message: z.string().min(20).max(2000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = contactSchema.parse(body);

    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      const emailHtml = `
        <h2>New Event Enquiry — Kreative Dream Productions</h2>
        <table cellpadding="8">
          <tr><td><strong>Name:</strong></td><td>${data.fullName}</td></tr>
          <tr><td><strong>Company:</strong></td><td>${data.companyName}</td></tr>
          <tr><td><strong>Email:</strong></td><td>${data.email}</td></tr>
          <tr><td><strong>Phone:</strong></td><td>${data.phone}</td></tr>
          <tr><td><strong>Country:</strong></td><td>${data.country}</td></tr>
          <tr><td><strong>Event Type:</strong></td><td>${data.eventType}</td></tr>
          <tr><td><strong>Attendees:</strong></td><td>${data.estimatedAttendees}</td></tr>
          <tr><td><strong>Preferred Date:</strong></td><td>${data.preferredDate}</td></tr>
          <tr><td><strong>Budget:</strong></td><td>${data.budgetRange ?? "Not specified"}</td></tr>
          <tr><td><strong>Message:</strong></td><td>${data.message}</td></tr>
        </table>
      `;

      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "website@kreativedream.com",
          to: process.env.CONTACT_EMAIL ?? "hello@kreativedream.com",
          subject: `New Event Enquiry from ${data.fullName} at ${data.companyName}`,
          html: emailHtml,
          reply_to: data.email,
        }),
      });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Invalid form data" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
