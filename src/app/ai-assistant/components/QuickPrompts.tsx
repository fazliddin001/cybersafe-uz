'use client';
import React from 'react';

interface QuickPromptsProps {
  onPromptClick?: (prompt: string) => void;
}

const prompts = [
  { text: 'Bu raqam xavflimi?', icon: '❓', color: '#FFC857' },
  { text: 'Qanday himoyalanaman?', icon: '🛡', color: '#00FF9D' },
  { text: 'Oxirgi tahdidlar', icon: '⚠', color: '#FF4D5E' },
  { text: 'Scam turlari', icon: '📋', color: '#1FD6FF' },
];

export default function QuickPrompts({ onPromptClick }: QuickPromptsProps) {
  return (
    <div
      className="rounded-xl p-5"
      style={{
        background: 'rgba(10, 22, 40, 0.7)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(31, 214, 255, 0.1)',
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-base">💡</span>
        <h3 className="text-sm font-semibold" style={{ color: '#EAF6FF' }}>Tez Savollar</h3>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {prompts.map((prompt, index) => (
          <button
            key={`prompt-${index}`}
            onClick={() => onPromptClick?.(prompt.text)}
            className="flex items-center gap-2.5 p-3.5 rounded-xl text-left transition-all duration-200 border"
            style={{
              background: `rgba(${prompt.color === '#1FD6FF' ? '31,214,255' : prompt.color === '#00FF9D' ? '0,255,157' : prompt.color === '#FFC857' ? '255,200,87' : '255,77,94'}, 0.06)`,
              borderColor: `rgba(${prompt.color === '#1FD6FF' ? '31,214,255' : prompt.color === '#00FF9D' ? '0,255,157' : prompt.color === '#FFC857' ? '255,200,87' : '255,77,94'}, 0.15)`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.borderColor = `rgba(${prompt.color === '#1FD6FF' ? '31,214,255' : prompt.color === '#00FF9D' ? '0,255,157' : prompt.color === '#FFC857' ? '255,200,87' : '255,77,94'}, 0.4)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = `rgba(${prompt.color === '#1FD6FF' ? '31,214,255' : prompt.color === '#00FF9D' ? '0,255,157' : prompt.color === '#FFC857' ? '255,200,87' : '255,77,94'}, 0.15)`;
            }}
          >
            <span className="text-lg flex-shrink-0">{prompt.icon}</span>
            <span className="text-xs font-medium" style={{ color: '#9BB5C9' }}>{prompt.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}