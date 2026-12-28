"use client";

import { useEffect } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function OnePageEngine({
  locale,
  t
}: {
  locale: string;
  t: Record<string, any>;
}) {
  useEffect(() => {
    let alive = true;
    import("./engine").then((m) => {
      if (alive) m.start({ [locale]: t }, locale);
    });
    return () => {
      alive = false;
    };
  }, [locale, t]);

  return null;
}
