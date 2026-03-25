"use client";

import PageHero from "@/components/PageHero";
import { useState } from "react";

const contactInfo = [
  {
    icon: "📞",
    title: "전화 상담",
    value: "1588-0000",
    sub: "평일 09:00 ~ 18:00",
  },
  {
    icon: "📧",
    title: "이메일",
    value: "info@vuslogis.co.kr",
    sub: "24시간 접수 가능",
  },
  {
    icon: "📠",
    title: "팩스",
    value: "02-0000-0001",
    sub: "견적서/계약서 접수",
  },
  {
    icon: "📍",
    title: "본사 주소",
    value: "서울특별시 강남구 테헤란로 000",
    sub: "VUS 빌딩 5층",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        badge="Contact"
        title="문의하기"
        subtitle="산업폐기물 수집운반에 대해 무엇이든 문의해주세요"
      />

      {/* Contact Info Cards */}
      <section className="relative -mt-10 z-10 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((c) => (
              <div
                key={c.title}
                className="bg-white rounded-xl p-6 shadow-lg text-center"
              >
                <div className="text-3xl mb-3">{c.icon}</div>
                <h3 className="text-sm font-semibold text-gray-500 mb-1">
                  {c.title}
                </h3>
                <p className="font-bold text-gray-900 mb-1">{c.value}</p>
                <p className="text-xs text-gray-400">{c.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                온라인 상담 신청
              </h2>
              <p className="text-gray-500 mb-8">
                아래 양식을 작성해주시면 담당자가 확인 후 빠르게
                연락드리겠습니다.
              </p>

              {submitted ? (
                <div className="bg-accent/10 rounded-2xl p-10 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    상담 신청이 완료되었습니다
                  </h3>
                  <p className="text-gray-500">
                    담당자가 확인 후 1영업일 이내에 연락드리겠습니다.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-light transition-colors"
                  >
                    새 문의 작성
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        회사명 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="(주)회사명"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        담당자명 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="홍길동"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        연락처 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="010-0000-0000"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        이메일
                      </label>
                      <input
                        type="email"
                        placeholder="email@company.com"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      폐기물 종류
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm text-gray-700">
                      <option value="">선택해주세요</option>
                      <option>일반 산업폐기물</option>
                      <option>지정폐기물</option>
                      <option>건설폐기물</option>
                      <option>기타 / 잘 모르겠습니다</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      예상 월 발생량
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm text-gray-700">
                      <option value="">선택해주세요</option>
                      <option>10톤 미만</option>
                      <option>10톤 ~ 50톤</option>
                      <option>50톤 ~ 100톤</option>
                      <option>100톤 ~ 500톤</option>
                      <option>500톤 이상</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      문의 내용 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="폐기물 종류, 발생 현황, 수거 희망 일정 등을 자유롭게 작성해주세요."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-light transition-colors"
                  >
                    상담 신청하기
                  </button>
                </form>
              )}
            </div>

            {/* Map placeholder + additional info */}
            <div className="space-y-8">
              <div className="bg-gray-100 rounded-2xl h-80 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <div className="text-5xl mb-3">🗺️</div>
                  <p className="text-sm">지도 영역</p>
                  <p className="text-xs mt-1">
                    카카오맵 또는 네이버지도 API 연동
                  </p>
                </div>
              </div>

              <div className="bg-surface rounded-2xl p-8">
                <h3 className="font-bold text-gray-900 mb-4">
                  빠른 상담 안내
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="text-accent mt-0.5">●</span>
                    <div>
                      <span className="font-medium text-gray-900">
                        긴급 수거
                      </span>
                      <p className="text-gray-500 mt-0.5">
                        24시간 긴급 출동 서비스를 운영합니다. 야간/주말에도
                        대응 가능합니다.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent mt-0.5">●</span>
                    <div>
                      <span className="font-medium text-gray-900">
                        현장 방문 상담
                      </span>
                      <p className="text-gray-500 mt-0.5">
                        전문 인력이 직접 현장을 방문하여 무료 상담을
                        진행합니다.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent mt-0.5">●</span>
                    <div>
                      <span className="font-medium text-gray-900">
                        견적 안내
                      </span>
                      <p className="text-gray-500 mt-0.5">
                        폐기물 종류, 발생량, 수거 빈도에 따라 합리적인
                        견적을 제공합니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
