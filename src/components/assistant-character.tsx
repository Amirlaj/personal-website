import { useId } from "react";

export default function AssistantCharacter() {
  // Each instance needs its own paint servers: the launcher and dialog header
  // are both mounted, even when the dialog is closed.
  const id = useId().replace(/:/g, "");

  return (
    <svg className="assistant-character" viewBox="0 0 88 96" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-body`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(31 27) rotate(55) scale(65 60)">
          <stop stopColor="#E2F7FF" />
          <stop offset="0.38" stopColor="#B1DFF6" />
          <stop offset="0.76" stopColor="#79B8E2" />
          <stop offset="1" stopColor="#5193CB" />
        </radialGradient>
        <linearGradient id={`${id}-limbs`} x1="45" y1="40" x2="54" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B7E3F9" />
          <stop offset="1" stopColor="#5D9FD0" />
        </linearGradient>
        <linearGradient id={`${id}-hand`} x1="71" y1="29" x2="82" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D4F0FC" />
          <stop offset="1" stopColor="#77B5DF" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`}>
          <stop stopColor="#233D50" stopOpacity="0.18" />
          <stop offset="1" stopColor="#233D50" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="43" cy="89" rx="29" ry="5" fill={`url(#${id}-shadow)`} />
      <g fill={`url(#${id}-limbs)`}>
        <path d="M28 70c-3 5-5 12-2 15 3 4 10 2 12-2l2-11ZM48 72l2 12c2 4 10 4 12 0 1-4-2-10-5-14Z" />
        <path d="M16 46C8 47 4 54 6 60c1 4 5 6 8 3l9-10Z" />
      </g>

      {/* One soft, rounded silhouette with no outline or separate head. */}
      <path d="M20 29c-2-10 5-18 15-16 7-8 21-5 25 5 13-2 22 9 18 21 9 12 3 27-9 30-3 11-17 16-27 10-11 5-24-2-25-12C5 62 3 48 12 39c-2-5 2-10 8-10Z" fill={`url(#${id}-body)`} />

      <g className="assistant-character-hand">
        <path d="M64 57c8 3 13-2 14-11" stroke={`url(#${id}-limbs)`} strokeWidth="10" strokeLinecap="round" />
        <path d="m73 45-5-6c-3-4 1-7 4-4l2 2-1-8c0-4 5-5 6-1l1 7 2-4c2-4 6-2 5 2l-3 14c-2 7-10 6-11-2Z" fill={`url(#${id}-hand)`} />
      </g>

      <g className="assistant-character-eyes">
        <ellipse cx="31" cy="43" rx="4.5" ry="6.5" fill="#1D3D55" />
        <ellipse cx="51" cy="43" rx="4.5" ry="6.5" fill="#1D3D55" />
        <ellipse cx="32" cy="41" rx="1.4" ry="1.8" fill="#F4FCFF" />
        <ellipse cx="52" cy="41" rx="1.4" ry="1.8" fill="#F4FCFF" />
      </g>
      <path d="M37 56c2.5 3 6.5 3 9 0" stroke="#365B76" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
