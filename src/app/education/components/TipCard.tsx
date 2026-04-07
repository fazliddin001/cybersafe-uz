'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';
import type { SecurityTip } from '@/types';

const CATEGORY_COLORS: Record<string, string> = {
  phone_safety: 'primary',
  bank_security: 'success',
  phishing_awareness: 'danger',
  password_security: 'secondary',
  social_engineering: 'warning',
  digital_hygiene: 'primary',
};

const DIFFICULTY_LABELS: Record<string, { label: string; color: string }> = {
  beginner: { label: 'Boshlang\'ich', color: 'success' },
  intermediate: { label: "O'rta", color: 'warning' },
  advanced: { label: 'Ilg\'or', color: 'danger' },
};

interface TipCardProps {
  tip: SecurityTip;
  onBookmark?: () => void;
}

export default function TipCard({ tip, onBookmark }: TipCardProps) {
  const color = CATEGORY_COLORS[tip.category] || 'primary';
  const difficulty = DIFFICULTY_LABELS[tip.difficulty];

  return (
    <div className="glass-card p-6 rounded-xl border border-border hover:border-primary/30 transition-all group flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className={`w-10 h-10 rounded-lg bg-${color}/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
          <Icon name={tip.icon as any} size={20} className={`text-${color}`} />
        </div>
        <button
          onClick={onBookmark}
          className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors flex-shrink-0"
          title={tip.isBookmarked ? "Saqlangan" : "Saqlash"}
        >
          <Icon
            name={tip.isBookmarked ? 'BookmarkSolidIcon' : 'BookmarkIcon'}
            size={18}
            className={tip.isBookmarked ? 'text-primary' : 'text-muted-foreground'}
          />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-2">
        <h3 className="font-semibold leading-snug">{tip.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-2">
          <span className={`text-xs px-2 py-0.5 rounded-full bg-${difficulty.color}/10 text-${difficulty.color} border border-${difficulty.color}/20`}>
            {difficulty.label}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Icon name="ClockIcon" size={14} />
          <span>{tip.readTime} daqiqa</span>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1">
        {tip.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-full bg-muted/50 text-muted-foreground"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
