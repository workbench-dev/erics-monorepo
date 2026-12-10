import { useId } from 'react';
import type { TreatmentIconName } from './spaContent';

export function Planet() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="17" fill="#c6a4ff" />
      <ellipse cx="20" cy="20" rx="19" ry="7" transform="rotate(-28 20 20)" fill="none" stroke="#19112e" strokeWidth="2.5" />
      <circle cx="30" cy="10" r="3.4" fill="#e7fa83" stroke="#19112e" strokeWidth="1.4" />
    </svg>
  );
}

export function SpaPod() {
  const id = useId();
  const halo = `${id}-halo`;
  const hull = `${id}-hull`;
  const glass = `${id}-glass`;
  const bath = `${id}-bath`;

  return (
    <svg width="600" height="480" viewBox="0 0 600 480" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={halo}>
          <stop stopColor="#a976ff" stopOpacity=".56" /><stop offset="1" stopColor="#a976ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={hull} x2="0" y2="1">
          <stop stopColor="#dbc5ff" /><stop offset="1" stopColor="#a477fc" />
        </linearGradient>
        <linearGradient id={glass} x2="0" y2="1">
          <stop stopColor="#e1fff4" /><stop offset="1" stopColor="#b29efa" />
        </linearGradient>
        <linearGradient id={bath} x2="0" y2="1">
          <stop stopColor="#a4ffe9" /><stop offset="1" stopColor="#3fcab5" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="247" r="232" fill={`url(#${halo})`} />
      <ellipse cx="300" cy="250" rx="241" ry="161" transform="rotate(-19 300 250)" fill="none" stroke="#a18ac8" strokeWidth="2" strokeDasharray="4 9" />
      <ellipse cx="300" cy="251" rx="258" ry="125" transform="rotate(18 300 251)" fill="none" stroke="#78569d" strokeWidth="2" />
      <path d="M88 142h24m-12-12v24m401-31h38m-19-19v38M115 354h16m-8-8v16m330-297h16m-8-8v16" fill="none" stroke="#e7fa83" strokeWidth="4" strokeLinecap="round" />
      <circle cx="174" cy="86" r="4" fill="#fbd4ff" /><circle cx="490" cy="355" r="4" fill="#fbd4ff" /><circle cx="120" cy="251" r="4" fill="#83f3d8" />
      <ellipse cx="302" cy="398" rx="169" ry="16" fill="#1a102c" opacity=".58" />
      <g className="spa-pod" stroke="#221636" strokeWidth="6" strokeLinejoin="round">
        <path d="M245 159l-10-26m127 19 13-33" fill="none" strokeLinecap="round" />
        <circle cx="233" cy="127" r="10" fill="#e7fa83" /><circle cx="377" cy="114" r="11" fill="#ffb5a6" />
        <path d="M192 307c3-88 43-159 112-159s109 71 113 159z" fill={`url(#${glass})`} />
        <path d="M209 263c13-48 37-87 68-95m92 24 14 16" fill="none" stroke="#fff7ff" strokeWidth="7" strokeLinecap="round" opacity=".86" />
        <path d="M254 284c-4-26 4-42 25-52 4-14 20-25 44-20l-5 15c27 1 51 17 49 56z" fill="#ffb5e7" />
        <path d="M283 256q6 6 12 0m30 0q6 6 12 0m-33 12q8 8 17 0" fill="none" strokeLinecap="round" strokeWidth="3.5" />
        <ellipse cx="277" cy="266" rx="7" ry="4" fill="#ff83b8" stroke="none" /><ellipse cx="343" cy="266" rx="7" ry="4" fill="#ff83b8" stroke="none" />
        <path d="M185 290q21-19 41-8 17 9 37 0 25-10 45 1 18 10 39 0 18-8 36-1 24 10 38 2l-7 36H191z" fill={`url(#${bath})`} strokeWidth="4" />
        <path d="M176 301c-22-1-36 14-36 29 0 33 52 59 164 59s164-26 164-59c0-15-14-30-36-29-23 0-68 23-128 23s-104-23-128-23z" fill={`url(#${hull})`} />
        <path d="M146 327c17 16 67 33 158 33s140-17 158-33" fill="none" strokeWidth="4" />
        <path d="M271 361q32 4 66 0l-5 15q-27 3-55 0z" fill="#83f3d8" strokeWidth="3" />
        <circle cx="196" cy="346" r="7" fill="#ffb5a6" strokeWidth="3" /><circle cx="219" cy="352" r="6" fill="#e7fa83" strokeWidth="3" /><circle cx="408" cy="347" r="7" fill="#e7fa83" strokeWidth="3" />
      </g>
      <g className="spa-bubbles" stroke="#241737" strokeWidth="4">
        <circle cx="465" cy="159" r="24" fill="#83f3d8" /><circle cx="525" cy="222" r="12" fill="#c6a4ff" /><circle cx="151" cy="216" r="17" fill="#ffaedc" />
        <path d="M453 155q2-7 9-9m-321 66q2-5 7-6" fill="none" stroke="#fff7ff" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const treatmentShapes = {
  moon: <>
    <path d="M32 5C14 4 5 17 8 30c3 11 18 16 29 6C23 37 17 18 32 5Z" fill="#c6a4ff" />
    <path d="M36 13v12m-6-6h12" strokeLinecap="round" />
  </>,
  sparkle: <>
    <path d="M24 4c3 13 7 17 20 20-13 3-17 7-20 20-3-13-7-17-20-20C17 21 21 17 24 4Z" fill="#83f3d8" />
    <circle cx="24" cy="24" r="3" fill="#19112e" stroke="none" />
  </>,
  soak: <>
    <path d="M7 26h34c0 11-6 15-17 15S7 37 7 26Z" fill="#ffb5a6" />
    <circle cx="16" cy="17" r="5" fill="#83f3d8" /><circle cx="28" cy="9" r="4" fill="#c6a4ff" /><circle cx="34" cy="19" r="3" fill="#e7fa83" />
  </>,
};

export function TreatmentIcon({ icon }: { icon: TreatmentIconName }) {
  return (
    <svg className="spa-card-icon" width="64" height="64" viewBox="0 0 48 48" aria-hidden="true" focusable="false" stroke="#19112e" strokeWidth="2.5" strokeLinejoin="round">
      {treatmentShapes[icon]}
    </svg>
  );
}
