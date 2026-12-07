import { NextResponse } from "next/server";
import { addSignupContact, sendLibraryEmail, sendResourceEmail } from "@/lib/email";
import { getResource } from "@/lib/site-data";
import { saveSubscriber } from "@/lib/subscribers";
import { isValidEmail } from "@/lib/validate-email";

export async function POST(request: Request) {
  let body: { email?: string; slug?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase();
  const slug = body.slug?.trim();

  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Valid email required" }, { status: 400 });
  }
  if (!slug) {
    return NextResponse.json({ error: "Resource slug required" }, { status: 400 });
  }

  const resource = getResource(slug);
  if (!resource) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  await saveSubscriber({
    email,
    source: "resource",
    resourceSlug: slug,
    createdAt: new Date().toISOString(),
  });

  await addSignupContact(email);

  const result = await sendResourceEmail(
    email,
    resource.emailSubject,
    resource.name,
    resource.deliveryBlurb,
    resource.deliveryUrl,
  );

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error ?? "Failed to send email" },
      { status: 502 },
    );
  }

  if (resource.free) {
    await sendLibraryEmail(email);
  }

  return NextResponse.json({
    ok: true,
    dev: "dev" in result ? result.dev : false,
  });
}
