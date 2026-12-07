import React, { useEffect, useState } from 'react';

export type SoftKeyboardMode = 'text' | 'email' | 'password';

interface MobileSoftKeyboardProps {
  open: boolean;
  mode: SoftKeyboardMode;
  fieldLabel?: string;
  onKeyPress: (char: string) => void;
  onBackspace: () => void;
  onDone: () => void;
  onDismiss: () => void;
}

const ALPHA_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

const SYMBOL_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['@', '#', '$', '_', '&', '-', '+', '(', ')', '/'],
  ['*', '"', "'", ':', ';', '!', '?'],
];

export const MobileSoftKeyboard: React.FC<MobileSoftKeyboardProps> = ({
  open,
  mode,
  fieldLabel,
  onKeyPress,
  onBackspace,
  onDone,
  onDismiss,
}) => {
  const [shift, setShift] = useState(mode === 'text');
  const [symbols, setSymbols] = useState(false);

  useEffect(() => {
    setSymbols(false);
    setShift(mode === 'text');
  }, [mode, open]);

  if (!open) return null;

  const preventFocusLoss = (e: React.PointerEvent | React.MouseEvent) => {
    e.preventDefault();
  };

  const handleChar = (raw: string) => {
    const ch = !symbols && shift ? raw.toUpperCase() : raw;
    onKeyPress(ch);
    if (!symbols && shift) {
      setShift(false);
    }
  };

  const quickSuggestions =
    mode === 'email'
      ? ['@gmail.com', '@daydream.atelier', '.com']
      : mode === 'password'
        ? ['Atelier2026!', '@', '2026']
        : ['Clara', 'Vance', 'Paris'];

  const rows = symbols ? SYMBOL_ROWS : ALPHA_ROWS;

  return (
    <div
      role="region"
      aria-label="On-screen mobile keyboard"
      onPointerDown={preventFocusLoss}
      onMouseDown={preventFocusLoss}
      className="shrink-0 z-40 w-full bg-[#EAE6DC]/96 backdrop-blur-2xl border-t border-[#18181A]/[0.08] px-1.5 pt-1.5 pb-2 select-none shadow-[0_-12px_30px_-14px_rgba(24,24,26,0.18)]"
    >
      {/* Top Quick-Suggestion & Dismiss Toolbar */}
      <div className="flex items-center justify-between gap-1.5 px-1 pb-1.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {fieldLabel && (
            <span className="text-[10px] font-medium text-[#706E67] px-1.5 shrink-0">
              {fieldLabel}
            </span>
          )}
          {quickSuggestions.map((chip) => (
            <button
              key={chip}
              type="button"
              onPointerDown={preventFocusLoss}
              onClick={() => onKeyPress(chip)}
              className="h-[24px] px-2.5 rounded-full bg-white/85 border border-[#18181A]/[0.08] text-[11px] font-medium text-[#18181A] active:scale-95 transition-transform shrink-0 shadow-[0_1px_2px_rgba(24,24,26,0.06)]"
            >
              {chip}
            </button>
          ))}
        </div>

        <button
          type="button"
          onPointerDown={preventFocusLoss}
          onClick={onDismiss}
          aria-label="Hide keyboard"
          className="w-[28px] h-[24px] rounded-full bg-white/75 border border-[#18181A]/[0.08] flex items-center justify-center text-[#18181A]/75 hover:bg-white active:scale-90 transition-all shrink-0"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* Key Rows */}
      <div className="space-y-1.5">
        {/* Row 1 */}
        <div className="grid grid-cols-10 gap-[4px]">
          {rows[0].map((k) => {
            const label = !symbols && shift ? k.toUpperCase() : k;
            return (
              <button
                key={k}
                type="button"
                onPointerDown={preventFocusLoss}
                onClick={() => handleChar(k)}
                className="h-[38px] rounded-[8px] bg-white text-[#18181A] text-[15px] font-normal flex items-center justify-center shadow-[0_1px_0_rgba(24,24,26,0.22)] active:bg-[#E4DFD4] active:scale-[0.96] transition-all"
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Row 2 */}
        <div className={`grid gap-[4px] ${symbols ? 'grid-cols-10' : 'grid-cols-9 px-3.5'}`}>
          {rows[1].map((k) => {
            const label = !symbols && shift ? k.toUpperCase() : k;
            return (
              <button
                key={k}
                type="button"
                onPointerDown={preventFocusLoss}
                onClick={() => handleChar(k)}
                className="h-[38px] rounded-[8px] bg-white text-[#18181A] text-[15px] font-normal flex items-center justify-center shadow-[0_1px_0_rgba(24,24,26,0.22)] active:bg-[#E4DFD4] active:scale-[0.96] transition-all"
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Row 3: Shift / Alpha / Backspace */}
        <div className="flex items-center gap-[5px]">
          <button
            type="button"
            onPointerDown={preventFocusLoss}
            onClick={() => {
              if (symbols) {
                setSymbols(false);
              } else {
                setShift((s) => !s);
              }
            }}
            aria-label={symbols ? 'Letters' : 'Toggle uppercase'}
            className={`w-[44px] h-[38px] rounded-[8px] flex items-center justify-center text-[12px] font-semibold shadow-[0_1px_0_rgba(24,24,26,0.22)] active:scale-95 transition-all shrink-0 ${
              !symbols && shift
                ? 'bg-[#18181A] text-white'
                : 'bg-[#D7D2C6] text-[#18181A]'
            }`}
          >
            {symbols ? (
              'ABC'
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill={shift ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4l8 8h-5v8H9v-8H4l8-8z" />
              </svg>
            )}
          </button>

          <div className="flex-1 grid grid-cols-7 gap-[4px]">
            {rows[2].map((k) => {
              const label = !symbols && shift ? k.toUpperCase() : k;
              return (
                <button
                  key={k}
                  type="button"
                  onPointerDown={preventFocusLoss}
                  onClick={() => handleChar(k)}
                  className="h-[38px] rounded-[8px] bg-white text-[#18181A] text-[15px] font-normal flex items-center justify-center shadow-[0_1px_0_rgba(24,24,26,0.22)] active:bg-[#E4DFD4] active:scale-[0.96] transition-all"
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onPointerDown={preventFocusLoss}
            onClick={onBackspace}
            aria-label="Backspace"
            className="w-[44px] h-[38px] rounded-[8px] bg-[#D7D2C6] text-[#18181A] flex items-center justify-center shadow-[0_1px_0_rgba(24,24,26,0.22)] active:bg-[#C6C0B2] active:scale-95 transition-all shrink-0"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 6H8l-6 6 6 6h13a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2z" />
              <line x1="18" y1="9" x2="12" y2="15" />
              <line x1="12" y1="9" x2="18" y2="15" />
            </svg>
          </button>
        </div>

        {/* Row 4: 123 / @ / Space / . / Done */}
        <div className="flex items-center gap-[5px]">
          <button
            type="button"
            onPointerDown={preventFocusLoss}
            onClick={() => setSymbols((s) => !s)}
            className="w-[48px] h-[38px] rounded-[8px] bg-[#D7D2C6] text-[#18181A] text-[12px] font-semibold flex items-center justify-center shadow-[0_1px_0_rgba(24,24,26,0.22)] active:scale-95 transition-all shrink-0"
          >
            {symbols ? 'ABC' : '!#1'}
          </button>

          <button
            type="button"
            onPointerDown={preventFocusLoss}
            onClick={() => onKeyPress(mode === 'email' ? '@' : ',')}
            className="w-[36px] h-[38px] rounded-[8px] bg-white text-[#18181A] text-[15px] font-normal flex items-center justify-center shadow-[0_1px_0_rgba(24,24,26,0.22)] active:bg-[#E4DFD4] active:scale-95 transition-all shrink-0"
          >
            {mode === 'email' ? '@' : ','}
          </button>

          <button
            type="button"
            onPointerDown={preventFocusLoss}
            onClick={() => onKeyPress(' ')}
            className="flex-1 h-[38px] rounded-[8px] bg-white text-[#706E67] text-[12px] font-medium flex items-center justify-center shadow-[0_1px_0_rgba(24,24,26,0.22)] active:bg-[#E4DFD4] active:scale-[0.98] transition-all"
          >
            space
          </button>

          <button
            type="button"
            onPointerDown={preventFocusLoss}
            onClick={() => onKeyPress('.')}
            className="w-[36px] h-[38px] rounded-[8px] bg-white text-[#18181A] text-[15px] font-normal flex items-center justify-center shadow-[0_1px_0_rgba(24,24,26,0.22)] active:bg-[#E4DFD4] active:scale-95 transition-all shrink-0"
          >
            .
          </button>

          <button
            type="button"
            onPointerDown={preventFocusLoss}
            onClick={onDone}
            className="w-[66px] h-[38px] rounded-[8px] dd-glass-magenta text-white text-[12px] font-semibold flex items-center justify-center active:scale-95 transition-all shrink-0"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
