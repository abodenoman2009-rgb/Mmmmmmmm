import {
  ArrowUpCircle,
  Bookmark,
  Bot,
  Building2,
  CircleDot,
  Clapperboard,
  Cpu,
  Disc,
  Droplets,
  Feather,
  Flame,
  Focus,
  Gauge,
  Headphones,
  Heart,
  Home,
  Laugh,
  Layers,
  Megaphone,
  Mic,
  Orbit,
  Phone,
  Play,
  Radio,
  RadioTower,
  RotateCcw,
  Search,
  Shield,
  ShieldCheck,
  Sliders,
  SlidersHorizontal,
  Smile,
  Sparkle,
  Sparkles,
  Speaker,
  Square,
  Star,
  Sun,
  Trash2,
  User,
  UserCheck,
  Volume2,
  VolumeX,
  Wand2,
  Waves,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  FILTER_CATEGORIES,
  FILTERS_CATALOG,
  TONE_WEIGHT_PROFILES,
} from '../audio/filtersCatalog';
import { t } from '../i18n/translations';
import { SmoothSlider } from './SmoothSlider';
import type {
  CustomFilterPreset,
  DspParams,
  FilterCategory,
  FilterDefinition,
  Language,
} from '../types/studio';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  User,
  UserCheck,
  Smile,
  Sparkles,
  Volume2,
  Feather,
  Megaphone,
  ArrowUpCircle,
  Laugh,
  Shield,
  Mic,
  Radio,
  Wand2,
  VolumeX,
  Speaker,
  Sun,
  Sliders,
  Gauge,
  ShieldCheck,
  Focus,
  Waves,
  Sparkle,
  Layers,
  Zap,
  Bot,
  Orbit,
  Phone,
  RadioTower,
  Droplets,
  Building2,
  Home,
  CircleDot,
  Cpu,
  Disc,
  Headphones,
  Clapperboard,
};

interface FiltersPanelProps {
  lang: Language;
  presetCategory?: 'all' | 'human';
  searchOpen?: boolean;
  onSearchOpenChange?: (open: boolean) => void;
  activeFilterIds: string[];
  filterIntensities: Record<string, number>;
  activeToneProfileId: string | null;
  toneStrength: number;
  combineMode: boolean;
  favoriteFilterIds: string[];
  usageCounts: Record<string, number>;
  previewingFilterId: string | null;
  effectiveParams: DspParams;
  bypassDsp: boolean;
  savedPresets: CustomFilterPreset[];
  onToggleFilter: (filterId: string) => void;
  onChangeIntensity: (filterId: string, value: number) => void;
  onSelectToneProfile: (toneId: string | null) => void;
  onChangeToneStrength: (value: number) => void;
  onToggleCombineMode: () => void;
  onToggleFavoriteFilter: (filterId: string) => void;
  onChangeManualParam: (key: keyof Omit<DspParams, 'eq' | 'limiterEnabled'>, value: number) => void;
  onPreviewFilter: (filterId: string) => void;
  onStopPreview: () => void;
  onToggleBypass: () => void;
  onClearAllFilters: () => void;
  onSavePreset: (name: string) => void;
  onApplyPreset: (preset: CustomFilterPreset) => void;
  onDeletePreset: (presetId: string) => void;
}

const PARAM_LABELS: Record<
  string,
  { ar: string; en: string; min: number; max: number; step: number; unit: string }
