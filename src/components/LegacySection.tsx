import { useState } from 'react';
import { IMAGES, LEGACY_PILLARS } from '../data/alexanderData';

export function LegacySection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="legacy"
      className="py-20 lg:py-28 px-6 lg:px-10 border-t border-[#E7E0D0]"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Historical Significance & Key Metrics */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#9A742B]">
                05 · ისტორიული მნიშვნელობა
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1C1917] mt-3 leading-tight text-balance">
                ელინისტური ეპოქის დასაწყისი და კულტურული სინთეზი
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#44403C]">
                ალექსანდრეს დაპყრობებმა მოშალა საზღვრები ბერძნულ სამყაროსა და ძველ
                აღმოსავლეთს შორის. მისმა მემკვიდრეობამ საფუძველი ჩაუყარა საერთო
                სამეცნიერო, სავაჭრო და ფილოსოფიურ სივრცეს.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#E7E0D0]">
              {LEGACY_PILLARS.map((item) => (
                <div key={item.titleKa} className="flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-medium tracking-wider text-[#78716C]">
                      {item.statLabelKa}
                    </p>
                    <p className="font-editorial text-2xl font-medium text-[#1C1917] mt-1 tabular-nums">
                      {item.statValueKa}
                    </p>
                    <h3 className="font-editorial text-base font-medium text-[#1C1917] mt-3">
                      {item.titleKa}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                      {item.summaryKa}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <blockquote className="mt-10 py-6 border-y border-[#E2DAC6]">
              <p className="font-editorial italic text-xl sm:text-2xl text-[#292524] leading-relaxed">
                „მისი იმპერია მალევე დაიშალა, მაგრამ ელინისტურმა კულტურამ ხმელთაშუა
                ზღვიდან კავკასიამდე და ინდოეთამდე საუკუნეებს გაუძლო.“
              </p>
            </blockquote>
          </div>

          {/* Right Column: Hellenistic Architecture Visual */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex flex-col bg-[#F3EFE5] border border-[#E2DAC6] p-4 sm:p-5 rounded-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#EAE3D3]">
                {!imgError ? (
                  <img
                    src={IMAGES.hellenisticColumns}
                    alt="ელინისტური ეპოქის კირქვის კოლონადა მზის შუქზე"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-b from-[#EFE9DA] to-[#E2D8C3]">
                    <span className="font-editorial text-base text-[#57534E]">
                      ელინისტური კოლონადა · ალექსანდრია
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs text-[#78716C] tabular-nums">
                <span className="font-editorial italic">
                  სურ. 04 — ელინისტური არქიტექტურა
                </span>
                <span className="whitespace-nowrap shrink-0">ძვ. წ. III–I სს.</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
