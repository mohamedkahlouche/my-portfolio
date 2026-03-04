/* ============================================
   API ROUTE — Contact Form Submission
   POST /api/contact
   Validates the payload and returns a success
   response. In production, integrate with an
   email service (Resend, SendGrid, etc.).
   ============================================ */

import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
    name: string;
    email: string;
    message: string;
}

export async function POST(req: NextRequest) {
    try {
        const body: ContactPayload = await req.json();

        /* --- Server-side validation --- */
        const errors: string[] = [];

        if (!body.name?.trim()) errors.push("Name is required");
        if (!body.email?.trim()) errors.push("Email is required");
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
            errors.push("Invalid email address");
        if (!body.message?.trim()) errors.push("Message is required");
        else if (body.message.trim().length < 10)
            errors.push("Message must be at least 10 characters");

        if (errors.length > 0) {
            return NextResponse.json({ success: false, errors }, { status: 400 });
        }

        /* --- Process the message --- */
        // TODO: Integrate with an email service like Resend, SendGrid, or Nodemailer.
        // Example with Resend:
        //
        // import { Resend } from 'resend';
        // const resend = new Resend(process.env.RESEND_API_KEY);
        // await resend.emails.send({
        //   from: 'portfolio@yourdomain.com',
        //   to: 'youssef@example.com',
        //   subject: `New contact from ${body.name}`,
        //   text: `Name: ${body.name}\nEmail: ${body.email}\n\n${body.message}`,
        // });

        console.log("📬 New contact form submission:", {
            name: body.name,
            email: body.email,
            message: body.message.substring(0, 100) + "…",
            timestamp: new Date().toISOString(),
        });

        return NextResponse.json({
            success: true,
            message: "Your message has been received. I'll get back to you soon!",
        });
    } catch {
        return NextResponse.json(
            { success: false, errors: ["Server error. Please try again later."] },
            { status: 500 }
        );
    }
}
