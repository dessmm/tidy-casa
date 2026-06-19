import { OrderItem } from "./supabase";

const BREVO_API_URL = "https://api.brevo.com/v3";

function getHeaders() {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    throw new Error("Missing BREVO_API_KEY environment variable.");
  }
  return {
    "api-key": apiKey,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

// ─── Types ───────────────────────────────────────────────────────────────────

type BrevoContact = {
  email: string;
  attributes?: {
    FIRSTNAME?: string;
    LASTNAME?: string;
    [key: string]: string | number | boolean | undefined;
  };
  listIds?: number[];
  updateEnabled?: boolean;
};

type BrevoTransactionalEmail = {
  to: Array<{ email: string; name?: string }>;
  templateId?: number;
  params?: Record<string, string | number | boolean>;
  subject?: string;
  htmlContent?: string;
  sender?: { name: string; email: string };
};

type BrevoApiError = {
  code?: string;
  message?: string;
};

// ─── Add Subscriber to Brevo Contact List ────────────────────────────────────

export async function addSubscriberToBrevo(
  email: string,
  name?: string
): Promise<{ success: boolean; alreadyExists: boolean; error?: string }> {
  const listId = parseInt(process.env.BREVO_LIST_ID ?? "1", 10);

  const firstName = name?.split(" ")[0];
  const lastName = name?.split(" ").slice(1).join(" ") || undefined;

  const payload: BrevoContact = {
    email,
    attributes: {
      ...(firstName && { FIRSTNAME: firstName }),
      ...(lastName && { LASTNAME: lastName }),
    },
    listIds: [listId],
    updateEnabled: true, // update if contact already exists
  };

  try {
    const response = await fetch(`${BREVO_API_URL}/contacts`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });

    if (response.status === 204) {
      // Contact updated (already existed, list membership updated)
      return { success: true, alreadyExists: true };
    }

    if (response.status === 201) {
      return { success: true, alreadyExists: false };
    }

    // Handle duplicate contact gracefully
    if (response.status === 400) {
      const error: BrevoApiError = await response.json();
      if (error.code === "duplicate_parameter") {
        return { success: true, alreadyExists: true };
      }
      return {
        success: false,
        alreadyExists: false,
        error: error.message ?? "Failed to add subscriber",
      };
    }

    const errorBody: BrevoApiError = await response.json().catch(() => ({}));
    return {
      success: false,
      alreadyExists: false,
      error: errorBody.message ?? `Unexpected response: ${response.status}`,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    return { success: false, alreadyExists: false, error: message };
  }
}

// ─── Send Welcome Email via Brevo Transactional API ──────────────────────────

export async function sendWelcomeEmail(
  email: string,
  name?: string
): Promise<{ success: boolean; error?: string }> {
  const templateId = parseInt(process.env.BREVO_WELCOME_TEMPLATE_ID ?? "0", 10);
  const pdfUrl = process.env.FREE_PDF_URL ?? "#";
  const senderEmail = process.env.BREVO_SENDER_EMAIL ?? "hello@tidycasa.com";
  const senderName = process.env.BREVO_SENDER_NAME ?? "TIDY CASA";
  const firstName = name?.split(" ")[0] ?? "there";

  let payload: BrevoTransactionalEmail;

  if (templateId > 0) {
    // Use a pre-built Brevo template
    payload = {
      to: [{ email, name: name ?? undefined }],
      templateId,
      params: {
        FIRSTNAME: firstName,
        PDF_URL: pdfUrl,
        SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidycasa.com",
      },
    };
  } else {
    // Fallback: send inline HTML email
    payload = {
      to: [{ email, name: name ?? undefined }],
      sender: { name: senderName, email: senderEmail },
      subject: `🏠 Your Free PDF is Ready, ${firstName}! — TIDY CASA`,
      htmlContent: buildWelcomeEmailHtml(firstName, pdfUrl),
    };
  }

  try {
    const response = await fetch(`${BREVO_API_URL}/smtp/email`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return { success: true };
    }

    const errorBody: BrevoApiError = await response.json().catch(() => ({}));
    return {
      success: false,
      error: errorBody.message ?? `Email send failed: ${response.status}`,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    return { success: false, error: message };
  }
}

// ─── Inline Welcome Email HTML ───────────────────────────────────────────────

function buildWelcomeEmailHtml(firstName: string, pdfUrl: string): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidycasa.com";

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to TIDY CASA</title>
</head>
<body style="margin:0;padding:0;background-color:#f5f0e8;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#f5f0e8;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#87a878,#6a9160);padding:48px 40px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:32px;font-weight:700;letter-spacing:-0.5px;">🏠 TIDY CASA</h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;letter-spacing:2px;text-transform:uppercase;">Home Organization Store</p>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding:48px 40px;">
              <h2 style="margin:0 0 16px;color:#2e402a;font-size:24px;">Welcome, ${firstName}! 🎉</h2>
              <p style="margin:0 0 24px;color:#4a4a4a;font-size:16px;line-height:1.6;">
                Thank you for joining the TIDY CASA family! We're thrilled to have you here.
              </p>
              <p style="margin:0 0 32px;color:#4a4a4a;font-size:16px;line-height:1.6;">
                As promised, here's your <strong>FREE PDF: "10 Home Organization Hacks"</strong> — packed with practical tips to transform your home into a clutter-free sanctuary.
              </p>
              
              <!-- CTA Button -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center" style="padding:0 0 32px;">
                    <a href="${pdfUrl}" style="display:inline-block;padding:16px 40px;background-color:#87a878;color:#ffffff;text-decoration:none;font-size:16px;font-weight:600;border-radius:8px;letter-spacing:0.5px;">
                      📥 Download Your Free PDF
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="margin:0 0 24px;color:#4a4a4a;font-size:16px;line-height:1.6;">
                Ready to start organizing? Browse our curated collection of home organization products — designed to bring order and beauty to your space.
              </p>
              
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="${siteUrl}/shop" style="display:inline-block;padding:14px 36px;background-color:#f5f0e8;color:#87a878;text-decoration:none;font-size:15px;font-weight:600;border-radius:8px;border:2px solid #87a878;">
                      🛍️ Shop Now
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color:#f5f0e8;padding:24px 40px;text-align:center;">
              <p style="margin:0;color:#888;font-size:12px;line-height:1.6;">
                You're receiving this because you subscribed at <a href="${siteUrl}" style="color:#87a878;">${siteUrl}</a><br>
                © ${new Date().getFullYear()} TIDY CASA. All rights reserved.
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

// ─── Send Order Confirmation Email ──────────────────────────────────────────

export async function sendOrderConfirmationEmail(
  email: string,
  name: string,
  orderId: string,
  total: number,
  items: OrderItem[],
  shippingAddress: Record<string, string>
): Promise<{ success: boolean; error?: string }> {
  const senderEmail = process.env.BREVO_SENDER_EMAIL ?? "hello@tidycasa.com";
  const senderName = process.env.BREVO_SENDER_NAME ?? "TIDY CASA";
  const firstName = name.split(" ")[0] ?? "there";

  const payload: BrevoTransactionalEmail = {
    to: [{ email, name }],
    sender: { name: senderName, email: senderEmail },
    subject: `📦 Order Confirmed! — TIDY CASA (Order #${orderId.slice(0, 8).toUpperCase()})`,
    htmlContent: buildOrderConfirmationEmailHtml(firstName, orderId, total, items, shippingAddress),
  };

  try {
    const response = await fetch(`${BREVO_API_URL}/smtp/email`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return { success: true };
    }

    const errorBody: BrevoApiError = await response.json().catch(() => ({}));
    return {
      success: false,
      error: errorBody.message ?? `Email send failed: ${response.status}`,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    return { success: false, error: message };
  }
}

function buildOrderConfirmationEmailHtml(
  firstName: string,
  orderId: string,
  total: number,
  items: OrderItem[],
  shippingAddress: Record<string, string>
): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidycasa.com";
  const itemsHtml = items
    .map(
      (item) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #eeeeee;font-size:14px;color:#4a4a4a;">
        ${item.name} (x${item.quantity})
      </td>
      <td style="padding:10px 0;border-bottom:1px solid #eeeeee;font-size:14px;color:#2e402a;font-weight:bold;text-align:right;">
        $${(item.price * item.quantity).toFixed(2)}
      </td>
    </tr>`
    )
    .join("");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Order Confirmation - TIDY CASA</title>
</head>
<body style="margin:0;padding:0;background-color:#f5f0e8;font-family:Arial,sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#f5f0e8;padding:40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
          <tr>
            <td style="background:linear-gradient(135deg,#87a878,#6a9160);padding:40px;text-align:center;color:#ffffff;">
              <h1 style="margin:0;font-size:28px;">Thank You for Your Order! 🎉</h1>
              <p style="margin:8px 0 0;font-size:14px;opacity:0.9;">Order Reference: #${orderId.slice(0, 8).toUpperCase()}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:40px;">
              <h2 style="margin:0 0 16px;color:#2e402a;font-size:20px;">Hi ${firstName},</h2>
              <p style="margin:0 0 24px;color:#4a4a4a;font-size:16px;line-height:1.6;">
                We have received your payment and are preparing your order for shipment. We will send you another update with tracking info once your package leaves our warehouse.
              </p>
              
              <h3 style="margin:0 0 12px;color:#2e402a;font-size:16px;border-bottom:2px solid #87a878;padding-bottom:6px;">Order Summary</h3>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom:24px;">
                ${itemsHtml}
                <tr>
                  <td style="padding:15px 0 0;font-size:16px;font-weight:bold;color:#2e402a;">Total Paid</td>
                  <td style="padding:15px 0 0;font-size:16px;font-weight:bold;color:#2e402a;text-align:right;">$${total.toFixed(2)}</td>
                </tr>
              </table>

              <h3 style="margin:0 0 12px;color:#2e402a;font-size:16px;border-bottom:2px solid #87a878;padding-bottom:6px;">Shipping Address</h3>
              <p style="margin:0 0 32px;color:#666666;font-size:14px;line-height:1.6;">
                ${shippingAddress.line1}<br>
                ${shippingAddress.line2 ? `${shippingAddress.line2}<br>` : ""}
                ${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.zipCode}<br>
                ${shippingAddress.country}
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="${siteUrl}/shop" style="display:inline-block;padding:14px 36px;background-color:#87a878;color:#ffffff;text-decoration:none;font-size:15px;font-weight:600;border-radius:8px;">
                      Continue Shopping
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f5f0e8;padding:24px 40px;text-align:center;">
              <p style="margin:0;color:#888;font-size:12px;">
                If you have any questions, reply to this email or contact us at hello@tidycasa.com.<br>
                © ${new Date().getFullYear()} TIDY CASA. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

// ─── Send Abandoned Cart Email ──────────────────────────────────────────────

export async function sendAbandonedCartEmail(
  email: string,
  name: string,
  cartId: string
): Promise<{ success: boolean; error?: string }> {
  const senderEmail = process.env.BREVO_SENDER_EMAIL ?? "hello@tidycasa.com";
  const senderName = process.env.BREVO_SENDER_NAME ?? "TIDY CASA";
  const firstName = name.split(" ")[0] ?? "there";
  const cartUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidycasa.com"}/cart?recovered=${cartId}`;

  const payload: BrevoTransactionalEmail = {
    to: [{ email, name }],
    sender: { name: senderName, email: senderEmail },
    subject: `🛒 We saved your cart! — TIDY CASA`,
    htmlContent: buildAbandonedCartEmailHtml(firstName, cartUrl),
  };

  try {
    const response = await fetch(`${BREVO_API_URL}/smtp/email`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return { success: true };
    }

    const errorBody: BrevoApiError = await response.json().catch(() => ({}));
    return {
      success: false,
      error: errorBody.message ?? `Email send failed: ${response.status}`,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    return { success: false, error: message };
  }
}

function buildAbandonedCartEmailHtml(firstName: string, cartUrl: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Your Cart is Waiting - TIDY CASA</title>
</head>
<body style="margin:0;padding:0;background-color:#f5f0e8;font-family:Arial,sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#f5f0e8;padding:40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
          <tr>
            <td style="background:linear-gradient(135deg,#87a878,#6a9160);padding:40px;text-align:center;color:#ffffff;">
              <h1 style="margin:0;font-size:28px;">Did you forget something? 🛒</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:40px;">
              <h2 style="margin:0 0 16px;color:#2e402a;font-size:20px;">Hi ${firstName},</h2>
              <p style="margin:0 0 24px;color:#4a4a4a;font-size:16px;line-height:1.6;">
                We noticed you left some premium organization products in your cart. We've saved them for you so you can easily complete your checkout.
              </p>
              <p style="margin:0 0 32px;color:#4a4a4a;font-size:16px;line-height:1.6;">
                Items in our store sell out quickly, so complete your order today to secure your inventory and transform your space.
              </p>
              
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="${cartUrl}" style="display:inline-block;padding:16px 40px;background-color:#87a878;color:#ffffff;text-decoration:none;font-size:16px;font-weight:600;border-radius:8px;">
                      🛒 Complete Your Order
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f5f0e8;padding:24px 40px;text-align:center;">
              <p style="margin:0;color:#888;font-size:12px;">
                If you have any questions or need help, contact us at hello@tidycasa.com.<br>
                © ${new Date().getFullYear()} TIDY CASA. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}
