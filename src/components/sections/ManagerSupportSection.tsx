'use client'

import { AnimatedSection } from '@/components/common/AnimatedSection'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Badge } from '@/components/ui/badge'

export function ManagerSupportSection() {
  const meetingItems = [
    '次回企画提案',
    '投稿フィードバック（カット割り／フォント／構成）',
    '改善点の具体指摘',
    'ベンチマーク模倣の徹底指導',
  ]

  const chatMessages = [
    { sender: 'user', text: '投稿の構成について相談したいです！' },
    { sender: 'manager', text: 'いつでもどうぞ！今回の投稿を送ってください 😊' },
    { sender: 'user', text: '動画送りました！フォント選びも迷ってて...' },
    { sender: 'manager', text: 'フォントはゴシック系がこのジャンルには合いますね。具体的に3つ候補を送りますね！' },
  ]

  return (
    <section id="manager" className="py-16 bg-background-beige scroll-mt-8">
      <div className="px-4">
        <AnimatedSection>
          <div className="text-center mb-2">
            <Badge variant="terracotta" className="mb-4">提供価値 ②</Badge>
          </div>
          <SectionTitle
            title="マネージャーの伴走支援"
            underlineColor="secondary"
          />
        </AnimatedSection>

        {/* 月1回の戦略ミーティング（カレンダーアイコン付き） */}
        <AnimatedSection delay={100}>
          <div className="card-base mb-4">
            <h3 className="text-base font-bold text-text-primary mb-3 flex items-center gap-2 font-serif">
              <span className="flex-shrink-0 w-8 h-8 bg-primary-light/30 rounded-lg flex items-center justify-center text-lg">📅</span>
              月1回の戦略ミーティング
            </h3>
            <ul className="space-y-2">
              {meetingItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                  <span className="text-primary mt-0.5">●</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-text-muted mt-3">
              ※クリエイターさんの成長フェーズにあわせてベンチマークは変動
            </p>
          </div>
        </AnimatedSection>

        {/* LINE風チャットモックアップ */}
        <AnimatedSection delay={200}>
          <div className="card-base mb-4">
            <h3 className="text-base font-bold text-text-primary mb-3 flex items-center gap-2 font-serif">
              <span className="flex-shrink-0 w-8 h-8 bg-[#06C755]/20 rounded-lg flex items-center justify-center text-lg">💬</span>
              日々のチャットサポート
            </h3>
            {/* LINE風トーク */}
            <div className="bg-[#8CAAB9]/10 rounded-2xl p-4 space-y-3">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'manager' && (
                    <div className="flex-shrink-0 w-7 h-7 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mr-2 mt-1">M</div>
                  )}
                  <div className={`max-w-[75%] rounded-2xl px-3 py-2 text-xs ${
                    msg.sender === 'user'
                      ? 'bg-[#06C755] text-white rounded-br-sm'
                      : 'bg-white text-text-primary rounded-bl-sm shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-text-muted mt-3 text-center">※ LINEで随時相談可能・投稿動画丸ごとFB</p>
          </div>
        </AnimatedSection>

        {/* 評価シート制度（パステルグラフ風） */}
        <AnimatedSection delay={300}>
          <div className="card-base mb-4">
            <h3 className="text-base font-bold text-text-primary mb-3 flex items-center gap-2 font-serif">
              <span className="flex-shrink-0 w-8 h-8 bg-secondary-light/30 rounded-lg flex items-center justify-center text-lg">📊</span>
              評価シート制度
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-primary-light/20 rounded-xl p-3 text-center">
                <div className="w-full bg-primary-light/30 rounded-full h-16 flex items-end justify-center mb-2 overflow-hidden">
                  <div className="w-full bg-primary/60 rounded-t-lg h-[70%]" />
                </div>
                <p className="text-xs font-bold text-primary">数値化された</p>
                <p className="text-xs text-text-secondary">成長評価</p>
              </div>
              <div className="bg-secondary-light/20 rounded-xl p-3 text-center">
                <div className="w-full bg-secondary-light/30 rounded-full h-16 flex items-end justify-center mb-2 overflow-hidden">
                  <div className="w-full bg-secondary/50 rounded-t-lg h-[55%]" />
                </div>
                <p className="text-xs font-bold text-secondary">他クリエイター</p>
                <p className="text-xs text-text-secondary">との比較</p>
              </div>
              <div className="bg-warm-beige/50 rounded-xl p-3 text-center">
                <div className="w-full bg-warm-beige/60 rounded-full h-16 flex items-end justify-center mb-2 overflow-hidden">
                  <div className="w-full bg-primary-light/80 rounded-t-lg h-[85%]" />
                </div>
                <p className="text-xs font-bold text-primary-dark">強み／弱みの</p>
                <p className="text-xs text-text-secondary">明確化</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* 年間ロードマップ */}
        <AnimatedSection delay={400}>
          <div className="card-warm">
            <h3 className="text-base font-bold text-text-primary mb-2 flex items-center gap-2 font-serif">
              <span className="text-xl">🗺️</span>
              年間ロードマップ提供
            </h3>
            <p className="text-sm text-text-secondary">
              所属時に年間計画表を配布。
              <span className="font-bold text-text-primary">やるべきことが明確化</span>されます。
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
