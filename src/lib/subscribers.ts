import { promises as fs } from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const filePath = path.join(dataDir, "subscribers.json");

export type SubscriberRecord = {
  email: string;
  source: "library" | "resource" | "next";
  resourceSlug?: string;
  resourceSlugs?: string[];
  createdAt: string;
  updatedAt: string;
};

async function ensureFile() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, "[]", "utf8");
  }
}

export async function saveSubscriber(
  record: Omit<SubscriberRecord, "updatedAt" | "resourceSlugs"> & {
    resourceSlugs?: string[];
  },
) {
  await ensureFile();
  const raw = await fs.readFile(filePath, "utf8");
  const list: SubscriberRecord[] = JSON.parse(raw);
  const now = new Date().toISOString();
  const email = record.email.toLowerCase();
  const existing = list.find((s) => s.email.toLowerCase() === email);

  if (existing) {
    existing.updatedAt = now;
    if (record.resourceSlug) {
      const slugs = new Set([
        ...(existing.resourceSlugs ?? []),
        ...(existing.resourceSlug ? [existing.resourceSlug] : []),
        record.resourceSlug,
      ]);
      existing.resourceSlugs = [...slugs];
      existing.resourceSlug = record.resourceSlug;
    }
    if (record.source === "library" && existing.source !== "library") {
      existing.source = "library";
    }
  } else {
    list.push({
      ...record,
      email,
      resourceSlugs: record.resourceSlug ? [record.resourceSlug] : [],
      updatedAt: now,
    });
  }

  await fs.writeFile(filePath, JSON.stringify(list, null, 2), "utf8");
}

export async function listSubscribers(): Promise<SubscriberRecord[]> {
  await ensureFile();
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw) as SubscriberRecord[];
}
