/** Clean pixel-accented Q&A stack illustration matching BRB's moss/honey/forest palette. */
export function FaqIllustration() {
  return (
    <div
      aria-hidden="true"
      className="grid gap-2.5 rounded-[26px] border border-[var(--ld-line)] bg-[var(--ld-tray)] p-3"
    >
      {/* Question bubble */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--ld-line)] bg-[var(--ld-paper)] p-3.5 shadow-sm">
        <span className="font-pixel grid size-7 shrink-0 place-items-center rounded-lg bg-[#f4ebd3] text-xs text-[#7a5812]">
          ?
        </span>
        <div className="grid flex-1 gap-1.5 pt-0.5">
          <span className="h-2 w-4/5 rounded-sm bg-[var(--ld-ink)]/80" />
          <span className="h-1.5 w-3/5 rounded-sm bg-[var(--ld-line)]" />
        </div>
      </div>

      {/* Answer bubble */}
      <div className="ml-5 flex items-start gap-2.5 rounded-2xl bg-[#132016] p-3.5 text-[#f4f8ee] shadow-sm">
        <span className="font-pixel grid size-7 shrink-0 place-items-center rounded-lg bg-[#253f2a] text-xs text-[#7fe395]">
          ✓
        </span>
        <div className="grid flex-1 gap-1.5 pt-0.5">
          <span className="h-2 w-full rounded-sm bg-[#d9e8d5]/85" />
          <span className="h-1.5 w-4/5 rounded-sm bg-[#4f7254]" />
          <span className="h-1.5 w-2/5 rounded-sm bg-[#e8bf60]" />
        </div>
      </div>

      {/* Status strip */}
      <div className="flex items-center justify-between px-1 pt-0.5">
        <span className="font-pixel text-[10px] tracking-wider text-[var(--ld-muted)] uppercase">
          Open source · inspectable
        </span>
        <div className="flex gap-1">
          <span className="size-1.5 rounded-[1px] bg-[var(--ld-live)]" />
          <span className="size-1.5 rounded-[1px] bg-[var(--honey-top)]" />
          <span className="size-1.5 rounded-[1px] bg-[var(--ld-line)]" />
        </div>
      </div>
    </div>
  );
}
