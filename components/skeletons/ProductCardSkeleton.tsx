// SKELETON LOADER
import React from "react";

export default function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card p-4 animate-pulse">
      {/* Image placeholder: full width, aspect-ratio 1:1, rounded-xl */}
      <div className="w-full aspect-square rounded-xl bg-[#E8EDE6]" />
      
      {/* Title placeholder: h-4 w-3/4, rounded, mt-3 */}
      <div className="h-4 w-3/4 rounded bg-[#E8EDE6] mt-3" />
      
      {/* Price placeholder: h-4 w-1/4, rounded, mt-2 */}
      <div className="h-4 w-1/4 rounded bg-[#E8EDE6] mt-2" />
      
      {/* Button placeholder: h-9 w-full, rounded-lg, mt-3 */}
      <div className="h-9 w-full rounded-lg bg-[#E8EDE6] mt-3" />
    </div>
  );
}
