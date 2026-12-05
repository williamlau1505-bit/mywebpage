import { useState } from 'react';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { container, glassCard, sectionShell } from '../ui/kit.jsx';
import { PlusIcon } from '../ui/icons.jsx';

const FAQS = [
  {
    q: '一個產品開發專案大約需要多久？',
    a: '依複雜度而異：消費性配件約 3–5 個月，含電子整合的智慧產品約 6–9 個月。專案啟動前我們會提供明確的里程碑時程表，並每週同步進度。',
  },
  {
    q: '可以只承接部分階段（例如只有外觀設計）嗎？',
    a: '可以。方案以階段為單位，您可以從概念驗證切入，也可以在既有設計基礎上，單獨委託工業設計、結構開發或量產管理。',
  },
  {
    q: '如何保護我的創意與智慧財產權？',
    a: '所有專案均於開始前簽署 NDA，設計圖檔與相關資料僅限專案團隊存取。需要申請專利時，我們也能協助準備圖面與技術文件。',
  },
  {
    q: '你們會協助量產嗎？最小訂購量是多少？',
    a: '會。我們長期合作的製造夥伴涵蓋塑膠、金屬與電子組裝，MOQ 依產品類型約 500–3,000 pcs；新創方案亦可安排小批量試產。',
  },
  {
    q: '費用如何計算？',
    a: '以專案範圍報價，階段式收款：簽約 40%、設計確認 30%、量產交付 30%。報價單逐項列出工作內容，沒有隱藏費用。',
  },
  {
    q: '海外客戶如何合作？',
    a: '支援遠端協作：視訊會議與雲端圖庫同步進度，並依您的時區安排固定匯報時段；量產階段可安排驗廠與出貨前檢驗報告。',
  },
];

/**
 * 常見問題 — accessible accordion (aria-expanded / aria-controls, keyboard friendly).
 */
export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className={sectionShell} aria-labelledby="faq-title">
      <div className={container}>
        <SectionHeading
          index="08"
          kicker="FAQ"
          title={
            <>
              常見
              <span className="bg-gradient-to-r from-mint-600 to-mint-400 bg-clip-text text-transparent dark:from-mint-300 dark:to-mint-500">
                問題
              </span>
            </>
          }
          sub="關於流程、報價、智慧財產權與量產，最常被問到的六件事。"
        />

        <div className="mx-auto mt-14 max-w-3xl space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 60}>
                <div className={`${glassCard} overflow-hidden`}>
                  <button
                    type="button"
                    id={`faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left transition-colors duration-300 hover:text-mint-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mint-500 dark:hover:text-mint-300 sm:px-6"
                  >
                    <span className="shrink-0 font-mono text-sm text-mint-600 dark:text-mint-400">
                      Q{String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 font-heading text-base font-bold sm:text-lg">{item.q}</span>
                    <PlusIcon
                      className={`h-5 w-5 shrink-0 text-mint-600 transition-transform duration-300 dark:text-mint-400 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-[1.9] text-ink-900/65 dark:text-paper/60 sm:px-6 sm:pl-[4.4rem]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
