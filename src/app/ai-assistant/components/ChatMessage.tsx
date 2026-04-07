import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  riskBadge?: { label: string; color: string };
}

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser ? 'bg-gradient-to-br from-primary to-secondary' : 'bg-primary/10'
      }`}>
        {isUser ? (
          <span className="text-sm font-semibold text-background">A</span>
        ) : (
          <Icon name="SparklesIcon" size={16} className="text-primary" />
        )}
      </div>

      {/* Message Content */}
      <div className={`flex-1 space-y-2 ${isUser ? 'flex flex-col items-end' : ''}`}>
        <div className={`glass-card p-4 rounded-lg border border-border max-w-2xl ${
          isUser ? 'bg-primary/5 border-primary/20' : ''
        }`}>
          {message.riskBadge && (
            <div className="mb-2">
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-${message.riskBadge.color}/10 text-${message.riskBadge.color} border border-${message.riskBadge.color}/30`}>
                <Icon name="ExclamationTriangleIcon" size={12} />
                {message.riskBadge.label}
              </span>
            </div>
          )}
          <p className="text-sm leading-relaxed whitespace-pre-line">
            {message.content}
          </p>
        </div>
        <span className="text-xs text-muted-foreground">
          {message.timestamp}
        </span>
      </div>
    </div>
  );
}