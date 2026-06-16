"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const list = images.length > 0 ? images : [""];
  const main = list[active] ?? list[0];

  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-lg bg-neutral-100">
        {main ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={main} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-400">
            No image
          </div>
        )}
      </div>

      {list.length > 1 && (
        <div className="mt-3 flex gap-3">
          {list.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "aspect-square w-20 overflow-hidden rounded-md border-2",
                i === active ? "border-brand-700" : "border-transparent"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
