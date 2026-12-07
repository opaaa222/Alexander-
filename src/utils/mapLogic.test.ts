import test from 'node:test';
import assert from 'node:assert/strict';
import {
  projectCoordinates,
  buildSvgPath,
  filterMapStops,
  getMainRouteStops,
  getCampaignProgressPercent,
  stepStopId,
  type MapStop,
} from './mapLogic';

const SAMPLE_STOPS: MapStop[] = [
  {
    id: 'pella',
    order: 1,
    nameKa: 'პელა',
    regionKa: 'მაკედონია',
    yearLabel: 'ძვ. წ. 336',
    lat: 40.76,
    lon: 22.52,
    phase: 'west',
    isMainRoute: true,
    summaryKa: 'დასაწყისი',
    metricLabelKa: 'ეტაპი',
    metricValueKa: 'I',
  },
  {
    id: 'gaugamela',
    order: 2,
    nameKa: 'გავგამელა',
    regionKa: 'მესოპოტამია',
    yearLabel: 'ძვ. წ. 331',
    lat: 36.36,
    lon: 43.25,
    phase: 'east',
    isMainRoute: true,
    summaryKa: 'გადამწყვეტი ბრძოლა',
    metricLabelKa: 'ეტაპი',
    metricValueKa: 'II',
  },
  {
    id: 'babylon',
    order: 3,
    nameKa: 'ბაბილონი',
    regionKa: 'ბაბილონეთი',
    yearLabel: 'ძვ. წ. 323',
    lat: 32.54,
    lon: 44.42,
    phase: 'east',
    isMainRoute: true,
    summaryKa: 'დასასრული',
    metricLabelKa: 'ეტაპი',
    metricValueKa: 'III',
  },
  {
    id: 'iberia',
    order: 99,
    nameKa: 'იბერია და კოლხეთი',
    regionKa: 'საქართველო',
    yearLabel: 'ძვ. წ. IV–III სს.',
    lat: 41.95,
    lon: 43.6,
    phase: 'caucasus',
    isMainRoute: false,
    summaryKa: 'კავკასიური კონტექსტი',
    metricLabelKa: 'გავლენა',
    metricValueKa: 'ელინისტური',
  },
];

test('projectCoordinates maps bounds edges accurately', () => {
  const topLeft = projectCoordinates(46, 18);
  assert.deepEqual(topLeft, { x: 0, y: 0 });

  const bottomRight = projectCoordinates(22, 78);
  assert.deepEqual(bottomRight, { x: 1000, y: 540 });

  const mid = projectCoordinates(34, 48);
  assert.deepEqual(mid, { x: 500, y: 270 });
});

test('buildSvgPath generates valid M/L commands', () => {
  assert.equal(buildSvgPath([]), '');
  assert.equal(buildSvgPath([{ x: 10, y: 20 }, { x: 30, y: 40 }]), 'M 10 20 L 30 40');
  assert.equal(buildSvgPath([{ x: 10, y: 20 }, { x: 30, y: 40 }], true), 'M 10 20 L 30 40 Z');
});

test('filterMapStops filters by campaign phase', () => {
  assert.equal(filterMapStops(SAMPLE_STOPS, 'all').length, 4);
  assert.equal(filterMapStops(SAMPLE_STOPS, 'west').length, 1);
  assert.equal(filterMapStops(SAMPLE_STOPS, 'caucasus')[0].id, 'iberia');
});

test('getCampaignProgressPercent calculates progress across main route', () => {
  assert.equal(getCampaignProgressPercent('pella', SAMPLE_STOPS), 0);
  assert.equal(getCampaignProgressPercent('gaugamela', SAMPLE_STOPS), 50);
  assert.equal(getCampaignProgressPercent('babylon', SAMPLE_STOPS), 100);
  assert.equal(getCampaignProgressPercent('iberia', SAMPLE_STOPS), 100);
  assert.equal(getMainRouteStops(SAMPLE_STOPS).length, 3);
});

test('stepStopId cycles forward and backward cleanly', () => {
  assert.equal(stepStopId(SAMPLE_STOPS, 'pella', 'next'), 'gaugamela');
  assert.equal(stepStopId(SAMPLE_STOPS, 'pella', 'prev'), 'iberia');
  assert.equal(stepStopId(SAMPLE_STOPS, 'iberia', 'next'), 'pella');
});
