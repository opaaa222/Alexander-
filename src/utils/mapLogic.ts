export type CampaignPhase = 'all' | 'west' | 'east' | 'caucasus';

export interface GeoBounds {
  lonMin: number;
  lonMax: number;
  latMin: number;
  latMax: number;
}

export interface MapStop {
  id: string;
  order: number;
  nameKa: string;
  regionKa: string;
  yearLabel: string;
  lat: number;
  lon: number;
  phase: Exclude<CampaignPhase, 'all'>;
  isMainRoute: boolean;
  summaryKa: string;
  metricLabelKa: string;
  metricValueKa: string;
}

export const MAP_BOUNDS: GeoBounds = {
  lonMin: 18,
  lonMax: 78,
  latMin: 22,
  latMax: 46,
};

export const MAP_DIMENSIONS = {
  width: 1000,
  height: 540,
};

export function projectCoordinates(
  lat: number,
  lon: number,
  bounds: GeoBounds = MAP_BOUNDS,
  width: number = MAP_DIMENSIONS.width,
  height: number = MAP_DIMENSIONS.height
): { x: number; y: number } {
  const clampedLon = Math.min(bounds.lonMax, Math.max(bounds.lonMin, lon));
  const clampedLat = Math.min(bounds.latMax, Math.max(bounds.latMin, lat));

  const x = ((clampedLon - bounds.lonMin) / (bounds.lonMax - bounds.lonMin)) * width;
  const y = height - ((clampedLat - bounds.latMin) / (bounds.latMax - bounds.latMin)) * height;

  return {
    x: Math.round(x * 100) / 100,
    y: Math.round(y * 100) / 100,
  };
}

export function buildSvgPath(points: Array<{ x: number; y: number }>, close = false): string {
  if (points.length === 0) return '';
  const commands = points.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`);
  if (close) commands.push('Z');
  return commands.join(' ');
}

export function filterMapStops(stops: MapStop[], phase: CampaignPhase): MapStop[] {
  if (phase === 'all') return stops;
  return stops.filter((stop) => stop.phase === phase);
}

export function getMainRouteStops(stops: MapStop[]): MapStop[] {
  return stops.filter((s) => s.isMainRoute).sort((a, b) => a.order - b.order);
}

export function getCampaignProgressPercent(activeStopId: string, stops: MapStop[]): number {
  const mainStops = getMainRouteStops(stops);
  if (mainStops.length <= 1) return 0;
  const idx = mainStops.findIndex((s) => s.id === activeStopId);
  if (idx === -1) return 100;
  return Math.round((idx / (mainStops.length - 1)) * 100);
}

export function stepStopId(
  stops: MapStop[],
  currentId: string,
  direction: 'prev' | 'next'
): string {
  if (stops.length === 0) return currentId;
  const idx = stops.findIndex((s) => s.id === currentId);
  if (idx === -1) return stops[0].id;
  if (direction === 'next') {
    return stops[(idx + 1) % stops.length].id;
  }
  return stops[(idx - 1 + stops.length) % stops.length].id;
}
