'use client';
import React from'react';
import Icon from '@/components/ui/AppIcon';

interface ThreatEvent {
  id: string;
  raqam: string;
  vaqt: string;
  xavfDarajasi: 'Yuqori' | 'O\'rtacha' | 'Past';
  scamTuri: string;
  holat: 'Bloklangan' | 'Aniqlangan' | 'Hisobot qilingan';
}

const mockEvents: ThreatEvent[] = [
  {
    id: 'threat-001',
    raqam: '+998 90 123 45 67',
    vaqt: '10 daqiqa oldin',
    xavfDarajasi: 'Yuqori',
    scamTuri: 'Soxta bank xodimi',
    holat: 'Bloklangan',
  },
  {
    id: 'threat-002',
    raqam: '+998 91 234 56 78',
    vaqt: '1 soat oldin',
    xavfDarajasi: 'O\'rtacha',
    scamTuri: 'Phishing urinishi',
    holat: 'Aniqlangan',
  },
  {
    id: 'threat-003',
    raqam: '+998 93 345 67 89',
    vaqt: '2 soat oldin',
    xavfDarajasi: 'Yuqori',
    scamTuri: 'Sovg\'a firibgarligi',
    holat: 'Bloklangan',
  },
  {
    id: 'threat-004',
    raqam: '+998 94 456 78 90',
    vaqt: '3 soat oldin',
    xavfDarajasi: 'O\'rtacha',
    scamTuri: 'Kredit taklifi',
    holat: 'Hisobot qilingan',
  },
  {
    id: 'threat-005',
    raqam: '+998 95 567 89 01',
    vaqt: '4 soat oldin',
    xavfDarajasi: 'Past',
    scamTuri: 'Noma\'lum raqam',
    holat: 'Aniqlangan',
  },
  {
    id: 'threat-006',
    raqam: '+998 97 678 90 12',
    vaqt: '5 soat oldin',
    xavfDarajasi: 'Yuqori',
    scamTuri: 'Soxta bank xodimi',
    holat: 'Bloklangan',
  },
  {
    id: 'threat-007',
    raqam: '+998 98 789 01 23',
    vaqt: '6 soat oldin',
    xavfDarajasi: 'O\'rtacha',
    scamTuri: 'Phishing SMS',
    holat: 'Hisobot qilingan',
  },
  {
    id: 'threat-008',
    raqam: '+998 99 890 12 34',
    vaqt: '7 soat oldin',
    xavfDarajasi: 'Yuqori',
    scamTuri: 'Sovg\'a firibgarligi',
    holat: 'Bloklangan',
  },
  {
    id: 'threat-009',
    raqam: '+998 90 901 23 45',
    vaqt: '8 soat oldin',
    xavfDarajasi: 'Past',
    scamTuri: 'Noma\'lum raqam',
    holat: 'Aniqlangan',
  },
  {
    id: 'threat-010',
    raqam: '+998 91 012 34 56',
    vaqt: '9 soat oldin',
    xavfDarajasi: 'Yuqori',
    scamTuri: 'Soxta bank xodimi',
    holat: 'Bloklangan',
  },
];

export default function ThreatTimelineList() {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Yuqori': return 'danger';
      case 'O\'rtacha': return 'warning';
      case 'Past': return 'success';
      default: return 'muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Bloklangan': return 'ShieldCheckIcon';
      case 'Aniqlangan': return 'ExclamationTriangleIcon';
      case 'Hisobot qilingan': return 'FlagIcon';
      default: return 'InformationCircleIcon';
    }
  };

  return (
    <div className="glass-card p-6 rounded-xl border border-border space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Tahdid Tarixi</h3>
        <span className="text-sm text-muted-foreground">Oxirgi 10 tahdid</span>
      </div>

      <div className="space-y-3">
        {mockEvents.map((event, index) => (
          <div 
            key={event.id}
            className="flex items-center gap-4 p-4 rounded-lg glass-card border border-border hover:border-primary/30 transition-all"
          >
            {/* Icon */}
            <div className={`w-10 h-10 rounded-lg bg-${getRiskColor(event.xavfDarajasi)}/10 flex items-center justify-center flex-shrink-0 border border-${getRiskColor(event.xavfDarajasi)}/30`}>
              <Icon 
                name={getStatusIcon(event.holat) as any} 
                size={20} 
                className={`text-${getRiskColor(event.xavfDarajasi)}`}
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-sm font-medium truncate">{event.raqam}</span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-${getRiskColor(event.xavfDarajasi)}/10 text-${getRiskColor(event.xavfDarajasi)} border border-${getRiskColor(event.xavfDarajasi)}/30 flex-shrink-0`}>
                  {event.xavfDarajasi}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{event.scamTuri}</span>
                <span>•</span>
                <span>{event.holat}</span>
                <span>•</span>
                <span>{event.vaqt}</span>
              </div>
            </div>

            {/* Action */}
            <button className="p-2 rounded-lg hover:bg-muted/50 transition-colors flex-shrink-0">
              <Icon name="InformationCircleIcon" size={18} className="text-muted-foreground hover:text-foreground" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}