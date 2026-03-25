import Link from "next/link";

/* ───── Hero Section ───── */
function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary-light to-primary pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white/90 mb-6">
            <span className="w-2 h-2 bg-accent-light rounded-full animate-pulse" />
            VUS 자회사 &middot; AI 기반 폐기물 수집운반 솔루션
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            산업폐기물 수집운반의
            <br />
            <span className="text-accent-light">새로운 기준</span>을 만듭니다
          </h1>
          <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl">
            브이유에스로지스는 AI 기술과 체계적인 운영 시스템으로 산업폐기물
            수집운반의 안전성과 효율성을 혁신합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-accent text-white font-semibold rounded-xl hover:bg-accent-light transition-colors text-center"
            >
              상담 신청하기
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-colors text-center border border-white/20"
            >
              서비스 알아보기
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───── Stats Section ───── */
const stats = [
  { value: "150+", label: "거래 기업", suffix: "개" },
  { value: "50+", label: "전문 차량", suffix: "대" },
  { value: "30,000+", label: "월 처리량", suffix: "톤" },
  { value: "99.8%", label: "안전 운행률", suffix: "" },
];

function Stats() {
  return (
    <section className="relative -mt-12 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-1">
                {stat.value}
                <span className="text-lg text-gray-400">{stat.suffix}</span>
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───── Services Section ───── */
const services = [
  {
    icon: "🏭",
    title: "산업폐기물 수집운반",
    desc: "제조업, 건설업 등에서 발생하는 각종 산업폐기물을 안전하게 수집하고 허가된 처리시설까지 운반합니다.",
  },
  {
    icon: "🔬",
    title: "지정폐기물 전문 운송",
    desc: "유해성 지정폐기물에 대한 전문적인 취급 및 운송 서비스를 제공하며, 법적 기준을 철저히 준수합니다.",
  },
  {
    icon: "📋",
    title: "올바로시스템 연동",
    desc: "환경부 올바로시스템과 완벽 연동하여 폐기물 인계·인수를 투명하게 관리하고 실시간 추적합니다.",
  },
];

function Services() {
  return (
    <section className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-accent tracking-wider uppercase">
            Services
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
            전문적인 폐기물 수집운반 서비스
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            산업현장에서 발생하는 다양한 폐기물을 안전하고 효율적으로 관리합니다
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow group"
            >
              <div className="text-4xl mb-5">{s.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                {s.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───── AI Solution Section ───── */
function AISolution() {
  const features = [
    {
      title: "AI 최적 경로 설계",
      desc: "수집 지점, 교통 상황, 차량 상태를 종합 분석하여 최적의 수집운반 경로를 실시간으로 설계합니다.",
    },
    {
      title: "실시간 모니터링",
      desc: "GPS 기반 차량 추적과 폐기물 적재 현황을 실시간으로 모니터링하여 운영 효율을 극대화합니다.",
    },
    {
      title: "데이터 기반 예측",
      desc: "과거 데이터를 분석하여 폐기물 발생량을 예측하고, 사전에 최적의 수집 계획을 수립합니다.",
    },
    {
      title: "자동 리포트 생성",
      desc: "수집운반 실적, 비용 분석, 환경 영향 등을 자동으로 분석하여 맞춤형 리포트를 제공합니다.",
    },
  ];

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold text-accent tracking-wider uppercase">
              AI Solution
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-6">
              모회사 VUS의
              <br />
              <span className="text-primary-light">AI 기술력</span>을
              기반으로
            </h2>
            <p className="text-gray-500 leading-relaxed mb-10">
              VUS가 개발한 AI 기반 폐기물 수집운반 솔루션을 활용하여, 기존
              수집운반 방식의 한계를 넘어선 스마트한 폐기물 관리를
              실현합니다.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((f) => (
                <div key={f.title}>
                  <h4 className="font-semibold text-gray-900 mb-1.5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {f.title}
                  </h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-10 lg:p-14">
              <div className="bg-white rounded-2xl shadow-lg p-8 space-y-5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 bg-red-400 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <span className="text-xs text-gray-400 ml-2">
                    VUS AI Dashboard
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">수집 효율</span>
                    <span className="text-sm font-semibold text-accent">
                      94.2%
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-accent rounded-full h-2"
                      style={{ width: "94%" }}
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">경로 최적화</span>
                    <span className="text-sm font-semibold text-primary-light">
                      87.5%
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-primary-light rounded-full h-2"
                      style={{ width: "87.5%" }}
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">비용 절감률</span>
                    <span className="text-sm font-semibold text-warning">
                      23.1%
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-warning rounded-full h-2"
                      style={{ width: "23%" }}
                    />
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-primary">12</div>
                    <div className="text-xs text-gray-400">운행 중</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-accent">38</div>
                    <div className="text-xs text-gray-400">완료</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-warning">5</div>
                    <div className="text-xs text-gray-400">대기</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───── Process Section ───── */
const processSteps = [
  {
    step: "01",
    title: "상담 및 현장조사",
    desc: "배출 현장을 방문하여 폐기물 성상, 발생량, 보관 상태를 조사하고 최적의 수집운반 계획을 수립합니다.",
  },
  {
    step: "02",
    title: "계약 및 허가 확인",
    desc: "폐기물 종류에 따른 적법한 허가를 확인하고, 올바로시스템에 등록하여 투명한 처리 체계를 구축합니다.",
  },
  {
    step: "03",
    title: "AI 기반 수집운반",
    desc: "AI 최적 경로 설계와 실시간 모니터링 시스템을 통해 안전하고 효율적으로 폐기물을 수집·운반합니다.",
  },
  {
    step: "04",
    title: "인계 및 리포트",
    desc: "허가된 처리시설에 폐기물을 인계하고, 처리 완료 후 상세 리포트를 제공합니다.",
  },
];

function Process() {
  return (
    <section className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-accent tracking-wider uppercase">
            Process
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
            체계적인 수집운반 프로세스
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            상담부터 처리 완료까지, 모든 과정을 체계적으로 관리합니다
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((p, i) => (
            <div key={p.step} className="relative">
              {i < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gray-200 -translate-x-1/2 z-0" />
              )}
              <div className="relative bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-4xl font-bold text-primary/10">
                  {p.step}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mt-2 mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───── CTA Section ───── */
function CTA() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-primary to-primary-light rounded-3xl p-10 lg:p-16 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            산업폐기물 수집운반, 지금 상담하세요
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            VUS Logis의 AI 기반 수집운반 서비스로 비용은 절감하고,
            안전성은 높이세요. 전문 상담원이 맞춤형 솔루션을 제안드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-primary font-semibold rounded-xl hover:bg-gray-100 transition-colors"
            >
              무료 상담 신청
            </Link>
            <a
              href="tel:1588-0000"
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
            >
              1588-0000 전화 상담
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───── Home Page ───── */
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <AISolution />
      <Process />
      <CTA />
    </>
  );
}
