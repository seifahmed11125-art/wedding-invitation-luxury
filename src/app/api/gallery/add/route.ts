import { NextResponse } from "next/server";
import { addGalleryImage } from "@/lib/actions";

export async function POST(req: Request) {
  try {
    const { url, caption } = await req.json();
    if (!url) return NextResponse.json({ error: "URL required" }, { status: 400 });
    await addGalleryImage(url, caption);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to add image" }, { status: 500 });
  }
}
