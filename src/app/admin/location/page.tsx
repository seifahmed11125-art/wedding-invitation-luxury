export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import AdminLocationForm from "./AdminLocationForm";

export default async function AdminLocationPage() {
  const location = await prisma.locationSection.findUnique({ where: { id: "location" } });
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl text-luxury-dark mb-2">Location Settings</h2>
        <p className="font-sans text-luxury-dark/40">Manage how guests find your venue.</p>
      </div>
      <AdminLocationForm location={location} />
    </div>
  );
}

