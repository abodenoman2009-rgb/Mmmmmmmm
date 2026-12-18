import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyToneWeightProfile,
  computeEffectiveDspParams,
  computeWaveformPeaks,
  createDistortionCurve,
  DEFAULT_DSP_PARAMS,
  encodePcmWav,
  formatTimecode,
  generateImpulseResponseSamples,
  semitonesToRate,
} from './dspMath';
import {
  FILTER_CATEGORIES,
  FILTERS_CATALOG,
  getFilterById,
  getToneProfileById,
  TONE_WEIGHT_PROFILES,
} from './filtersCatalog';
import { SFX_CATEGORIES, SFX_LIBRARY } from './sfxSynthesizer';

test('filters catalog includes 40+ DSP presets across 10 categories and 9 studio tone weight profiles', () => {
  assert.ok(FILTERS_CATALOG.length >= 40);
  assert.equal(FILTER_CATEGORIES.length, 10);
  assert.equal(TONE_WEIGHT_PROFILES.length, 9);
  for (const cat of FILTER_CATEGORIES) {
    assert.ok(
      FILTERS_CATALOG.some((f) => f.category === cat.id),
      `Expected category ${cat.id} to have at least 1 filter`
    );
  }
});

test('SFX library covers studio categories with icons and descriptions', () => {
  assert.ok(SFX_LIBRARY.length >= 40);
  assert.equal(SFX_CATEGORIES.length, 17);
  for (const sfx of SFX_LIBRARY) {
    assert.ok(sfx.nameAr.length > 0);
    assert.ok(sfx.descriptionAr.length > 0);
    assert.ok(sfx.iconName.length > 0);
  }
});

test('computeEffectiveDspParams blends active filters, tone weight profile, and stereoWidth safely', () => {
  const deep = getFilterById('deep-human')!;
  const echo = getFilterById('echo')!;
  const spatial = getToneProfileById('tone-cinematic-voice')!;

  const effective = computeEffectiveDspParams(
    [deep, echo],
    { 'deep-human': 1, echo: 0.5 },
    { ...DEFAULT_DSP_PARAMS, pitch: -1, volume: 1.2 },
    spatial,
    1.0
  );

  assert.ok(effective.pitch < -5);
  assert.equal(effective.volume, 1.2);
  assert.ok(effective.echoMix > 0.2);
  assert.ok(effective.bass > 5);
  assert.ok(effective.stereoWidth > 1.3 && effective.stereoWidth <= 2);
  assert.equal(effective.limiterEnabled, true);

  const mono = applyToneWeightProfile({ ...DEFAULT_DSP_PARAMS, stereoWidth: 0 }, null, 1);
  assert.equal(mono.stereoWidth, 0);
});

test('generateImpulseResponseSamples produces deterministic stereo IR buffers', () => {
  const [l1, r1] = generateImpulseResponseSamples(48000, 1.5, 2.4);
  const [l2, r2] = generateImpulseResponseSamples(48000, 1.5, 2.4);
  assert.equal(l1.length, Math.floor(48000 * 1.5));
  assert.equal(r1.length, l1.length);
  assert.equal(l1[100], l2[100]);
  assert.notEqual(l1[500], r1[500]);
});

test('encodePcmWav produces valid RIFF WAVE headers for both 16-bit and 24-bit PCM', () => {
  const left = new Float32Array([0, 0.5, -0.5, 1]);
  const right = new Float32Array([0, -0.5, 0.5, -1]);

  const wav16 = encodePcmWav([left, right], 48000, 16);
  const view16 = new DataView(wav16.buffer);
  assert.equal(String.fromCharCode(...wav16.slice(0, 4)), 'RIFF');
  assert.equal(String.fromCharCode(...wav16.slice(8, 12)), 'WAVE');
  assert.equal(view16.getUint32(24, true), 48000);
  assert.equal(view16.getUint16(34, true), 16);
  assert.equal(wav16.length, 44 + 4 * 2 * 2);

  const wav24 = encodePcmWav([left, right], 48000, 24);
  const view24 = new DataView(wav24.buffer);
  assert.equal(String.fromCharCode(...wav24.slice(0, 4)), 'RIFF');
  assert.equal(view24.getUint32(24, true), 48000);
  assert.equal(view24.getUint16(34, true), 24);
  assert.equal(wav24.length, 44 + 4 * 2 * 3);
});

test('semitonesToRate, distortion curve, peaks, and timecode formatting work accurately', () => {
  assert.equal(semitonesToRate(12), 2);
  assert.equal(semitonesToRate(-12), 0.5);
  const curve = createDistortionCurve(0.6);
  assert.equal(curve.length, 1024);
  const peaks = computeWaveformPeaks(new Float32Array([0.1, -0.9, 0.2, 0.4]), 2);
  assert.equal(peaks.length, 2);
  assert.equal(peaks[0], 0.9);
  assert.equal(formatTimecode(65.42), '01:05.42');
});
