import { ChevronRight } from "lucide-react";
import { KeywordChipGroup } from "@/components/KeywordChip";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StudentCardProps {
  id: string;
  name: string;
  university: string;
  major: string;
  profileUrl?: string;
  keywords: string[];
  matchCount?: number;
  onClick?: () => void;
  className?: string;
}

export function StudentCard({
  name,
  university,
  major,
  profileUrl,
  keywords,
  matchCount,
  onClick,
  className,
}: StudentCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full bg-card border border-border rounded-lg p-4 text-left",
        "flex items-center gap-4",
        "transition-all hover:border-primary/30 hover:shadow-sm active:bg-muted/50",
        "min-h-touch cursor-pointer",
        className
      )}
    >
      {/* Profile Image */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
        {profileUrl ? (
          <img src={profileUrl} alt={name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-lg font-bold text-muted-foreground">
            {name.charAt(0)}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-base text-foreground truncate">{name}</h3>
          {matchCount !== undefined && matchCount > 0 && (
            <Badge variant="match" className="text-xs">
              {matchCount}개 일치
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground truncate">
          {university} · {major}
        </p>
        <div className="mt-2">
          <KeywordChipGroup keywords={keywords} maxVisible={3} />
        </div>
      </div>

      {/* Arrow */}
      <ChevronRight className="flex-shrink-0 w-5 h-5 text-muted-foreground" />
    </button>
  );
}