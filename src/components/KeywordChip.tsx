import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface KeywordChipProps {
  keyword: string;
  selected?: boolean;
  selectable?: boolean;
  removable?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  className?: string;
}

export function KeywordChip({
  keyword,
  selected = false,
  selectable = false,
  removable = false,
  onClick,
  onRemove,
  className,
}: KeywordChipProps) {
  const isInteractive = selectable || onClick;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!isInteractive}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-xs font-medium transition-colors",
        "min-h-[32px]",
        selected
          ? "bg-chip-selected text-chip-selected-text"
          : "bg-chip text-chip-text",
        isInteractive && !selected && "hover:bg-chip/80 active:bg-chip/70 cursor-pointer",
        isInteractive && selected && "hover:bg-chip-selected/90 cursor-pointer",
        !isInteractive && "cursor-default",
        className
      )}
    >
      <span>{keyword}</span>
      {removable && (
        <X
          className="h-3 w-3 cursor-pointer hover:opacity-70"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
        />
      )}
    </button>
  );
}

interface KeywordChipGroupProps {
  keywords: string[];
  selectedKeywords?: string[];
  selectable?: boolean;
  maxVisible?: number;
  onSelect?: (keyword: string) => void;
  className?: string;
}

export function KeywordChipGroup({
  keywords,
  selectedKeywords = [],
  selectable = false,
  maxVisible,
  onSelect,
  className,
}: KeywordChipGroupProps) {
  const visibleKeywords = maxVisible ? keywords.slice(0, maxVisible) : keywords;
  const hiddenCount = maxVisible ? Math.max(0, keywords.length - maxVisible) : 0;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {visibleKeywords.map((keyword) => (
        <KeywordChip
          key={keyword}
          keyword={keyword}
          selected={selectedKeywords.includes(keyword)}
          selectable={selectable}
          onClick={selectable ? () => onSelect?.(keyword) : undefined}
        />
      ))}
      {hiddenCount > 0 && (
        <span className="inline-flex items-center px-2 py-1 text-xs text-muted-foreground">
          +{hiddenCount}
        </span>
      )}
    </div>
  );
}