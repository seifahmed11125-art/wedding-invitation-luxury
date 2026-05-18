export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import SubmitButton from "@/components/ui/SubmitButton";
import { updateClosing } from "@/lib/actions";
import { MessageSquare, Quote } from "lucide-react";

export default async function AdminClosing() {
  const closing = await prisma.closingSection.findUnique({ where: { id: "closing" } });

  async function action(formData: FormData) {
    "use server";
    const data = {
      title: formData.get("title") as string,
      message: formData.get("message") as string,
      footerText: formData.get("footerText") as string,
      endingQuote: formData.get("endingQuote") as string,
    };
    await updateClosing(data);
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl text-luxury-dark mb-2">Closing Message</h2>
        <p className="font-sans text-luxury-dark/40">The final words for your guests.</p>
      </div>

      <div className="max-w-2xl">
        <Card className="border-luxury-gold/10 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <MessageSquare size={20} className="text-luxury-gold" />
              Final Sentiment
            </CardTitle>
            <CardDescription>Personalize the emotional ending of your invitation.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={action} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Closing Title</Label>
                <Input 
                  id="title" 
                  name="title" 
                  defaultValue={closing?.title} 
                  placeholder="Thank You for Celebrating With Us" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Thank You Message</Label>
                <Textarea 
                  id="message" 
                  name="message" 
                  defaultValue={closing?.message} 
                  placeholder="With Love, Sarah & Alexander" 
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endingQuote" className="flex items-center gap-2">
                  <Quote size={14} className="text-luxury-gold" />
                  Ending Quote (Optional)
                </Label>
                <Input 
                  id="endingQuote" 
                  name="endingQuote" 
                  defaultValue={closing?.endingQuote || ""} 
                  placeholder="Forever & Always" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="footerText">Footer Text (Year/Date)</Label>
                <Input 
                  id="footerText" 
                  name="footerText" 
                  defaultValue={closing?.footerText} 
                  placeholder="2026" 
                />
              </div>

              <div className="pt-4 flex justify-end">
                <SubmitButton>Save Closing</SubmitButton>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

