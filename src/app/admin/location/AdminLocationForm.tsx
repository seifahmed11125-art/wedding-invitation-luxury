"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import SubmitButton from "@/components/ui/SubmitButton";
import ImageUpload from "@/components/ui/ImageUpload";
import { updateLocation } from "@/lib/actions";
import { Navigation } from "lucide-react";
import { toast } from "sonner";

interface LocationData {
  title: string;
  subtitle: string;
  description: string;
  venueName: string;
  venueAddress: string;
  googleMapsUrl: string;
  mapPreviewImage: string | null;
  buttonText: string;
}

export default function AdminLocationForm({ location }: { location: LocationData | null }) {
  const router = useRouter();
  const [mapImage, setMapImage] = useState(location?.mapPreviewImage || "");

  async function handleSubmit(formData: FormData) {
    const data = {
      title: formData.get("title") as string,
      subtitle: formData.get("subtitle") as string,
      description: formData.get("description") as string,
      venueName: formData.get("venueName") as string,
      venueAddress: formData.get("venueAddress") as string,
      googleMapsUrl: formData.get("googleMapsUrl") as string,
      buttonText: formData.get("buttonText") as string,
      mapPreviewImage: mapImage,
    };
    const result = await updateLocation(data);
    if (result.success) {
      toast.success("Location section updated");
      router.refresh();
    }
  }

  return (
    <div className="max-w-3xl">
      <Card className="border-luxury-gold/10 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Navigation size={20} className="text-luxury-gold" />
            Maps & Navigation
          </CardTitle>
          <CardDescription>Configure Google Maps integration and location labels.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Main Title</Label>
                <Input id="title" name="title" defaultValue={location?.title} placeholder="Location" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtitle</Label>
                <Input id="subtitle" name="subtitle" defaultValue={location?.subtitle} placeholder="Getting There" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="venueName">Venue Name</Label>
              <Input id="venueName" name="venueName" defaultValue={location?.venueName} placeholder="The Plaza Hotel" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="venueAddress">Full Address</Label>
              <Input id="venueAddress" name="venueAddress" defaultValue={location?.venueAddress} placeholder="768 5th Ave, New York, NY 10019" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" defaultValue={location?.description} placeholder="Describe the venue..." rows={3} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="googleMapsUrl">Google Maps URL</Label>
              <Input id="googleMapsUrl" name="googleMapsUrl" defaultValue={location?.googleMapsUrl} placeholder="https://www.google.com/maps/dir/..." />
              <p className="text-[10px] text-luxury-dark/40 font-sans tracking-wide">Direct link to Google Maps directions.</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="buttonText">Button Text</Label>
              <Input id="buttonText" name="buttonText" defaultValue={location?.buttonText} placeholder="Open Google Maps" />
            </div>

            <div className="space-y-2">
              <Label>Map Preview Image</Label>
              <ImageUpload value={mapImage} onChange={setMapImage} label="" />
            </div>

            <div className="pt-4 flex justify-end">
              <SubmitButton>Save Location</SubmitButton>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
