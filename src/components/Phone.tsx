import type { ReactNode } from "react";

/** Realistic phone frame drawn in CSS. Width in px; height follows a 19.5:9 screen. */
export function Phone({
  width = 300,
  children,
  className = "",
}: {
  width?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[52px] bg-[#0f1713] p-[10px] shadow-[0_40px_80px_-30px_rgb(3_56_35/0.55),0_0_0_1px_rgb(255_255_255/0.06)_inset] ${className}`}
      style={{ width }}
    >
      <div
        aria-hidden="true"
        className="absolute top-[110px] -left-[3px] h-14 w-[3px] rounded-l bg-[#26302b]"
      />
      <div
        aria-hidden="true"
        className="absolute top-[150px] -right-[3px] h-20 w-[3px] rounded-r bg-[#26302b]"
      />
      <div
        className="relative overflow-hidden rounded-[42px] bg-white"
        style={{ aspectRatio: "9 / 19.5" }}
      >
        <div
          aria-hidden="true"
          className="absolute top-2.5 left-1/2 z-20 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-[#0f1713]"
        />
        <div
          className="flex items-center justify-between px-6 pt-3.5 text-[11px] font-semibold text-ink"
          aria-hidden="true"
        >
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-3 rounded-[2px] bg-ink/80" />
            <span className="h-2 w-4 rounded-[3px] border border-ink/70" />
          </span>
        </div>
        <div className="absolute inset-x-0 top-[38px] bottom-0">{children}</div>
      </div>
    </div>
  );
}
