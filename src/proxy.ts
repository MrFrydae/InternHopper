import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { localHost } from "@/lib/local-request";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export function proxy(req: NextRequest): NextResponse {
  const host = localHost(req);
  const origin = req.headers.get("origin");
  // The built-in API clients do not send Origin. Browser writes must stay same-origin.
  if (!host || (!SAFE_METHODS.has(req.method) && origin !== null && origin !== `http://${host}`)) {
    return NextResponse.json({ error: "This app is only available locally." }, { status: 403 });
  }
  return NextResponse.next();
}
