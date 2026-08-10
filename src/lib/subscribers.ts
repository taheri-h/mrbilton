import { promises as fs } from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const filePath = path.join(dataDir, "subscribers.json");

export type SubscriberRecord = {
  email: string;
  source: "library" | "resource";
  resourceSlug?: string;
  createdAt: string;
};

async function ensureFile() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, "[]", "utf8");
  }
}

export async function saveSubscriber(record: SubscriberRecord) {
  await ensureFile();
  const raw = await fs.readFile(filePath, "utf8");
  const list: SubscriberRecord[] = JSON.parse(raw);
  const exists = list.some(
    (s) => s.email.toLowerCase() === record.email.toLowerCase(),
  );
  if (!exists) {
    list.push(record);
    await fs.writeFile(filePath, JSON.stringify(list, null, 2), "utf8");
  }
}
