'use client'

import { AnimatedSection } from '@/components/common/AnimatedSection'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Badge } from '@/components/ui/badge'

export function SNSLessonsSection() {
  const curriculum = [
    { title: 'SNSアルゴリズム理解', icon: '🧠' },
    { title: '伸ばすロジック・理論', icon: '📊' },
    { title: '動画編集基礎〜応用', icon: '🎬' },
    { title: '投稿の企画設計', icon: '📝' },
    { title: '案件対応時の注意点', icon: '📋' },
    { title: '守るべきルール（コンプライアンス）', icon: '🛡️' },
    { title: 'AIの活用法', icon: '🤖' },
    { title: '投稿ジャンル設計', icon: '🎯' },
    { title: '投稿頻度戦略', icon: '📅' },
  ]

  return (
    <section id="lessons" className="py-16 bg-white scroll-mt-8">
      <div className="px-4">
        <AnimatedSection>
          <div className="text-center mb-2">
            <Badge variant="gradient" className="mb-4">提供価値 ①</Badge>
          </div>
          <SectionTitle
            title="3ヶ月間の徹底SNSレッスン"
            subtitle="最短距離で伸びるための&ldquo;体系化されたカリキュラム&rdquo;"
            underlineColor="primary"
          />
        </AnimatedSection>

        {/* カフェメニュー風カリキュラム一覧 */}
        <AnimatedSection delay={150}>
          <div className="bg-background-beige rounded-2xl p-6 shadow-soft mb-6 border border-warm-beige">
            <h3 className="text-base font-bold text-text-primary mb-1 text-center font-serif">
              Curriculum Menu
            </h3>
            <p className="text-xs text-text-muted text-center mb-4 font-handwriting text-lg">— カリキュラム内容 —</p>
            <div className="grid grid-cols-1 gap-2">
              {curriculum.map((item, index) => (
                <div key={index} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-soft hover:shadow-soft-lg transition-all duration-200">
                  <span className="flex-shrink-0 text-xl">{item.icon}</span>
                  <span className="flex-shrink-0 w-6 h-6 bg-gradient-cta rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="text-sm text-text-primary">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* トグルスイッチ風マネジメント形式 */}
        <AnimatedSection delay={300}>
          <div className="card-warm">
            <h3 className="text-base font-bold text-text-primary mb-3 text-center font-serif">
              マネジメント形式
            </h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-1 bg-primary-light/20 rounded-xl p-3 text-center border-2 border-primary-light">
                <p className="text-2xl mb-1">💻</p>
                <p className="text-xs font-bold text-text-primary">オンライン</p>
              </div>
              <div className="flex-shrink-0 w-12 h-6 bg-warm-greige rounded-full relative">
                <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-primary rounded-full shadow-sm" />
                <span className="absolute inset-0 flex items-center justify-center text-[9px] text-text-muted font-bold">or</span>
              </div>
              <div className="flex-1 bg-secondary-light/30 rounded-xl p-3 text-center border-2 border-secondary-light">
                <p className="text-2xl mb-1">🤝</p>
                <p className="text-xs font-bold text-text-primary">対面</p>
              </div>
            </div>
            <p className="text-center text-sm font-bold text-primary">
              → とにかく&ldquo;量&rdquo;と&ldquo;質&rdquo;を提供
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
