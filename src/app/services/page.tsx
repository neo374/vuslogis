import PageHero from "@/components/PageHero";
import Link from "next/link";

const wasteTypes = [
  {
    category: "일반 산업폐기물",
    items: [
      "폐합성수지 (폐플라스틱)",
      "폐금속류",
      "폐유리 및 폐도자기류",
      "폐섬유류",
      "건설폐재류",
      "폐목재류",
      "슬래그",
      "분진",
      "소각재",
    ],
  },
  {
    category: "지정폐기물",
    items: [
      "폐유기용제",
      "폐산 및 폐알칼리",
      "폐유 (윤활유, 절삭유 등)",
      "폐페인트 및 폐래커",
      "PCB 함유 폐기물",
      "폐석면",
      "감염성 폐기물",
    ],
  },
];

const serviceDetails = [
  {
    icon: "🚛",
    title: "정기 수집운반",
    desc: "주기적으로 발생하는 산업폐기물을 정해진 일정에 맞춰 수집·운반합니다. AI 예측 시스템으로 최적의 수거 주기를 제안드립니다.",
    features: [
      "주 1~5회 정기 수거",
      "AI 기반 수거 주기 최적화",
      "전담 차량 배정",
      "실시간 수거 현황 모니터링",
    ],
  },
  {
    icon: "⚡",
    title: "긴급 수집운반",
    desc: "긴급하게 발생한 폐기물이나 대량 폐기물에 대해 신속하게 대응합니다. 24시간 콜센터 운영으로 빠른 출동이 가능합니다.",
    features: [
      "24시간 긴급 출동",
      "대량 폐기물 일시 수거",
      "공장 이전/폐업 시 일괄 처리",
      "환경사고 긴급 대응",
    ],
  },
  {
    icon: "📦",
    title: "맞춤형 수집운반",
    desc: "배출 현장의 특성에 맞는 맞춤형 수집운반 서비스를 설계합니다. 폐기물 성상, 발생량, 현장 여건을 종합적으로 고려합니다.",
    features: [
      "현장 맞춤형 수거 계획",
      "전용 용기/컨테이너 제공",
      "혼합폐기물 분류 지원",
      "올바로시스템 완벽 연동",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Services"
        title="사업영역"
        subtitle="산업현장의 다양한 폐기물을 안전하고 효율적으로 수집·운반합니다"
      />

      {/* Service Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {serviceDetails.map((s, i) => (
              <div
                key={s.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="text-5xl mb-4">{s.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {s.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {s.desc}
                  </p>
                  <ul className="space-y-3">
                    {s.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-3 text-sm text-gray-700"
                      >
                        <span className="w-5 h-5 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="w-2 h-2 bg-accent rounded-full" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className={`bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-12 flex items-center justify-center min-h-[300px] ${i % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <span className="text-8xl opacity-30">{s.icon}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waste Types */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Waste Types
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
              취급 폐기물 종류
            </h2>
            <p className="text-gray-500">
              허가 범위 내 다양한 산업폐기물을 취급합니다
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {wasteTypes.map((wt) => (
              <div key={wt.category} className="bg-white rounded-2xl p-8 shadow-sm">
                <h3 className="text-lg font-bold text-primary mb-5 pb-3 border-b border-gray-100">
                  {wt.category}
                </h3>
                <ul className="space-y-2.5">
                  {wt.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Solution */}
      <section id="ai" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              AI Solution
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
              VUS AI 솔루션 연동
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              모회사 VUS의 AI 기술력을 기반으로 한 차세대 폐기물 수집운반 서비스
            </p>
          </div>
          <div className="bg-gradient-to-r from-primary to-primary-light rounded-3xl p-10 lg:p-16">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  num: "30%",
                  label: "수집 효율 향상",
                  desc: "AI 경로 최적화로 동일 차량으로 더 많은 수집 가능",
                },
                {
                  num: "23%",
                  label: "운영 비용 절감",
                  desc: "불필요한 이동을 줄여 연료비와 인건비 절감",
                },
                {
                  num: "99.8%",
                  label: "적법 처리율",
                  desc: "올바로시스템 연동으로 100% 투명한 처리 관리",
                },
              ].map((item) => (
                <div key={item.label} className="text-center text-white">
                  <div className="text-4xl lg:text-5xl font-bold mb-2">
                    {item.num}
                  </div>
                  <div className="font-semibold mb-2">{item.label}</div>
                  <p className="text-sm text-white/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            맞춤형 폐기물 수집운반 서비스가 필요하신가요?
          </h2>
          <p className="text-gray-500 mb-8">
            전문 상담원이 현장에 최적화된 솔루션을 제안드립니다
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-light transition-colors"
          >
            상담 신청하기
          </Link>
        </div>
      </section>
    </>
  );
}
