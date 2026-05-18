"use client";

import { Toaster } from "sonner";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Heart,
  Clock,
  MapPin,
  Image as ImageIcon,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "next-auth/react";

const sidebarItems = [
  { label: "Overview", icon: LayoutDashboard, href: "/admin" },
  { label: "Hero Section", icon: Heart, href: "/admin/hero" },
  { label: "Countdown", icon: Clock, href: "/admin/countdown" },
  { label: "Event Details", icon: Sparkles, href: "/admin/details" },
  { label: "Location", icon: MapPin, href: "/admin/location" },
  { label: "Gallery", icon: ImageIcon, href: "/admin/gallery" },
  { label: "Closing Message", icon: MessageSquare, href: "/admin/closing" },
  { label: "Settings", icon: Settings, href: "/admin/settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  if (pathname === "/admin/login") return <>{children}</>;

  return (
    <div className="min-h-screen bg-luxury-ivory/50 flex">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-luxury-gold focus:text-white focus:rounded-xl focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Toaster position="top-right" richColors />
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex w-72 bg-white border-r border-luxury-gold/5 flex-col sticky top-0 h-screen shadow-sm" aria-label="Admin navigation">
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Sidebar Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-white z-50 lg:hidden shadow-2xl"
              aria-label="Mobile navigation"
            >
              <SidebarContent pathname={pathname} onClose={() => setIsSidebarOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-luxury-gold/5 flex items-center justify-between px-6 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-luxury-beige rounded-full transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-serif text-xl text-luxury-dark tracking-wide">
              Wedding <span className="text-luxury-gold italic">CMS</span>
            </h1>
          </div>

          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 text-sm text-luxury-dark/60 hover:text-red-600 transition-colors font-sans uppercase tracking-widest font-medium"
            aria-label="Sign out of admin panel"
          >
            <LogOut size={16} />
            <span className="hidden sm:block">Logout</span>
          </button>
        </header>

        <main id="main-content" className="p-6 md:p-10 max-w-7xl mx-auto w-full">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

function SidebarContent({ pathname, onClose }: { pathname: string; onClose?: () => void }) {
  return (
    <div className="flex flex-col h-full p-6">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-luxury-gold rounded-full flex items-center justify-center text-white shadow-lg shadow-luxury-gold/20">
          <Heart size={20} fill="currentColor" />
        </div>
        <div className="flex flex-col">
          <span className="font-serif text-lg leading-none text-luxury-dark">Sarah & Alex</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-bold mt-1">Wedding Admin</span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden ml-auto p-1 hover:bg-luxury-beige rounded-full transition-colors"
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1" aria-label="Sidebar navigation">
        {sidebarItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all group focus:outline-none focus:ring-2 focus:ring-luxury-gold/30",
              pathname === item.href
                ? "bg-luxury-gold text-white shadow-md shadow-luxury-gold/10"
                : "text-luxury-dark/60 hover:bg-luxury-beige hover:text-luxury-dark"
            )}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            <item.icon size={18} className={cn(
              "transition-transform group-hover:scale-110",
              pathname === item.href ? "text-white" : "text-luxury-gold/60"
            )} />
            <span className="font-sans text-sm font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-luxury-gold/5">
        <div className="bg-luxury-beige/50 p-4 rounded-2xl">
          <p className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold mb-2">Live Site</p>
          <Link
            href="/"
            target="_blank"
            className="text-xs text-luxury-dark hover:underline underline-offset-4 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-luxury-gold/30 rounded-lg"
          >
            View Invitation
            <Sparkles size={12} className="text-luxury-gold" />
          </Link>
        </div>
      </div>
    </div>
  );
}
