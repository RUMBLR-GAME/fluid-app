"use client";

/**
 * iOS-style status bar overlay.
 * Always shows 9:41 (iconic Apple time) + signal bars + 5G + battery.
 * Sits absolutely at top so it overlays screen content.
 */
export function StatusBar() {
  return (
    <div
      className="absolute top-0 inset-x-0 z-50 h-[44px] flex items-center justify-between px-7 pointer-events-none"
      aria-hidden="true"
    >
      <span className="text-[15px] font-semibold tabular text-white">9:41</span>
      <div className="flex items-center gap-1.5 text-white">
        {/* Signal bars */}
        <span className="flex items-end gap-[1.5px] h-3">
          <span className="w-[3px] h-1 bg-white rounded-[0.5px]" />
          <span className="w-[3px] h-1.5 bg-white rounded-[0.5px]" />
          <span className="w-[3px] h-2 bg-white rounded-[0.5px]" />
          <span className="w-[3px] h-2.5 bg-white rounded-[0.5px]" />
        </span>
        {/* 5G */}
        <span className="text-[12px] font-semibold ml-1">5G</span>
        {/* Battery */}
        <span className="relative ml-1.5 inline-flex items-center">
          <span className="w-[24px] h-[11px] border border-white rounded-[3px] relative">
            <span className="absolute inset-[1.5px] bg-white rounded-[1.5px]" />
          </span>
          <span className="w-[1.5px] h-[4px] bg-white rounded-r-sm ml-[1px]" />
        </span>
      </div>
    </div>
  );
}
