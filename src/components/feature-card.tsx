import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({ icon: Icon, title, description, className }: FeatureCardProps) {
  return (
    <div className={cn("rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-sm", className)}>
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-heading text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
