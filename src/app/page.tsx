import { HeroSection } from "@/components/sections/HeroSection"
import { CampaignBanner } from "@/components/sections/CampaignBanner"
import { PainPointsSection } from "@/components/sections/PainPointsSection"
import { FeaturesSection } from "@/components/sections/FeaturesSection"
import { AchievementsSection } from "@/components/sections/AchievementsSection"
import { CoursesSection } from "@/components/sections/CoursesSection"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { PricingSection } from "@/components/sections/PricingSection"
import { CTASection } from "@/components/sections/CTASection"
import { FAQSection } from "@/components/sections/FAQSection"
import { Footer } from "@/components/layout/Footer"
import { FloatingBanner } from "@/components/common/FloatingBanner"
import { JsonLd, organizationJsonLd, courseJsonLd, faqJsonLd } from "@/components/common/JsonLd"

export default function Home() {
  return (
    <>
      {/* 構造化データ */}
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={courseJsonLd} />
      <JsonLd data={faqJsonLd} />

      <main className="min-h-screen">
        {/* ヒーローセクション */}
        <HeroSection />

        {/* キャンペーンバナー */}
        <CampaignBanner />

        {/* 悩み共感セクション */}
        <PainPointsSection />

        {/* 特徴・メリットセクション */}
        <FeaturesSection />

        {/* 実績セクション */}
        <AchievementsSection />

        {/* コース紹介セクション */}
        <CoursesSection />

        {/* 受講生の声セクション */}
        <TestimonialsSection />

        {/* 料金セクション */}
        <PricingSection />

        {/* CTAセクション */}
        <CTASection />

        {/* FAQセクション */}
        <FAQSection />

        {/* フッター */}
        <Footer />

        {/* フローティングバナー */}
        <FloatingBanner />
      </main>
    </>
  )
}
