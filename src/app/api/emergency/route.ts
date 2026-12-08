import { NextRequest, NextResponse } from "next/server";
import { listEmergency } from "@/lib/emergency";
import { DomainError, errorMessage, errorStatus } from "@/lib/errors";

export async function GET(req: NextRequest) {
  try {
    const lat = req.nextUrl.searchParams.get("lat");
    const lng = req.nextUrl.searchParams.get("lng");
    if (!lat?.trim() || !lng?.trim()) throw new DomainError("Provide both latitude and longitude");
    const data = await listEmergency(Number(lat), Number(lng));
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: errorMessage(err) }, { status: errorStatus(err) });
  }
}
