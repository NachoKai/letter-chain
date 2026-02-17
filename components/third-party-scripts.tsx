"use client";

import { useEffect } from "react";

export function ThirdPartyScripts() {
  useEffect(() => {
    import("@/lib/analytics").then((mod) => mod.init());
  }, []);

  return null;
}
