'use client';
import React, { useEffect, useRef, useState } from 'react';

interface ThreatEvent {
  id: number;
  type: string;
  number: string;
  region: string;
  risk: 'yuqori' | 'o\'rta' | 'past';
  time: string;
  blocked: boolean;
}

const THREAT_TYPES = ['Bank firibgarligi', 'Phishing', 'Soxta qo\'ng\'iroq', 'SMS spam', 'OTP o\'g\'irlash'];
const REGIONS = ['Toshkent', 'Samarqand', 'Buxoro', 'Namangan', 'Andijon', 'Farg\'ona', 'Qashqadaryo'];
const NUMBERS = ['+998 90 ***-**-12', '+998 93 ***-**-47', '+998 97 ***-**-83', '+998 91 ***-**-29', '+998 99 ***-**-61'];

function generateThreat(id: number): ThreatEvent {
  const risks: ThreatEvent['risk'][] = ['yuqori', "o'rta", 'past'];
  return {
    id,
    type: THREAT_TYPES[Math.floor(Math.random() * THREAT_TYPES.length)],
    number: NUMBERS[Math.floor(Math.random() * NUMBERS.length)],
    region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
    risk: risks[Math.floor(Math.random() * risks.length)],
    time: 'Hozir',
    blocked: Math.random() > 0.3,
  };
}

const riskColor = (risk: ThreatEvent['risk']) => {
  if (risk === 'yuqori') return '#FF4D5E';
  if (risk === "o'rta") return '#FFC857';
  return '#00FF9D';
};

export default function ThreatVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [threats, setThreats] = useState<ThreatEvent[]>([]);
  const [counter, setCounter] = useState({ blocked: 1247832, detected: 1893421 });
  const [mounted, setMounted] = useState(false);
  const idRef = useRef(100);

  useEffect(() => {
    setMounted(true);
    setThreats(Array.from({ length: 6 }, (_, i) => generateThreat(i)));
  }, []);

  const formatNumber = (n: number) => {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  // Canvas network animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes: { x: number; y: number; vx: number; vy: number; r: number; color: string }[] = [];
    const colors = ['#1FD6FF', '#00FF9D', '#FF4D5E', '#FFC857'];
    for (let i = 0; i < 30; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });
      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(31,214,255,${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      // Draw nodes
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color + '99';
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  // Live threat feed
  useEffect(() => {
    const interval = setInterval(() => {
      idRef.current += 1;
      const newThreat = generateThreat(idRef.current);
      setThreats((prev) => [newThreat, ...prev.slice(0, 5)]);
      setCounter((prev) => ({
        blocked: prev.blocked + Math.floor(Math.random() * 3),
        detected: prev.detected + Math.floor(Math.random() * 5),
      }));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="threat-viz" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0A0A14 0%, #07111F 100%)' }}>
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(31,214,255,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider" style={{ background: 'rgba(255,77,94,0.08)', border: '1px solid rgba(255,77,94,0.25)', color: '#FF4D5E' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#FF4D5E' }} />
            Jonli Tahdid Monitoringi
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: '#EAF6FF' }}>
            Real vaqtda tahdidlar
            <br />
            <span className="gradient-text-cyber">aniqlanyapti va bloklanmoqda</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#9BB5C9' }}>
            Quyidagi ma'lumotlar demo simulyatsiya hisoblanadi. Haqiqiy integratsiya uchun mobil ilova va backend kerak.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Network Canvas */}
          <div className="lg:col-span-3 relative rounded-2xl overflow-hidden" style={{ background: 'rgba(7,17,31,0.9)', border: '1px solid rgba(31,214,255,0.12)', minHeight: 340 }}>
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
            <div className="relative p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#00FF9D' }}>Jonli Tarmoq Xaritasi</span>
                <span className="ml-auto text-xs" style={{ color: '#6E8399' }}>Demo simulyatsiya</span>
              </div>

              {/* Live counters */}
              <div className="grid grid-cols-2 gap-4 mt-48">
                <div className="rounded-xl p-4" style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,77,94,0.2)' }}>
                  <div className="text-2xl font-bold font-mono" style={{ color: '#FF4D5E' }}>
                    {formatNumber(counter.blocked)}
                  </div>
                  <div className="text-xs mt-1" style={{ color: '#6E8399' }}>Bloklangan raqamlar</div>
                </div>
                <div className="rounded-xl p-4" style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(31,214,255,0.2)' }}>
                  <div className="text-2xl font-bold font-mono" style={{ color: '#1FD6FF' }}>
                    {formatNumber(counter.detected)}
                  </div>
                  <div className="text-xs mt-1" style={{ color: '#6E8399' }}>Aniqlangan tahdidlar</div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Feed */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden" style={{ background: 'rgba(7,17,31,0.9)', border: '1px solid rgba(31,214,255,0.12)' }}>
            <div className="p-4 border-b" style={{ borderColor: 'rgba(31,214,255,0.1)' }}>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#FF4D5E' }} />
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#EAF6FF' }}>Jonli Tahdid Lenti</span>
              </div>
            </div>
            <div className="divide-y" style={{ divideColor: 'rgba(31,214,255,0.06)' }}>
              {threats.map((threat, i) => (
                <div
                  key={threat.id}
                  className="p-4 transition-all duration-500"
                  style={{
                    opacity: i === 0 ? 1 : 1 - i * 0.12,
                    background: i === 0 ? 'rgba(31,214,255,0.03)' : 'transparent',
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: riskColor(threat.risk) }} />
                        <span className="text-xs font-semibold truncate" style={{ color: '#EAF6FF' }}>{threat.type}</span>
                      </div>
                      <div className="text-xs font-mono mb-1" style={{ color: '#6E8399' }}>{threat.number}</div>
                      <div className="text-xs" style={{ color: '#6E8399' }}>{threat.region}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: `rgba(${threat.blocked ? '0,255,157' : '255,77,94'}, 0.1)`, color: threat.blocked ? '#00FF9D' : '#FF4D5E', border: `1px solid ${threat.blocked ? '#00FF9D' : '#FF4D5E'}30` }}>
                        {threat.blocked ? 'Bloklandi' : 'Tekshirilmoqda'}
                      </span>
                      <span className="text-xs" style={{ color: '#6E8399' }}>{threat.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
