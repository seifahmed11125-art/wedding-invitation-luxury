import { NextResponse } from "next/server";
import { reorderGalleryImages } from "@/lib/actions";

export async function POST(req: Request) {
  try {
    const { ids } = await req.json();
    if (!ids || !Array.isArray(ids)) return NextResponse.json({ error: "IDs array required" }, { status: 400 });
    await reorderGalleryImages(ids);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to reorder" }, { status: 500 });
  }
}
