import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#biography', label: 'ბიოგრაფია' },
  { href: '#campaigns', label: 'ლაშქრობები' },
  { href: '#map', label: 'რუკა' },
  { href: '#caucasus', label: 'კავკასია' },
  { href: '#legacy', label: 'მემკვიდრეობა' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/90 backdrop-blur-md border-b border-[#E7E0D0]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B88B36] rounded-sm"
        >
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-full bg-[#C59B43] text-[#FAF8F3] inline-flex items-center justify-center font-editorial text-sm font-semibold"
          >
            Α
          </span>
          <span className="font-editorial text-lg font-semibold tracking-tight text-[#1C1917] whitespace-nowrap">
            ალექსანდრე III
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="ძირითადი ნავიგაცია" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wider text-[#57534E] hover:text-[#1C1917] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C59B43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B88B36]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#map"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#1C1917] text-[#FAF8F3] text-xs font-medium tracking-wide hover:bg-[#332E2A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88B36]"
          >
            რუკის ნახვა
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'მენიუს დახურვა' : 'მენიუს გახსნა'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#DFD7C4] text-[#1C1917] hover:bg-[#F2ECE0] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="მობილური ნავიგაცია"
          className="md:hidden border-t border-[#E7E0D0] bg-[#FAF8F3] px-6 py-4 flex flex-col gap-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm font-medium text-[#292524] hover:text-[#B88B36] border-b border-[#EFE9DA] last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#map"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#1C1917] text-[#FAF8F3] text-sm font-medium"
          >
            რუკის ნახვა
          </a>
        </nav>
      )}
    </header>
  );
}
