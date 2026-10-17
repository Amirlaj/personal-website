import { useId } from "react";

export default function AssistantCharacter() {
  // The launcher and dialog header both need their own gradient IDs.
  const id = useId().replace(/:/g, "");
  const body = "M19 30C16 21 23 13 32 15C37 7 49 7 55 15C65 12 74 20 73 30C82 34 85 44 80 52C84 62 77 73 67 74C61 83 49 85 41 80C31 84 20 78 18 69C8 65 5 55 10 46C7 38 12 31 19 30Z";

  return (
    <svg className="assistant-character" viewBox="0 0 96 104" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-body`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 28) rotate(61) scale(62 59)">
          <stop stopColor="#E4F6FF" />
          <stop offset="0.34" stopColor="#B9E2FA" />
          <stop offset="0.72" stopColor="#83BDE9" />
          <stop offset="1" stopColor="#5C91CB" />
        </radialGradient>
        <radialGradient id={`${id}-glow`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(31 22) rotate(25) scale(30 22)">
          <stop stopColor="white" stopOpacity="0.55" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-limbs`} x1="39" y1="56" x2="48" y2="93" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A5D7F5" />
          <stop offset="1" stopColor="#659AD0" />
        </linearGradient>
        <radialGradient id={`${id}-hand`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(82 34) rotate(65) scale(26 19)">
          <stop stopColor="#E0F3FF" />
          <stop offset="0.55" stopColor="#B2DDF8" />
          <stop offset="1" stopColor="#79AFE0" />
        </radialGradient>
        <linearGradient id={`${id}-eyes`} x1="41" y1="39" x2="41" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#18354C" />
          <stop offset="1" stopColor="#345777" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`}>
          <stop stopColor="#28465B" stopOpacity="0.2" />
          <stop offset="1" stopColor="#28465B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="44" cy="94" rx="29" ry="5" fill={`url(#${id}-shadow)`} />
      <g fill={`url(#${id}-limbs)`}>
        <path d="M28 73c-3 4-5 10-5 14 0 4 4 6 8 5 5-1 8-5 9-14ZM49 78c0 8 4 14 9 14 5 0 8-3 7-7l-5-12Z" />
        <path d="M16 48c-7 0-12 5-12 11 0 5 4 8 8 5l10-10Z" />
      </g>

      <path d={body} fill={`url(#${id}-body)`} />
      <path d={body} fill={`url(#${id}-glow)`} />

      <g className="assistant-character-hand">
        <path d="M68 60c9 1 15-5 15-13" stroke={`url(#${id}-limbs)`} strokeWidth="10" strokeLinecap="round" />
        <path d="M78 50c-2-2-5-5-6-8-1-3 2-5 4-3l3 3-1-11c0-4 5-4 6-1l1 8 3-6c2-3 6-1 5 2l-2 8 2-2c3-2 5 1 3 4l-5 9c-3 5-10 3-13-3Z" fill={`url(#${id}-hand)`} />
      </g>

      <ellipse cx="24" cy="55" rx="5" ry="2.5" fill="#E3CBEC" opacity="0.48" />
      <ellipse cx="59" cy="55" rx="5" ry="2.5" fill="#E3CBEC" opacity="0.48" />
      <g className="assistant-character-eyes">
        <ellipse cx="32" cy="44" rx="4.8" ry="6.5" fill={`url(#${id}-eyes)`} />
        <ellipse cx="51" cy="44" rx="4.8" ry="6.5" fill={`url(#${id}-eyes)`} />
        <ellipse cx="33.2" cy="41.8" rx="1.5" ry="1.9" fill="#F5FBFF" />
        <ellipse cx="52.2" cy="41.8" rx="1.5" ry="1.9" fill="#F5FBFF" />
      </g>
      <path d="M37.5 57c2 3 6 3 8 0" stroke="#365C7B" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
