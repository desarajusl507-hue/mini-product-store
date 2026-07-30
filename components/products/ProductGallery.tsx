"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-4xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <Image
          src={selectedImage}
          alt={`${name} main view`}
          width={900}
          height={700}
          priority
          className="h-80 w-full rounded-3xl object-cover sm:h-105"
        />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedImage(image)}
            className={`overflow-hidden rounded-2xl border ${selectedImage === image ? "border-cyan-600" : "border-slate-200 dark:border-slate-700"}`}
            aria-label={`Show gallery image ${index + 1}`}
          >
            <Image src={image} alt={`${name} gallery ${index + 1}`} width={240} height={180} className="h-20 w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
