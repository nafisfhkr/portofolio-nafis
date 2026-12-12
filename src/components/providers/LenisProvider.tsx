"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

export default function LenisProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ReactLenis
      root
      options={{
        anchors: true,
        smoothWheel: true,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
