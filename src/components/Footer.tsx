export function Footer() {
  return (
    <footer className="border-t border-[#E7E0D0] bg-[#FAF8F3] py-10 px-6 lg:px-10">
      <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#78716C]">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-5 h-5 rounded-full bg-[#C59B43] text-[#FAF8F3] inline-flex items-center justify-center font-editorial text-[11px] font-semibold"
          >
            Α
          </span>
          <span className="font-editorial text-sm text-[#1C1917]">
            ალექსანდრე მაკედონელი · ანტიკური ქრონიკა
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#biography" className="hover:text-[#1C1917] transition-colors">
            ბიოგრაფია
          </a>
          <a href="#campaigns" className="hover:text-[#1C1917] transition-colors">
            ლაშქრობები
          </a>
          <a href="#map" className="hover:text-[#1C1917] transition-colors">
            ინტერაქტიული რუკა
          </a>
          <a href="#caucasus" className="hover:text-[#1C1917] transition-colors">
            საქართველო და კავკასია
          </a>
          <a href="#legacy" className="hover:text-[#1C1917] transition-colors">
            მემკვიდრეობა
          </a>
        </div>
      </div>
    </footer>
  );
}
