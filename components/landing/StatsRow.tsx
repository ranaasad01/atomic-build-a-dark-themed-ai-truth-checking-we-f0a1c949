import { MOCK_STATS } from "@/lib/mock-data";
import { Target, CheckCircle, Clock } from "lucide-react";

const icons = {
  target: Target,
  check: CheckCircle,
  clock: Clock,
};

export function StatsRow() {
  return (
    <section className="py-16 border-y border-border/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {MOCK_STATS.map((stat) => {
            const Icon = icons[stat.icon as keyof typeof icons];
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div className="text-4xl font-bold text-text-primary mb-1 gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-text-secondary">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
