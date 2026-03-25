import PageHero from "@/components/PageHero";

const history = [
  { year: "2024", event: "VUS Logis 법인 설립" },
  { year: "2024", event: "폐기물수집운반업 허가 취득" },
  { year: "2024", event: "AI 기반 수집운반 솔루션 도입" },
  { year: "2025", event: "수도권 거점 물류센터 구축" },
  { year: "2025", event: "월 처리량 30,000톤 달성" },
];

const values = [
  {
    icon: "🛡️",
    title: "안전 최우선",
    desc: "폐기물 취급의 모든 과정에서 안전을 최우선으로 합니다. 철저한 안전교육과 장비 점검으로 무사고 운영을 지향합니다.",
  },
  {
    icon: "🌱",
    title: "환경 책임",
    desc: "적법한 절차에 따른 폐기물 처리로 환경오염을 방지하고, 자원순환 사회 실현에 기여합니다.",
  },
  {
    icon: "🤖",
    title: "기술 혁신",
    desc: "모회사 VUS의 AI 기술을 적극 활용하여 폐기물 수집운반의 효율성과 투명성을 극대화합니다.",
  },
  {
    icon: "🤝",
    title: "신뢰 경영",
    desc: "올바로시스템 기반의 투명한 운영과 정직한 소통으로 고객과의 신뢰를 쌓아갑니다.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Us"
        title="회사소개"
        subtitle="AI 기술로 산업폐기물 수집운반의 새로운 기준을 만들어갑니다"
      />

      {/* CEO Message */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-semibold text-accent tracking-wider uppercase">
                CEO Message
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">
                인사말
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  안녕하십니까, 브이유에스로지스 대표이사입니다.
                </p>
                <p>
                  브이유에스로지스는 AI 기반 폐기물 수집운반 솔루션을 운영하는
                  VUS의 자회사로, 산업폐기물 수집운반 분야에서 기술과 안전을
                  핵심 가치로 삼고 있습니다.
                </p>
                <p>
                  기존의 폐기물 수집운반 방식에 AI 기술을 접목하여, 더
                  안전하고 효율적이며 환경친화적인 서비스를 제공하고자
                  노력하고 있습니다. 올바로시스템과의 완벽한 연동을 통해
                  폐기물 처리의 투명성을 보장하며, 고객 여러분의 환경 경영을
                  지원합니다.
                </p>
                <p>
                  앞으로도 끊임없는 혁신으로 산업폐기물 수집운반의 새로운
                  기준을 만들어가겠습니다. 감사합니다.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-12 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-primary/10 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-5xl">👤</span>
                </div>
                <p className="text-lg font-bold text-gray-900">대표이사</p>
                <p className="text-sm text-gray-500 mt-1">
                  브이유에스로지스(주)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VUS Group */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              VUS Group
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
              모회사 VUS 소개
            </h2>
          </div>
          <div className="bg-white rounded-2xl p-10 shadow-sm max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-xl font-bold text-primary mb-4">
                  AI 기반 폐기물 수집운반 솔루션
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  VUS는 인공지능 기술을 활용하여 폐기물 수집운반의 전
                  과정을 최적화하는 솔루션을 개발·운영하는 기술 기업입니다.
                  빅데이터 분석, 경로 최적화, 실시간 모니터링 등의 핵심
                  기술을 통해 폐기물 관리 산업의 디지털 전환을 선도하고
                  있습니다.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-bold">AI</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      AI 경로 최적화 엔진
                    </h4>
                    <p className="text-xs text-gray-500">
                      수집 효율 30% 이상 향상
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-accent text-sm">📡</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      실시간 모니터링 플랫폼
                    </h4>
                    <p className="text-xs text-gray-500">
                      GPS 기반 차량 추적 시스템
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-warning text-sm">📊</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      빅데이터 분석 시스템
                    </h4>
                    <p className="text-xs text-gray-500">
                      폐기물 발생량 예측 및 분석
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Core Values
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
              핵심 가치
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div
                key={v.title}
                className="text-center p-6 rounded-2xl hover:bg-surface transition-colors"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              History
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
              연혁
            </h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {history.map((h, i) => (
              <div key={i} className="flex gap-6 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-primary rounded-full" />
                  {i < history.length - 1 && (
                    <div className="w-0.5 h-full bg-gray-200 mt-2" />
                  )}
                </div>
                <div className="pb-4">
                  <span className="text-sm font-bold text-primary">
                    {h.year}
                  </span>
                  <p className="text-gray-700 mt-1">{h.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
