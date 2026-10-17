export default function AssistantCharacter() {
  return (
    <svg className="assistant-character" viewBox="0 0 88 96" fill="none" aria-hidden="true" focusable="false">
      <ellipse cx="44" cy="91" rx="24" ry="3" fill="#243F48" opacity="0.12" />

      {/* A cream-tipped tail and soft paws keep the silhouette animal-like. */}
      <path d="M34 84C15 91 4 77 8 61c3-12 11-18 19-21-5 9-5 17 6 23 13 6 15 16 1 21Z" fill="#CB8955" stroke="#805844" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 61c3-12 11-18 19-21-4 7-5 13-2 18l-6-2-2 6-4-3-5 2Z" fill="#FFF0D9" />
      <path d="M31 80v5c0 4 3 5 8 5h3V80M49 80v10h4c5 0 7-1 7-5v-5" fill="#805844" />
      <path d="M30 63c-7-1-12 3-12 9 0 4 3 6 6 4l8-6" fill="#D99A65" stroke="#805844" strokeWidth="1.5" strokeLinejoin="round" />
      <g className="assistant-character-hand">
        <path d="M59 67c7 3 11-1 14-9l3-8" stroke="#805844" strokeWidth="10" strokeLinecap="round" />
        <path d="M59 67c7 3 11-1 14-9l3-8" stroke="#D99A65" strokeWidth="7" strokeLinecap="round" />
        <path d="m71 49-1-5c0-3 3-4 4-1l1-5c1-3 4-2 4 1l1 3c2-3 5-1 4 2l-2 7c-2 6-10 5-11-2Z" fill="#FFF0D9" stroke="#805844" strokeWidth="1.5" strokeLinejoin="round" />
        <ellipse cx="77" cy="48" rx="2.5" ry="2.2" fill="#D9AA96" />
        <circle cx="74" cy="43" r="1.1" fill="#D9AA96" />
        <circle cx="78" cy="42" r="1.1" fill="#D9AA96" />
      </g>
      <path d="M31 56c-5 7-8 20-3 27 7 7 26 7 32 0 4-8 0-21-5-27Z" fill="#D99A65" stroke="#805844" strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="44" cy="72" rx="10" ry="13" fill="#FFF0D9" />
      <path d="m35 58 1 15 7-3-3-13" fill="#8CAF9F" stroke="#55786A" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M29 55c9 5 22 5 30-1l1 7c-10 5-22 5-31 0Z" fill="#A7C4B4" stroke="#55786A" strokeWidth="1.3" strokeLinejoin="round" />

      <g transform="rotate(-4 44 38)">
        <path d="M20 31V11c0-5 2-6 6-2l11 12c5-2 10-2 15 0L64 9c4-4 6-3 5 3l-1 20c8 9 6 15-4 23L53 62c-6 3-12 3-18 0L23 55c-12-8-14-15-3-24Z" fill="#DFA16B" stroke="#805844" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m25 15 1 14 9-4-10-10ZM64 15l-10 10 9 4 1-14Z" fill="#A86E55" />
        <path d="M17 39c8-6 16-3 22 4 3 3 7 3 10 0 6-7 14-10 22-4-1 10-9 15-17 20l-10 4-10-4c-8-5-16-10-17-20Z" fill="#FFF0D9" />
        <g className="assistant-character-eyes" fill="#533F38">
          <ellipse cx="31" cy="35" rx="2.7" ry="4" />
          <ellipse cx="57" cy="35" rx="2.7" ry="4" />
          <circle cx="31.7" cy="33.8" r="0.9" fill="#FFF8EB" />
          <circle cx="57.7" cy="33.8" r="0.9" fill="#FFF8EB" />
        </g>
        <ellipse cx="25" cy="44" rx="3.5" ry="1.8" fill="#E6B39A" />
        <ellipse cx="63" cy="44" rx="3.5" ry="1.8" fill="#E6B39A" />
        <path d="M40 45c2-2 6-2 8 0l-4 4-4-4Z" fill="#533F38" stroke="#533F38" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M44 49v3m0 0c-2 3-5 3-7 0m7 0c2 3 5 3 7 0" stroke="#805844" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
