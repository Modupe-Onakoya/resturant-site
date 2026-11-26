"use client"; // needs useState to show a fallback if the image fails to load

import { useState } from "react";

export default function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-[#24453b] text-[#f2f5f0] ${className}`} role="img" aria-label={alt}>
        <svg viewBox="0 0 200 150" className="h-28 w-40" aria-hidden="true">
          <circle cx="100" cy="75" r="54" fill="none" stroke="#E8A91D" />
          <path d="M100 35c25 30-18 35 0 65-35-5-30-35 0-65Z" fill="#E8A91D" />
        </svg>
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}
