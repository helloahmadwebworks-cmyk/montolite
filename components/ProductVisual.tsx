"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Layers,
  ShieldCheck,
  Wrench,
  Scissors,
  FlaskConical,
  MoveUp,
} from "lucide-react";

interface ProductVisualProps {
  src: string;
  alt: string;
  category: string;
  modelCode: string;
  className?: string;
}

function CategoryGlyph({ category }: { category: string }) {
  switch (category) {
    case "Tile Cutters":
      return <Scissors className="h-6 w-6 text-[#F28C28]" strokeWidth={1.5} />;
    case "Slab Handling":
      return <MoveUp className="h-6 w-6 text-[#F28C28]" strokeWidth={1.5} />;
    case "Pedestals":
      return <Layers className="h-6 w-6 text-[#F28C28]" strokeWidth={1.5} />;
    case "Tiling Tools":
      return <Wrench className="h-6 w-6 text-[#F28C28]" strokeWidth={1.5} />;
    case "Chemicals":
      return (
        <FlaskConical className="h-6 w-6 text-[#F28C28]" strokeWidth={1.5} />
      );
    case "Safety Footwear":
      return (
        <ShieldCheck className="h-6 w-6 text-[#F28C28]" strokeWidth={1.5} />
      );
    default:
      return <Wrench className="h-6 w-6 text-[#F28C28]" strokeWidth={1.5} />;
  }
}

export function ProductVisual({
  src,
  alt,
  category,
  modelCode,
  className = "",
}: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center bg-[#0C0C0D] p-6 text-white ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-[6px] border border-[#262629] bg-[#141416]">
          <CategoryGlyph category={category} />
        </div>
        <span className="mt-3 font-mono text-xs font-medium tracking-tight text-white">
          {modelCode}
        </span>
        <span className="mt-0.5 text-[11px] text-[#A1A1A6]">{category}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
