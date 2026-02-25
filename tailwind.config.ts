import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ブランドカラー定義
      colors: {
        // プライマリ（コーラルピンク）
        primary: {
          DEFAULT: '#FF6B7A',
          light: '#FFB5BC',
          dark: '#E55A68',
        },
        // セカンダリ（ミントグリーン）
        secondary: {
          DEFAULT: '#7DD3C0',
          light: '#B8EAE0',
          dark: '#5DBBA7',
        },
        // アクセント（パステルブルー）
        accent: {
          blue: '#A8D5E5',
          'blue-light': '#D4EEF6',
        },
        // 背景色
        background: {
          beige: '#FFF9F5',
          cream: '#FFFBF7',
          'pink-light': '#FFF0F2',
          'mint-light': '#E8F8F5',
        },
        // テキストカラー
        text: {
          primary: '#333333',
          secondary: '#666666',
          muted: '#999999',
        },
        // shadcn/ui 用
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        foreground: 'hsl(var(--foreground))',
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      // グラデーション
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #FFE5E8 0%, #E5F4F8 50%, #FFF5E5 100%)',
        'gradient-cta': 'linear-gradient(135deg, #FF6B7A 0%, #FF8A95 100%)',
        'gradient-mint': 'linear-gradient(135deg, #7DD3C0 0%, #B8EAE0 100%)',
      },
      // フォントファミリー
      fontFamily: {
        sans: ['var(--font-noto-sans-jp)', 'Hiragino Kaku Gothic ProN', 'sans-serif'],
        serif: ['Georgia', 'serif'],
        handwriting: ['var(--font-caveat)', 'cursive'],
      },
      // ボーダー半径
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      // アニメーション
      keyframes: {
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        bounce: 'bounce 2s infinite',
        'pulse-soft': 'pulse-soft 2s infinite',
        float: 'float 3s ease-in-out infinite',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      // ボックスシャドウ
      boxShadow: {
        soft: '0 4px 20px rgba(0, 0, 0, 0.08)',
        'soft-lg': '0 8px 30px rgba(0, 0, 0, 0.12)',
        pink: '0 4px 20px rgba(255, 107, 122, 0.25)',
        mint: '0 4px 20px rgba(125, 211, 192, 0.25)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
