"use client";

import { useState } from "react";

interface ShowMoreProps {
  previewCount: number;
  total: number;
  children: (visibleCount: number) => React.ReactNode;
}

export default function ShowMore({
  previewCount,
  total,
  children,
}: ShowMoreProps) {
  const [expanded, setExpanded] = useState(false);
  const canExpand = total > previewCount;
  const visibleCount = expanded || !canExpand ? total : previewCount;

  return (
    <div>
      {children(visibleCount)}
      {canExpand && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 text-sm text-amber-400 transition hover:text-amber-300"
        >
          {expanded
            ? "Show less"
            : `Show more (${total - previewCount} more)`}
        </button>
      )}
    </div>
  );
}
