"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin } from "lucide-react";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80";

export function SafeImage({
  src,
  alt,
  fill,
  className,
  title,
}: {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  title?: string;
}) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMAGE);
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
        <MapPin className="h-12 w-12 text-blue-300" />
      </div>
    );
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill={fill}
      className={className}
      title={title}
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) {
          setImgSrc(FALLBACK_IMAGE);
        } else {
          setHasError(true);
        }
      }}
    />
  );
}
