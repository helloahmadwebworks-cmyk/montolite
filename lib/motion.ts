"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

export const ARCHITECTURAL_EASE: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];

export function AnimatedNumber({ value }: { value: number }) {
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    prevRef.current = value;

    if (prefersReduced || start === value) {
      return;
    }

    const controls = animate(start, value, {
      duration: 0.45,
      ease: ARCHITECTURAL_EASE,
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
      onComplete: () => {
        setDisplayValue(value);
      },
    });

    return () => controls.stop();
  }, [value, prefersReduced]);

  const shown = prefersReduced ? value : displayValue;
  return React.createElement(React.Fragment, null, shown.toLocaleString());
}
