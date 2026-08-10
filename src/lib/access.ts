export const ACCESS_STORAGE_KEY = "mrbilton_subscribed";
export const EMAIL_STORAGE_KEY = "mrbilton_email";

export function markSubscribed(email: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESS_STORAGE_KEY, "1");
  localStorage.setItem(EMAIL_STORAGE_KEY, email);
}

export function isSubscribedClient(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(ACCESS_STORAGE_KEY) === "1";
}

export function getStoredEmailClient(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(EMAIL_STORAGE_KEY);
}
