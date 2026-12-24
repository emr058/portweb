import { keepAwake } from "@/lib/uyanik";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return keepAwake();
}
