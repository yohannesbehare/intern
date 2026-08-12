import { TrendingUp, Quote } from "lucide-react";
import type { Testimonial } from "@/features/citizen-portal/data/testimonials";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function SuccessStoryCard({ story }: { story: Testimonial }) {
  return (
    <Card className="h-full transition-shadow duration-300 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="mb-4 flex items-center gap-3">
          <Avatar className="size-12">
            <AvatarImage src={story.photo} alt={`Portrait of ${story.name}`} />
            <AvatarFallback>{story.name.slice(0, 2)}</AvatarFallback>
          </Avatar>
          <div>
            <div className="text-sm font-semibold text-foreground">{story.name}</div>
            <div className="text-xs text-muted-foreground">{story.sector}</div>
          </div>
        </div>
        <Quote className="size-5 text-accent-foreground/40" />
        <p className="mt-2 text-sm leading-relaxed text-foreground">{story.quote}</p>
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-bold text-success">
          <TrendingUp className="size-3" />
          {story.stageFrom} → {story.stageTo}
        </div>
      </CardContent>
    </Card>
  );
}
