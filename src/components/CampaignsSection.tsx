import { useState } from 'react';
import { CAMPAIGN_CHAPTERS, IMAGES } from '../data/alexanderData';

export function CampaignsSection() {
  const [activeId, setActiveId] = useState<string>(CAMPAIGN_CHAPTERS[0].id);
  const [imgError, setImgError] = useState(false);

  const activeChapter =
    CAMPAIGN_CHAPTERS.find((c) => c.id === activeId) ?? CAMPAIGN_CHAPTERS[0];

  return (
    <section
      id="campaigns"
      className="py-20 lg:py-28 px-6 lg:px-10 border-t border-[#E7E0D0] bg-[#F5F1E6]/55"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] text-[#9A742B]">
            02 · ლაშქრობები
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1C1917] mt-3 leading-tight text-balance">
            აღმოსავლეთის დიდი ლაშქრობის ოთხი გადამწყვეტი ეტაპი
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#44403C]">
            ძვ. წ. 334 წლიდან ძვ. წ. 326 წლამდე ალექსანდრემ დაამარცხა სპარსეთის იმპერია და
            ანტიკური სამყაროს საზღვრები ინდოეთამდე გააფართოვა.
          </p>
        </div>

        {/* Wide Museum Mosaic Banner */}
        <figure className="mt-10 bg-[#FAF8F3] border border-[#E2DAC6] p-3 sm:p-4 rounded-xl">
          <div className="relative aspect-[16/9] max-h-[440px] w-full overflow-hidden rounded-lg bg-[#EAE3D3]">
            {!imgError ? (
              <img
                src={IMAGES.campaignMosaic}
                alt="მაკედონური კავალერიისა და სპარსეთთან ბრძოლის ანტიკური მოზაიკა"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-[#EFE9DA] to-[#E3D9C4]">
                <span className="font-editorial text-lg text-[#57534E]">
                  ისოსისა და გავგამელას ლაშქრობების მოზაიკა
                </span>
              </div>
            )}
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#78716C] tabular-nums">
            <span className="font-editorial italic">
              სურ. 02 — ანტიკური მოზაიკა: მაკედონური ფალანგა და კავალერიის იერიში
            </span>
            <span>ძვ. წ. 334–326</span>
          </figcaption>
        </figure>

        {/* Interactive Campaign Stage Selector */}
        <div className="mt-10">
          <div
            role="tablist"
            aria-label="ლაშქრობის ეტაპები"
            className="flex flex-wrap gap-2 p-1.5 bg-[#EAE3D3]/70 border border-[#DFD7C4] rounded-xl w-fit"
          >
            {CAMPAIGN_CHAPTERS.map((chapter) => {
              const isSelected = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(chapter.id)}
                  className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88B36] ${
                    isSelected
                      ? 'bg-[#1C1917] text-[#FAF8F3]'
                      : 'text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF8F3]/60'
                  }`}
                >
                  {chapter.titleKa}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="mt-6 bg-[#FAF8F3] border border-[#E2DAC6] rounded-xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
          >
            <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#E7E0D0] pb-4 md:pb-0 md:pr-6">
              <p className="text-xs font-medium tracking-wider text-[#9A742B] tabular-nums">
                {activeChapter.yearKa} · {activeChapter.regionKa}
              </p>
              <h3 className="font-editorial text-2xl font-medium text-[#1C1917] mt-2">
                {activeChapter.titleKa}
              </h3>
            </div>
            <div className="md:col-span-8 space-y-3">
              <p className="text-sm sm:text-base leading-relaxed text-[#292524]">
                {activeChapter.summaryKa}
              </p>
              <p className="text-sm leading-relaxed text-[#57534E] pt-3 border-t border-[#EFE9DA]">
                <span className="font-medium text-[#1C1917]">ისტორიული შედეგი: </span>
                {activeChapter.outcomeKa}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
