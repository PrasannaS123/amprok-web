import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    return NextResponse.json(
      { error: "RESEND_API_KEY not configured" },
      { status: 500 }
    );
  }

  let name = "";
  let company = "";
  let email = "";
  let phone = "";
  let product = "";
  let message = "";

  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    const body = await request.json();
    name = String(body.name || "").trim();
    company = String(body.company || "").trim();
    email = String(body.email || "").trim();
    phone = String(body.phone || "").trim();
    product = String(body.product || "").trim();
    message = String(body.message || "").trim();
  } else {
    const formData = await request.formData();
    name = String(formData.get("name") || "").trim();
    company = String(formData.get("company") || "").trim();
    email = String(formData.get("email") || "").trim();
    phone = String(formData.get("phone") || "").trim();
    product = String(formData.get("product") || "").trim();
    message = String(formData.get("message") || "").trim();
  }

  if (!name || !email || !phone || !message) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; color: #0B2347; max-width: 600px;">
      <h2 style="color: #0B2347; border-bottom: 2px solid #FF6B00; padding-bottom: 8px;">
        New AMPROK Website Enquiry
      </h2>
      <p><strong>Name:</strong> ${name}</p>
      ${company ? `<p><strong>Company:</strong> ${company}</p>` : ""}
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      ${product ? `<p><strong>Product Interest:</strong> ${product}</p>` : ""}
      <p><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>
    </div>
  `;

  const emailPayload = {
    to: "amprokinduspvtltd@gmail.com",
    from:
      process.env.RESEND_FROM_EMAIL ||
      "AMPROK Industries <no-reply@amprok.co.in>",
    reply_to: email,
    subject: `New Enquiry${product ? ` - ${product}` : ""} from ${name}`,
    html: htmlContent,
  };

  try {
    const sendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    if (!sendResponse.ok) {
      const errorText = await sendResponse.text();
      return NextResponse.json(
        { error: "Email sending failed", details: errorText },
        { status: 500 }
      );
    }

    return NextResponse.json({ status: "success" }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Request failed",
        details: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
