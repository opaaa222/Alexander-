import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import {
  CAUCASUS_RIDGE_COORDS,
  MAP_STOPS,
  RIVER_PATHS,
  SEA_POLYGONS,
} from '../data/alexanderData';
import {
  buildSvgPath,
  filterMapStops,
  getCampaignProgressPercent,
  getMainRouteStops,
  MAP_BOUNDS,
  MAP_DIMENSIONS,
  projectCoordinates,
  stepStopId,
  type CampaignPhase,
} from '../utils/mapLogic';

const PHASE_FILTERS: Array<{ id: CampaignPhase; labelKa: string }> = [
  { id: 'all', labelKa: 'ყველა ეტაპი' },
  { id: 'west', labelKa: 'დასავლეთი და ეგვიპტე' },
  { id: 'east', labelKa: 'სპარსეთი და ინდოეთი' },
  { id: 'caucasus', labelKa: 'კავკასია და საქართველო' },
];

const LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
  pella: { dx: -10, dy: -12, anchor: 'end' },
  granicus: { dx: 0, dy: -14, anchor: 'middle' },
  gordium: { dx: 10, dy: -11, anchor: 'start' },
  issus: { dx: 12, dy: 4, anchor: 'start' },
  alexandria: { dx: -10, dy: 18, anchor: 'end' },
  gaugamela: { dx: 12, dy: -6, anchor: 'start' },
  persepolis: { dx: 12, dy: 14, anchor: 'start' },
  bactra: { dx: 0, dy: -14, anchor: 'middle' },
  hydaspes: { dx: 10, dy: 16, anchor: 'start' },
  babylon: { dx: -12, dy: 14, anchor: 'end' },
  'caucasus-georgia': { dx: 0, dy: -16, anchor: 'middle' },
};

