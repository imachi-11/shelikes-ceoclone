/**
 * ブランドカラー定義
 * Tailwind設定と同期して使用
 */

export const colors = {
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
    blueLight: '#D4EEF6',
  },

  // 背景色
  background: {
    beige: '#FFF9F5',
    cream: '#FFFBF7',
    pinkLight: '#FFF0F2',
    mintLight: '#E8F8F5',
  },

  // テキストカラー
  text: {
    primary: '#333333',
    secondary: '#666666',
    muted: '#999999',
    white: '#FFFFFF',
  },

  // グラデーション
  gradients: {
    hero: 'linear-gradient(135deg, #FFE5E8 0%, #E5F4F8 50%, #FFF5E5 100%)',
    cta: 'linear-gradient(135deg, #FF6B7A 0%, #FF8A95 100%)',
    mint: 'linear-gradient(135deg, #7DD3C0 0%, #B8EAE0 100%)',
  },
} as const

export type ColorKey = keyof typeof colors
