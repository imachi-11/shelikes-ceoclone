'use client'

import { AnimatedSection } from "@/components/common/AnimatedSection"
import { SectionTitle } from "@/components/common/SectionTitle"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

/**
 * FAQセクション
 * よくある質問をアコーディオン形式で表示
 */
export function FAQSection() {
  const faqs = [
    {
      question: '未経験でも本当に大丈夫ですか？',
      answer: 'はい、受講生の約90%が未経験からのスタートです。基礎から丁寧に学べるカリキュラムと、サポート体制が整っているので安心してください。',
    },
    {
      question: '仕事をしながらでも続けられますか？',
      answer: 'もちろんです。オンラインで24時間いつでも学習可能なので、通勤時間やスキマ時間を活用して学ぶ方が多いです。自分のペースで進められます。',
    },
    {
      question: '受講期間はどのくらいですか？',
      answer: '1ヶ月から12ヶ月まで、お好きな期間を選べます。多くの方は6ヶ月〜12ヶ月で基礎スキルを習得されています。',
    },
    {
      question: '途中で退会することはできますか？',
      answer: 'はい、いつでも退会可能です。最低契約期間などの縛りはありませんので、安心してスタートいただけます。',
    },
    {
      question: '給付金制度とは何ですか？',
      answer: '厚生労働省の「教育訓練給付制度」を活用すると、受講料の最大70%が支給されます。詳しくは無料体験でご説明します。',
    },
  ]

  return (
    <section className="py-16 bg-background-beige">
      <div className="container-narrow">
        <AnimatedSection>
          <SectionTitle
            title="よくあるご質問"
            subtitle="気になることはお気軽にお問い合わせください"
            underlineColor="secondary"
          />
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="bg-white rounded-2xl p-6 shadow-soft">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    <span className="flex items-start gap-3">
                      <span className="text-primary font-bold">Q.</span>
                      <span>{faq.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex items-start gap-3 pl-6">
                      <span className="text-secondary font-bold">A.</span>
                      <span>{faq.answer}</span>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AnimatedSection>

        {/* 問い合わせ誘導 */}
        <AnimatedSection delay={200}>
          <div className="text-center mt-8">
            <p className="text-text-secondary text-sm mb-3">
              その他ご不明点がございましたら
            </p>
            <a
              href="#"
              className="text-primary font-medium hover:underline inline-flex items-center gap-1"
            >
              お問い合わせはこちら
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
