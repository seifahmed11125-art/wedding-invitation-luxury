import { NextResponse } from "next/server";
import { deleteGalleryImage } from "@/lib/actions";

export async function POST(req: Request) {
  try {
    const { id } = await req.json();
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
    await deleteGalleryImage(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete image" }, { status: 500 });
  }
}
