// SKELETON LOADER
import React from "react";

export default function ProductPageSkeleton() {
  return (
    <div className="container-narrow py-10 mt-16 animate-pulse">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left column (image): full width, aspect-ratio 1:1, rounded-2xl */}
        <div className="w-full aspect-square rounded-2xl bg-[#E8EDE6]" />

        {/* Right column */}
        <div className="space-y-4 pt-4">
          {/* Title: h-8 w-3/4, rounded */}
          <div className="h-8 w-3/4 rounded bg-[#E8EDE6]" />
          
          {/* Price: h-6 w-1/4, rounded, mt-2 */}
          <div className="h-6 w-1/4 rounded bg-[#E8EDE6] mt-2" />
          
          {/* Divider line: h-px w-full, mt-4 */}
          <div className="h-px w-full bg-[#E8EDE6] mt-4" />
          
          {/* Description lines (3): h-4 w-full, rounded, mt-3 etc. */}
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full rounded bg-[#E8EDE6] mt-3" />
            <div className="h-4 w-5/6 rounded bg-[#E8EDE6] mt-2" />
            <div className="h-4 w-4/6 rounded bg-[#E8EDE6] mt-2" />
          </div>

          {/* Button: h-12 w-full, rounded-xl, mt-6 */}
          <div className="h-12 w-full rounded-xl bg-[#E8EDE6] mt-6" />
        </div>
      </div>
    </div>
  );
}
