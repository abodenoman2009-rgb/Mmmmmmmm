import {
  Activity,
  AlertTriangle,
  Bell,
  Bot,
  Camera,
  Clapperboard,
  CloudRain,
  Compass,
  Cpu,
  Disc,
  Feather,
  Flame,
  Gamepad2,
  Ghost,
  Headphones,
  Heart,
  HeartPulse,
  Lightbulb,
  Megaphone,
  MessageCircle,
  Mic,
  Music,
  Orbit,
  Phone,
  Play,
  Plus,
  Radio,
  RadioTower,
  Search,
  Sliders,
  Smile,
  Sparkle,
  Sparkles,
  Speaker,
  Square,
  Star,
  TrendingUp,
  Trophy,
  Upload,
  Users,
  Waves,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { SFX_CATEGORIES, SFX_LIBRARY } from '../audio/sfxSynthesizer';
import type { Language, SfxCategory, SfxDefinition } from '../types/studio';

const SFX_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity,
  AlertTriangle,
  Bell,
  Bot,
  Camera,
  Clapperboard,
  CloudRain,
  Compass,
  Cpu,
  Disc,
  Feather,
  Gamepad2,
  Ghost,
  Headphones,
  HeartPulse,
  Lightbulb,
  Megaphone,
  MessageCircle,
  Mic,
  Music,
  Orbit,
  Phone,
  Radio,
  RadioTower,
  Sliders,
  Smile,
  Sparkle,
  Sparkles,
  Speaker,
  TrendingUp,
  Trophy,
  Users,
  Waves,
  Wind,
  Zap,
};

interface SfxLibraryPanelProps {
  lang: Language;
  customSfxItems: SfxDefinition[];
  favoriteSfxIds: string[];
  usageCounts: Record<string, number>;
  previewingSfxId: string | null;
  onPreviewSfx: (sfx: SfxDefinition) => void;
  onStopPreview: () => void;
  onAddSfxToTimeline: (sfx: SfxDefinition) => void;
  onToggleFavoriteSfx: (sfxId: string) => void;
  onImportCustomSfx: (file: File) => Promise<void>;
}

type SfxFilterTab = 'all' | 'featured' | 'popular' | 'favorites' | SfxCategory;

