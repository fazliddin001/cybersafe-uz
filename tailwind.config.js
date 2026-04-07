/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        success: 'hsl(var(--success))',
        warning: 'hsl(var(--warning))',
        danger: 'hsl(var(--danger))',
        // CyberSafe-UZ brand palette
        cyber: {
          black: '#030712',
          navy: '#07111F',
          dark: '#0A1628',
          blue: '#1FD6FF',
          cyan: '#00C2FF',
          green: '#00FF9D',
          'soft-green': '#00D97E',
          red: '#FF4D5E',
          yellow: '#FFC857',
          'text-primary': '#EAF6FF',
          'text-secondary': '#9BB5C9',
          'text-muted': '#6E8399',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Menlo', 'Monaco', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 2.5s ease-in-out infinite',
        'scan-vertical': 'scan-vertical 3s ease-in-out infinite',
        'pulse-threat': 'pulse-threat 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'radar': 'radar 3s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'counter': 'counter 1s ease-out forwards',
        'slide-up': 'slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.4s ease-out forwards',
        'ring-expand': 'ring-expand 2s ease-out infinite',
      },
      keyframes: {
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        scan: {
          '0%': { left: '-100%', opacity: '0' },
          '20%': { opacity: '1' },
          '80%': { opacity: '1' },
          '100%': { left: '100%', opacity: '0' },
        },
        'scan-vertical': {
          '0%': { top: '-100%', opacity: '0' },
          '20%': { opacity: '1' },
          '80%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        },
        'pulse-threat': {
          '0%, 100%': {
            opacity: '1',
            boxShadow: '0 0 0 0 rgba(255, 77, 94, 0.7)',
          },
          '50%': {
            opacity: '0.8',
            boxShadow: '0 0 0 12px rgba(255, 77, 94, 0)',
          },
        },
        'glow-pulse': {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(31, 214, 255, 0.3), 0 0 40px rgba(31, 214, 255, 0.1)',
          },
          '50%': {
            boxShadow: '0 0 30px rgba(31, 214, 255, 0.6), 0 0 60px rgba(31, 214, 255, 0.2)',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        radar: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'ring-expand': {
          '0%': { transform: 'scale(1)', opacity: '0.8' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
      },
      backgroundImage: {
        'cyber-grid': "linear-gradient(rgba(31, 214, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 214, 255, 0.05) 1px, transparent 1px)",
        'cyber-grid-dense': "linear-gradient(rgba(31, 214, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 214, 255, 0.08) 1px, transparent 1px)",
        'neon-gradient': 'linear-gradient(135deg, #1FD6FF 0%, #00FF9D 100%)',
        'danger-gradient': 'linear-gradient(135deg, #FF4D5E 0%, #FF8C00 100%)',
        'navy-gradient': 'linear-gradient(180deg, #030712 0%, #0A1628 50%, #07111F 100%)',
      },
      backgroundSize: {
        'cyber-grid': '40px 40px',
        'cyber-grid-dense': '20px 20px',
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(31, 214, 255, 0.4), 0 0 40px rgba(31, 214, 255, 0.2)',
        'neon-green': '0 0 20px rgba(0, 255, 157, 0.4), 0 0 40px rgba(0, 255, 157, 0.2)',
        'neon-red': '0 0 20px rgba(255, 77, 94, 0.4), 0 0 40px rgba(255, 77, 94, 0.2)',
        'neon-yellow': '0 0 20px rgba(255, 200, 87, 0.4), 0 0 40px rgba(255, 200, 87, 0.2)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'glass-lg': '0 16px 64px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      },
    },
  },
  plugins: [],
}