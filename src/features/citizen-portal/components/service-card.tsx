import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { CitizenService } from "@/features/citizen-portal/data/services";
import { Card, CardContent } from "@/components/ui/card";

interface ServiceCardProps {
  service: CitizenService;
  detailed?: boolean;
}

export function ServiceCard({ service, detailed = false }: ServiceCardProps) {
  return (
    <Link to={service.href} className="group block h-full">
      <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30">
        <CardContent className="p-6">
          <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <service.icon className="size-5" />
          </div>
          <h3 className="font-semibold text-foreground">{service.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {detailed ? service.longDescription : service.description}
          </p>
          <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
            Learn more
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
