"use client";

import { useEffect, useRef } from "react";

export function DemoVideoFrame({
  src,
  alt,
  label,
  labelClass = "bg-cyan/10 text-cyan-bright",
  borderClass = "border-black/8",
  className = "",
}: {
  src: string;
  alt: string;
  label?: string;
  labelClass?: string;
  borderClass?: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`screenshot-frame screenshot-showcase w-full overflow-hidden rounded-2xl border-2 bg-white sm:rounded-3xl ${borderClass} ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-black/5 bg-gradient-to-r from-[#f0f4f8] to-white px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex shrink-0 gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        {label && (
          <span className={`truncate rounded-full px-2 py-0.5 text-[10px] font-bold sm:px-2.5 sm:text-xs ${labelClass}`}>
            {label}
          </span>
        )}
      </div>
      <div className="aspect-video w-full bg-[#0b131e]">
        <video
          ref={videoRef}
          className="h-full w-full object-contain"
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={alt}
        />
      </div>
    </div>
  );
}
