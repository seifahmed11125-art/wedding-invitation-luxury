"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Invalid credentials.";
        default:
          return "Something went wrong.";
      }
    }
    throw error;
  }
}

const HeroSchema = z.object({
  groomName: z.string().min(1, "Groom name is required"),
  brideName: z.string().min(1, "Bride name is required"),
  subtitle: z.string().min(1, "Subtitle is required"),
  weddingDate: z.string().min(1, "Wedding date text is required"),
  location: z.string().min(1, "Location text is required"),
  backgroundImage: z.string().url("Must be a valid URL"),
  overlayOpacity: z.coerce.number().min(0).max(1),
});

const CountdownSchema = z.object({
  targetDate: z.string().transform((str) => new Date(str)),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().min(1, "Subtitle is required"),
});

const EventDetailsSchema = z.object({
  ceremonyTitle: z.string().min(1, "Ceremony title is required"),
  ceremonyTime: z.string().min(1, "Ceremony time is required"),
  venueName: z.string().min(1, "Venue name is required"),
  venueAddress: z.string().min(1, "Venue address is required"),
  dressCode: z.string().min(1, "Dress code is required"),
});

const LocationSchema = z.object({
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().min(1, "Subtitle is required"),
  description: z.string().min(1, "Description is required"),
  venueName: z.string().min(1, "Venue name is required"),
  venueAddress: z.string().min(1, "Venue address is required"),
  googleMapsUrl: z.string().url("Must be a valid Google Maps URL"),
  mapPreviewImage: z.string().optional().or(z.literal("")),
  buttonText: z.string().min(1, "Button text is required"),
});

const ClosingSchema = z.object({
  title: z.string().min(1, "Title is required"),
  message: z.string().min(1, "Message is required"),
  footerText: z.string().min(1, "Footer text is required"),
  endingQuote: z.string().optional(),
});

const SettingsSchema = z.object({
  primaryColor: z.string(),
  accentColor: z.string(),
  enableMusic: z.boolean(),
  musicUrl: z.string().optional().or(z.literal("")),
  seoTitle: z.string().min(1),
  seoDescription: z.string().min(1),
  slug: z.string().min(1),
});

export async function updateHero(data: z.infer<typeof HeroSchema>) {
  await prisma.heroSection.upsert({
    where: { id: "hero" },
    update: data,
    create: { id: "hero", ...data },
  });
  revalidatePath("/");
  return { success: true };
}

export async function updateCountdown(data: any) {
  const validated = CountdownSchema.parse(data);
  await prisma.countdownSection.upsert({
    where: { id: "countdown" },
    update: validated,
    create: { id: "countdown", ...validated },
  });
  revalidatePath("/");
  return { success: true };
}

export async function updateEventDetails(data: z.infer<typeof EventDetailsSchema>) {
  await prisma.eventDetailsSection.upsert({
    where: { id: "event" },
    update: data,
    create: { id: "event", ...data },
  });
  revalidatePath("/");
  return { success: true };
}

export async function updateLocation(data: z.infer<typeof LocationSchema>) {
  await prisma.locationSection.upsert({
    where: { id: "location" },
    update: data,
    create: { id: "location", ...data },
  });
  revalidatePath("/");
  return { success: true };
}

export async function updateClosing(data: z.infer<typeof ClosingSchema>) {
  await prisma.closingSection.upsert({
    where: { id: "closing" },
    update: data,
    create: { id: "closing", ...data },
  });
  revalidatePath("/");
  return { success: true };
}

export async function updateSettings(data: z.infer<typeof SettingsSchema>) {
  await prisma.siteSettings.upsert({
    where: { id: "settings" },
    update: data,
    create: { id: "settings", ...data },
  });
  revalidatePath("/");
  return { success: true };
}

export async function addGalleryImage(url: string, caption?: string) {
  const count = await prisma.galleryImage.count();
  await prisma.galleryImage.create({
    data: { url, caption, order: count },
  });
  revalidatePath("/");
  revalidatePath("/admin/gallery");
}

export async function deleteGalleryImage(id: string) {
  await prisma.galleryImage.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/gallery");
}

export async function reorderGalleryImages(ids: string[]) {
  const updates = ids.map((id, index) =>
    prisma.galleryImage.update({
      where: { id },
      data: { order: index }
    })
  );
  await prisma.$transaction(updates);
  revalidatePath("/");
  revalidatePath("/admin/gallery");
}
