import { useState } from 'react';
import { CAUCASUS_PILLARS, IMAGES } from '../data/alexanderData';

export function CaucasusSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="caucasus"
      className="py-20 lg:py-28 px-6 lg:px-10 border-t border-[#E7E0D0] bg-[#F5F1E6]/55"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Colchis & Hellenistic Artifact Image */}
          <div className="lg:col-span-5 flex flex-col order-2 lg:order-1">
            <figure className="flex flex-col bg-[#FAF8F3] border border-[#E2DAC6] p-4 sm:p-5 rounded-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#EAE3D3]">
                {!imgError ? (
                  <img
                    src={IMAGES.caucasusGold}
                    alt="ალექსანდრე მაკედონელის ეპოქის ოქროს სტატერი და კოლხური ოქრომჭედლობის ნიმუში"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-b from-[#EFE9DA] to-[#E2D8C3]">
                    <span className="font-editorial text-base text-[#57534E]">
                      კოლხური ოქრო და ალექსანდრეს სტატერი
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs text-[#78716C] tabular-nums">
                <span className="font-editorial italic">
                  სურ. 03 — ალექსანდრეს სტატერი და კოლხური ოქრო
                </span>
                <span className="whitespace-nowrap shrink-0">ვანი · მცხეთა</span>
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Concise Georgian & Caucasus Historical Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between order-1 lg:order-2">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#9A742B]">
                04 · საქართველო და კავკასია
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1C1917] mt-3 leading-tight text-balance">
                ალექსანდრე, ქართლის ცხოვრება და კავკასიის ელინისტური სამყარო
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#44403C]">
                მიუხედავად იმისა, რომ მაკედონელის მთავარმა არმიამ კავკასიონს სამხრეთით აუარა,
                საქართველოსა და კავკასიის რეგიონზე მისმა ეპოქამ ღრმა პოლიტიკური და კულტურული
                კვალი დატოვა.
              </p>
            </div>

            <div className="mt-8 divide-y divide-[#DFD7C4] border-y border-[#DFD7C4]">
              {CAUCASUS_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-5 flex gap-5 items-baseline">
                  <span className="font-editorial text-sm font-semibold text-[#9A742B] tabular-nums shrink-0">
                    {pillar.index}.
                  </span>
                  <div>
                    <h3 className="font-editorial text-lg font-medium text-[#1C1917]">
                      {pillar.titleKa}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                      {pillar.summaryKa}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
