import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import SubscriptionRequest from "@/models/SubscriptionRequest";
import { checkAdminAuth } from "@/lib/auth-simple";

async function sendEmailNotification(data: any) {
  try {
    const nodemailer = require("nodemailer");

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const adminEmail = process.env.ADMIN_NOTIFY_EMAIL || process.env.ADMIN_EMAIL;

    if (!smtpHost || !smtpPort || !smtpUser || !smtpPass || !adminEmail) {
      console.warn("SMTP not configured, skipping email notification");
      return;
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort),
      secure: smtpPort === "465",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailOptions = {
      from: smtpUser,
      to: adminEmail,
      subject: `New Subscription Request - ${data.name}`,
      html: `
        <h2>New Subscription Request</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email || "N/A"}</p>
        <p><strong>Contact No:</strong> ${data.contactNo}</p>
        <p><strong>District:</strong> ${data.district}</p>
        <p><strong>Thana:</strong> ${data.thana}</p>
        <p><strong>House:</strong> ${data.house || "N/A"}</p>
        <p><strong>Flat:</strong> ${data.flat || "N/A"}</p>
        <p><strong>Installation Date:</strong> ${new Date(data.installationDate).toLocaleDateString()}</p>
        <p><strong>Package:</strong> ${data.packageName}</p>
        <p><strong>Notes:</strong> ${data.notes || "N/A"}</p>
        <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email notification sent successfully");
  } catch (error) {
    console.error("Error sending email notification:", error);
    // Don't throw - email failure shouldn't break the request
  }
}

export async function GET(request: NextRequest) {
  try {
    const authError = checkAdminAuth(request);
    if (authError) return authError;

    await connectDB();
    const requests = await SubscriptionRequest.find()
      .sort({ createdAt: -1 });
    return NextResponse.json(requests);
  } catch (error) {
    console.error("Error fetching subscription requests:", error);
    return NextResponse.json(
      { error: "Failed to fetch subscription requests" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const subscription = new SubscriptionRequest(body);
    await subscription.save();

    // Send email notification (non-blocking)
    await sendEmailNotification(subscription.toObject());

    return NextResponse.json(subscription, { status: 201 });
  } catch (error: any) {
    console.error("Error creating subscription request:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create subscription request" },
      { status: 500 }
    );
  }
}
