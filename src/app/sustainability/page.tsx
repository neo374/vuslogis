import PageHero from "@/components/PageHero";

const esgItems = [
  {
    category: "Environmental",
    title: "환경",
    color: "bg-accent",
    items: [
      "적법한 폐기물 처리를 통한 환경오염 방지",
      "AI 경로 최적화를 통한 탄소 배출 저감",
      "자원순환 촉진을 위한 폐기물 분류 지원",
      "친환경 차량 도입 확대 (유로6 기준 충족)",
      "폐기물 감량화 컨설팅 서비스 제공",
    ],
  },
  {
    category: "Social",
    title: "사회",
    color: "bg-primary-light",
    items: [
      "안전한 근무 환경 조성 및 산재 예방",
      "지역사회 환경 정화 봉사활동 참여",
      "전 직원 역량 강화 교육 프로그램 운영",
      "협력업체 상생 경영 실천",
      "고용 창출을 통한 지역 경제 기여",
    ],
  },
  {
    category: "Governance",
    title: "지배구조",
    color: "bg-warning",
    items: [
      "투명한 경영 정보 공개",
      "올바로시스템 기반 폐기물 처리 이력 관리",
      "컴플라이언스 경영 체계 구축",
      "윤리경영 실천 및 반부패 정책 수립",
      "이해관계자 소통 강화",
    ],
  },
];

const policies = [
  {
    title: "환경 정책",
    icon: "🌍",
    points: [
      "환경 관련 법규를 철저히 준수합니다",
      "폐기물의 적정 처리를 통해 환경오염을 예방합니다",
      "자원순환형 사회 구현에 적극 기여합니다",
      "환경 경영 시스템을 지속적으로 개선합니다",
      "임직원의 환경 의식 제고를 위해 노력합니다",
    ],
  },
  {
    title: "안전보건 방침",
    icon: "⛑️",
    points: [
      "산업안전보건법 등 관련 법규를 준수합니다",
      "전 직원의 안전과 건강을 최우선으로 합니다",
      "안전사고 제로를 목표로 예방 활동을 전개합니다",
      "위험성 평가를 통해 유해·위험요인을 사전 제거합니다",
      "안전문화 정착을 위한 교육과 훈련을 강화합니다",
    ],
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        badge="Sustainability"
        title="지속가능경영"
        subtitle="환경, 사회, 지배구조의 균형 있는 발전을 추구합니다"
      />

      {/* ESG */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              ESG Management
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
              ESG 경영
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              브이유에스로지스는 환경·사회·지배구조 전 영역에서 지속가능한
              가치를 창출합니다
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {esgItems.map((esg) => (
              <div
                key={esg.category}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className={`${esg.color} px-8 py-5`}>
                  <span className="text-xs text-white/80 uppercase tracking-wider">
                    {esg.category}
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    {esg.title}
                  </h3>
                </div>
                <div className="p-8">
                  <ul className="space-y-3">
                    {esg.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mt-1.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {policies.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-4xl mb-4">{p.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  {p.title}
                </h3>
                <ol className="space-y-3">
                  {p.points.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-gray-600"
                    >
                      <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-primary">
                        {i + 1}
                      </span>
                      {point}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Carbon Reduction */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-accent to-accent-light rounded-3xl p-10 lg:p-16">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-4">
                AI 기술을 통한 탄소 배출 저감
              </h2>
              <p className="text-white/80 max-w-2xl mx-auto">
                VUS AI 솔루션을 활용한 경로 최적화로 불필요한 운행을 줄이고,
                탄소 배출량을 지속적으로 감축하고 있습니다
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-8 text-center text-white">
              <div>
                <div className="text-4xl font-bold mb-2">15%</div>
                <div className="text-sm text-white/80">연간 탄소 배출 감축</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">25,000km</div>
                <div className="text-sm text-white/80">
                  월 불필요 운행 감소
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-sm text-white/80">
                  유로6 기준 차량 운영
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
