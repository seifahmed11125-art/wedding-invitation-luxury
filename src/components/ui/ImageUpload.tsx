"use client";

import { useState } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { useUploadThing } from "@/lib/utils-upload";
import { toast } from "sonner";
import Image from "next/image";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export default function ImageUpload({ value, onChange, label = "Upload Image" }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);

  const { startUpload } = useUploadThing("imageUploader", {
    onUploadProgress: (pct) => {
      toast.loading(`Uploading... ${pct}%`, { id: "image-upload" });
    },
    onClientUploadComplete: (res) => {
      toast.success("Image uploaded!", { id: "image-upload" });
      if (res?.[0]) {
        onChange(res[0].ufsUrl);
      }
      setUploading(false);
    },
    onUploadError: (err) => {
      toast.error(`Upload failed: ${err.message}`, { id: "image-upload" });
      setUploading(false);
    },
  });

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    await startUpload([file]);
    e.target.value = "";
  };

  return (
    <div className="space-y-3">
      {label && (
        <p className="text-sm font-sans text-luxury-dark/60">{label}</p>
      )}
      <div className="relative">
        {value ? (
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-luxury-gold/10 group">
            <Image
              src={value}
              alt="Uploaded preview"
              fill
              className="object-cover"
              sizes="400px"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
              <label className="p-2 bg-white/20 hover:bg-white/40 text-white rounded-full cursor-pointer transition-colors backdrop-blur-sm">
                <Upload size={18} />
                <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
              </label>
              <button
                onClick={() => onChange("")}
                className="p-2 bg-white/20 hover:bg-red-500 text-white rounded-full transition-colors backdrop-blur-sm"
                aria-label="Remove image"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center aspect-video rounded-2xl border-2 border-dashed border-luxury-gold/20 cursor-pointer hover:border-luxury-gold/40 transition-colors bg-luxury-beige/30 hover:bg-luxury-beige/50">
            <div className="flex flex-col items-center gap-2 p-6">
              {uploading ? (
                <div className="flex items-center gap-2 text-luxury-gold">
                  <div className="w-5 h-5 border-2 border-luxury-gold/30 border-t-luxury-gold rounded-full animate-spin" />
                  <span className="text-sm font-sans">Uploading...</span>
                </div>
              ) : (
                <>
                  <ImageIcon size={32} className="text-luxury-gold/30" />
                  <span className="text-sm text-luxury-dark/40 font-sans text-center">
                    Click to upload an image
                  </span>
                  <span className="text-[10px] text-luxury-dark/20 font-sans">Max 8MB</span>
                </>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
              disabled={uploading}
            />
          </label>
        )}
      </div>
    </div>
  );
}
