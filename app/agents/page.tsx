import type { Metadata } from "next";
import agentsData from "@/data/agents.json";
import { AgentCard } from "@/components/agent-card";
import type { Agent } from "@/lib/types";

const agents = agentsData as Agent[];

export const metadata: Metadata = {
  title: "Agents",
  description: "Live x402 agent endpoints with pricing and docs.",
  openGraph: {
    images: [{ url: "/og?title=Agents" }]
  }
};

export default function AgentsPage() {
  return (
    <section className="space-y-6">
      <p className="text-sm text-zinc-400">langoustine69@portfolio:~/agents$ ls -la</p>
      <div className="grid gap-4 md:grid-cols-2">
        {agents.map((agent) => (
          <AgentCard key={agent.slug} agent={agent} />
        ))}
      </div>
    </section>
  );
}
