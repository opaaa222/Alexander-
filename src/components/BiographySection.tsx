import { useState } from 'react';
import { BIO_MILESTONES, IMAGES } from '../data/alexanderData';

export function BiographySection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="biography"
      className="py-20 lg:py-28 px-6 lg:px-10 border-t border-[#E7E0D0]"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Text & Concise Timeline */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#9A742B]">
                01 · ბიოგრაფია
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1C1917] mt-3 leading-tight text-balance">
                მეფე, ფილოსოფოსის მოწაფე და დაუმარცხებელი სარდალი
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#44403C] max-w-2xl">
                ალექსანდრე III მაკედონელმა 20 წლის ასაკში მემკვიდრეობით მიიღო ძლიერი
                მაკედონური არმია და სულ რაღაც ერთ ათწლეულში ძველი მსოფლიოს პოლიტიკური რუკა
                თავიდან დახატა.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#E7E0D0] border-y border-[#E7E0D0]">
              {BIO_MILESTONES.map((item) => (
                <div
                  key={item.year}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-3 text-xs font-medium tracking-wider text-[#9A742B] tabular-nums">
                    {item.year}
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-editorial text-lg font-medium text-[#1C1917]">
                      {item.titleKa}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                      {item.descriptionKa}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Museum-Framed Bust Photography */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col bg-[#F3EFE5] border border-[#E2DAC6] p-4 sm:p-5 rounded-xl">
              <div className="relative flex-1 min-h-[380px] overflow-hidden rounded-lg bg-[#EAE3D3]">
                {!imgError ? (
                  <img
                    src={IMAGES.marbleBust}
                    alt="ალექსანდრე მაკედონელის კლასიკური ელინისტური მარმარილოს ბიუსტი"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#EFE9DA] to-[#E2D8C3]">
                    <span className="font-editorial text-4xl text-[#9A742B]">Α</span>
                    <p className="mt-3 text-sm text-[#57534E]">
                      ალექსანდრე III · მარმარილოს პორტრეტი
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs text-[#78716C] tabular-nums">
                <span className="font-editorial italic">სურ. 01 — ელინისტური მარმარილოს ბიუსტი</span>
                <span className="whitespace-nowrap shrink-0">ძვ. წ. IV–III სს.</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
