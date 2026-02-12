import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

type BlogCardProps = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
};

export function BlogCard({ slug, title, description, date, readingTime }: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`}>
      <Card className="border-border/90 transition-all duration-200 hover:border-accent/40 hover:shadow-[0_0_20px_rgba(239,68,68,0.08)]">
        <CardHeader>
          <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-zinc-400">{description}</p>
          <p className="text-xs text-zinc-500">
            {formatDate(date)} • {readingTime}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