export function SfxLibraryPanel({
  lang,
  customSfxItems,
  favoriteSfxIds,
  usageCounts,
  previewingSfxId,
  onPreviewSfx,
  onStopPreview,
  onAddSfxToTimeline,
  onToggleFavoriteSfx,
  onImportCustomSfx,
}: SfxLibraryPanelProps) {
  const [activeCategory, setActiveCategory] = useState<SfxFilterTab>('all');
  const [search, setSearch] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const customInputRef = useRef<HTMLInputElement | null>(null);

  const allItems = useMemo(() => [...customSfxItems, ...SFX_LIBRARY], [customSfxItems]);

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = allItems.filter((item) => {
      if (activeCategory === 'featured' && !item.featuredWeekly) return false;
      if (activeCategory === 'favorites' && !favoriteSfxIds.includes(item.id)) return false;
      if (
        activeCategory !== 'all' &&
        activeCategory !== 'featured' &&
        activeCategory !== 'popular' &&
        activeCategory !== 'favorites' &&
        item.category !== activeCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.nameAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.descriptionAr.toLowerCase().includes(q) ||
        item.descriptionEn.toLowerCase().includes(q)
      );
    });

    if (activeCategory === 'popular') {
      list = [...list].sort((a, b) => (usageCounts[b.id] ?? 0) - (usageCounts[a.id] ?? 0));
    }
    return list;
  }, [allItems, activeCategory, search, favoriteSfxIds, usageCounts]);

  const handleAction = async (sfx: SfxDefinition, fn: (s: SfxDefinition) => void | Promise<void>) => {
    setBusyId(sfx.id);
    try {
      await fn(sfx);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-3">
      <input
        ref={customInputRef}
        type="file"
        accept=".wav,.mp3,.ogg,.m4a,.aac,audio/*"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          setImporting(true);
          try {
            await onImportCustomSfx(file);
            setActiveCategory('custom');
          } finally {
            setImporting(false);
          }
        }}
      />

      {/* Search + Custom Import + Quick Filters */}
      <div className="rounded-xl border border-white/10 bg-[#22242A] p-3 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'ar' ? 'ابحث باسم المؤثر أو الفئة...' : 'Search SFX by name or style...'}
              aria-label={lang === 'ar' ? 'ابحث عن مؤثر صوتي' : 'Search SFX'}
              className="w-full rounded-xl border border-white/10 bg-[#282A30] py-2 ps-9 pe-8 text-xs text-white placeholder:text-slate-400 focus:border-[#1AE1EE] focus:outline-none"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear SFX search"
                onClick={() => setSearch('')}
                className="absolute top-1/2 -translate-y-1/2 end-2.5 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            disabled={importing}
            onClick={() => customInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#282A30] border border-[#1AE1EE]/40 px-3 py-2 text-xs font-semibold text-[#1AE1EE] hover:bg-[#32353E] whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>
              {importing
                ? lang === 'ar'
                  ? 'جاري الإضافة...'
                  : 'Importing...'
                : lang === 'ar'
                  ? 'استيراد مؤثر (WAV/MP3/OGG)'
                  : 'Import Audio (WAV/MP3/OGG)'}
            </span>
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeCategory === 'all'
                ? 'bg-[#1AE1EE] text-[#05080D] font-bold'
                : 'bg-[#282A30] text-slate-300 hover:bg-[#32353E]'
            }`}
          >
            {lang === 'ar' ? `الكل (${allItems.length})` : `All (${allItems.length})`}
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('featured')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeCategory === 'featured'
                ? 'bg-[#1AE1EE] text-[#05080D] font-bold'
                : 'bg-[#282A30] text-amber-300 hover:bg-[#32353E]'
            }`}
          >
            <Star className="w-3 h-3" />
            <span>{lang === 'ar' ? 'مميز أسبوعياً' : 'Weekly'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('popular')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeCategory === 'popular'
                ? 'bg-[#1AE1EE] text-[#05080D] font-bold'
                : 'bg-[#282A30] text-slate-300 hover:bg-[#32353E]'
            }`}
          >
            <Flame className="w-3 h-3" />
            <span>{lang === 'ar' ? 'الأكثر استخداماً' : 'Most Used'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('favorites')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeCategory === 'favorites'
                ? 'bg-[#1AE1EE] text-[#05080D] font-bold'
                : 'bg-[#282A30] text-rose-300 hover:bg-[#32353E]'
            }`}
          >
            <Heart className="w-3 h-3" />
            <span>
              {lang === 'ar' ? `المفضلة (${favoriteSfxIds.length})` : `Favorites (${favoriteSfxIds.length})`}
            </span>
          </button>

          {SFX_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-[#1AE1EE] text-[#05080D] font-bold'
                  : 'bg-[#282A30] text-slate-300 hover:bg-[#32353E]'
              }`}
            >
              {lang === 'ar' ? cat.nameAr : cat.nameEn}
            </button>
          ))}
        </div>
      </div>

      {/* SFX Cards */}
      {items.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#22242A] p-8 text-center text-xs text-slate-400">
          {activeCategory === 'custom'
            ? lang === 'ar'
              ? 'لم تستورد أي مؤثرات خارجية بعد. اضغط "استيراد مؤثر" لإضافة WAV أو MP3 أو OGG.'
              : 'No custom audio imported yet. Click Import Audio above to add WAV, MP3, or OGG.'
            : lang === 'ar'
              ? 'لا توجد مؤثرات مطابقة لبحثك في هذه الفئة.'
              : 'No sound effects match your search in this category.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map((sfx) => {
            const catMeta = SFX_CATEGORIES.find((c) => c.id === sfx.category);
            const IconComp = SFX_ICON_MAP[sfx.iconName] ?? Music;
            const isBusy = busyId === sfx.id;
            const isPlayingThis = previewingSfxId === sfx.id;
            const isFav = favoriteSfxIds.includes(sfx.id);

            return (
              <div
                key={sfx.id}
                className={`flex flex-col justify-between gap-2.5 rounded-xl border p-3.5 transition-colors ${
                  isPlayingThis
                    ? 'border-[#1AE1EE] bg-[#242C36]'
                    : 'border-white/10 bg-[#282A30]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#18191D] border border-white/10 text-[#1AE1EE]">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs sm:text-sm font-semibold text-white truncate">
                          {lang === 'ar' ? sfx.nameAr : sfx.nameEn}
                        </span>
                        {sfx.featuredWeekly && (
                          <Star className="w-3 h-3 text-amber-400 fill-current shrink-0" />
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-400 line-clamp-2">
                        {lang === 'ar' ? sfx.descriptionAr : sfx.descriptionEn}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label={`${isFav ? 'Unfavorite' : 'Favorite'} ${sfx.nameEn}`}
                    aria-pressed={isFav}
                    onClick={() => onToggleFavoriteSfx(sfx.id)}
                    className={`rounded-lg p-1.5 shrink-0 transition-colors ${
                      isFav ? 'text-rose-400 bg-rose-500/15' : 'text-slate-400 hover:text-rose-300'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/5">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 min-w-0">
                    <span className="truncate">{lang === 'ar' ? catMeta?.nameAr : catMeta?.nameEn}</span>
                    <span aria-hidden="true">·</span>
                    <span dir="ltr" className="tabular-nums shrink-0">{sfx.duration.toFixed(1)}s</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        isPlayingThis ? onStopPreview() : handleAction(sfx, onPreviewSfx)
                      }
                      aria-label={isPlayingThis ? `Stop ${sfx.nameEn}` : `Preview ${sfx.nameEn}`}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        isPlayingThis
                          ? 'border-red-400/60 bg-red-500 text-white hover:bg-red-400'
                          : 'border-white/10 bg-[#18191D] text-slate-200 hover:border-[#1AE1EE]/60 hover:text-[#1AE1EE]'
                      }`}
                    >
                      {isPlayingThis ? (
                        <>
                          <Square className="w-3 h-3 fill-current" />
                          <span>{lang === 'ar' ? 'إيقاف' : 'Stop'}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3" />
                          <span>{lang === 'ar' ? 'سماع' : 'Play'}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleAction(sfx, onAddSfxToTimeline)}
                      aria-label={`Add ${sfx.nameEn} to timeline`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#1AE1EE] px-2.5 py-1.5 text-xs font-bold text-[#05080D] hover:bg-[#3CEBF6]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'إضافة' : 'Add'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
