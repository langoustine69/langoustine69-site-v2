"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CurlCopyButton({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <Button variant="outline" onClick={onCopy}>
      {copied ? "Copied" : "Copy cURL"}
    </Button>
  );
}
