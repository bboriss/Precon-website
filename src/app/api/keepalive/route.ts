import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

// Vercel Cron poziva ovu rutu jednom dnevno da Upstash baza ne bi bila
// obrisana zbog neaktivnosti (besplatne baze se brišu posle 14 dana).
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  try {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    });
    await redis.set("precon:keepalive", new Date().toISOString());
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/keepalive] Upstash nije dostupan:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
