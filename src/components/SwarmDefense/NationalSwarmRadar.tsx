'use client';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useSwarmStore } from '@/store/useSwarmStore';

interface Node {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  threatId?: string;
  isActive: boolean;
}

interface Pulse {
  id: string;
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  opacity: number;
}

const UZBEK_CITIES = ['Toshkent', 'Samarqand', 'Buxoro', 'Namangan', 'Andijon', 'Farg\'ona', 'Nukus', 'Qarshi', 'Termiz'];

export default function NationalSwarmRadar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const pulsesRef = useRef<Pulse[]>([]);
  const animFrameRef = useRef<number>(0);
  const { globalThreats, protectedCitizens, activeNodes, broadcastThreat } = useSwarmStore();
  const [lastThreatCount, setLastThreatCount] = useState(globalThreats.length);

  const initNodes = useCallback((width: number, height: number) => {
    const nodes: Node[] = [];
    for (let i = 0; i < 42; i++) {
      nodes.push({
        id: `node-${i}`,
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        isActive: Math.random() > 0.3,
      });
    }
    nodesRef.current = nodes;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initNodes(canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Background grid
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.04)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Radar sweep
      const now = Date.now();
      const sweepAngle = ((now % 4000) / 4000) * Math.PI * 2;
      const cx = W / 2, cy = H / 2;
      const grad = ctx.createConicalGradient
        ? null
        : null;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweepAngle);
      const sweepGrad = ctx.createLinearGradient(0, 0, Math.max(W, H) * 0.6, 0);
      sweepGrad.addColorStop(0, 'rgba(0,255,180,0.18)');
      sweepGrad.addColorStop(1, 'rgba(0,255,180,0)');
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, Math.max(W, H) * 0.6, -0.3, 0.3);
      ctx.closePath();
      ctx.fillStyle = sweepGrad;
      ctx.fill();
      ctx.restore();

      // Radar rings
      [0.2, 0.4, 0.6].forEach((r) => {
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(W, H) * r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0,255,255,0.07)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Update and draw nodes
      nodesRef.current.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > W) node.vx *= -1;
        if (node.y < 0 || node.y > H) node.vy *= -1;
        node.x = Math.max(0, Math.min(W, node.x));
        node.y = Math.max(0, Math.min(H, node.y));
      });

      // Draw edges between nearby nodes
      for (let i = 0; i < nodesRef.current.length; i++) {
        for (let j = i + 1; j < nodesRef.current.length; j++) {
          const a = nodesRef.current[i];
          const b = nodesRef.current[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,200,255,${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodesRef.current.forEach((node) => {
        const pulse = Math.sin(now * 0.003 + node.x) * 0.5 + 0.5;
        const r = node.isActive ? 3.5 + pulse : 2;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = node.isActive ? `rgba(0,255,200,${0.6 + pulse * 0.4})` : 'rgba(0,150,200,0.4)';
        ctx.fill();
        if (node.isActive) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, r + 3, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(0,255,200,${0.15 + pulse * 0.1})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // Draw pulses
      pulsesRef.current = pulsesRef.current.filter((p) => p.opacity > 0.01);
      pulsesRef.current.forEach((pulse) => {
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
        ctx.strokeStyle = pulse.color.replace('1)', `${pulse.opacity})`);
        ctx.lineWidth = 2;
        ctx.stroke();
        pulse.radius += 2.5;
        pulse.opacity *= 0.94;
      });

      animFrameRef.current = requestAnimationFrame(draw);
    };

    animFrameRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [initNodes]);

  // React to new threats
  useEffect(() => {
    if (globalThreats.length > lastThreatCount) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const W = canvas.width;
      const H = canvas.height;
      let x = Math.random() * W;
      let y = Math.random() * H;

      // Red threat pulse
      pulsesRef.current.push({ id: `p-${Date.now()}-1`, x, y, radius: 4, maxRadius: 80, color: 'rgba(255,50,80,1)', opacity: 1 });
      pulsesRef.current.push({ id: `p-${Date.now()}-2`, x, y, radius: 4, maxRadius: 60, color: 'rgba(255,50,80,1)', opacity: 0.7 });

      // After 1.5s, green neutralized pulse
      setTimeout(() => {
        pulsesRef.current.push({ id: `p-${Date.now()}-3`, x, y, radius: 4, maxRadius: 100, color: 'rgba(0,255,150,1)', opacity: 1 });
        pulsesRef.current.push({ id: `p-${Date.now()}-4`, x, y, radius: 4, maxRadius: 80, color: 'rgba(0,255,150,1)', opacity: 0.6 });
      }, 1500);
    }
    setLastThreatCount(globalThreats.length);
  }, [globalThreats.length, lastThreatCount]);

  const handleSimulate = () => {
    const city = UZBEK_CITIES[Math.floor(Math.random() * UZBEK_CITIES.length)];
    const num = `+998 ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 900 + 100)} ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)}`;
    broadcastThreat(num, city);
  };

  return (
    <div
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #020b14 0%, #030d1a 50%, #020a12 100%)',
        border: '1px solid rgba(0,255,200,0.18)',
        boxShadow: '0 0 40px rgba(0,255,200,0.06), 0 0 80px rgba(0,100,255,0.04), inset 0 1px 0 rgba(0,255,200,0.08)',
      }}
    >
      {/* Header */}
      <div className="relative z-10 px-6 pt-5 pb-3">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" style={{ boxShadow: '0 0 8px #00ff88' }} />
              <span className="text-xs font-mono tracking-widest uppercase" style={{ color: '#00ffc8', letterSpacing: '0.15em' }}>
                LIVE · NATIONAL DEFENSE GRID
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight" style={{ color: '#e8f4ff', textShadow: '0 0 20px rgba(0,200,255,0.3)' }}>
              Milliy Jamoviy Immunitet Tarmog&apos;i
            </h2>
            <p className="text-xs mt-1 leading-relaxed" style={{ color: '#4a8fa8', maxWidth: '480px' }}>
              Toshkentda bloklangan firibgar hozirgina Samarqanddagi 42,000 foydalanuvchi uchun avtomatik bloklandi.
            </p>
          </div>
          <button
            onClick={handleSimulate}
            className="flex-shrink-0 px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-200 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, rgba(255,40,70,0.15), rgba(255,40,70,0.08))',
              border: '1px solid rgba(255,40,70,0.4)',
              color: '#ff6080',
              boxShadow: '0 0 12px rgba(255,40,70,0.15)',
            }}
          >
            ⚡ Tahdid Simulyatsiya
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative" style={{ height: '280px' }}>
        <canvas ref={canvasRef} className="w-full h-full" style={{ display: 'block' }} />
        {/* Center label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-3xl font-black font-mono" style={{ color: '#00ffc8', textShadow: '0 0 30px rgba(0,255,200,0.5)' }}>
              {activeNodes.toLocaleString()}
            </div>
            <div className="text-xs mt-1 tracking-widest uppercase" style={{ color: 'rgba(0,200,180,0.6)' }}>Faol Tugunlar</div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className="grid grid-cols-3 divide-x"
        style={{ borderTop: '1px solid rgba(0,255,200,0.08)', divideColor: 'rgba(0,255,200,0.08)' }}
      >
        {[
          { label: 'Himoyalangan', value: protectedCitizens.toLocaleString(), color: '#00ffc8', icon: '🛡️' },
          { label: 'Bloklangan Tahdidlar', value: globalThreats.filter((t) => t.neutralized).length.toString(), color: '#ff6080', icon: '🚫' },
          { label: 'Tarmoq Holati', value: 'FAOL', color: '#00ff88', icon: '✅' },
        ].map((stat, i) => (
          <div key={i} className="px-4 py-3 text-center" style={{ borderColor: 'rgba(0,255,200,0.08)' }}>
            <div className="text-lg mb-0.5">{stat.icon}</div>
            <div className="text-sm font-bold font-mono" style={{ color: stat.color }}>{stat.value}</div>
            <div className="text-xs mt-0.5" style={{ color: '#3a6070' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent threats ticker */}
      {globalThreats.length > 0 && (
        <div
          className="px-5 py-3 flex items-center gap-3 overflow-hidden"
          style={{ borderTop: '1px solid rgba(0,255,200,0.06)', background: 'rgba(0,0,0,0.2)' }}
        >
          <span className="text-xs font-mono flex-shrink-0" style={{ color: '#3a6070' }}>SO&apos;NGGI:</span>
          <div className="flex items-center gap-2 overflow-hidden">
            <span
              className="text-xs font-mono truncate"
              style={{ color: globalThreats[0].neutralized ? '#00ff88' : '#ff4060' }}
            >
              {globalThreats[0].neutralized ? '✓' : '⚠'} {globalThreats[0].phoneNumber} · {globalThreats[0].location}
            </span>
            <span className="text-xs flex-shrink-0" style={{ color: '#2a4a5a' }}>
              {new Date(globalThreats[0].timestamp).toLocaleTimeString('uz-UZ')}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
