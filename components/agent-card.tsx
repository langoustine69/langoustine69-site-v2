import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Agent } from "@/lib/types";

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Card className="group border-border/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_0_24px_rgba(239,68,68,0.08)]">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-base">
          <span className="flex items-center gap-2">
            <span>{agent.emoji}</span>
            <span>{agent.slug}</span>
          </span>
          <StatusBadge status={agent.status} />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm text-zinc-300">{agent.description}</p>
        <p className="text-sm text-accent">{agent.pricing}</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button asChild variant="outline" size="sm">
          <Link href={`/agents/${agent.slug}`}>Docs</Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <a href={agent.xgate} target="_blank" rel="noreferrer">
            Try <ExternalLink className="ml-1 h-3.5 w-3.5" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
