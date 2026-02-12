"use client";

import { useEffect, useMemo, useState } from "react";

type TypingEffectProps = {
  lines: string[];
  speed?: number;
  pauseMs?: number;
};

export function TypingEffect({ lines, speed = 22, pauseMs = 900 }: TypingEffectProps) {
  const text = useMemo(() => lines.join("\n"), [lines]);
  const [value, setValue] = useState("");

  useEffect(() => {
    let index = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const type = () => {
      setValue(text.slice(0, index));
      if (index <= text.length) {
        index += 1;
        timeoutId = setTimeout(type, speed);
      } else {
        timeoutId = setTimeout(() => {
          index = 0;
          setValue("");
          type();
        }, pauseMs);
      }
    };

    type();

    return () => clearTimeout(timeoutId);
  }, [text, speed, pauseMs]);

  return (
    <pre className="whitespace-pre-wrap text-sm leading-7 text-zinc-200">
      {value}
      <span className="ml-1 inline-block h-4 w-2 translate-y-1 bg-accent align-middle animate-blink" />
    </pre>
  );
}
