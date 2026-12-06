import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { AnalysisSummaryDto } from '@/lib/api';

interface HistoryCardProps {
  item: AnalysisSummaryDto;
}

export function HistoryCard({ item }: HistoryCardProps) {
  const formattedDate = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(item.createdAt));

  return (
    <Link
      to={`/history/${item.id}`}
      className="group block bg-card border border-foreground/10 rounded-xl p-6 hover-lift transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="font-mono text-xs text-muted-foreground">{formattedDate}</span>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="font-mono text-xs rounded-full">
            {item.textCount} texts
          </Badge>
          <span className="font-mono text-xs text-muted-foreground">
            {item.wordCount} words
          </span>
        </div>
      </div>

      <div className="flex items-end justify-between gap-6">
        <p className="font-display text-2xl leading-snug text-foreground line-clamp-2">
          {item.analysis}
        </p>
        <ArrowUpRight className="w-5 h-5 shrink-0 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>
    </Link>
  );
}
