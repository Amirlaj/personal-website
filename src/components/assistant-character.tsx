export default function AssistantCharacter() {
  return (
    <svg className="assistant-character" viewBox="0 0 88 96" fill="none" aria-hidden="true" focusable="false">
      <ellipse cx="44" cy="90" rx="22" ry="3" fill="#243F48" opacity="0.12" />

      {/* Little boots and a soft, rounded body. */}
      <path d="M31 80v5c0 3 3 4 7 4h3v-9M49 80v9h4c4 0 6-1 6-4v-5" fill="#42656A" />
      <path d="M28 65c-7 1-12 7-13 13-1 3 2 5 4 4l12-9" fill="#A8C8BD" stroke="#42656A" strokeWidth="1.5" strokeLinejoin="round" />
      <g className="assistant-character-hand">
        <path d="M59 67c7 3 11 0 14-8l4-9" stroke="#42656A" strokeWidth="10" strokeLinecap="round" />
        <path d="M59 67c7 3 11 0 14-8l4-9" stroke="#A8C8BD" strokeWidth="7" strokeLinecap="round" />
        <path d="m72 50-2-5c-1-3 2-4 3-2l2 3 1-9c0-3 4-3 4 0v6l2-3c2-2 4 0 3 2l-3 10c-2 6-9 5-10-2Z" fill="#E9F0E5" stroke="#42656A" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
      <rect x="27" y="58" width="35" height="27" rx="12" fill="#B8D4C9" stroke="#42656A" strokeWidth="1.5" />
      <path d="M34 76c7 4 15 4 22 0" stroke="#95B9AC" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="44.5" cy="69.5" r="4" fill="#F5D894" />
      <path d="m43 69 1 2 2-3" stroke="#587166" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />

      {/* A slight head tilt gives the assistant a curious expression. */}
      <g transform="rotate(-5 44 42)">
        <path d="M44 23V12" stroke="#42656A" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="44" cy="9" r="4.5" fill="#F5D894" stroke="#42656A" strokeWidth="1.5" />
        <rect x="13" y="35" width="9" height="16" rx="4.5" fill="#A8C8BD" stroke="#42656A" strokeWidth="1.5" />
        <rect x="66" y="35" width="9" height="16" rx="4.5" fill="#A8C8BD" stroke="#42656A" strokeWidth="1.5" />
        <rect x="18" y="22" width="52" height="42" rx="17" fill="#EDF3E9" stroke="#42656A" strokeWidth="1.7" />
        <path d="M28 28c7-3 17-3 24-2" stroke="white" strokeWidth="3" strokeLinecap="round" />
        <rect x="24" y="31" width="40" height="26" rx="10" fill="#294850" />
        <g className="assistant-character-eyes" fill="#F5F7E9">
          <rect x="33" y="37" width="5" height="8" rx="2.5" />
          <rect x="50" y="37" width="5" height="8" rx="2.5" />
        </g>
        <ellipse cx="29.5" cy="46" rx="3" ry="1.7" fill="#E4AE99" opacity="0.85" />
        <ellipse cx="58.5" cy="46" rx="3" ry="1.7" fill="#E4AE99" opacity="0.85" />
        <path d="M40 48c2 3 6 3 8 0" stroke="#F5F7E9" strokeWidth="1.7" strokeLinecap="round" />
      </g>
    </svg>
  );
}
