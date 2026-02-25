import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-hero flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* 404 数字 */}
        <p className="font-handwriting text-8xl md:text-9xl text-primary/30 mb-4">
          404
        </p>

        {/* メッセージ */}
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
          ページが見つかりません
        </h1>
        <p className="text-text-secondary mb-8">
          お探しのページは移動または削除された可能性があります。
          <br />
          URLをご確認いただくか、トップページからお探しください。
        </p>

        {/* トップへ戻るボタン */}
        <Link href="/">
          <Button size="lg">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            トップページへ戻る
          </Button>
        </Link>

        {/* 装飾 */}
        <div className="mt-12 flex justify-center gap-4">
          <div className="w-3 h-3 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-3 h-3 rounded-full bg-secondary animate-bounce" style={{ animationDelay: '100ms' }} />
          <div className="w-3 h-3 rounded-full bg-accent-blue animate-bounce" style={{ animationDelay: '200ms' }} />
        </div>
      </div>
    </main>
  )
}
