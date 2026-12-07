"use client";

import { useEffect, useState } from "react";

export function useCountdown(seconds = 60) {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  return { left, reset: () => setLeft(seconds) };
}