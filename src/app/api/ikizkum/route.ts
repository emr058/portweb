import { handleCount } from "@/lib/ikizkum-sayim";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  return handleCount(request);
}
