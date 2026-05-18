export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import AdminHeroForm from "./AdminHeroForm";

export default async function AdminHeroPage() {
  const hero = await prisma.heroSection.findUnique({ where: { id: "hero" } });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl text-luxury-dark mb-2">Hero Section</h2>
        <p className="font-sans text-luxury-dark/40">The first impression of your invitation.</p>
      </div>
      <AdminHeroForm hero={hero} />
    </div>
  );
}

