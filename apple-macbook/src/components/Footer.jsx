const footerColumns = [
  {
    title: 'Explore',
    links: ['Mac', 'iPad', 'iPhone', 'Watch', 'AirPods'],
  },
  {
    title: 'Account',
    links: ['Manage Your Apple ID', 'Apple Store Account', 'iCloud.com'],
  },
  {
    title: 'Business',
    links: ['Apple and Business', 'Shop for Business'],
  },
  {
    title: 'About',
    links: ['Newsroom', 'Investors', 'Careers', 'Contact Apple'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#111214] border-t border-white/10 px-6 md:px-10 pt-12 pb-8">
      <div className="max-w-[1200px] mx-auto">
        <p className="text-white/40 text-[12px] leading-relaxed border-b border-white/10 pb-6 mb-8">
          This is a concept Apple-style landing page built for learning and UI practice.
          Product names, pricing, and details here are for demonstration only.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="text-white/70 text-[12px] font-semibold mb-3">
                {column.title}
              </h4>

              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/42 hover:text-white/70 text-[12px] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-white/40 text-[12px]">
            Copyright © 2026 Apple-style concept. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {['Privacy', 'Terms', 'Legal', 'Site Map'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/40 hover:text-white/70 text-[12px] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <p className="text-white/40 text-[12px]">Sri Lanka</p>
        </div>
      </div>
    </footer>
  )
}