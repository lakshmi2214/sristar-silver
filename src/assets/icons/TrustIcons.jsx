export function TrustScaleIcon() {
  return (
    <svg width="48" height="44" viewBox="0 0 48 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M24 4V37" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M13 38H35" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M10 10H38" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M11 10L5.5 23.5H16.5L11 10Z" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M4.5 23.5C4.5 27.2 7.4 30 11 30C14.6 30 17.5 27.2 17.5 23.5H4.5Z" fill="currentColor" />
      <path d="M37 10L31.5 23.5H42.5L37 10Z" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M30.5 23.5C30.5 27.2 33.4 30 37 30C40.6 30 43.5 27.2 43.5 23.5H30.5Z" fill="currentColor" />
    </svg>
  );
}

export function TrustSealIcon() {
  const cx = 24;
  const cy = 22;
  const points = 12;
  const outerR = 19;
  const innerR = 14.2;
  const coords = [];
  for (let i = 0; i < points * 2; i++) {
    const angle = (-90 + i * (180 / points)) * (Math.PI / 180);
    const r = i % 2 === 0 ? outerR : innerR;
    coords.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
  }
  return (
    <svg width="48" height="44" viewBox="0 0 48 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points={coords.join(' ')} fill="currentColor" />
    </svg>
  );
}

export function TrustPaymentIcon() {
  return (
    <svg width="48" height="44" viewBox="0 0 48 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <text
        x="26"
        y="20"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Inter, Arial, sans-serif"
        fontSize="19"
        fontWeight="800"
      >
        $
      </text>
      <path
        d="M8 29.5C8 28.4 8.9 27.5 10 27.5H13V37.5H10C8.9 37.5 8 36.6 8 35.5V29.5ZM15 27.5H19.8C21.1 27.5 22.3 27.9 23.4 28.7L24.8 29.7H29.4C30.5 29.7 31.4 30.6 31.4 31.7C31.4 32.8 30.5 33.7 29.4 33.7H23.2C22.6 33.7 22.2 34.1 22.2 34.6C22.2 35.1 22.6 35.5 23.1 35.5H27.2L36.8 31.1C37.9 30.6 39.2 31.1 39.7 32.2C40.2 33.3 39.7 34.6 38.6 35.1L27.4 40.2C26.1 40.8 24.6 41 23.2 40.7L15 39.1V27.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
