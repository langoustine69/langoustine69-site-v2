import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import agentsData from "@/data/agents.json";
import type { Agent } from "@/lib/types";

const agents = agentsData as Agent[];
import { CurlCopyButton } from "@/components/curl-copy-button";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return agents.map((agent) => ({ slug: agent.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const agent = agents.find((item) => item.slug === slug);
  if (!agent) return {};

  return {
    title: agent.name,
    description: agent.description,
    openGraph: {
      images: [{ url: `/og?title=${encodeURIComponent(agent.name)}` }]
    }
  };
}

export default async function AgentDetailPage({ params }: Props) {
  const { slug } = await params;
  const agent = agents.find((item) => item.slug === slug);
  if (!agent) notFound();

  const firstEndpoint = agent.endpoints[0];
  const curl = `curl -X ${firstEndpoint.method} ${agent.baseUrl}${firstEndpoint.path} \\\n  -H \"Content-Type: application/json\" \\\n  -d '{"query": "x402"}'`;

  return (
    <section className="space-y-6">
      <Card className="bg-black/35">
        <CardHeader className="border-b border-border/70 pb-4 text-sm text-zinc-400">
          langoustine69@portfolio:~/agents$ ./{agent.slug} --help
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl text-zinc-100">{agent.name}</h1>
            <StatusBadge status={agent.status as "live" | "offline"} />
          </div>
          <p className="text-sm text-zinc-300">{agent.description}</p>

          <Tabs defaultValue="endpoints" className="w-full">
            <TabsList>
              <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
              <TabsTrigger value="try">Try it</TabsTrigger>
            </TabsList>

            <TabsContent value="endpoints" className="pt-4">
              <ScrollArea className="max-h-[280px] rounded-md border border-border">
                <div className="space-y-0 p-4 text-sm">
                  {agent.endpoints.map((endpoint, index) => (
                    <div key={`${endpoint.method}-${endpoint.path}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                        <p className="text-zinc-100">
                          <span className="mr-2 text-accent">{endpoint.method}</span>
                          {endpoint.path}
                        </p>
                        <p className="text-zinc-400">{endpoint.price}</p>
                      </div>
                      <p className="pb-3 text-zinc-400">{endpoint.description}</p>
                      {index < agent.endpoints.length - 1 ? <Separator /> : null}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="try" className="space-y-4 pt-4">
              <pre className="overflow-x-auto rounded-md border border-border bg-black p-4 text-xs text-zinc-200">{curl}</pre>
              <div className="flex flex-wrap gap-2">
                <CurlCopyButton command={curl} />
                <Button asChild variant="ghost">
                  <a href={agent.xgate} target="_blank" rel="noreferrer">
                    View on xgate
                  </a>
                </Button>
                <Button asChild variant="ghost">
                  <a href={agent.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Try-it Modal</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{agent.name} cURL</DialogTitle>
                    </DialogHeader>
                    <pre className="overflow-x-auto rounded-md border border-border bg-black p-4 text-xs text-zinc-200">{curl}</pre>
                  </DialogContent>
                </Dialog>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Link className="text-sm text-accent hover:underline" href="/agents">
        ← Back to agents
      </Link>
    </section>
  );
}
