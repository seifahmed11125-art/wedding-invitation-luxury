export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import SubmitButton from "@/components/ui/SubmitButton";
import { updateCountdown } from "@/lib/actions";
import { Clock } from "lucide-react";

export default async function AdminCountdown() {
  const countdown = await prisma.countdownSection.findUnique({ where: { id: "countdown" } });

  async function action(formData: FormData) {
    "use server";
    const data = {
      targetDate: formData.get("targetDate") as string,
      title: formData.get("title") as string,
      subtitle: formData.get("subtitle") as string,
    };
    await updateCountdown(data);
  }

  // Format date for datetime-local input
  const defaultDate = countdown?.targetDate 
    ? new Date(countdown.targetDate).toISOString().slice(0, 16)
    : "2026-06-28T16:00";

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl text-luxury-dark mb-2">Countdown Settings</h2>
        <p className="font-sans text-luxury-dark/40">Manage the timer until your big day.</p>
      </div>

      <div className="max-w-2xl">
        <Card className="border-luxury-gold/10 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Clock size={20} className="text-luxury-gold" />
              Timeline Configuration
            </CardTitle>
            <CardDescription>Set the exact moment you say &quot;I Do&quot;.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={action} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="targetDate">Wedding Date & Time</Label>
                <Input 
                  id="targetDate" 
                  name="targetDate" 
                  type="datetime-local" 
                  defaultValue={defaultDate} 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Countdown Title</Label>
                <Input 
                  id="title" 
                  name="title" 
                  defaultValue={countdown?.title} 
                  placeholder="The Final Countdown" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subtitle">Small Message</Label>
                <Input 
                  id="subtitle" 
                  name="subtitle" 
                  defaultValue={countdown?.subtitle} 
                  placeholder="Until our journey begins" 
                />
              </div>

              <div className="pt-4 flex justify-end">
                <SubmitButton>Update Timer</SubmitButton>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

