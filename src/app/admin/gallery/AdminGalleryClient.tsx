"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { ImageIcon, Trash2, ExternalLink, Upload, GripVertical } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { useUploadThing } from "@/lib/utils-upload";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface GalleryImage {
  id: string;
  url: string;
  caption: string | null;
  order: number;
}

export default function AdminGalleryClient({ images: initialImages }: { images: GalleryImage[] }) {
  const router = useRouter();
  const [images, setImages] = useState(initialImages);
  const [uploading, setUploading] = useState(false);

  const { startUpload } = useUploadThing("galleryImage", {
    onUploadProgress: (pct) => {
      toast.loading(`Uploading... ${pct}%`, { id: "gallery-upload" });
    },
    onClientUploadComplete: async (res) => {
      toast.success("Photos uploaded!", { id: "gallery-upload" });
      if (res?.[0]) {
        await fetch("/api/gallery/add", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: res[0].ufsUrl, caption: "" }),
        });
        router.refresh();
      }
      setUploading(false);
    },
    onUploadError: (err) => {
      toast.error(`Upload failed: ${err.message}`, { id: "gallery-upload" });
      setUploading(false);
    },
  });

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    await startUpload(Array.from(files));
    e.target.value = "";
  };

  const handleDelete = async (id: string) => {
    toast.loading("Deleting...", { id: "delete" });
    await fetch("/api/gallery/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    toast.success("Photo deleted", { id: "delete" });
    router.refresh();
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = images.findIndex((i) => i.id === active.id);
    const newIndex = images.findIndex((i) => i.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = [...images];
    const [removed] = reordered.splice(oldIndex, 1);
    reordered.splice(newIndex, 0, removed);
    setImages(reordered);

    const ids = reordered.map((i) => i.id);
    await fetch("/api/gallery/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids }),
    });
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl text-luxury-dark mb-2">Gallery Manager</h2>
          <p className="font-sans text-luxury-dark/40">Upload, reorder, and manage your wedding photos.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card className="border-luxury-gold/10 shadow-sm sticky top-24">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Upload size={20} className="text-luxury-gold" />
                Upload Photos
              </CardTitle>
              <CardDescription>Drag & drop or click to upload.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-luxury-gold/20 rounded-3xl p-8 cursor-pointer hover:border-luxury-gold/40 transition-colors bg-luxury-beige/30 hover:bg-luxury-beige/50 group">
                <Upload size={32} className="text-luxury-gold/30 group-hover:text-luxury-gold/60 transition-colors mb-4" />
                <span className="text-sm text-luxury-dark/40 font-sans text-center">
                  {uploading ? "Uploading..." : "Drop photos here or click to browse"}
                </span>
                <span className="text-[10px] text-luxury-dark/20 mt-2 font-sans">Max 8MB per photo</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
              <p className="text-[10px] text-luxury-dark/30 font-sans text-center">
                Drag photos to reorder them in the gallery
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={images.map((i) => i.id)} strategy={rectSortingStrategy}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {images.map((image) => (
                  <SortableGalleryCard key={image.id} image={image} onDelete={handleDelete} />
                ))}
                {images.length === 0 && (
                  <div className="col-span-full py-20 flex flex-col items-center justify-center bg-luxury-beige/30 rounded-[3rem] border border-dashed border-luxury-gold/20">
                    <ImageIcon size={48} className="text-luxury-gold/20 mb-4" />
                    <p className="text-luxury-dark/40 font-sans">No photos in your gallery yet.</p>
                    <p className="text-xs text-luxury-dark/20 font-sans mt-2">Upload your first photo to get started.</p>
                  </div>
                )}
              </div>
            </SortableContext>
          </DndContext>
        </div>
      </div>
    </div>
  );
}

function SortableGalleryCard({ image, onDelete }: { image: GalleryImage; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: image.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className={isDragging ? "shadow-2xl" : ""}>
      <Card className="overflow-hidden border-luxury-gold/5 group">
        <div className="relative aspect-square">
          <Image
            src={image.url}
            alt={image.caption || "Gallery photo"}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
            <button
              {...attributes}
              {...listeners}
              className="p-3 bg-white/20 hover:bg-white/40 text-white rounded-full transition-colors backdrop-blur-md cursor-grab active:cursor-grabbing"
              aria-label="Drag to reorder"
            >
              <GripVertical size={20} />
            </button>
            <button
              onClick={() => onDelete(image.id)}
              className="p-3 bg-white/20 hover:bg-red-500 text-white rounded-full transition-colors backdrop-blur-md"
              aria-label="Delete photo"
            >
              <Trash2 size={20} />
            </button>
            <a
              href={image.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/20 hover:bg-luxury-gold text-white rounded-full transition-colors backdrop-blur-md"
              aria-label="Open photo in new tab"
            >
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
        {image.caption && (
          <div className="p-4 border-t border-luxury-gold/5 bg-white">
            <p className="text-xs text-luxury-dark/60 font-sans italic truncate">{image.caption}</p>
          </div>
        )}
      </Card>
    </div>
  );
}
