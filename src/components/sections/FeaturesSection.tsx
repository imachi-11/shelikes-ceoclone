'use client'

import Image from 'next/image'
import { AnimatedSection } from "@/components/common/AnimatedSection"
import { SectionTitle } from "@/components/common/SectionTitle"
import { Badge } from "@/components/ui/badge"

/**
 * 特徴・メリットセクション
 * SHElikesの3つの特徴を紹介
 */
export function FeaturesSection() {
  const features = [
    {
      number: '01',
      title: '45以上の職種スキルが学び放題',
      description: 'Webデザイン、マーケティング、ライティング、動画編集など、今注目のスキルを好きなだけ学べます。',
      image: '/asset_2.png',
      badge: '人気No.1',
    },
    {
      number: '02',
      title: '挫折しない仕組み',
      description: '月1回のコーチングで目標設定をサポート。一人で学ぶのが苦手な方も、仲間と一緒に成長できます。',
      image: '/asset_3.png',
      badge: '継続率90%',
    },
    {
      number: '03',
      title: '実践的なお仕事サポート',
      description: '学んだスキルを活かせるお仕事獲得のサポートも充実。副業や転職に直結するスキルが身につきます。',
      image: '/asset_4.png',
      badge: '転職成功多数',
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container-narrow">
        <AnimatedSection>
          <SectionTitle
            title="SHElikesが選ばれる3つの理由"
            subtitle="未経験からでも安心して学べる環境をご用意しています"
            underlineColor="secondary"
          />
        </AnimatedSection>

        <div className="space-y-12">
          {features.map((feature, index) => (
            <AnimatedSection key={index} delay={index * 150}>
              <div className="relative">
                {/* 番号 */}
                <div className="absolute -top-4 -left-2 z-10">
                  <span className="font-handwriting text-5xl text-primary/20">
                    {feature.number}
                  </span>
                </div>

                {/* カード */}
                <div className="card-base relative overflow-hidden hover:shadow-soft-lg">
                  {/* バッジ */}
                  {feature.badge && (
                    <div className="absolute top-4 right-4">
                      <Badge variant="gradient">{feature.badge}</Badge>
                    </div>
                  )}

                  {/* 画像 */}
                  <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  {/* テキスト */}
                  <h3 className="text-xl font-bold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
