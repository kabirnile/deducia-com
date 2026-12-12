"use client";

import React from "react";

interface ProceduralCinemaCanvasProps {
  sceneIndex: number;
  paused?: boolean;
  className?: string;
}

export function ProceduralCinemaCanvas({
  sceneIndex,
  className = "",
}: ProceduralCinemaCanvasProps) {
  const posters = [
    "/media/cinema/poster-1.webp",
    "/media/cinema/poster-2.webp",
    "/media/cinema/poster-3.webp",
    "/media/cinema/poster-4.webp",
    "/media/cinema/poster-5.webp",
    "/media/cinema/poster-6.webp",
  ];

  const src = posters[sceneIndex % posters.length];

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#111318] ${className}`}>
      <img
        src={src}
        alt="Deducia product showcase frame"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
