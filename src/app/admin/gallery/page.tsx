export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import AdminGalleryClient from "./AdminGalleryClient";

export default async function AdminGalleryPage() {
  const images = await prisma.galleryImage.findMany({ orderBy: { order: "asc" } });

  return <AdminGalleryClient images={images} />;
}

