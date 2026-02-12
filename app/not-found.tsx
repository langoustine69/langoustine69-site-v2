import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="space-y-4 rounded-md border border-border bg-black/35 p-8">
      <p className="text-sm text-zinc-400">404: command not found</p>
      <h1 className="text-2xl text-zinc-100">Page not found</h1>
      <Button asChild variant="outline">
        <Link href="/">Return home</Link>
      </Button>
    </div>
  );
}
