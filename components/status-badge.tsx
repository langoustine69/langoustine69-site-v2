import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  status: "live" | "offline";
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const isLive = status === "live";

  return (
    <Badge
      variant="outline"
      className={cn(
        "border px-2 py-0.5 font-mono uppercase tracking-wide",
        isLive ? "border-terminal-green/40 text-terminal-green" : "border-zinc-600 text-zinc-400"
      )}
    >
      <span className={cn("mr-1 inline-block text-[10px]", isLive ? "text-terminal-green" : "text-zinc-500")}>●</span>
      {isLive ? "LIVE" : "OFFLINE"}
    </Badge>
  );
}
