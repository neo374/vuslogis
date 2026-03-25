import PageHero from "@/components/PageHero";

const processSteps = [
  {
    step: "01",
    title: "상담 신청",
    desc: "전화, 온라인 또는 방문 상담을 통해 폐기물 수집운반 서비스를 문의합니다.",
    details: [
      "폐기물 종류 및 예상 발생량 파악",
      "수거 주기 및 희망 일정 확인",
      "특수 요구사항 사전 협의",
    ],
  },
  {
    step: "02",
    title: "현장 실사",
    desc: "전문 인력이 배출 현장을 방문하여 폐기물 성상과 보관 환경을 조사합니다.",
    details: [
      "폐기물 성상 분석 및 분류",
      "보관 장소 및 반출 동선 확인",
      "안전 위험요소 사전 평가",
    ],
  },
  {
    step: "03",
    title: "계약 체결",
    desc: "조사 결과를 바탕으로 최적의 수집운반 계획을 수립하고 계약을 체결합니다.",
    details: [
      "맞춤형 수집운반 계획서 작성",
      "올바로시스템 등록 및 인계서 발행",
      "수거 일정 및 비용 확정",
    ],
  },
  {
    step: "04",
    title: "AI 경로 설계",
    desc: "VUS AI 시스템이 수집 지점, 교통, 차량 상태를 분석하여 최적 경로를 설계합니다.",
    details: [
      "다중 수집 지점 최적 경로 계산",
      "교통 상황 실시간 반영",
      "차량별 적재 효율 최적화",
    ],
  },
  {
    step: "05",
    title: "수집 및 운반",
    desc: "전문 차량과 인력이 안전 규정에 따라 폐기물을 수집하고 운반합니다.",
    details: [
      "전문 장비를 활용한 안전 상차",
      "GPS 실시간 차량 추적",
      "운반 중 안전 모니터링",
    ],
  },
  {
    step: "06",
    title: "인계 및 리포트",
    desc: "허가된 처리시설에 폐기물을 인계하고, 처리 결과 리포트를 제공합니다.",
    details: [
      "처리시설 인계·인수 확인",
      "올바로시스템 처리 완료 등록",
      "월간 처리 실적 리포트 발송",
    ],
  },
];

const vehicles = [
  { type: "5톤 덤프트럭", count: "15대", use: "건설폐기물, 슬래그 등" },
  { type: "5톤 밀폐형 차량", count: "12대", use: "일반 산업폐기물" },
  { type: "탱크로리", count: "8대", use: "폐유, 폐산, 폐알칼리" },
  { type: "진공흡입차", count: "5대", use: "슬러지, 액상 폐기물" },
  { type: "1톤 밀폐형 차량", count: "10대", use: "소량·긴급 수거" },
];

const safetyItems = [
  {
    title: "안전 교육",
    desc: "전 직원 대상 월 1회 이상 안전교육 실시. 폐기물 취급, 화학물질 안전, 교통안전 등 체계적인 교육 프로그램을 운영합니다.",
  },
  {
    title: "장비 점검",
    desc: "모든 차량 및 장비에 대해 일일 점검, 월간 정밀점검을 실시하여 장비 결함으로 인한 사고를 사전 예방합니다.",
  },
  {
    title: "비상 대응",
    desc: "폐기물 유출, 화재 등 비상 상황에 대비한 대응 매뉴얼을 수립하고, 분기별 비상훈련을 실시합니다.",
  },
  {
    title: "보험 가입",
    desc: "환경오염배상책임보험, 화물배상보험, 근로자재해보험 등 각종 보험에 가입하여 만일의 사태에 대비합니다.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        badge="Process"
        title="수집운반 프로세스"
        subtitle="상담부터 처리 완료까지, 체계적이고 투명한 프로세스로 관리합니다"
      />

      {/* Process Steps */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {processSteps.map((p, i) => (
              <div
                key={p.step}
                className="grid lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-1 flex lg:flex-col items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold">
                    {p.step}
                  </div>
                  {i < processSteps.length - 1 && (
                    <div className="hidden lg:block w-0.5 h-16 bg-gray-200 mx-auto" />
                  )}
                </div>
                <div className="lg:col-span-11 bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {p.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{p.desc}</p>
                  <ul className="grid sm:grid-cols-3 gap-2">
                    {p.details.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-2 text-sm text-gray-500"
                      >
                        <span className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Fleet
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
              보유 차량 및 장비
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {vehicles.map((v) => (
              <div
                key={v.type}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-3">🚛</div>
                <h3 className="font-bold text-gray-900 mb-1">{v.type}</h3>
                <p className="text-2xl font-bold text-primary mb-2">
                  {v.count}
                </p>
                <p className="text-sm text-gray-500">{v.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              Safety
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
              안전관리 체계
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {safetyItems.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 p-6 bg-surface rounded-2xl"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">🛡️</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
