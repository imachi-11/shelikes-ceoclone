import { HeroSection } from '@/components/sections/HeroSection'
import { PainPointsSection } from '@/components/sections/PainPointsSection'
import { SNSLessonsSection } from '@/components/sections/SNSLessonsSection'
import { ManagerSupportSection } from '@/components/sections/ManagerSupportSection'
import { InstructorsSection } from '@/components/sections/InstructorsSection'
import { DealAcquisitionSection } from '@/components/sections/DealAcquisitionSection'
import { CommunitySection } from '@/components/sections/CommunitySection'
import { OtherValuesSection } from '@/components/sections/OtherValuesSection'
import { AchievementsSection } from '@/components/sections/AchievementsSection'
import { ClosingSection } from '@/components/sections/ClosingSection'
import { Footer } from '@/components/layout/Footer'
import { FloatingBanner } from '@/components/common/FloatingBanner'
import { Sidebar } from '@/components/layout/Sidebar'

export default function Home() {
  return (
    <>
      {/* 左右の固定サイドパネル（デスクトップのみ） */}
      <Sidebar />

      {/* メインコンテンツ（中央400px） */}
      <main className="relative z-10 min-h-screen w-full max-w-[400px] mx-auto">
        {/* ① ファーストビュー */}
        <HeroSection />

        {/* ② 共感パート */}
        <PainPointsSection />

        {/* ③ 提供価値①：3ヶ月間の徹底SNSレッスン */}
        <SNSLessonsSection />

        {/* ④ 提供価値②：マネージャーの伴走支援 */}
        <ManagerSupportSection />

        {/* ⑤ 提供価値③：トップ講師陣 */}
        <InstructorsSection />

        {/* ⑥ 提供価値④：案件獲得まで設計 */}
        <DealAcquisitionSection />

        {/* ⑦ 提供価値⑤：コミュニティ会 */}
        <CommunitySection />

        {/* その他の提供価値 */}
        <OtherValuesSection />

        {/* ⑧ 実績パート */}
        <AchievementsSection />

        {/* ⑨ クロージング */}
        <ClosingSection />

        {/* フッター */}
        <Footer />

        {/* フローティングバナー */}
        <FloatingBanner />
      </main>
    </>
  )
}
