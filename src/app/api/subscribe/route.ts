import { NextResponse } from "next/server";
import { addSignupContact, sendLibraryEmail } from "@/lib/email";
import { saveSubscriber } from "@/lib/subscribers";
import { isValidEmail } from "@/lib/validate-email";

export async function POST(request: Request) {
  let body: { email?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase();
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Valid email required" }, { status: 400 });
  }

  await saveSubscriber({
    email,
    source: "library",
    createdAt: new Date().toISOString(),
  });

  await addSignupContact(email);

  const result = await sendLibraryEmail(email);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error ?? "Failed to send email" },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    dev: "dev" in result ? result.dev : false,
  });
}