> = {
  pitch: { ar: 'الطبقة الصوتية', en: 'Pitch', min: -12, max: 12, step: 0.5, unit: 'st' },
  speed: { ar: 'سرعة التشغيل', en: 'Speed', min: 0.5, max: 2, step: 0.05, unit: 'x' },
  stereoWidth: { ar: 'اتساع الستيريو / مونو', en: 'Stereo Width', min: 0, max: 2, step: 0.05, unit: '%' },
  bass: { ar: 'الباس', en: 'Bass', min: -12, max: 12, step: 0.5, unit: 'dB' },
  treble: { ar: 'التريبل', en: 'Treble', min: -12, max: 12, step: 0.5, unit: 'dB' },
  voiceClarity: { ar: 'وضوح الصوت', en: 'Voice Clarity', min: 0, max: 12, step: 0.5, unit: 'dB' },
  noiseReduction: { ar: 'تقليل الضوضاء', en: 'Noise Reduction', min: 0, max: 1, step: 0.05, unit: '%' },
  compressorAmount: { ar: 'الضغط الديناميكي', en: 'Compressor', min: 0, max: 1, step: 0.05, unit: '%' },
  echoMix: { ar: 'نسبة الصدى', en: 'Echo Mix', min: 0, max: 1, step: 0.05, unit: '%' },
  echoDelay: { ar: 'زمن الصدى', en: 'Echo Time', min: 0.05, max: 0.85, step: 0.02, unit: 's' },
  echoFeedback: { ar: 'تكرار الصدى', en: 'Echo Feedback', min: 0, max: 0.75, step: 0.05, unit: '%' },
  reverbMix: { ar: 'نسبة الريفيرب', en: 'Reverb Mix', min: 0, max: 1, step: 0.05, unit: '%' },
  reverbDecay: { ar: 'امتداد الريفيرب', en: 'Reverb Decay', min: 0.3, max: 3.8, step: 0.1, unit: 's' },
  chorusMix: { ar: 'نسبة الكورس', en: 'Chorus Mix', min: 0, max: 1, step: 0.05, unit: '%' },
  chorusRate: { ar: 'سرعة الكورس', en: 'Chorus Rate', min: 0.2, max: 6, step: 0.1, unit: 'Hz' },
  distortion: { ar: 'التشويه', en: 'Drive', min: 0, max: 1, step: 0.05, unit: '%' },
  ringModFreq: { ar: 'تردد التضمين', en: 'Mod Freq', min: 20, max: 800, step: 5, unit: 'Hz' },
  ringModMix: { ar: 'مزج التضمين', en: 'Mod Mix', min: 0, max: 1, step: 0.05, unit: '%' },
  vibratoRate: { ar: 'سرعة الاهتزاز', en: 'Vibrato Rate', min: 0, max: 15, step: 0.5, unit: 'Hz' },
  vibratoDepth: { ar: 'عمق الاهتزاز', en: 'Vibrato Depth', min: 0, max: 1, step: 0.05, unit: '%' },
  highpassHz: { ar: 'فلتر تمرير عالي', en: 'Highpass', min: 20, max: 1000, step: 10, unit: 'Hz' },
  lowpassHz: { ar: 'فلتر تمرير منخفض', en: 'Lowpass', min: 400, max: 20000, step: 100, unit: 'Hz' },
  volume: { ar: 'مستوى الصوت', en: 'Volume', min: 0, max: 2, step: 0.05, unit: '%' },
};

type ViewFilterTab = 'all' | 'featured' | 'popular' | 'favorites' | FilterCategory;

