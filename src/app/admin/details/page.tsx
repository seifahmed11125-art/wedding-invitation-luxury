export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import SubmitButton from "@/components/ui/SubmitButton";
import { updateEventDetails } from "@/lib/actions";
import { Sparkles, MapPin, Clock } from "lucide-react";

export default async function AdminDetails() {
  const details = await prisma.eventDetailsSection.findUnique({ where: { id: "event" } });

  async function action(formData: FormData) {
    "use server";
    const data = {
      ceremonyTitle: formData.get("ceremonyTitle") as string,
      ceremonyTime: formData.get("ceremonyTime") as string,
      venueName: formData.get("venueName") as string,
      venueAddress: formData.get("venueAddress") as string,
      dressCode: formData.get("dressCode") as string,
    };
    await updateEventDetails(data);
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl text-luxury-dark mb-2">Event Details</h2>
        <p className="font-sans text-luxury-dark/40">Specifics about the ceremony and celebration.</p>
      </div>

      <div className="max-w-2xl">
        <Card className="border-luxury-gold/10 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Sparkles size={20} className="text-luxury-gold" />
              Ceremony Info
            </CardTitle>
            <CardDescription>Tell your guests where and when to be.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={action} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="ceremonyTitle">Event Heading</Label>
                <Input 
                  id="ceremonyTitle" 
                  name="ceremonyTitle" 
                  defaultValue={details?.ceremonyTitle} 
                  placeholder="The Wedding Ceremony" 
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ceremonyTime" className="flex items-center gap-2">
                    <Clock size={14} className="text-luxury-gold" />
                    Time
                  </Label>
                  <Input 
                    id="ceremonyTime" 
                    name="ceremonyTime" 
                    defaultValue={details?.ceremonyTime} 
                    placeholder="4:00 PM" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dressCode">Dress Code</Label>
                  <Input 
                    id="dressCode" 
                    name="dressCode" 
                    defaultValue={details?.dressCode} 
                    placeholder="Black Tie Optional" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="venueName" className="flex items-center gap-2">
                  <MapPin size={14} className="text-luxury-gold" />
                  Venue Name
                </Label>
                <Input 
                  id="venueName" 
                  name="venueName" 
                  defaultValue={details?.venueName} 
                  placeholder="St. Patrick's Cathedral" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="venueAddress">Full Address</Label>
                <Input 
                  id="venueAddress" 
                  name="venueAddress" 
                  defaultValue={details?.venueAddress} 
                  placeholder="5th Ave, New York, NY 10022" 
                />
              </div>

              <div className="pt-4 flex justify-end">
                <SubmitButton>Save Details</SubmitButton>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

