export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import AdminSettingsForm from "./AdminSettingsForm";

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "settings" } });
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl text-luxury-dark mb-2">Global Settings</h2>
        <p className="font-sans text-luxury-dark/40">Configure site behavior, SEO, and aesthetics.</p>
      </div>
      <AdminSettingsForm settings={settings} />
    </div>
  );
}