export function FiltersPanel({
  lang,
  presetCategory = 'all',
  searchOpen: controlledSearchOpen,
  onSearchOpenChange,
  activeFilterIds,
  filterIntensities,
  activeToneProfileId,
  toneStrength,
  combineMode,
  favoriteFilterIds,
  usageCounts,
  previewingFilterId,
  effectiveParams,
  bypassDsp,
  savedPresets,
  onToggleFilter,
  onChangeIntensity,
  onSelectToneProfile,
  onChangeToneStrength,
  onToggleCombineMode,
  onToggleFavoriteFilter,
  onChangeManualParam,
  onPreviewFilter,
  onStopPreview,
  onToggleBypass,
  onClearAllFilters,
  onSavePreset,
  onApplyPreset,
  onDeletePreset,
}: FiltersPanelProps) {
  const copy = t(lang);
  const [category, setCategory] = useState<ViewFilterTab>(presetCategory);
  const [localSearchOpen, setLocalSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [presetName, setPresetName] = useState('');
  const [focusedFilterId, setFocusedFilterId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isSearchOpen = controlledSearchOpen ?? localSearchOpen;
  const setSearchOpen = (next: boolean) => {
    setLocalSearchOpen(next);
    onSearchOpenChange?.(next);
  };

  useEffect(() => {
    setCategory(presetCategory);
  }, [presetCategory]);

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = FILTERS_CATALOG.filter((f) => {
      if (category === 'featured' && !f.featuredWeekly) return false;
      if (category === 'favorites' && !favoriteFilterIds.includes(f.id)) return false;
      if (
        category !== 'all' &&
        category !== 'featured' &&
        category !== 'popular' &&
        category !== 'favorites' &&
        f.category !== category
      ) {
        return false;
      }
      if (!q) return true;
      return (
        f.nameAr.toLowerCase().includes(q) ||
        f.nameEn.toLowerCase().includes(q) ||
        f.descriptionAr.toLowerCase().includes(q) ||
        f.descriptionEn.toLowerCase().includes(q)
      );
    });

    if (category === 'popular') {
      list = [...list].sort((a, b) => (usageCounts[b.id] ?? 0) - (usageCounts[a.id] ?? 0));
    }
    return list;
  }, [category, search, favoriteFilterIds, usageCounts]);

  const focusedFilter: FilterDefinition | undefined =
    FILTERS_CATALOG.find((f) => f.id === focusedFilterId && activeFilterIds.includes(f.id)) ??
    FILTERS_CATALOG.find((f) => activeFilterIds.includes(f.id));

  const handleTileClick = (filter: FilterDefinition) => {
    const alreadyActive = activeFilterIds.includes(filter.id);
    if (!alreadyActive) {
      onToggleFilter(filter.id);
      setFocusedFilterId(filter.id);
    } else {
      if (focusedFilterId === filter.id) {
        setDrawerOpen((open) => !open);
      } else {
        setFocusedFilterId(filter.id);
        setDrawerOpen(true);
      }
    }
  };

  const isOriginalHighlighted =
    activeFilterIds.length === 0 && !activeToneProfileId && !bypassDsp;
  const activeToneProfile = TONE_WEIGHT_PROFILES.find((p) => p.id === activeToneProfileId) ?? null;

  return (
    <div className="space-y-3">
      {/* Sub-toolbar matching CapCut editor sheet */}
      <div className="flex items-center justify-between gap-2 pb-1">
        <div className="flex items-center gap-1.5 min-w-0 overflow-x-auto no-scrollbar">
          {/* Search Icon Button */}
          <button
            type="button"
            aria-label={copy.searchFilters}
            aria-expanded={isSearchOpen}
            onClick={() => setSearchOpen(!isSearchOpen)}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
              isSearchOpen || search.trim()
                ? 'bg-[#1AE1EE] text-[#05080D]'
                : 'bg-[#282A30] text-slate-200 hover:bg-[#32353E]'
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Favorites View Toggle */}
          <button
            type="button"
            aria-label={copy.favorites}
            aria-pressed={category === 'favorites'}
            onClick={() =>
              setCategory((prev) => (prev === 'favorites' ? presetCategory : 'favorites'))
            }
            className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
              category === 'favorites'
                ? 'bg-[#282A30] text-[#1AE1EE] ring-1 ring-[#1AE1EE]/60'
                : 'text-slate-300 hover:bg-[#282A30] hover:text-white'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            {(savedPresets.length > 0 || favoriteFilterIds.length > 0) && (
              <span className="absolute -top-0.5 -end-0.5 h-3.5 min-w-3.5 rounded-full bg-[#1AE1EE] px-1 text-[9px] font-bold text-[#05080D] flex items-center justify-center">
                {savedPresets.length + favoriteFilterIds.length}
              </span>
            )}
          </button>

          {/* Single vs Combine Mode Toggle */}
          <button
            type="button"
            aria-pressed={combineMode}
            onClick={onToggleCombineMode}
            title={
              lang === 'ar'
                ? 'تبديل بين استبدال المؤثر تلقائياً أو دمج عدة مؤثرات'
                : 'Toggle Single-Effect Replace vs Multi-Effect Stack'
            }
            className={`inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
              combineMode
                ? 'bg-[#1AE1EE] text-[#05080D]'
                : 'bg-[#282A30] text-slate-200 hover:bg-[#32353E]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? (combineMode ? 'دمج: مفعّل' : 'مؤثر واحد') : (combineMode ? 'Stack' : 'Single')}</span>
          </button>

          <span className="h-4 w-px bg-white/15 shrink-0" aria-hidden="true" />

          {/* Category Tabs */}
          <div
            className="flex items-center gap-2.5 text-xs font-medium"
            role="tablist"
            aria-label="Filter categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === 'all'}
              onClick={() => setCategory('all')}
              className={`py-1.5 whitespace-nowrap shrink-0 transition-colors ${
                category === 'all' ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {lang === 'ar' ? 'الكل' : 'All'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={category === 'featured'}
              onClick={() => setCategory('featured')}
              className={`inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors ${
                category === 'featured'
                  ? 'text-[#1AE1EE] font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Star className="w-3 h-3" />
              <span>{lang === 'ar' ? 'مميز أسبوعياً' : 'Weekly'}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={category === 'popular'}
              onClick={() => setCategory('popular')}
              className={`inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors ${
                category === 'popular'
                  ? 'text-[#1AE1EE] font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Flame className="w-3 h-3" />
              <span>{lang === 'ar' ? 'الأكثر استخداماً' : 'Most Used'}</span>
            </button>
            {FILTER_CATEGORIES.map((cat) => {
              const selected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(cat.id)}
                  className={`py-1.5 whitespace-nowrap shrink-0 transition-colors ${
                    selected ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang === 'ar' ? cat.nameAr : cat.nameEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right/End Quick Action: A/B Compare */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleBypass}
            aria-pressed={bypassDsp}
            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
              bypassDsp
                ? 'bg-amber-500/20 text-amber-300 border border-amber-400/50'
                : 'bg-[#282A30] text-slate-200 hover:bg-[#32353E]'
            }`}
          >
            {bypassDsp
              ? lang === 'ar'
                ? 'أصلي A'
                : 'Dry A'
              : lang === 'ar'
                ? 'معدّل B'
                : 'DSP B'}
          </button>
        </div>
      </div>

      {/* Expandable Search Input */}
      {isSearchOpen && (
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="search"
            value={search}
            autoFocus
            onChange={(e) => setSearch(e.target.value)}
            placeholder={copy.searchFilters}
            aria-label={copy.searchFilters}
            className="w-full rounded-xl border border-white/10 bg-[#282A30] py-2 ps-9 pe-9 text-xs text-white placeholder:text-slate-400 focus:border-[#1AE1EE] focus:outline-none"
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearch('')}
              className="absolute top-1/2 -translate-y-1/2 end-2.5 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* 9 Studio Tone & Weight Profiles Bar */}
      <div className="rounded-xl border border-white/10 bg-[#22242A] p-2.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-slate-200">
            {lang === 'ar' ? 'أوزان ونغمات الصوت' : 'Tone & Weight Profiles'}
          </span>
          {activeToneProfile && (
            <div className="flex items-center gap-2 shrink-0">
              <span id="tone-strength-label" className="text-[10px] text-slate-400">
                {lang === 'ar' ? 'القوة:' : 'Strength:'}
              </span>
              <SmoothSlider
                id="tone-strength-slider"
                min={0.2}
                max={1.5}
                step={0.05}
                value={toneStrength}
                onChange={onChangeToneStrength}
                ariaLabelledBy="tone-strength-label"
                className="w-24"
              />
              <span dir="ltr" className="text-[10px] tabular-nums text-[#1AE1EE]">
                {Math.round(toneStrength * 100)}%
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => onSelectToneProfile(null)}
            aria-pressed={!activeToneProfileId}
            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              !activeToneProfileId
                ? 'bg-white text-[#05080D] font-bold'
                : 'bg-[#282A30] text-slate-300 hover:bg-[#32353E]'
            }`}
          >
            {lang === 'ar' ? 'متوازن' : 'Neutral'}
          </button>
          {TONE_WEIGHT_PROFILES.map((tp) => {
            const selected = activeToneProfileId === tp.id;
            const TpIcon = ICON_MAP[tp.iconName] ?? Sparkles;
            return (
              <button
                key={tp.id}
                type="button"
                onClick={() => onSelectToneProfile(selected ? null : tp.id)}
                aria-pressed={selected}
                title={lang === 'ar' ? tp.descriptionAr : tp.descriptionEn}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selected
                    ? 'bg-[#1AE1EE] text-[#05080D] font-bold'
                    : 'bg-[#282A30] text-slate-200 hover:bg-[#32353E]'
                }`}
              >
                <TpIcon className="w-3 h-3 shrink-0" />
                <span dir="ltr">{tp.nameEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Active Filters Strip with Listen/Stop Preview & Sliders Toggle */}
      {activeFilterIds.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#22242A] px-2.5 py-1.5 border border-white/5">
          {activeFilterIds.map((id) => {
            const flt = FILTERS_CATALOG.find((f) => f.id === id);
            if (!flt) return null;
            const isFocused = focusedFilter?.id === id && drawerOpen;
            return (
              <div
                key={id}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors ${
                  isFocused
                    ? 'bg-[#1AE1EE] text-[#05080D]'
                    : 'bg-[#282A30] text-slate-100 border border-white/10'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setFocusedFilterId(id);
                    setDrawerOpen((open) => (focusedFilter?.id === id ? !open : true));
                  }}
                  className="hover:underline"
                >
                  {lang === 'ar' ? flt.nameAr : flt.nameEn}
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${flt.nameEn}`}
                  onClick={() => onToggleFilter(id)}
                  className="opacity-75 hover:opacity-100"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            );
          })}

          {focusedFilter && (
            <div className="ms-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  previewingFilterId === focusedFilter.id
                    ? onStopPreview()
                    : onPreviewFilter(focusedFilter.id)
                }
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  previewingFilterId === focusedFilter.id
                    ? 'bg-red-500 text-white hover:bg-red-400'
                    : 'bg-[#1AE1EE] text-[#05080D] hover:bg-[#3CEBF6]'
                }`}
              >
                {previewingFilterId === focusedFilter.id ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    <span>{copy.stop}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>{copy.preview}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen((o) => !o)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#282A30] px-2 py-1 text-[11px] font-medium text-slate-200 hover:bg-[#32353E]"
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span>{lang === 'ar' ? 'ضبط' : 'Tune'}</span>
              </button>
              <button
                type="button"
                aria-label={lang === 'ar' ? 'إلغاء الكل' : 'Reset'}
                onClick={() => {
                  onClearAllFilters();
                  setDrawerOpen(false);
                }}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Inline Collapsible Independent Parameter Sliders Drawer */}
      {drawerOpen && focusedFilter && (
        <div className="rounded-xl border border-white/15 bg-[#22242A] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-xs sm:text-sm font-semibold text-white truncate">
                  {lang === 'ar' ? focusedFilter.nameAr : focusedFilter.nameEn}
                </h3>
                <span className="text-[11px] text-slate-400 truncate">
                  {lang === 'ar' ? focusedFilter.nameEn : focusedFilter.nameAr}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                {lang === 'ar' ? focusedFilter.descriptionAr : focusedFilter.descriptionEn}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onToggleFavoriteFilter(focusedFilter.id)}
                aria-pressed={favoriteFilterIds.includes(focusedFilter.id)}
                aria-label={lang === 'ar' ? 'تفضيل الفلتر' : 'Favorite filter'}
                className={`rounded-lg p-1.5 border border-white/10 ${
                  favoriteFilterIds.includes(focusedFilter.id)
                    ? 'bg-rose-500/20 text-rose-400 border-rose-400/40'
                    : 'bg-[#282A30] text-slate-300 hover:text-white'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    favoriteFilterIds.includes(focusedFilter.id) ? 'fill-current' : ''
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={() =>
                  previewingFilterId === focusedFilter.id
                    ? onStopPreview()
                    : onPreviewFilter(focusedFilter.id)
                }
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold ${
                  previewingFilterId === focusedFilter.id
                    ? 'bg-red-500 text-white hover:bg-red-400'
                    : 'bg-[#1AE1EE] text-[#05080D] hover:bg-[#3CEBF6]'
                }`}
              >
                {previewingFilterId === focusedFilter.id ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    <span>{copy.stop}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>{copy.preview}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onToggleFilter(focusedFilter.id);
                  setDrawerOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-[#282A30] border border-white/10 px-2.5 py-1.5 text-[11px] font-medium text-red-300 hover:bg-red-950/50"
              >
                <X className="w-3 h-3" />
                <span>{lang === 'ar' ? 'إزالة' : 'Remove'}</span>
              </button>
              <button
                type="button"
                aria-label="Collapse parameters"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-[#282A30] hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Intensity + Individual DSP Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
            <div className="space-y-0.5">
              <div className="flex items-center justify-between text-[11px]">
                <span id="focused-filter-intensity-label" className="text-slate-200 font-medium">
                  {lang === 'ar' ? 'قوة الفلتر' : 'Filter Strength'}
                </span>
                <span dir="ltr" className="tabular-nums text-[#1AE1EE]">
                  {Math.round((filterIntensities[focusedFilter.id] ?? 1) * 100)}%
                </span>
              </div>
              <SmoothSlider
                id="focused-filter-intensity"
                min={0.2}
                max={1.5}
                step={0.05}
                value={filterIntensities[focusedFilter.id] ?? 1}
                onChange={(val) => onChangeIntensity(focusedFilter.id, val)}
                ariaLabelledBy="focused-filter-intensity-label"
                className="w-full"
              />
            </div>

            {focusedFilter.adjustableKeys.map((key) => {
              const meta = PARAM_LABELS[key];
              if (!meta) return null;
              const val = effectiveParams[key] as number;
              const displayVal =
                meta.unit === '%' ? `${Math.round(val * 100)}%` : `${val.toFixed(1)} ${meta.unit}`;

              return (
                <div key={key} className="space-y-0.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span id={`filter-param-label-${key}`} className="text-slate-200 font-medium">
                      {lang === 'ar' ? meta.ar : meta.en}
                    </span>
                    <span dir="ltr" className="tabular-nums text-[#1AE1EE]">
                      {displayVal}
                    </span>
                  </div>
                  <SmoothSlider
                    id={`filter-param-${key}`}
                    min={meta.min}
                    max={meta.max}
                    step={meta.step}
                    value={val}
                    onChange={(next) => onChangeManualParam(key, next)}
                    ariaLabelledBy={`filter-param-label-${key}`}
                    className="w-full"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content: Saved Combos + Favorite Filters + Tile Grid */}
      {category === 'favorites' && (
        <div className="space-y-3 pb-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!presetName.trim()) return;
              onSavePreset(presetName.trim());
              setPresetName('');
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
              placeholder={
                lang === 'ar' ? 'اسم التوليفة المفضلة لحفظ الإعدادات الحالية...' : 'Favorite preset name...'
              }
              aria-label={lang === 'ar' ? 'اسم التوليفة المفضلة' : 'Favorite preset name'}
              className="flex-1 rounded-xl border border-white/10 bg-[#282A30] px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-[#1AE1EE] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!presetName.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1AE1EE] px-3.5 py-2 text-xs font-bold text-[#05080D] hover:bg-[#3CEBF6] disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{copy.saveFavorite}</span>
            </button>
          </form>

          {savedPresets.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {savedPresets.map((preset) => (
                <div
                  key={preset.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#282A30] p-3 border border-white/10"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">{preset.name}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {preset.activeFilterIds.length} {lang === 'ar' ? 'فلاتر مدمجة' : 'combined filters'}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onApplyPreset(preset)}
                      className="rounded-lg bg-[#1AE1EE] px-2.5 py-1.5 text-[11px] font-bold text-[#05080D] hover:bg-[#3CEBF6]"
                    >
                      {lang === 'ar' ? 'تطبيق' : 'Apply'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeletePreset(preset.id)}
                      aria-label={`Delete preset ${preset.name}`}
                      className="rounded-lg bg-[#18191D] p-1.5 text-slate-400 hover:text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {category === 'favorites' && filteredList.length === 0 && savedPresets.length === 0 ? (
        <div className="rounded-xl bg-[#282A30]/70 p-6 text-center text-xs text-slate-400">
          {lang === 'ar'
            ? 'لا توجد فلاتر أو توليفات مفضلة بعد. اضغط على علامة القلب على أي فلتر أو احفظ توليفة أعلاه.'
            : 'No favorite filters or presets yet. Tap the heart icon or save a combo above.'}
        </div>
      ) : (
        <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2">
          {/* Tile 0: Original / Bypass */}
          {category !== 'favorites' && (
            <button
              type="button"
              onClick={() => {
                onClearAllFilters();
                setDrawerOpen(false);
              }}
              aria-pressed={isOriginalHighlighted}
              className={`aspect-square rounded-xl bg-[#282A30] hover:bg-[#32353E] flex flex-col items-center justify-center p-2 transition-all ${
                isOriginalHighlighted ? 'border-2 border-white shadow-md' : 'border border-white/5'
              }`}
            >
              <span className="text-xs sm:text-[13px] font-semibold text-white">
                {lang === 'ar' ? 'أصلي' : 'Original'}
              </span>
            </button>
          )}

          {/* Real DSP Filter Tiles */}
          {filteredList.map((filter) => {
            const isActive = activeFilterIds.includes(filter.id) && !bypassDsp;
            const isFav = favoriteFilterIds.includes(filter.id);
            const IconComp = ICON_MAP[filter.iconName] ?? Sliders;

            return (
              <div
                key={filter.id}
                className={`group relative aspect-square rounded-xl bg-[#282A30] hover:bg-[#32353E] transition-all overflow-hidden ${
                  isActive ? 'border-2 border-white shadow-md' : 'border border-white/5'
                }`}
              >
                <button
                  type="button"
                  aria-pressed={isActive}
                  title={`${filter.nameAr} — ${filter.descriptionAr}`}
                  onClick={() => handleTileClick(filter)}
                  className="w-full h-full flex flex-col items-center justify-center p-2"
                >
                  <div
                    className={`flex flex-col items-center justify-center gap-1 transition-opacity ${
                      isActive ? 'opacity-25' : 'opacity-100'
                    }`}
                  >
                    <IconComp className="w-4 h-4 text-[#1AE1EE] shrink-0" />
                    <span className="text-[11px] sm:text-xs font-medium text-slate-100 leading-tight text-center line-clamp-2">
                      {lang === 'ar' ? filter.nameAr : filter.nameEn}
                    </span>
                  </div>
                </button>

                {/* Weekly star badge */}
                {filter.featuredWeekly && !isActive && (
                  <span
                    title={lang === 'ar' ? 'مميز أسبوعياً' : 'Featured Weekly'}
                    className="absolute top-1.5 start-1.5 text-amber-400 pointer-events-none"
                  >
                    <Star className="w-2.5 h-2.5 fill-current" />
                  </span>
                )}

                {/* Favorite heart button */}
                <button
                  type="button"
                  aria-label={`${isFav ? 'Unfavorite' : 'Favorite'} ${filter.nameEn}`}
                  aria-pressed={isFav}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavoriteFilter(filter.id);
                  }}
                  className={`absolute top-1 end-1 rounded-full p-1 transition-opacity ${
                    isFav
                      ? 'text-rose-400 opacity-100'
                      : 'text-slate-400 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-rose-300'
                  }`}
                >
                  <Heart className={`w-3 h-3 ${isFav ? 'fill-current' : ''}`} />
                </button>

                {/* Centered white SlidersHorizontal icon overlay matching screenshot */}
                {isActive && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <SlidersHorizontal className="w-6 h-6 text-white drop-shadow" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
