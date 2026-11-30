"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AreaEmbed, MapChip } from "./ServiceAreaMapParts";

// The map library and the Maps script are only fetched once the section is about to scroll into view.
const GoogleAreaMap = dynamic(() => import("./GoogleAreaMap").then((m) => m.GoogleAreaMap), { ssr: false });

declare global {
  interface Window {
    /** Called by the Maps JavaScript API when the key is rejected (referrer, billing, revoked). */
    gm_authFailure?: () => void;
  }
}

type ServiceAreaMapProps = { apiKey: string; mapId: string };

/** Interactive map island; falls back to the keyless embed if Google rejects the key or the script fails to load. */
export function ServiceAreaMap({ apiKey, mapId }: ServiceAreaMapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const previous = window.gm_authFailure;
    window.gm_authFailure = () => setFailed(true);
    return () => {
      window.gm_authFailure = previous;
    };
  }, []);

  // On phones the embed's own "Open in Maps" button then stands in for the chip.
  if (failed) {
    return (
      <>
        <MapChip placement="embed" />
        <AreaEmbed />
      </>
    );
  }

  return (
    <>
      <MapChip placement="design" />
      <div ref={ref} className="absolute inset-0">
        {near && <GoogleAreaMap apiKey={apiKey} mapId={mapId} onError={() => setFailed(true)} />}
      </div>
    </>
  );
}
