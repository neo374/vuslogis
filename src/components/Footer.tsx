import Link from "next/link";

const footerLinks = [
  {
    title: "회사",
    links: [
      { label: "회사소개", href: "/about" },
      { label: "사업영역", href: "/services" },
      { label: "지속가능경영", href: "/sustainability" },
    ],
  },
  {
    title: "서비스",
    links: [
      { label: "수집운반 프로세스", href: "/process" },
      { label: "AI 솔루션", href: "/services#ai" },
      { label: "문의하기", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-surface-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <div>
                <span className="text-xl font-bold text-white">VUS Logis</span>
                <span className="block text-xs text-gray-400">
                  브이유에스로지스
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-md mb-6">
              AI 기반 폐기물 수집운반 솔루션을 운영하는 VUS의 자회사로,
              산업폐기물 수집운반 분야의 혁신을 선도합니다. 안전하고 효율적인
              폐기물 관리로 깨끗한 산업 환경을 만들어갑니다.
            </p>
            <div className="flex gap-3 text-xs text-gray-500">
              <span>사업자등록번호: 000-00-00000</span>
              <span>|</span>
              <span>폐기물수집운반업 허가</span>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-white font-semibold mb-4">{group.title}</h3>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} VUS Logis. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <span>개인정보처리방침</span>
            <span>이용약관</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
