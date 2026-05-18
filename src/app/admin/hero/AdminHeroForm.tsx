"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import SubmitButton from "@/components/ui/SubmitButton";
import ImageUpload from "@/components/ui/ImageUpload";
import { updateHero } from "@/lib/actions";
import { Heart, Layers } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

interface HeroData {
  groomName: string;
  brideName: string;
  subtitle: string;
  weddingDate: string;
  location: string;
  backgroundImage: string;
  overlayOpacity: number;
}

export default function AdminHeroForm({ hero }: { hero: HeroData | null }) {
  const router = useRouter();
  const [bgImage, setBgImage] = useState(hero?.backgroundImage || "");
  const [overlay, setOverlay] = useState(hero?.overlayOpacity ?? 0.4);

  async function handleSubmit(formData: FormData) {
    const data = {
      groomName: (formData.get("groomName") as string) || hero?.groomName || "Alexander",
      brideName: (formData.get("brideName") as string) || hero?.brideName || "Sarah",
      subtitle: (formData.get("subtitle") as string) || hero?.subtitle || "Together with their families",
      weddingDate: (formData.get("weddingDate") as string) || hero?.weddingDate || "Saturday, June 28, 2026",
      location: (formData.get("location") as string) || hero?.location || "New York City",
      backgroundImage: bgImage,
      overlayOpacity: overlay,
    };
    const result = await updateHero(data);
    if (result.success) {
      toast.success("Hero section updated");
      router.refresh();
    } else {
      toast.error("Failed to update hero section");
    }
  }

  return (
    <form action={handleSubmit} className="max-w-4xl space-y-8">
      <Card className="border-luxury-gold/10 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Heart size={20} className="text-luxury-gold" />
            Couple Information
          </CardTitle>
          <CardDescription>The names and date displayed on the hero.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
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
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weddingDate">Wedding Date Text</Label>
                <Input id="weddingDate" name="weddingDate" defaultValue={hero?.weddingDate} placeholder="Saturday, June 28, 2026" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" name="location" defaultValue={hero?.location} placeholder="New York City" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-luxury-gold/10 shadow-sm overflow-hidden">
        <CardHeader className="bg-luxury-beige/30 border-b border-luxury-gold/5">
          <CardTitle className="text-xl flex items-center gap-2">
            <Heart size={20} className="text-luxury-gold" />
            Visual Content
          </CardTitle>
          <CardDescription>Control the background and introductory text.</CardDescription>
        </CardHeader>
        <CardContent className="pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Background Image</Label>
                <ImageUpload value={bgImage} onChange={setBgImage} label="" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtitle Text</Label>
                <Input
                  id="subtitle"
                  name="subtitle"
                  defaultValue={hero?.subtitle}
                  placeholder="Together with their families"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="overlayOpacity" className="flex items-center gap-2">
                  <Layers size={14} className="text-luxury-gold" />
                  Overlay Intensity
                </Label>
                <Input
                  id="overlayOpacity"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={overlay}
                  onChange={(e) => setOverlay(parseFloat(e.target.value))}
                  className="w-full accent-luxury-gold"
                />
                <div className="flex justify-between text-[10px] text-luxury-dark/30 font-sans">
                  <span>Lighter</span>
                  <span className="font-mono">{overlay.toFixed(2)}</span>
                  <span>Darker</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Label>Live Preview</Label>
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-luxury-gold/10 shadow-inner group">
                {bgImage ? (
                  <>
                    <Image
                      src={bgImage}
                      alt="Hero Preview"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="500px"
                    />
                    <div
                      className="absolute inset-0 bg-black transition-opacity"
                      style={{ opacity: overlay }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="text-center">
                        <p className="text-white text-[8px] uppercase tracking-widest mb-1 opacity-80">
                          {hero?.subtitle || "Together with their families"}
                        </p>
                        <h4 className="text-white text-lg font-serif leading-none">
                          {hero?.brideName || "Sarah"} & {hero?.groomName || "Alexander"}
                        </h4>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="absolute inset-0 bg-luxury-beige flex items-center justify-center">
                    <span className="text-xs text-luxury-dark/30">No background image</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <SubmitButton size="lg">Save All Hero Changes</SubmitButton>
      </div>
    </form>
  );
}
