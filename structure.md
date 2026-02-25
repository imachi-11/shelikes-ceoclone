# shelikes-ceoclone プロジェクト構成図

```
shelikes-ceoclone/
├── public/                          # 静的アセット
│   ├── asset_1.png                  # Gemini生成画像
│   ├── asset_2.png
│   ├── asset_3.png
│   ├── asset_4.png
│   ├── asset_5.png
│   ├── asset_6.png
│   ├── asset_7.png
│   ├── asset_8.png
│   ├── asset_9.png
│   ├── asset_10.png
│   └── fonts/                       # カスタムフォント（必要に応じて）
│
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── layout.tsx               # ルートレイアウト
│   │   ├── page.tsx                 # メインLP ページ
│   │   ├── globals.css              # グローバルスタイル
│   │   └── fonts.ts                 # フォント設定
│   │
│   ├── components/                  # UIコンポーネント
│   │   ├── ui/                      # shadcn/ui コンポーネント
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── accordion.tsx
│   │   │   └── badge.tsx
│   │   │
│   │   ├── sections/                # LPセクション
│   │   │   ├── HeroSection.tsx      # ヒーローセクション
│   │   │   ├── CampaignBanner.tsx   # キャンペーンバナー
│   │   │   ├── PainPointsSection.tsx # 悩み共感セクション
│   │   │   ├── FeaturesSection.tsx  # 特徴・メリットセクション
│   │   │   ├── AchievementsSection.tsx # 実績・No.1バッジ
│   │   │   ├── CoursesSection.tsx   # コース紹介セクション
│   │   │   ├── TestimonialsSection.tsx # 受講生の声
│   │   │   ├── PricingSection.tsx   # 料金セクション
│   │   │   ├── CTASection.tsx       # CTA セクション
│   │   │   └── FAQSection.tsx       # よくある質問
│   │   │
│   │   ├── common/                  # 共通コンポーネント
│   │   │   ├── FloatingBanner.tsx   # 追従バナー
│   │   │   ├── SectionTitle.tsx     # セクションタイトル
│   │   │   ├── CTAButton.tsx        # CTAボタン
│   │   │   └── DecorativeIllustration.tsx # 装飾イラスト
│   │   │
│   │   └── layout/                  # レイアウト系
│   │       ├── Header.tsx           # ヘッダー（必要な場合）
│   │       └── Footer.tsx           # フッター
│   │
│   ├── lib/                         # ユーティリティ
│   │   ├── utils.ts                 # 汎用ユーティリティ関数
│   │   └── colors.ts                # テーマカラー定義
│   │
│   └── hooks/                       # カスタムフック
│       ├── useScrollAnimation.ts    # スクロールアニメーション
│       └── useIntersectionObserver.ts # 要素表示検知
│
├── prisma/                          # Prisma ORM
│   └── schema.prisma                # データベーススキーマ
│
├── tailwind.config.ts               # Tailwind CSS 設定
├── components.json                  # shadcn/ui 設定
├── next.config.js                   # Next.js 設定
├── package.json                     # 依存関係
├── tsconfig.json                    # TypeScript 設定
├── structure.md                     # このファイル
└── claude.md                        # デザイン要件定義書
```

## ディレクトリ説明

### `/src/components/sections/`
LPの各セクションを独立したコンポーネントとして管理。スクロール順に配置。

### `/src/components/common/`
複数のセクションで再利用される共通コンポーネント。

### `/src/lib/colors.ts`
ブランドカラーを一元管理し、Tailwind設定と連携。

### `/src/hooks/`
スクロールアニメーションや要素検知のためのカスタムフック。
