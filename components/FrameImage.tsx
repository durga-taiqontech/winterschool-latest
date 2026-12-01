"use client";

import Image from "next/image";
import { useState } from "react";

type FrameImageProps = {
  src: string;
  alt: string;
  /** extra classes on the filling layer (rounded corners etc.) */
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** object-position, e.g. "center 30%" */
  position?: string;
};

/**
 * Image layer that fills its (positioned) parent.
 * Falls back to an elegant engraved lotus motif if the file is missing,
 * so layouts never break.
 */
export function FrameImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  position = "center",
}: FrameImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`frame-image ${className}`}>
      {failed ? (
        <div className="frame-fallback" aria-hidden="true">
          <svg viewBox="0 0 120 120" fill="none" width="130" height="130">
            <path
              d="M60 14c9 10 9 30 0 40-9-10-9-30 0-40z
                 M38 26c16 3 26 22 20 46-15-5-24-27-20-46z
                 M82 26c-16 3-26 22-20 46 15-5 24-27 20-46z
                 M18 52c10-13 27-19 44-16-4 15-27 22-44 16z
                 M102 52c-10-13-27-19-44-16 4 15 27 22 44 16z"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path d="M10 86h100" stroke="currentColor" strokeWidth="0.8" />
            <path
              d="M24 86c4 10 18 16 36 16s32-6 36-16"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectFit: "cover", objectPosition: position }}
        />
      )}
    </div>
  );
}
