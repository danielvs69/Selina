function getAvatarSVG(selinaOutfit, catAccessory) {
  let shirtColor = "#ffffff";
  let pantsColor = "#1d3557";
  let shoeColor = "#e63946";
  let hatSVG = "";
  let maskSVG = "";

  if (selinaOutfit === "indiana") {
    shirtColor = "#d4a373";
    pantsColor = "#6c584c";
    shoeColor = "#582f0e";
    hatSVG = `
      <ellipse cx="65" cy="30" rx="34" ry="7" fill="#7f4f24"/>
      <path d="M 45 30 Q 65 8 85 30 Z" fill="#9c6644"/>
      <rect x="46" y="25" width="38" height="4" fill="#3d2314"/>
    `;
  } else if (selinaOutfit === "batspy") {
    shirtColor = "#1a1a1d";
    pantsColor = "#111113";
    shoeColor = "#2b2d42";
    hatSVG = `
      <path d="M 42 26 L 30 10 L 48 18 Z" fill="#111"/>
      <path d="M 88 26 L 100 10 L 82 18 Z" fill="#111"/>
    `;
    maskSVG = `
      <path d="M 43 44 Q 53 36 65 43 Q 77 36 87 44 L 89 53 Q 77 50 65 55 Q 53 50 41 53 Z" fill="#111"/>
      <circle cx="55" cy="47" r="3.5" fill="#fff"/>
      <circle cx="75" cy="47" r="3.5" fill="#fff"/>
      <circle cx="55" cy="47" r="1.8" fill="#111"/>
      <circle cx="75" cy="47" r="1.8" fill="#111"/>
    `;
  }

  let catGearSVG = "";
  if (catAccessory === "glasses") {
    catGearSVG = `
      <rect x="122" y="102" width="12" height="7" rx="2" fill="#111"/>
      <rect x="137" y="102" width="12" height="7" rx="2" fill="#111"/>
      <line x1="134" y1="104" x2="137" y2="104" stroke="#ffd166" stroke-width="2"/>
    `;
  } else if (catAccessory === "minihat") {
    catGearSVG = `
      <ellipse cx="135" cy="92" rx="18" ry="4" fill="#7f4f24"/>
      <path d="M 124 92 Q 135 80 146 92 Z" fill="#9c6644"/>
    `;
  }

  return `
    <svg viewBox="0 0 185 170" xmlns="http://www.w3.org/2000/svg">
      <path d="M 84 36 Q 112 32 108 75 Q 104 92 94 86 Q 98 62 82 48 Z" fill="#5c3a21"/>
      <circle cx="86" cy="40" r="6" fill="#e0a96d"/>

      <line x1="48" y1="84" x2="32" y2="112" stroke="#f1c27d" stroke-width="8" stroke-linecap="round"/>
      <line x1="82" y1="84" x2="98" y2="112" stroke="#f1c27d" stroke-width="8" stroke-linecap="round"/>

      <rect x="53" y="118" width="9" height="32" rx="4" fill="${pantsColor}"/>
      <rect x="68" y="118" width="9" height="32" rx="4" fill="${pantsColor}"/>
      <rect x="48" y="146" width="16" height="9" rx="4" fill="${shoeColor}"/>
      <rect x="48" y="152" width="16" height="3" fill="#fff"/>
      <rect x="67" y="146" width="16" height="9" rx="4" fill="${shoeColor}"/>
      <rect x="67" y="152" width="16" height="3" fill="#fff"/>

      <path d="M 48 76 L 82 76 L 79 120 L 51 120 Z" fill="${shirtColor}" stroke="#cbd5e1" stroke-width="1"/>

      <circle cx="65" cy="50" r="22" fill="#f1c27d"/>
      <path d="M 43 48 Q 45 26 65 26 Q 85 26 87 48 Q 78 34 65 36 Q 52 34 43 48 Z" fill="#5c3a21"/>

      ${maskSVG ? maskSVG : `
        <circle cx="57" cy="48" r="2.6" fill="#2b1e16"/>
        <circle cx="73" cy="48" r="2.6" fill="#2b1e16"/>
        <path d="M 55 57 Q 65 67 75 57 Z" fill="#ffffff"/>
        <path d="M 55 57 Q 65 67 75 57" fill="none" stroke="#c9184a" stroke-width="1.5"/>
      `}

      ${hatSVG}

      <g transform="translate(0, 4)">
        <path d="M 155 135 Q 182 115 172 88 Q 164 85 162 105 Q 158 122 148 130 Z" fill="#4a3525"/>
        <ellipse cx="135" cy="126" rx="22" ry="24" fill="#5c4332"/>
        <ellipse cx="135" cy="116" rx="18" ry="14" fill="#8d7767"/>
        <circle cx="135" cy="100" r="16" fill="#5c4332"/>
        <polygon points="120,92 123,74 132,87" fill="#4a3525"/>
        <polygon points="150,92 147,74 138,87" fill="#4a3525"/>
        <circle cx="129" cy="99" r="2.3" fill="#ffd166"/>
        <circle cx="141" cy="99" r="2.3" fill="#ffd166"/>
        <polygon points="133,104 137,104 135,107" fill="#ffafcc"/>
        ${catGearSVG}
      </g>
    </svg>
  `;
}
