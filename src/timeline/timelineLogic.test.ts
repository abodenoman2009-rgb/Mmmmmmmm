import test from 'node:test';
import assert from 'node:assert/strict';
import type { TimelineClip } from '../types/studio';
import {
  computeSliderValueFromPointer,
  createDefaultTracks,
  duplicateClip,
  getNextRepeatMode,
  getTimelineDuration,
  mergeWithNextClipOnTrack,
  moveClip,
  resolvePlaybackEndAction,
  splitClipAtTime,
  trimClip,
} from './timelineLogic';

const sampleClip: TimelineClip = {
  id: 'clip-1',
  trackId: 'track-video-audio',
  assetId: 'asset-1',
  name: 'Vocal Take',
  startTime: 1,
  offset: 0,
  duration: 4,
  sourceDuration: 10,
  volume: 1,
  fadeIn: 0.2,
  fadeOut: 0.2,
  muted: false,
  color: '#0EA5E9',
  waveformPeaks: [0.2, 0.4, 0.8, 0.6],
};

test('splitClipAtTime splits clip cleanly into two contiguous clips', () => {
  const result = splitClipAtTime([sampleClip], 'clip-1', 3);
  assert.equal(result.length, 2);
  assert.equal(result[0].duration, 2);
  assert.equal(result[1].startTime, 3);
  assert.equal(result[1].offset, 2);
  assert.equal(result[1].duration, 2);
});

test('trimClip respects source bounds and minimum duration', () => {
  const trimmedEnd = trimClip([sampleClip], 'clip-1', 'end', -1.5);
  assert.equal(trimmedEnd[0].duration, 2.5);

  const trimmedStart = trimClip([sampleClip], 'clip-1', 'start', 1);
  assert.equal(trimmedStart[0].startTime, 2);
  assert.equal(trimmedStart[0].offset, 1);
  assert.equal(trimmedStart[0].duration, 3);
});

test('moveClip clamps negative startTime to zero', () => {
  const moved = moveClip([sampleClip], 'clip-1', -4, 'track-music-1');
  assert.equal(moved[0].startTime, 0);
  assert.equal(moved[0].trackId, 'track-music-1');
});

test('duplicateClip and mergeWithNextClipOnTrack maintain track consistency', () => {
  const duped = duplicateClip([sampleClip], 'clip-1');
  assert.equal(duped.length, 2);
  assert.ok(duped[1].startTime > 5);

  const merged = mergeWithNextClipOnTrack(duped, 'clip-1');
  assert.equal(merged.length, 1);
  assert.ok(merged[0].duration >= 8);
});

test('getTimelineDuration accounts for track syncOffset', () => {
  const tracks = createDefaultTracks();
  tracks[1].syncOffset = 1.5;
  const dur = getTimelineDuration([sampleClip], tracks);
  assert.equal(dur, 6.5);
});

test('getNextRepeatMode cycles off -> infinite -> once -> off', () => {
  assert.equal(getNextRepeatMode('off'), 'infinite');
  assert.equal(getNextRepeatMode('infinite'), 'once');
  assert.equal(getNextRepeatMode('once'), 'off');
});

test('resolvePlaybackEndAction handles off, once, and infinite modes accurately', () => {
  assert.deepEqual(resolvePlaybackEndAction('off', 0), { action: 'stop', nextCompletedLoops: 0 });

  assert.deepEqual(resolvePlaybackEndAction('once', 0), { action: 'loop', nextCompletedLoops: 1 });
  assert.deepEqual(resolvePlaybackEndAction('once', 1), { action: 'stop', nextCompletedLoops: 0 });

  for (let i = 0; i < 6; i++) {
    assert.deepEqual(resolvePlaybackEndAction('infinite', i), {
      action: 'loop',
      nextCompletedLoops: i + 1,
    });
  }
});

test('computeSliderValueFromPointer maps LTR, RTL, clamping, steps, and zero-width safely', () => {
  // LTR midpoint and edges
  assert.equal(computeSliderValueFromPointer(150, 100, 100, 0, 1, 0.05, false), 0.5);
  assert.equal(computeSliderValueFromPointer(40, 100, 100, -12, 12, 0.5, false), -12);
  assert.equal(computeSliderValueFromPointer(260, 100, 100, -12, 12, 0.5, false), 12);

  // RTL direction mirrors horizontal progress
  assert.equal(computeSliderValueFromPointer(100, 100, 100, 0, 1, 0.05, true), 1);
  assert.equal(computeSliderValueFromPointer(200, 100, 100, 0, 1, 0.05, true), 0);
  assert.equal(computeSliderValueFromPointer(175, 100, 100, 0, 1, 0.05, true), 0.25);

  // Zero/invalid rect width falls back cleanly to min
  assert.equal(computeSliderValueFromPointer(120, 100, 0, 0.2, 1.5, 0.05, false), 0.2);

  // Step rounding stays clean without floating-point artifacts
  assert.equal(computeSliderValueFromPointer(133, 100, 100, 0, 1, 0.05, false), 0.35);
});
