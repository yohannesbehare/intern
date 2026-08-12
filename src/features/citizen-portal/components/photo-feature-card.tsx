import { useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface PhotoFeatureCardProps {
  image: string;
  alt: string;
  title: string;
  description: string;
  className?: string;
}

export function PhotoFeatureCard({ image, alt, title, description, className }: PhotoFeatureCardProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Card className={cn("overflow-hidden py-0 transition-shadow duration-300 hover:shadow-lg", className)}>
      <div className="relative h-56 bg-muted">
        {!loaded && <div className="absolute inset-0 animate-pulse bg-muted" />}
        <img
          src={image}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={cn("h-full w-full object-cover transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0")}
        />
      </div>
      <CardContent className="p-6 pt-0">
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
