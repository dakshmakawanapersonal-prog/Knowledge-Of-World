import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "re_jpUejoZD_9TAGGZxMErmL8DagBXwV8En4");

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const { to, otp } = body;

    if (!to || !otp) {
      return res.status(400).json({ error: "Email and OTP are required." });
    }

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to,
      subject: "EC - Diploma Upload OTP Verification",
      html: `<p>Your OTP for EC - Diploma upload verification is: <strong>${otp}</strong></p>`
    });

    if (error) {
      return res.status(500).json({ error: error.message || "Resend error" });
    }

    return res.status(200).json({ ok: true, id: data?.id });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Failed to send OTP email." });
  }
} 