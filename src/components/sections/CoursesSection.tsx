'use client'

import Image from 'next/image'
import { AnimatedSection } from "@/components/common/AnimatedSection"
import { SectionTitle } from "@/components/common/SectionTitle"
import { Badge } from "@/components/ui/badge"

/**
 * コース紹介セクション
 * 学べるコースの一覧を表示
 */
export function CoursesSection() {
  const popularCourses = [
    {
      name: 'Webデザイン',
      description: 'デザインの基礎からPhotoshop、Figmaまで',
      image: '/asset_5.png',
      popular: true,
    },
    {
      name: 'Webマーケティング',
      description: 'SNS運用、広告運用、SEOを習得',
      image: '/asset_6.png',
      popular: true,
    },
    {
      name: 'Webライティング',
      description: '記事執筆からSEOライティングまで',
      image: '/asset_7.png',
      popular: false,
    },
    {
      name: '動画編集',
      description: 'Premiere Proで本格的な動画制作',
      image: '/asset_8.png',
      popular: false,
    },
  ]

  const allCategories = [
    'Webデザイン', 'マーケティング', 'ライティング', '動画編集',
    'プログラミング', 'ビジネス', 'データ分析', 'ブランディング',
    'コンテンツ制作', 'SNS運用', '広告運用', 'UI/UX',
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container-narrow">
        <AnimatedSection>
          <SectionTitle
            title="全45以上のコースが学び放題"
            subtitle="あなたの「なりたい」を叶えるスキルがきっと見つかる"
          />
        </AnimatedSection>

        {/* 人気コース */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {popularCourses.map((course, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="group cursor-pointer">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-2 shadow-soft">
                  <Image
                    src={course.image}
                    alt={course.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {course.popular && (
                    <div className="absolute top-2 left-2">
                      <Badge variant="gradient" className="text-xs">人気</Badge>
                    </div>
                  )}
                  {/* オーバーレイ */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <p className="text-white text-xs">{course.description}</p>
                  </div>
                </div>
                <h4 className="text-sm font-bold text-text-primary text-center">
                  {course.name}
                </h4>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* 全カテゴリータグ */}
        <AnimatedSection delay={400}>
          <div className="bg-background-beige rounded-2xl p-6">
            <p className="text-sm text-text-secondary text-center mb-4">
              その他にも多数のコースをご用意
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {allCategories.map((category, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="text-xs"
                >
                  {category}
                </Badge>
              ))}
            </div>
            <p className="text-center mt-4">
              <span className="text-primary font-bold text-lg">...and more!</span>
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
