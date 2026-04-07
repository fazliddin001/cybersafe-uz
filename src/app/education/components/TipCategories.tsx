'use client';
import React, { useState } from 'react';

interface Category {
  id: string;
  label: string;
  icon: string;
  count: number;
  color: string;
}

const categories: Category[] = [
  { id: 'all', label: 'Barchasi', icon: '📋', count: 12, color: '#1FD6FF' },
  { id: 'phone_safety', label: 'Telefon xavfsizligi', icon: '📱', count: 3, color: '#00FF9D' },
  { id: 'bank_security', label: 'Bank xavfsizligi', icon: '🏦', count: 3, color: '#FFC857' },
  { id: 'phishing_awareness', label: 'Phishing', icon: '🎣', count: 2, color: '#FF4D5E' },
  { id: 'password_security', label: 'Parol xavfsizligi', icon: '🔐', count: 2, color: '#1FD6FF' },
  { id: 'social_engineering', label: 'Ijtimoiy muhandislik', icon: '🧠', count: 1, color: '#FFC857' },
  { id: 'digital_hygiene', label: 'Raqamli gigiyena', icon: '💻', count: 1, color: '#00FF9D' },
];

interface TipCategoriesProps {
  onCategoryChange?: (category: string) => void;
}

export default function TipCategories({ onCategoryChange }: TipCategoriesProps) {
  const [active, setActive] = useState('all');

  const handleSelect = (id: string) => {
    setActive(id);
    onCategoryChange?.(id);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => handleSelect(cat.id)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 border"
            style={{
              background: isActive ? `rgba(${cat.color === '#1FD6FF' ? '31,214,255' : cat.color === '#00FF9D' ? '0,255,157' : cat.color === '#FFC857' ? '255,200,87' : '255,77,94'}, 0.12)` : 'rgba(10, 22, 40, 0.5)',
              borderColor: isActive ? `${cat.color}50` : 'rgba(31, 214, 255, 0.1)',
              color: isActive ? cat.color : '#6E8399',
            }}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
            <span
              className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
              style={{
                background: isActive ? `${cat.color}20` : 'rgba(31, 214, 255, 0.06)',
                color: isActive ? cat.color : '#6E8399',
              }}
            >
              {cat.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
