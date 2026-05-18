export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import SubmitButton from "@/components/ui/SubmitButton";
import { updateHero } from "@/lib/actions";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default async function AdminOverview() {
  const hero = await prisma.heroSection.findUnique({ where: { id: "hero" } });

  async function action(formData: FormData) {
    "use server";
    const data = {
      groomName: formData.get("groomName") as string,
      brideName: formData.get("brideName") as string,
      subtitle: hero?.subtitle || "Together with their families",
      weddingDate: formData.get("weddingDate") as string,
      location: formData.get("location") as string,
      backgroundImage: hero?.backgroundImage || "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000",
      overlayOpacity: hero?.overlayOpacity || 0.4,
    };
    await updateHero(data);
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl text-luxury-dark mb-2">Welcome Back</h2>
        <p className="font-sans text-luxury-dark/40">Manage your wedding invitation details from here.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-luxury-gold/10 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Sparkles size={20} className="text-luxury-gold" />
              General Info
            </CardTitle>
            <CardDescription>Primary information about the couple and the date.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={action} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="groomName">Groom&apos;s Name</Label>
                  <Input id="groomName" name="groomName" defaultValue={hero?.groomName} placeholder="Alexander" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="brideName">Bride&apos;s Name</Label>
                  <Input id="brideName" name="brideName" defaultValue={hero?.brideName} placeholder="Sarah" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="weddingDate">Wedding Date Text</Label>
                <Input id="weddingDate" name="weddingDate" defaultValue={hero?.weddingDate} placeholder="Saturday, June 28, 2026" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">General Location</Label>
                <Input id="location" name="location" defaultValue={hero?.location} placeholder="New York City" />
              </div>

              <div className="pt-4">
                <SubmitButton className="w-full">Save Changes</SubmitButton>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card className="bg-luxury-gold text-white border-none shadow-xl shadow-luxury-gold/10">
            <CardHeader>
              <CardTitle className="text-white text-xl">Quick Status</CardTitle>
              <CardDescription className="text-white/70">Your invitation is live and accessible.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-3xl font-serif">Live</span>
                  <span className="text-xs uppercase tracking-widest opacity-70">Status</span>
                </div>
                <Link 
                  href="/" 
                  target="_blank"
                  className="bg-white/20 hover:bg-white/30 p-4 rounded-2xl transition-colors group"
                >
                  <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-luxury-gold/5 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-luxury-dark/60 leading-relaxed">
                Every change you make here is reflected immediately on your wedding invitation. Remember to check the live preview after saving.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

