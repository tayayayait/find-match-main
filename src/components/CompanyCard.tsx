import { ChevronRight } from "lucide-react";
import { KeywordChipGroup } from "@/components/KeywordChip";
import { cn } from "@/lib/utils";

interface CompanyCardProps {
  id: string;
  name: string;
  industry: string;
  location: string;
  logoUrl?: string;
  keywords: string[];
  onClick?: () => void;
  className?: string;
}

export function CompanyCard({
  name,
  industry,
  location,
  logoUrl,
  keywords,
  onClick,
  className,
}: CompanyCardProps) {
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
      {/* Logo */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
        {logoUrl ? (
          <img src={logoUrl} alt={name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-lg font-bold text-muted-foreground">
            {name.charAt(0)}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-base text-foreground truncate">{name}</h3>
        <p className="text-sm text-muted-foreground truncate">
          {industry} · {location}
        </p>
        <div className="mt-2">
          <KeywordChipGroup keywords={keywords} maxVisible={2} />
        </div>
      </div>

      {/* Arrow */}
      <ChevronRight className="flex-shrink-0 w-5 h-5 text-muted-foreground" />
    </button>
  );
}