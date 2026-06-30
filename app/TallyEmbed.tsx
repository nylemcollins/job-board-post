"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Tally?: {
      loadEmbeds: () => void;
    };
  }
}

export default function TallyEmbed() {
  useEffect(() => {
    const src = "https://tally.so/widgets/embed.js";
    if (document.querySelector(`script[src="${src}"]`)) {
      window.Tally?.loadEmbeds();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => window.Tally?.loadEmbeds();
    document.body.appendChild(script);
  }, []);

  return (
    <iframe
      data-tally-src="https://tally.so/embed/jaEOv4?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
      width="100%"
      height="500"
      frameBorder={0}
      title="Post a job listing"
      className="w-full"
    />
  );
}
