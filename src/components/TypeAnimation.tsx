"use client";

import { useEffect, useState } from "react";

interface TypeAnimationProps {
  texts: string[];
  className?: string;
  speed?: number;
  deleteSpeed?: number;
  pauseTime?: number;
}

export default function TypeAnimation({
  texts,
  className = "",
  speed = 80,
  deleteSpeed = 40,
  pauseTime = 2000,
}: TypeAnimationProps) {
  const [display, setDisplay] = useState("");
  const [i, setI] = useState(0);
  const [charI, setCharI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[i];
    if (!current) return;

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charI < current.length) {
          setDisplay(current.slice(0, charI + 1));
          setCharI(charI + 1);
        } else {
          setTimeout(() => setDeleting(true), pauseTime);
        }
      } else {
        if (charI > 0) {
          setDisplay(current.slice(0, charI - 1));
          setCharI(charI - 1);
        } else {
          setDeleting(false);
          setI((i + 1) % texts.length);
        }
      }
    }, deleting ? deleteSpeed : speed);

    return () => clearTimeout(timeout);
  }, [charI, deleting, i, texts, speed, deleteSpeed, pauseTime]);

  return (
    <span className={className}>
      {display}
      <span className="animate-pulse ml-0.5 text-primary">|</span>
    </span>
  );
}
