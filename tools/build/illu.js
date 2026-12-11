const N = "#0B1B3A", G = "#15803D", B = "#1D4ED8", O = "#F97316", TG = "#D6F0DF", TB = "#DCE8FF", TO = "#FFE6D0";
const svgOpen = (w, h, vb) => `<svg class="illu" width="${w}" height="${h}" viewBox="${vb}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" aria-hidden="true">`;
const ILLU = {
  robot: () => svgOpen(380, 410, "0 0 240 260") + `<circle cx="120" cy="132" r="112" fill="${TB}" stroke="none"/>
<path d="M120 40V24" stroke="${N}"/><circle cx="120" cy="16" r="8" fill="${O}" stroke="${N}" stroke-width="3"/>
<rect x="60" y="40" width="120" height="86" rx="26" fill="#fff" stroke="${N}"/>
<circle cx="93" cy="80" r="13" fill="${B}" stroke="${N}" stroke-width="4"/><circle cx="147" cy="80" r="13" fill="${B}" stroke="${N}" stroke-width="4"/>
<path d="M98 106q22 14 44 0" stroke="${N}"/><path d="M60 82H46M180 82h14" stroke="${N}"/>
<rect x="74" y="140" width="92" height="84" rx="22" fill="${TG}" stroke="${N}"/>
<path d="M74 160 50 192M166 160l24 32" stroke="${N}"/>
<circle cx="120" cy="182" r="15" fill="#fff" stroke="${N}"/><path d="M120 174v8l6 4" stroke="${O}"/>
<path d="M100 226v22M140 226v22" stroke="${N}"/></svg>`,
  brain: () => svgOpen(280, 280, "0 0 240 240") + `<circle cx="120" cy="120" r="112" fill="${TG}" stroke="none"/>
<path d="M120 40C95 25 60 38 58 68 38 74 32 102 48 118 36 138 48 168 74 170 80 192 108 200 120 188 132 200 160 192 166 170 192 168 204 138 192 118 208 102 202 74 182 68 180 38 145 25 120 40Z" fill="#fff" stroke="${N}"/>
<path d="M120 40V188" stroke="${N}" stroke-width="3"/>
<path d="M120 88H92l-16 16M120 132h30l16-16M120 160H96M120 112h24l14-14" stroke="${G}"/>
<circle cx="72" cy="108" r="7" fill="${O}" stroke="${N}" stroke-width="3"/><circle cx="170" cy="112" r="7" fill="${O}" stroke="${N}" stroke-width="3"/><circle cx="92" cy="160" r="7" fill="${B}" stroke="${N}" stroke-width="3"/><circle cx="162" cy="94" r="7" fill="${B}" stroke="${N}" stroke-width="3"/></svg>`,
  shield: () => svgOpen(250, 280, "0 0 240 260") + `<circle cx="120" cy="130" r="110" fill="${TB}" stroke="none"/>
<path d="M120 22 200 52v68c0 56-34 92-80 112-46-20-80-56-80-112V52Z" fill="#fff" stroke="${N}"/>
<path d="M120 46 178 68v50c0 40-24 68-58 84-34-16-58-44-58-84V68Z" fill="${TG}" stroke="none"/>
<path d="M88 128l24 24 42-48" stroke="${G}" stroke-width="10"/>
<path d="M186 30l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="${O}" stroke="${N}" stroke-width="3"/></svg>`,
  trophy: () => svgOpen(130, 140, "0 0 240 260") + `<circle cx="120" cy="130" r="110" fill="${TO}" stroke="none"/>
<path d="M76 40h88v62c0 26-20 44-44 44s-44-18-44-44Z" fill="#fff" stroke="${N}"/>
<path d="M76 56H48c0 30 12 46 34 50M164 56h28c0 30-12 46-34 50" stroke="${N}"/>
<path d="M120 146v34M88 214h64M98 180h44v34H98Z" stroke="${N}" fill="${O}"/>
<path d="M120 62l7 14 15 2-11 10 3 15-14-8-14 8 3-15-11-10 15-2Z" fill="${G}" stroke="${N}" stroke-width="3"/></svg>`,
  book: () => svgOpen(300, 240, "0 0 240 200") + `<path d="M120 40C96 24 56 26 24 36v128c32-10 72-12 96 4 24-16 64-14 96-4V36c-32-10-72-8-96 4Z" fill="#fff" stroke="${N}"/>
<path d="M120 40v128" stroke="${N}"/><path d="M48 66c20-4 40-2 56 6M48 92c20-4 40-2 56 6M136 72c16-8 36-10 56-6M136 98c16-8 36-10 56-6" stroke="${B}" stroke-width="4"/>
<circle cx="190" cy="140" r="14" fill="${O}" stroke="${N}" stroke-width="3"/></svg>`,
  apples: () => svgOpen(400, 250, "0 0 320 200") + `<path d="M80 60c-30-10-56 10-56 44 0 36 24 62 40 62 8 0 10-4 16-4s8 4 16 4c16 0 40-26 40-62 0-34-26-54-56-44Z" fill="#F4A3A3" stroke="${N}"/>
<path d="M80 60c0-14 4-26 14-34" stroke="${N}"/><path d="M96 30c10-6 22-4 28 4-10 6-22 4-28-4Z" fill="${TG}" stroke="${N}" stroke-width="4"/>
<path d="M240 60c-30-10-56 10-56 44 0 36 24 62 40 62 8 0 10-4 16-4s8 4 16 4c16 0 40-26 40-62 0-34-26-54-56-44Z" fill="${TG}" stroke="${N}"/>
<path d="M240 60c0-14 4-26 14-34" stroke="${N}"/><path d="M256 30c10-6 22-4 28 4-10 6-22 4-28-4Z" fill="${G}" stroke="${N}" stroke-width="4"/>
<path d="M228 98c0-12 28-12 28 2 0 10-14 10-14 22M242 142v2" stroke="${N}" stroke-width="6"/>
<path d="M140 100h40M168 88l12 12-12 12" stroke="${B}" stroke-width="5"/></svg>`
};

