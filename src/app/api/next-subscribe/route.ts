import { NextResponse } from "next/server";
import { addSignupContact, isEmailConfigured } from "@/lib/email";
import { saveSubscriber } from "@/lib/subscribers";
import { isValidEmail } from "@/lib/validate-email";
import { profile } from "@/lib/profile";

function contactSyncReady(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.RESEND_AUDIENCE_ID?.trim(),
  );
}

export async function POST(request: Request) {
  let body: { email?: string; website?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (body.website?.trim()) {
    return NextResponse.json({ ok: true, silent: true });
  }

  const email = body.email?.trim().toLowerCase();
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Valid email required" }, { status: 400 });
  }

  await saveSubscriber({
    email,
    source: "next",
    createdAt: new Date().toISOString(),
  });

  await addSignupContact(email);

  const synced = contactSyncReady();
  const resendConfigured = isEmailConfigured();

  if (!resendConfigured && !synced) {
    return NextResponse.json({
      ok: true,
      saved: true,
      contactSynced: false,
      dev: true,
      message: `Saved locally. Email list is not live yet. Say hello at ${profile.email}.`,
      mailto: `mailto:${profile.email}`,
    });
  }

  if (!synced) {
    return NextResponse.json({
      ok: true,
      saved: true,
      contactSynced: false,
      message:
        "You are on the list here. Full sync needs RESEND_AUDIENCE_ID on the server.",
      mailto: `mailto:${profile.email}`,
    });
  }

  return NextResponse.json({
    ok: true,
    saved: true,
    contactSynced: true,
    message: "Queued. Watch your inbox for what is next.",
  });
}