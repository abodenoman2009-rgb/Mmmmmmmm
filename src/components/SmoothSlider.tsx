import { useCallback, useEffect, useRef, useState } from 'react';
import { computeSliderValueFromPointer } from '../timeline/timelineLogic';

interface SmoothSliderProps {
  id?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  className?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  disabled?: boolean;
  dir?: 'ltr' | 'rtl';
}

export function SmoothSlider({
  id,
  min,
  max,
  step,
  value,
  onChange,
  className = 'w-full',
  ariaLabel,
  ariaLabelledBy,
  disabled = false,
  dir,
}: SmoothSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const rectRef = useRef<{ left: number; width: number; isRtl: boolean } | null>(null);
  const lastEmittedRef = useRef<number>(value);
  const onChangeRef = useRef(onChange);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    lastEmittedRef.current = value;
  }, [value]);

  const safeMax = max > min ? max : min + 1;
  const pct = Math.max(0, Math.min(100, ((value - min) / (safeMax - min)) * 100));

  const readRectAndDirection = (el: HTMLDivElement) => {
    const r = el.getBoundingClientRect();
    const computedDir = dir ?? window.getComputedStyle(el).direction;
    return {
      left: r.left,
      width: r.width,
      isRtl: computedDir === 'rtl',
    };
  };

  const emitFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return;
      const metrics = rectRef.current ?? readRectAndDirection(el);
      const next = computeSliderValueFromPointer(
        clientX,
        metrics.left,
        metrics.width,
        min,
        safeMax,
        step,
        metrics.isRtl
      );
      if (next !== lastEmittedRef.current) {
        lastEmittedRef.current = next;
        onChangeRef.current(next);
      }
    },
    [min, safeMax, step, dir]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault();
    e.stopPropagation();

    const el = trackRef.current;
    if (!el) return;

    activePointerIdRef.current = e.pointerId;
    rectRef.current = readRectAndDirection(el);
    setIsDragging(true);

    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // Fallback for environments without pointer capture support
    }

    el.focus({ preventScroll: true });
    emitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    e.preventDefault();
    emitFromClientX(e.clientX);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    const el = trackRef.current;
    if (el) {
      try {
        if (el.hasPointerCapture(e.pointerId)) {
          el.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
    }
    activePointerIdRef.current = null;
    rectRef.current = null;
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const isRtl = (dir ?? (trackRef.current ? window.getComputedStyle(trackRef.current).direction : 'ltr')) === 'rtl';
    let next: number | null = null;
    const largeStep = Math.max(step, (safeMax - min) / 10);

    switch (e.key) {
      case 'ArrowRight':
        next = value + (isRtl ? -step : step);
        break;
      case 'ArrowLeft':
        next = value + (isRtl ? step : -step);
        break;
      case 'ArrowUp':
        next = value + step;
        break;
      case 'ArrowDown':
        next = value - step;
        break;
      case 'PageUp':
        next = value + largeStep;
        break;
      case 'PageDown':
        next = value - largeStep;
        break;
      case 'Home':
        next = min;
        break;
      case 'End':
        next = safeMax;
        break;
      default:
        return;
    }

    e.preventDefault();
    const clamped = Math.max(min, Math.min(safeMax, Number(next.toFixed(6))));
    const decimals = (step.toString().split('.')[1] || '').length;
    const rounded = Number(clamped.toFixed(Math.min(6, decimals + 1)));
    lastEmittedRef.current = rounded;
    onChangeRef.current(rounded);
  };

  const isRtlView = dir === 'rtl';

  return (
    <div
      ref={trackRef}
      id={id}
      dir={dir}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-valuemin={min}
      aria-valuemax={safeMax}
      aria-valuenow={value}
      aria-disabled={disabled}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onKeyDown={handleKeyDown}
      className={`studio-smooth-slider group relative flex items-center h-8 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#1AE1EE] focus-visible:ring-offset-1 focus-visible:ring-offset-[#18191D] rounded-full ${
        disabled ? 'opacity-45 cursor-not-allowed' : ''
      } ${className}`}
    >
      {/* Track background */}
      <div className="relative w-full h-[5px] rounded-full bg-[#2B2D35] border border-[#383B45] pointer-events-none overflow-hidden">
        {/* Active cyan fill anchored to min side */}
        <div
          style={{
            width: `${pct}%`,
            insetInlineStart: 0,
            position: 'absolute',
          }}
          className="top-0 bottom-0 rounded-full bg-[#1AE1EE]"
        />
      </div>

      {/* Thumb with generous visual response and zero lag while dragging */}
      <div
        style={
          dir
            ? isRtlView
              ? { right: `${pct}%`, transform: `translate(50%, -50%) scale(${isDragging ? 1.25 : 1})` }
              : { left: `${pct}%`, transform: `translate(-50%, -50%) scale(${isDragging ? 1.25 : 1})` }
            : { insetInlineStart: `${pct}%` }
        }
        className={`studio-smooth-thumb pointer-events-none absolute top-1/2 h-4 w-4 rounded-full bg-[#1AE1EE] border-2 border-white shadow-sm ${
          isDragging
            ? 'ring-4 ring-[#1AE1EE]/30 transition-none'
            : 'transition-transform duration-100 group-hover:scale-110'
        }`}
        data-dragging={isDragging ? 'true' : 'false'}
      />
    </div>
  );
}
