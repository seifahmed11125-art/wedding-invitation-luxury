-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SiteSettings" (
    "id" TEXT NOT NULL DEFAULT 'settings',
    "primaryColor" TEXT NOT NULL DEFAULT '#FCF9F5',
    "accentColor" TEXT NOT NULL DEFAULT '#D4AF37',
    "luxuryBlush" TEXT NOT NULL DEFAULT '#F7E7E2',
    "luxuryBeige" TEXT NOT NULL DEFAULT '#F5F1ED',
    "luxuryDark" TEXT NOT NULL DEFAULT '#2C2C2C',
    "fontSerif" TEXT NOT NULL DEFAULT 'Cormorant Garamond',
    "fontSans" TEXT NOT NULL DEFAULT 'Manrope',
    "enableMusic" BOOLEAN NOT NULL DEFAULT true,
    "musicUrl" TEXT DEFAULT 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    "seoTitle" TEXT NOT NULL DEFAULT 'S & A | Wedding Invitation',
    "seoDescription" TEXT NOT NULL DEFAULT 'Join us in celebrating the union of Sarah & Alexander',
    "ogImage" TEXT,
    "favicon" TEXT,
    "slug" TEXT NOT NULL DEFAULT 'sarah-alexander',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HeroSection" (
    "id" TEXT NOT NULL DEFAULT 'hero',
    "groomName" TEXT NOT NULL DEFAULT 'Alexander',
    "brideName" TEXT NOT NULL DEFAULT 'Sarah',
    "subtitle" TEXT NOT NULL DEFAULT 'Together with their families',
    "weddingDate" TEXT NOT NULL DEFAULT 'Saturday, June 28, 2026',
    "location" TEXT NOT NULL DEFAULT 'New York City',
    "backgroundImage" TEXT NOT NULL DEFAULT 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000',
    "overlayOpacity" DOUBLE PRECISION NOT NULL DEFAULT 0.4,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HeroSection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CountdownSection" (
    "id" TEXT NOT NULL DEFAULT 'countdown',
    "targetDate" TIMESTAMP(3) NOT NULL DEFAULT '2026-06-28 16:00:00 +00:00',
    "title" TEXT NOT NULL DEFAULT 'The Final Countdown',
    "subtitle" TEXT NOT NULL DEFAULT 'Until our journey begins',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CountdownSection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EventDetailsSection" (
    "id" TEXT NOT NULL DEFAULT 'event',
    "ceremonyTitle" TEXT NOT NULL DEFAULT 'The Wedding Ceremony',
    "ceremonyTime" TEXT NOT NULL DEFAULT '4:00 PM',
    "venueName" TEXT NOT NULL DEFAULT 'St. Patrick''s Cathedral',
    "venueAddress" TEXT NOT NULL DEFAULT '5th Ave, New York, NY 10022',
    "dressCode" TEXT NOT NULL DEFAULT 'Black Tie Optional',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EventDetailsSection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LocationSection" (
    "id" TEXT NOT NULL DEFAULT 'location',
    "title" TEXT NOT NULL DEFAULT 'Location',
    "subtitle" TEXT NOT NULL DEFAULT 'Getting There',
    "description" TEXT NOT NULL DEFAULT 'The ceremony and reception will be held at the iconic Plaza Hotel in the heart of New York City.',
    "venueName" TEXT NOT NULL DEFAULT 'The Plaza Hotel',
    "venueAddress" TEXT NOT NULL DEFAULT '768 5th Ave, New York, NY 10019',
    "googleMapsUrl" TEXT NOT NULL DEFAULT 'https://www.google.com/maps/dir/?api=1&destination=The+Plaza+Hotel+New+York',
    "mapPreviewImage" TEXT,
    "buttonText" TEXT NOT NULL DEFAULT 'Open Google Maps',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LocationSection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GalleryImage" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "alt" TEXT,
    "caption" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GalleryImage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClosingSection" (
    "id" TEXT NOT NULL DEFAULT 'closing',
    "title" TEXT NOT NULL DEFAULT 'Thank You for Celebrating With Us',
    "message" TEXT NOT NULL DEFAULT 'With Love, Sarah & Alexander',
    "footerText" TEXT NOT NULL DEFAULT '2026',
    "endingQuote" TEXT DEFAULT 'Forever & Always',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ClosingSection_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