export function InteractiveMapSection() {
  const [phase, setPhase] = useState<CampaignPhase>('all');
  const [activeStopId, setActiveStopId] = useState<string>('pella');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const visibleStops = useMemo(() => filterMapStops(MAP_STOPS, phase), [phase]);
  const mainRouteStops = useMemo(() => getMainRouteStops(MAP_STOPS), []);

  const activeStop = useMemo(
    () => MAP_STOPS.find((s) => s.id === activeStopId) ?? MAP_STOPS[0],
    [activeStopId]
  );

  // When switching phase filter, ensure activeStopId belongs to visibleStops
  const handlePhaseChange = (nextPhase: CampaignPhase) => {
    setIsPlaying(false);
    setPhase(nextPhase);
    const nextVisible = filterMapStops(MAP_STOPS, nextPhase);
    if (nextVisible.length > 0 && !nextVisible.some((s) => s.id === activeStopId)) {
      setActiveStopId(nextVisible[0].id);
    }
  };

  // Auto-advance playback across visible stops
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStopId((prev) => stepStopId(visibleStops, prev, 'next'));
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPlaying, visibleStops]);

  // Projected static geographic layers
  const seaLayerPaths = useMemo(
    () =>
      SEA_POLYGONS.map((sea) => ({
        ...sea,
        d: buildSvgPath(
          sea.coords.map(([lat, lon]) => projectCoordinates(lat, lon)),
          true
        ),
        labelPoint: sea.labelPos
          ? projectCoordinates(sea.labelPos[0], sea.labelPos[1])
          : null,
      })),
    []
  );

  const riverLayerPaths = useMemo(
    () =>
      RIVER_PATHS.map((river) => ({
        id: river.id,
        d: buildSvgPath(river.coords.map(([lat, lon]) => projectCoordinates(lat, lon))),
      })),
    []
  );

  const caucasusRidgePath = useMemo(
    () =>
      buildSvgPath(CAUCASUS_RIDGE_COORDS.map(([lat, lon]) => projectCoordinates(lat, lon))),
    []
  );

  const mainRoutePoints = useMemo(
    () => mainRouteStops.map((stop) => projectCoordinates(stop.lat, stop.lon)),
    [mainRouteStops]
  );

  // Separate outward march (Pella -> Hydaspes) and historical return leg (Hydaspes -> Gedrosia/Hormuz -> Babylon)
  const outwardPoints = useMemo(() => mainRoutePoints.slice(0, 9), [mainRoutePoints]);
  const returnWaypoints = useMemo(() => {
    if (mainRoutePoints.length < 10) return [];
    const hydaspes = mainRoutePoints[8];
    const indusMouth = projectCoordinates(25.2, 67.2);
    const gedrosiaCoast = projectCoordinates(26.2, 58.2);
    const susa = projectCoordinates(31.8, 48.2);
    const babylon = mainRoutePoints[9];
    return [hydaspes, indusMouth, gedrosiaCoast, susa, babylon];
  }, [mainRoutePoints]);

  const fullRoutePath = useMemo(() => {
    const outward = buildSvgPath(outwardPoints);
    const ret = returnWaypoints.length > 1 ? buildSvgPath(returnWaypoints) : '';
    return `${outward} ${ret}`.trim();
  }, [outwardPoints, returnWaypoints]);

  const activeMainIndex = useMemo(() => {
    const idx = mainRouteStops.findIndex((s) => s.id === activeStop.id);
    if (idx !== -1) return idx;
    return mainRouteStops.length - 1;
  }, [mainRouteStops, activeStop.id]);

  const activeRoutePath = useMemo(() => {
    if (activeMainIndex <= 8) {
      return buildSvgPath(outwardPoints.slice(0, activeMainIndex + 1));
    }
    const outward = buildSvgPath(outwardPoints);
    const ret = buildSvgPath(returnWaypoints);
    return `${outward} ${ret}`.trim();
  }, [outwardPoints, returnWaypoints, activeMainIndex]);

  const caucasusPoint = useMemo(() => {
    const geo = MAP_STOPS.find((s) => s.id === 'caucasus-georgia');
    return geo ? projectCoordinates(geo.lat, geo.lon) : null;
  }, []);

  const gaugamelaPoint = useMemo(() => {
    const g = MAP_STOPS.find((s) => s.id === 'gaugamela');
    return g ? projectCoordinates(g.lat, g.lon) : null;
  }, []);

  const progressPercent = useMemo(
    () => getCampaignProgressPercent(activeStop.id, MAP_STOPS),
    [activeStop.id]
  );

  // Graticule grid lines
  const graticuleLines = useMemo(() => {
    const lons = [20, 30, 40, 50, 60, 70];
    const lats = [25, 30, 35, 40, 45];
    return {
      vertical: lons.map((lon) => ({
        lon,
        x: projectCoordinates(MAP_BOUNDS.latMin, lon).x,
      })),
      horizontal: lats.map((lat) => ({
        lat,
        y: projectCoordinates(lat, MAP_BOUNDS.lonMin).y,
      })),
    };
  }, []);

  return (
    <section
      id="map"
      className="py-20 lg:py-28 px-6 lg:px-10 border-t border-[#E7E0D0]"
    >
      <div className="max-w-[1220px] mx-auto">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#9A742B]">
              03 · ინტერაქტიული რუკა
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#1C1917] mt-3 leading-tight text-balance">
              ლაშქრობის მარშრუტი და კავკასიის გეოგრაფიული კონტექსტი
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#57534E]">
              აირჩიეთ წერტილი რუკაზე ან გამოიყენეთ ეტაპების ფილტრი მარშრუტის
              ქრონოლოგიურად სანახავად.
            </p>
          </div>

          {/* Phase Filter Segmented Control */}
          <div
            role="group"
            aria-label="რუკის ეტაპების ფილტრი"
            className="flex flex-wrap gap-1.5 p-1.5 bg-[#EFE9DA] border border-[#DFD7C4] rounded-xl w-fit"
          >
            {PHASE_FILTERS.map((item) => {
              const isSelected = phase === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePhaseChange(item.id)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88B36] ${
                    isSelected
                      ? 'bg-[#1C1917] text-[#FAF8F3]'
                      : 'text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF8F3]/70'
                  }`}
                >
                  {item.labelKa}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Atlas Container: Map Canvas + Inspector Panel */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* SVG Interactive Map Canvas */}
          <div className="lg:col-span-8 bg-[#F3EFE4] border border-[#E2DAC6] rounded-xl p-3 sm:p-4 flex flex-col justify-between">
            <div className="relative w-full overflow-hidden rounded-lg border border-[#DFD7C4] bg-[#EFE9D8]">
              <svg
                data-testid="campaign-map-svg"
                viewBox={`0 0 ${MAP_DIMENSIONS.width} ${MAP_DIMENSIONS.height}`}
                role="img"
                aria-label="ალექსანდრე მაკედონელის ლაშქრობებისა და კავკასიის ინტერაქტიული რუკა"
                className="w-full h-auto block select-none"
              >
                {/* Landmass Base */}
                <rect
                  x="0"
                  y="0"
                  width={MAP_DIMENSIONS.width}
                  height={MAP_DIMENSIONS.height}
                  fill="#F4EFE2"
                />

                {/* Coordinate Graticule */}
                <g stroke="#E2DAC8" strokeWidth="0.7" strokeDasharray="3 4">
                  {graticuleLines.vertical.map((line) => (
                    <line
                      key={`lon-${line.lon}`}
                      x1={line.x}
                      y1={0}
                      x2={line.x}
                      y2={MAP_DIMENSIONS.height}
                    />
                  ))}
                  {graticuleLines.horizontal.map((line) => (
                    <line
                      key={`lat-${line.lat}`}
                      x1={0}
                      y1={line.y}
                      x2={MAP_DIMENSIONS.width}
                      y2={line.y}
                    />
                  ))}
                </g>

                {/* Seas & Gulfs */}
                <g>
                  {seaLayerPaths.map((sea) => (
                    <g key={sea.id}>
                      <path
                        d={sea.d}
                        fill="#E3DFD3"
                        stroke="#C9C1AD"
                        strokeWidth="1"
                        strokeLinejoin="round"
                      />
                      {sea.labelKa && sea.labelPoint && (
                        <text
                          x={sea.labelPoint.x}
                          y={sea.labelPoint.y}
                          textAnchor="middle"
                          className="fill-[#8A8270] text-[10px] italic font-editorial"
                        >
                          {sea.labelKa}
                        </text>
                      )}
                    </g>
                  ))}
                </g>

                {/* Major Rivers */}
                <g fill="none" stroke="#C4BFB0" strokeWidth="1.3" strokeLinecap="round">
                  {riverLayerPaths.map((river) => (
                    <path key={river.id} d={river.d} />
                  ))}
                </g>

                {/* Greater Caucasus Ridge */}
                <g>
                  <path
                    d={caucasusRidgePath}
                    fill="none"
                    stroke="#A6967A"
                    strokeWidth="2.4"
                    strokeDasharray="2 3"
                    strokeLinecap="round"
                  />
                  <text
                    x={projectCoordinates(43.4, 43.2).x}
                    y={projectCoordinates(43.4, 43.2).y - 6}
                    textAnchor="middle"
                    className="fill-[#786D59] text-[9.5px] tracking-wider"
                  >
                    კავკასიონი
                  </text>
                </g>

                {/* Full Campaign Track (Subtle Baseline) */}
                <path
                  d={fullRoutePath}
                  fill="none"
                  stroke="#C7BCA4"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Active Gold Campaign Progress Path */}
                <path
                  d={activeRoutePath}
                  fill="none"
                  stroke="#B88B36"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Hellenistic Cultural Influence Arc toward Georgia / Caucasus */}
                {caucasusPoint && gaugamelaPoint && (
                  <path
                    d={`M ${gaugamelaPoint.x} ${gaugamelaPoint.y} Q ${(gaugamelaPoint.x + caucasusPoint.x) / 2 + 18} ${(gaugamelaPoint.y + caucasusPoint.y) / 2} ${caucasusPoint.x} ${caucasusPoint.y}`}
                    fill="none"
                    stroke="#8E5A2B"
                    strokeWidth="1.6"
                    strokeDasharray="3 4"
                    strokeOpacity={activeStop.id === 'caucasus-georgia' || phase === 'caucasus' ? 0.95 : 0.55}
                  />
                )}

                {/* Interactive Map Pins */}
                {MAP_STOPS.map((stop) => {
                  const pt = projectCoordinates(stop.lat, stop.lon);
                  const isVisible = visibleStops.some((v) => v.id === stop.id);
                  const isSelected = stop.id === activeStop.id;
                  const isCaucasus = stop.phase === 'caucasus';
                  const offset = LABEL_OFFSETS[stop.id] ?? {
                    dx: 0,
                    dy: -12,
                    anchor: 'middle',
                  };

                  return (
                    <g
                      key={stop.id}
                      role="button"
                      tabIndex={isVisible ? 0 : -1}
                      aria-label={`${stop.nameKa} (${stop.yearLabel})`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStopId(stop.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setIsPlaying(false);
                          setActiveStopId(stop.id);
                        }
                      }}
                      style={{
                        opacity: isVisible ? 1 : 0.22,
                        cursor: 'pointer',
                      }}
                      className="outline-none"
                    >
                      {/* Invisible enlarged hit target for comfortable clicking */}
                      <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />

                      {/* Outer ring when selected */}
                      {isSelected && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="11"
                          fill={isCaucasus ? '#8E5A2B' : '#B88B36'}
                          fillOpacity="0.18"
                          stroke={isCaucasus ? '#8E5A2B' : '#B88B36'}
                          strokeWidth="1.2"
                        />
                      )}

                      {/* Marker Pin */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isSelected ? 6 : isCaucasus ? 5.2 : 4.4}
                        fill={
                          isSelected
                            ? '#1C1917'
                            : isCaucasus
                              ? '#8E5A2B'
                              : '#C59B43'
                        }
                        stroke="#FAF8F3"
                        strokeWidth="1.6"
                      />

                      {/* Label */}
                      <text
                        x={pt.x + offset.dx}
                        y={pt.y + offset.dy}
                        textAnchor={offset.anchor}
                        className={`text-[10.5px] font-medium pointer-events-none ${
                          isSelected
                            ? 'fill-[#1C1917] font-semibold'
                            : isCaucasus
                              ? 'fill-[#6D411A]'
                              : 'fill-[#44403C]'
                        }`}
                      >
                        {stop.id === 'caucasus-georgia' ? 'საქართველო (კოლხეთი · იბერია)' : stop.nameKa}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Map Legend & Playback Controls */}
            <div className="mt-3 pt-3 border-t border-[#E2DAC6] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#57534E]">
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-0.5 bg-[#B88B36] inline-block" aria-hidden="true" />
                  ლაშქრობის ძირითადი გზა
                </span>
                <span className="inline-flex items-center gap-2">
                  <span
                    className="w-4 border-t border-dashed border-[#8E5A2B] inline-block"
                    aria-hidden="true"
                  />
                  კავკასიური ელინისტური კავშირი
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="წინა პუნქტი"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStopId((prev) => stepStopId(visibleStops, prev, 'prev'));
                  }}
                  className="w-9 h-9 rounded-lg border border-[#D4C9B0] bg-[#FAF8F3] inline-flex items-center justify-center text-[#1C1917] hover:bg-[#EAE3D3] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="px-3.5 h-9 rounded-lg bg-[#1C1917] text-[#FAF8F3] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#332E2A] transition-colors whitespace-nowrap"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      პაუზა
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      მარშრუტის ჩვენება
                    </>
                  )}
                </button>
                <button
                  type="button"
                  aria-label="შემდეგი პუნქტი"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStopId((prev) => stepStopId(visibleStops, prev, 'next'));
                  }}
                  className="w-9 h-9 rounded-lg border border-[#D4C9B0] bg-[#FAF8F3] inline-flex items-center justify-center text-[#1C1917] hover:bg-[#EAE3D3] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="თავიდან დაწყება"
                  onClick={() => {
                    setIsPlaying(false);
                    setPhase('all');
                    setActiveStopId('pella');
                  }}
                  className="w-9 h-9 rounded-lg border border-[#D4C9B0] bg-[#FAF8F3] inline-flex items-center justify-center text-[#57534E] hover:text-[#1C1917] hover:bg-[#EAE3D3] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Curatorial Inspector Panel */}
          <aside
            aria-label="არჩეული წერტილის დეტალები"
            className="lg:col-span-4 bg-[#FAF8F3] border border-[#E2DAC6] rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#9A742B] font-medium tracking-wider tabular-nums">
                <span>{activeStop.yearLabel}</span>
                <span>{activeStop.regionKa}</span>
              </div>

              <h3
                data-testid="map-active-title"
                className="font-editorial text-2xl font-medium text-[#1C1917] mt-3 leading-snug"
              >
                {activeStop.nameKa}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#44403C]">
                {activeStop.summaryKa}
              </p>

              <dl className="mt-6 pt-5 border-t border-[#E7E0D0] grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-[11px] text-[#78716C]">{activeStop.metricLabelKa}</dt>
                  <dd className="mt-1 text-sm font-medium text-[#1C1917] tabular-nums">
                    {activeStop.metricValueKa}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#78716C]">მარშრუტის პროგრესი</dt>
                  <dd className="mt-1 text-sm font-medium text-[#1C1917] tabular-nums">
                    {progressPercent}%
                  </dd>
                </div>
              </dl>

              {/* Progress Bar */}
              <div
                aria-hidden="true"
                className="mt-3 h-1 w-full bg-[#EAE3D3] rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-[#B88B36] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Quick Stop Index List */}
            <div className="mt-8 pt-5 border-t border-[#E7E0D0]">
              <p className="text-[11px] font-medium tracking-wider text-[#78716C] mb-3">
                მარშრუტის პუნქტები
              </p>
              <div className="flex flex-wrap gap-1.5">
                {visibleStops.map((stop) => {
                  const isSelected = stop.id === activeStop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStopId(stop.id);
                      }}
                      className={`px-2.5 py-1.5 text-xs rounded-md border transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#1C1917] text-[#FAF8F3] border-[#1C1917]'
                          : 'bg-[#F3EFE4] text-[#44403C] border-[#E2DAC6] hover:border-[#B88B36] hover:text-[#1C1917]'
                      }`}
                    >
                      {stop.id === 'caucasus-georgia' ? 'საქართველო' : stop.nameKa}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
