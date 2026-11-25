"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

function subscribe(callback) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

let cachedDimensions = { width: 0, height: 0 };

function getSnapshot() {
  if (
    cachedDimensions.width !== window.innerWidth ||
    cachedDimensions.height !== window.innerHeight
  ) {
    cachedDimensions = {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  }
  return cachedDimensions;
}

const serverSnapshot = { width: 0, height: 0 };

function getServerSnapshot() {
  return serverSnapshot;
}

export default function ConfettiEffect() {
  const { width, height } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (width === 0 || height === 0) return null;

  return (
    <Confetti
      width={width}
      height={height}
      recycle={false}
      numberOfPieces={350}
      gravity={0.15}
    />
  );
}
