import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const from =
  process.env.EMAIL_FROM ?? "MrBilton <onboarding@resend.dev>";

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

/**
 * Add a signup to Resend Contacts when both the API key and an audience id
 * are set. Resend 4.8 requires an audience id to create a contact.
 * Failures are logged and never block the file save or the delivery email.
 */
export async function addSignupContact(email: string): Promise<void> {
  const audienceId = process.env.RESEND_AUDIENCE_ID?.trim();
  if (!resend || !audienceId) return;

  try {
    const { error } = await resend.contacts.create({
      audienceId,
      email,
      unsubscribed: false,
    });
    if (!error) return;

    const message = error.message.toLowerCase();
    if (
      message.includes("already") ||
      message.includes("exist") ||
      message.includes("duplicate")
    ) {
      return;
    }
    console.error("[resend:contact]", error.message);
  } catch (err) {
    console.error("[resend:contact]", err);
  }
}

function libraryHtml(libraryUrl: string) {
  return `
    <div style="font-family: system-ui, sans-serif; max-width: 520px; color: #111;">
      <p style="font-size: 18px; font-weight: 600;">You're in. Here's the library.</p>
      <p style="color: #444; line-height: 1.6;">
        Every prompt, script, and workflow from my videos lives here. I add new ones after each upload.
      </p>
      <p>
        <a href="${libraryUrl}" style="display:inline-block;background:#C8FF00;color:#070707;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:700;">
          Open the library →
        </a>
      </p>
      <p style="color: #888; font-size: 13px;">
        No spam. Unsubscribe anytime. Reply "hey" if anything's missing.
      </p>
    </div>
  `;
}

function resourceHtml(title: string, blurb: string, url: string) {
  return `
    <div style="font-family: system-ui, sans-serif; max-width: 520px; color: #111;">
      <p style="font-size: 18px; font-weight: 600;">${title}</p>
      <p style="color: #444; line-height: 1.6;">${blurb}</p>
      <p>
        <a href="${url}" style="display:inline-block;background:#C8FF00;color:#070707;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:700;">
          Download / open →
        </a>
      </p>
      <p style="color: #888; font-size: 13px;">
        Want everything new automatically? You're also on the main library list when you grab free resources.
      </p>
    </div>
  `;
}

export async function sendLibraryEmail(to: string) {
  const libraryUrl =
    process.env.LIBRARY_URL ?? "https://mrbilton.com/library";

  if (!resend) {
    console.info("[email:dev] library signup", { to, libraryUrl });
    return { ok: true as const, dev: true };
  }

  const { error } = await resend.emails.send({
    from,
    to,
    subject: "Your MrBilton script library",
    html: libraryHtml(libraryUrl),
  });

  if (error) {
    return { ok: false as const, error: error.message };
  }
  return { ok: true as const, dev: false };
}

export async function sendResourceEmail(
  to: string,
  subject: string,
  title: string,
  blurb: string,
  url: string,
) {
  if (!resend) {
    console.info("[email:dev] resource delivery", { to, subject, url });
    return { ok: true as const, dev: true };
  }

  const { error } = await resend.emails.send({
    from,
    to,
    subject,
    html: resourceHtml(title, blurb, url),
  });

  if (error) {
    return { ok: false as const, error: error.message };
  }
  return { ok: true as const, dev: false };
}
