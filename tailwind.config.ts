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
      // ブランドカラー定義（ウォームトーン）
      colors: {
        // プライマリ（コーラルピンク/テラコッタ）
        primary: {
          DEFAULT: '#E8836B',
          light: '#F2B5A7',
          dark: '#C46B55',
        },
        // セカンダリ（テラコッタ）
        secondary: {
          DEFAULT: '#C67B5C',
          light: '#DABA9E',
          dark: '#A66548',
        },
        // ウォームカラー
        warm: {
          beige: '#F5E6DE',
          ivory: '#FFFDF5',
          greige: '#EDE8E4',
          cream: '#FFF8F2',
        },
        // 背景色
        background: {
          DEFAULT: '#FFFDF5',
          beige: '#FFF5EE',
          cream: '#FFFDF5',
          greige: '#F0EDED',
          'pink-light': '#FFF0EC',
          'blue-grey': '#E8EDF0',
        },
        // テキストカラー（ダークブラウン系）
        text: {
          primary: '#3D2F2A',
          secondary: '#6B5B54',
          muted: '#9A8E88',
        },
        // ゴールド（実績セクション用）
        gold: {
          DEFAULT: '#D4A853',
          light: '#F0DCA0',
          dark: '#B8922E',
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
        'gradient-hero': 'linear-gradient(135deg, #FFFDF5 0%, #F5E6DE 50%, #FFF0EC 100%)',
        'gradient-cta': 'linear-gradient(135deg, #E8836B 0%, #C67B5C 100%)',
        'gradient-gold': 'linear-gradient(135deg, #D4A853 0%, #F0DCA0 50%, #D4A853 100%)',
        'gradient-warm': 'linear-gradient(135deg, #FFF5EE 0%, #F5E6DE 100%)',
      },
      // フォントファミリー
      fontFamily: {
        sans: ['var(--font-noto-sans-jp)', 'Hiragino Kaku Gothic ProN', 'sans-serif'],
        serif: ['var(--font-noto-serif-jp)', 'Georgia', 'serif'],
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
        soft: '0 4px 20px rgba(61, 47, 42, 0.06)',
        'soft-lg': '0 8px 30px rgba(61, 47, 42, 0.10)',
        coral: '0 4px 20px rgba(232, 131, 107, 0.25)',
        warm: '0 4px 20px rgba(198, 123, 92, 0.20)',
        gold: '0 4px 20px rgba(212, 168, 83, 0.25)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
