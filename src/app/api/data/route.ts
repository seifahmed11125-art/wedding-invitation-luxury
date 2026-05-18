import { NextResponse } from "next/server";
import { getWeddingData } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getWeddingData();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch wedding data" }, { status: 500 });
  }
}
