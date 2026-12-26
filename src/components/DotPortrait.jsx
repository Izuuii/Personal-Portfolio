/**
 * Fixed, non-interactive studio portrait displaying the original halftone
 * artwork inside a retro dotted-outline frame with light/dark optical balance.
 */
export default function DotPortrait({
  src = '/avatar.png',
  className = '',
  ariaLabel = 'Dan Denver De Leon, halftone portrait',
}) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`portrait-frame relative rounded-2xl border-2 border-dotted border-base-300/90 bg-base-200/40 p-2 pointer-events-none select-none ${className}`}
    >
      {/* Subtle burnt-orange architectural corner registration ticks */}
      <span
        className="absolute -top-[2px] -left-[2px] w-3 h-3 border-t-2 border-l-2 border-accent rounded-tl-xl"
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-[2px] -right-[2px] w-3 h-3 border-b-2 border-r-2 border-accent rounded-br-xl"
        aria-hidden="true"
      />

      {/* Crisp original halftone portrait (zero resampling moiré, zero negative inversion) */}
      <div className="portrait-mat relative w-full h-full rounded-xl overflow-hidden">
        <img
          src={src}
          alt=""
          draggable="false"
          className="portrait-img w-full h-full object-cover object-[50%_16%] scale-[1.04]"
        />
      </div>
    </div>
  );
}
