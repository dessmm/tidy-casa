// SKELETON LOADER
import React from "react";

export default function BlogCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card p-5 animate-pulse">
      {/* Thumbnail placeholder: full width, h-48, rounded-xl */}
      <div className="w-full h-48 rounded-xl bg-[#E8EDE6]" />

      {/* Tag placeholder: h-3 w-16, rounded, mt-3 */}
      <div className="h-3 w-16 rounded bg-[#E8EDE6] mt-3" />

      {/* Title placeholder: h-5 w-full, rounded, mt-2, h-5 w-2/3, rounded, mt-1 */}
      <div className="h-5 w-full rounded bg-[#E8EDE6] mt-2" />
      <div className="h-5 w-2/3 rounded bg-[#E8EDE6] mt-1" />

      {/* Excerpt placeholders: h-3 w-full, rounded, mt-3, h-3 w-5/6, rounded, mt-1, h-3 w-4/6, rounded, mt-1 */}
      <div className="h-3 w-full rounded bg-[#E8EDE6] mt-3" />
      <div className="h-3 w-5/6 rounded bg-[#E8EDE6] mt-1" />
      <div className="h-3 w-4/6 rounded bg-[#E8EDE6] mt-1" />

      {/* Date placeholder: h-3 w-24, rounded, mt-3 */}
      <div className="h-3 w-24 rounded bg-[#E8EDE6] mt-3" />
    </div>
  );
}
