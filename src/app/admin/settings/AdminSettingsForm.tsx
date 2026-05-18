"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Switch } from "@/components/ui/Switch";
import SubmitButton from "@/components/ui/SubmitButton";
import ImageUpload from "@/components/ui/ImageUpload";
import { updateSettings } from "@/lib/actions";
import { Settings, Music, Globe, Palette, Type, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

interface SettingsData {
  primaryColor: string;
  accentColor: string;
  luxuryBlush: string;
  luxuryBeige: string;
  luxuryDark: string;
  fontSerif: string;
  fontSans: string;
  enableMusic: boolean;
  musicUrl: string | null;
  seoTitle: string;
  seoDescription: string;
  ogImage: string | null;
  favicon: string | null;
  slug: string;
}

export default function AdminSettingsForm({ settings }: { settings: SettingsData | null }) {
  const router = useRouter();
  const [enableMusic, setEnableMusic] = useState(settings?.enableMusic ?? true);
  const [ogImage, setOgImage] = useState(settings?.ogImage || "");
  const [favicon, setFavicon] = useState(settings?.favicon || "");
  const [primaryColor, setPrimaryColor] = useState(settings?.primaryColor || "#FCF9F5");
  const [accentColor, setAccentColor] = useState(settings?.accentColor || "#D4AF37");

  async function handleSubmit(formData: FormData) {
    const data = {
      primaryColor: formData.get("primaryColor") as string,
      accentColor: formData.get("accentColor") as string,
      enableMusic: formData.get("enableMusic") === "on",
      musicUrl: formData.get("musicUrl") as string,
      seoTitle: formData.get("seoTitle") as string,
      seoDescription: formData.get("seoDescription") as string,
      slug: formData.get("slug") as string,
    };
    const result = await updateSettings(data);
    if (result.success) {
      toast.success("Settings updated");
      router.refresh();
    }
  }

  return (
    <form action={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-luxury-gold/10 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Globe size={20} className="text-luxury-gold" />
              SEO & URL
            </CardTitle>
            <CardDescription>How your invitation appears in search and browsers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="slug">Invitation URL Slug</Label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-luxury-dark/30 font-sans">/</span>
                <Input id="slug" name="slug" defaultValue={settings?.slug} placeholder="sarah-alexander" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="seoTitle">Page Title</Label>
              <Input id="seoTitle" name="seoTitle" defaultValue={settings?.seoTitle} placeholder="S & A | Wedding Invitation" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seoDescription">Search Description</Label>
              <Input id="seoDescription" name="seoDescription" defaultValue={settings?.seoDescription} placeholder="Join us in celebrating..." />
            </div>
            <div className="space-y-2">
              <Label>Open Graph Image</Label>
              <ImageUpload value={ogImage} onChange={setOgImage} label="" />
              <input type="hidden" name="ogImage" value={ogImage} />
            </div>
            <div className="space-y-2">
              <Label>Favicon</Label>
              <ImageUpload value={favicon} onChange={setFavicon} label="" />
              <input type="hidden" name="favicon" value={favicon} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-luxury-gold/10 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Music size={20} className="text-luxury-gold" />
              Atmosphere
            </CardTitle>
            <CardDescription>Control the music and background experience.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-luxury-beige/30 rounded-2xl border border-luxury-gold/5">
              <div className="space-y-0.5">
                <Label className="text-base">Enable Ambient Music</Label>
                <p className="text-xs text-luxury-dark/40">Play background music automatically.</p>
              </div>
              <Switch
                name="enableMusic"
                defaultChecked={enableMusic}
                onCheckedChange={setEnableMusic}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="musicUrl">Background Audio URL</Label>
              <Input id="musicUrl" name="musicUrl" defaultValue={settings?.musicUrl || ""} placeholder="https://..." />
              <p className="text-[10px] text-luxury-dark/40 font-sans tracking-wide">Direct link to MP3 file.</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-luxury-gold/10 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Palette size={20} className="text-luxury-gold" />
              Visual Identity
            </CardTitle>
            <CardDescription>Customize the primary colors of your invitation.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="primaryColor">Primary Background</Label>
                <div className="flex gap-3">
                  <Input id="primaryColor" name="primaryColor" defaultValue={primaryColor} placeholder="#FCF9F5" className="font-mono" />
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-10 h-10 rounded-full border border-luxury-gold/10 cursor-pointer shrink-0"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="accentColor">Accent Gold Color</Label>
                <div className="flex gap-3">
                  <Input id="accentColor" name="accentColor" defaultValue={accentColor} placeholder="#D4AF37" className="font-mono" />
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-10 h-10 rounded-full border border-luxury-gold/10 cursor-pointer shrink-0"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-luxury-gold/10 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Type size={20} className="text-luxury-gold" />
              Typography
            </CardTitle>
            <CardDescription>Choose fonts for your invitation.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fontSerif">Serif Font (Headings)</Label>
              <Input id="fontSerif" name="fontSerif" defaultValue={settings?.fontSerif} placeholder="Cormorant Garamond" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fontSans">Sans-Serif Font (Body)</Label>
              <Input id="fontSans" name="fontSans" defaultValue={settings?.fontSans} placeholder="Manrope" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end pt-4">
        <SubmitButton size="lg">Save All Settings</SubmitButton>
      </div>
    </form>
  );
}
