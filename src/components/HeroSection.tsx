import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden min-h-[calc(100vh-5rem)] flex items-center justify-center px-6 py-20 lg:py-28 bg-[#FAF8F3]"
    >
      {/* Concentric Woven Architectural Gold Ring Motif (echoing reference composition) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 900 900"
          className="w-[680px] h-[680px] md:w-[860px] md:h-[860px] lg:w-[980px] lg:h-[980px] opacity-55"
          fill="none"
        >
          <defs>
            <radialGradient id="heroWarmHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EFE5CF" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#F5EFE2" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FAF8F3" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="450" cy="450" r="245" fill="url(#heroWarmHalo)" />

          {/* Concentric fine geometric woven rings */}
          <circle cx="450" cy="450" r="336" stroke="#D9C79E" strokeWidth="0.9" />
          <circle cx="450" cy="450" r="350" stroke="#C59B43" strokeWidth="0.7" strokeOpacity="0.55" />
          <circle cx="450" cy="450" r="364" stroke="#D9C79E" strokeWidth="0.85" />
          <circle
            cx="450"
            cy="450"
            r="378"
            stroke="#C59B43"
            strokeWidth="0.6"
            strokeDasharray="3 5"
            strokeOpacity="0.65"
          />
          <circle cx="450" cy="450" r="392" stroke="#E5D9BD" strokeWidth="0.8" />

          {/* Subtle meridian and astrolabe ticks */}
          <g stroke="#C59B43" strokeOpacity="0.35" strokeWidth="0.7">
            <line x1="450" y1="58" x2="450" y2="114" />
            <line x1="450" y1="786" x2="450" y2="842" />
            <line x1="58" y1="450" x2="114" y2="450" />
            <line x1="786" y1="450" x2="842" y2="450" />
            <circle cx="450" cy="450" r="290" strokeDasharray="1 10" />
          </g>
        </svg>
      </div>

      {/* Centered Editorial Composition */}
      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <p className="text-xs font-medium tracking-[0.18em] text-[#9A742B] tabular-nums mb-6">
          მაკედონია · ძვ. წ. 356–323
        </p>

        <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-medium tracking-tight leading-[1.15] text-[#1C1917] text-balance">
          ალექსანდრე მაკედონელი
        </h1>

        <p className="font-editorial italic text-xl sm:text-2xl md:text-[28px] text-[#3F3A34] mt-4 font-normal text-balance">
          სამი კონტინენტის გამაერთიანებელი მთავარსარდალი
        </p>

        <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#57534E]">
          თორმეტ წელიწადში შექმნილი იმპერია ბალკანეთიდან ინდის ხეობამდე — ბიოგრაფია,
          გადამწყვეტი ლაშქრობები და კავკასიური ელინისტური კვალი.
        </p>

        <div className="mt-12 flex flex-col items-center gap-3">
          <span className="text-[11px] font-medium tracking-[0.2em] text-[#78716C]">
            აღმოაჩინე
          </span>
          <a
            href="#biography"
            aria-label="ბიოგრაფიაზე გადასვლა"
            className="w-11 h-11 rounded-full border border-[#D4C9B0] bg-[#FAF8F3]/80 inline-flex items-center justify-center text-[#1C1917] hover:border-[#B88B36] hover:bg-[#F3EDE0] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88B36]"
          >
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
