// Les décors dessinés des huit jeux. « p » va de 0 à 1 : le décor se construit
// au fil des bonnes réponses.
const repete = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const cadre = (fond, contenu) => `<svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><rect width="480" height="270" fill="${fond}"/>${contenu}</svg>`;
const visible = (i, n, p) => (i < Math.round(n * p) ? 1 : 0.13);

const main = (x, y, c, r) => `<g transform="translate(${x} ${y}) rotate(${r})" fill="${c}"><ellipse cx="0" cy="8" rx="13" ry="15"/>${[-11, -4, 4, 11].map((d, i) => `<rect x="${d - 3}" y="${[-20, -27, -26, -18][i]}" width="6.5" height="30" rx="3.2" transform="rotate(${d * 1.2} ${d} 5)"/>`).join('')}<rect x="-24" y="-2" width="7" height="22" rx="3.5" transform="rotate(-48 -20 9)"/></g>`;

export const SCENES = {
  eclair: (p) => cadre('#8c4a2a', `
    <path d="M0 0h480v60c-60-22-90 10-150-6S210 20 150 42 50 30 0 74z" fill="#4a2318"/>
    <path d="M0 215c80-22 150 6 240-6s170-14 240 8v53H0z" fill="#5e2e1c"/>
    <g fill="#3a1a12" stroke="#3a1a12" stroke-linecap="round" stroke-linejoin="round">
      <path d="M170 128c18-20 58-22 88-14 18-16 38-12 46 2l14 6-6 12-20 2c-8 14-14 18-24 20l2 28h-9l-7-26h-46l-4 26h-9l-2-30c-14-6-24-14-23-26z"/>
      <path d="M296 108c2-16 12-22 22-22M286 106c-4-14 4-26 12-30" fill="none" stroke-width="5"/>
    </g><circle cx="300" cy="118" r="2.6" fill="#f3c38a"/>
    ${[[70, 120, '#f0a24b', -12], [120, 168, '#f6d9b0', 8], [372, 112, '#e8683a', 10], [424, 150, '#f6d9b0', -8], [352, 176, '#f0a24b', 16], [54, 176, '#e8683a', 5]].map((m, i) => `<g opacity="${visible(i, 6, p)}">${main(...m)}</g>`).join('')}
    <g transform="translate(240 236)"><path d="M-34 14L30-2M-30-2L34 14" stroke="#2c130c" stroke-width="10" stroke-linecap="round"/><path d="M0-54c22 22 26 36 18 50-8 10-28 10-36 0-8-14 8-24 18-50z" fill="#ff8a1f"/><path d="M1-26c10 10 12 18 7 25-4 5-13 5-16 0-3-8 5-13 9-25z" fill="#ffe08a"/></g>`),

  chantier: (p) => cadre('#35a7d8', `
    <circle cx="404" cy="58" r="30" fill="#ffe27a"/><path d="M0 190c70-46 130-30 190-50s150 6 290-22v152H0z" fill="#6fb46a"/>
    <path d="M0 222c120-20 330-20 480 0v48H0z" fill="#d9a85a"/>
    <path d="M74 236h332v-12H74zM88 224h304v-11H88z" fill="#fff4dc"/><path d="M74 236h332v5H74z" fill="#c79b63"/>
    ${repete(6, (i) => { const x = 106 + i * 48; return `<g opacity="${visible(i, 8, p)}"><rect x="${x}" y="122" width="28" height="84" fill="#fff4dc"/><path d="M${x + 19} 122h9v84h-9z" fill="#e2bf8c"/><path d="M${x + 7} 122v84M${x + 14} 122v84" stroke="#ecd2a5" stroke-width="2"/><path d="M${x - 5} 114h38v9h-38zM${x - 4} 205h36v8h-36z" fill="#fff9ec"/></g>`; })}
    <g opacity="${visible(6, 8, p)}"><rect x="90" y="96" width="300" height="18" fill="#e4572e"/><path d="M90 109h300v5H90z" fill="#b63c1c"/></g>
    <g opacity="${visible(7, 8, p)}"><path d="M78 96L240 32l162 64z" fill="#fff4dc"/><path d="M118 90l122-47 122 47z" fill="#e9b872"/><circle cx="240" cy="73" r="12" fill="#e4572e"/></g>`),

  chars: (p, record = 0) => {
    const x = (v) => 52 + Math.min(v, 1) * 285;
    const char = (px, c1, c2, o) => `<g transform="translate(${px} 204)" opacity="${o}">
      <path d="M44-34c8-16 24-18 36-13l12-14 6 1 1 12 9 9-5 8-11-2c-2 10-7 13-12 15l10 24h-7l-13-21H54L42 6h-8l10-24z" fill="${c2}"/><path d="M44-32c-10 2-13 12-11 20" stroke="${c2}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M-30-38c0 26 6 34 34 34h10v-7H4c-10 0-14-12-14-27z" fill="${c1}"/><path d="M12-10h36" stroke="#5b2d14" stroke-width="4"/>
      <circle cx="-14" cy="-60" r="9" fill="#f2b98b"/><path d="M-24-62c0-14 20-16 20-2zM-15-75l-3-9 14 2-5 8z" fill="${c1}"/><path d="M-22-50h15l3 26h-20z" fill="#fff"/><path d="M-9-46L30-26" stroke="#5b2d14" stroke-width="2.5"/>
      <circle r="15" cy="-6" cx="-10" fill="none" stroke="#5b2d14" stroke-width="5"/><path d="M-10-21v30M-25-6h30M-20-17l21 22M-20 5l21-22" stroke="#5b2d14" stroke-width="2.5"/></g>`;
    return cadre('#ffb347', `
      <path d="M0 150V84h480v66z" fill="#d9663a"/>${repete(12, (i) => `<path d="M${8 + i * 40} 150v-30a13 13 0 0 1 26 0v30z" fill="#8f3320"/>`)}
      <path d="M0 78h480v9H0z" fill="#f6d9a8"/>${repete(9, (i) => `<path d="M${20 + i * 54} 78V46" stroke="#8f3320" stroke-width="3"/><path d="M${21 + i * 54} 46h22l-7 8 7 8H${21 + i * 54}z" fill="${i % 2 ? '#fff' : '#c4301c'}"/>`)}
      <path d="M0 150h480v120H0z" fill="#f0cf8e"/><path d="M0 150h480v7H0z" fill="#fff0cf"/><path d="M0 226h480v44H0z" fill="#dcb068"/>
      <path d="M452 150v76" stroke="#fff" stroke-width="12"/><path d="M452 150v76" stroke="#1f2a52" stroke-width="12" stroke-dasharray="9 9"/>
      ${record ? char(x(record), '#fff', '#fff', 0.55) : ''}${char(x(p), '#c4301c', '#6d3518', 1)}`);
  },

  copiste: (p) => cadre('#7a1f3d', `
    <path d="M0 214h480v56H0z" fill="#4d1024"/><path d="M0 214h480v7H0z" fill="#a5405f"/>
    <path d="M76 42c56-14 120-10 164 8 44-18 108-22 164-8v176c-56-12-120-8-164 8-44-16-108-20-164-8z" fill="#3c0b1a"/>
    <path d="M84 36c52-12 114-8 156 10v170c-42-16-104-20-156-8z" fill="#fbeccb"/><path d="M396 36c-52-12-114-8-156 10v170c42-16 104-20 156-8z" fill="#f3dba9"/>
    <path d="M240 46v170" stroke="#c9a468" stroke-width="3"/>
    <rect x="100" y="52" width="46" height="50" fill="#1e5fa8"/><rect x="104" y="56" width="38" height="42" fill="none" stroke="#f2b632" stroke-width="2.5"/><path d="M112 92l11-32 11 32M116 82h14" stroke="#f2b632" stroke-width="5.5" fill="none"/>
    ${repete(10, (i) => { const d = i > 4; const y = d ? 62 + (i - 5) * 28 : [66, 88, 122, 148, 174][i]; const x1 = d ? 262 : i < 2 ? 156 : 100; const x2 = d ? 380 - (i % 3) * 14 : 222 - (i % 2) * 12; return `<path d="M${x1} ${y}q${(x2 - x1) / 4} -5 ${(x2 - x1) / 2} 0t${(x2 - x1) / 2} 0" fill="none" stroke="${['#5b2d14', '#5b2d14', '#c4301c'][i % 3]}" stroke-width="7" stroke-linecap="round" opacity="${visible(i, 10, p)}"/>`; })}
    <g transform="translate(404 226)"><path d="M-16-8h32l6 34h-44z" fill="#1f2a52"/><path d="M-10-14h20v8h-20z" fill="#33437a"/><path d="M0-12C4-70 28-118 54-140c4 44-14 92-46 118z" fill="#fff"/><path d="M0-10C14-60 34-104 54-140" stroke="#9fb0d8" stroke-width="2.5" fill="none"/></g>`),

  marche: (p) => cadre('#4bb3a7', `
    <path d="M0 190V96l36-32 36 32v-24l44-38 44 38v118zM330 190V84l40-36 40 36v14l36-30 34 28v94z" fill="#2f8a80"/><path d="M0 200h480v70H0z" fill="#d8b27a"/>
    <path d="M96 78h9v150h-9zM376 78h9v150h-9z" fill="#6b3a1c"/>
    <rect x="86" y="166" width="308" height="64" fill="#a35f2f"/><path d="M86 166h308v11H86z" fill="#d08a4c"/><path d="M137 177v53M188 177v53M240 177v53M292 177v53M343 177v53" stroke="#7e4520" stroke-width="3"/>
    ${[0, 1, 2, 3, 4].map((i) => { const x = 128 + i * 56; const c = ['#e4472b', '#f2b632', '#8bbf3f', '#8d3b8f', '#ef8a2e'][i]; return `<g opacity="${visible(i, 5, p)}">${[[-13, 0], [0, 0], [13, 0], [-6, -11], [7, -11]].map(([a, b]) => `<circle cx="${x + a}" cy="${146 + b}" r="8" fill="${c}"/><circle cx="${x + a - 2.5}" cy="${143 + b}" r="2.3" fill="#fff" opacity=".5"/>`).join('')}<path d="M${x - 25} 150h50l-7 18h-36z" fill="#f0cf8e"/><path d="M${x - 23} 156h46" stroke="#c79b55" stroke-width="2.5"/></g>`; }).join('')}
    ${repete(8, (i) => `<path d="M${76 + i * 41} 84l8 -40h41l-8 40z" fill="${i % 2 ? '#fff6e0' : '#d8342a'}"/><path d="M${76 + i * 41} 84h41v8a20.5 15 0 0 1-41 0z" fill="${i % 2 ? '#ead9b4' : '#ac231b'}"/>`)}`),

  frise: (p) => cadre('#7fd0ee', `
    <path d="M0 128h480v142H0z" fill="#1c7fb8"/><path d="M0 128h480v9H0z" fill="#9fe0f3"/>
    <path d="M20 160h44M96 148h30M400 156h52M350 146h24" stroke="#63b7dd" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(${70 + p * 62} 0)"><path d="M-34 122h92c-4 20-14 28-26 28H-8c-14 0-22-10-26-28z" fill="#7c3f1d"/><path d="M10 122V38M38 122V64" stroke="#4f2712" stroke-width="4"/><path d="M12 44c30 8 30 48 0 58 8-20 8-38 0-58z" fill="#fff"/><path d="M8 46c-30 12-32 44-2 56 6-20 6-36 2-56z" fill="#fbeccb"/><path d="M40 68c18 6 18 30 0 38 5-14 5-24 0-38z" fill="#fff"/><path d="M10 38h18l-6 5 6 6H10z" fill="#e4472b"/></g>
    <path d="M210 270c14-70 60-104 136-108 60-2 110 22 134 58v50z" fill="#f5d48a"/><path d="M210 270c14-70 60-104 136-108-50 16-84 50-92 108z" fill="#ffe7ae"/>
    <path d="M412 186c-6-38-2-66 12-92" stroke="#7c4a22" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M424 92c-30-20-52-8-60 12 20-8 40-10 60-12-24 6-34 22-34 42 14-20 24-32 34-42 4 18 14 30 32 36-4-22-14-32-32-36 24-6 40 0 52 14 0-26-28-36-52-14z" fill="#2f9e5b"/>
    <path d="M262 250q34-34 62-22t54-14" fill="none" stroke="#b5702c" stroke-width="5" stroke-dasharray="4 13" stroke-linecap="round"/><path d="M372 206l20 18M392 206l-20 18" stroke="#d8342a" stroke-width="8" stroke-linecap="round"/>
    <g opacity="${0.25 + 0.75 * p}" transform="translate(320 196)"><path d="M-26-4h52v26h-52z" fill="#8a4a20"/><path d="M-26-4c0-24 52-24 52 0z" fill="#b5652e"/><path d="M-26-4h52M-14-18v40M14-18v40" stroke="#f2b632" stroke-width="4"/><rect x="-6" y="-8" width="12" height="13" rx="2" fill="#f2b632"/></g>`),

  machine: (p) => cadre('#3a4a78', `
    <path d="M0 210V120h34V84h20v36h46V68h18v52h60v90zM322 210v-84h40V74h20v52h50V92h18v34h30v84z" fill="#2b3860"/><path d="M0 210h480v60H0z" fill="#202b4d"/>
    <path d="M44 72c-14-16 12-22 0-40M392 62c-12-16 12-24 0-42" stroke="#7f8fc0" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M118 226h244v14H118z" fill="#7c4a22"/><path d="M140 118h200c14 0 22 10 22 24v84H118v-84c0-14 8-24 22-24z" fill="#c9732e"/><path d="M118 196h244v30H118z" fill="#9c5320"/>
    ${repete(10, (i) => `<circle cx="${132 + i * 24}" cy="211" r="4.5" fill="#f4c77b"/>`)}
    <path d="M156 118V82h24v36z" fill="#9c5320"/><path d="M150 72h36v12h-36z" fill="#f2b632"/><path d="M168 62c-12-12 10-18 0-32" stroke="#fff" stroke-width="${3 + p * 7}" fill="none" stroke-linecap="round" opacity=".85"/>
    <circle cx="240" cy="130" r="58" fill="#f2b632"/><circle cx="240" cy="130" r="47" fill="#fff8e6"/>
    ${repete(12, (i) => `<path d="M240 90v${i % 3 ? 6 : 11}" stroke="#1f2a52" stroke-width="${i % 3 ? 2.5 : 5}" transform="rotate(${i * 30} 240 130)"/>`)}
    <path d="M240 134V98" stroke="#d8342a" stroke-width="7" stroke-linecap="round" transform="rotate(${p * 360} 240 130)"/><path d="M240 134v-22" stroke="#1f2a52" stroke-width="8" stroke-linecap="round" transform="rotate(${60 + p * 720} 240 130)"/><circle cx="240" cy="130" r="7" fill="#1f2a52"/>
    <path d="M336 160l26-46" stroke="#1f2a52" stroke-width="7" stroke-linecap="round" transform="rotate(${p * 50} 336 160)"/><g transform="rotate(${p * 50} 336 160)"><circle cx="364" cy="110" r="10" fill="#d8342a"/></g><circle cx="336" cy="162" r="9" fill="#f2b632"/>`),

  expedition: (p) => cadre('#5b2a86', `
    ${repete(26, (i) => `<circle cx="${(i * 73) % 480}" cy="${(i * 47) % 150 + 6}" r="${1.4 + (i % 3)}" fill="#fff" opacity=".8"/>`)}
    <path d="M0 236c110-34 330-40 480-8v42H0z" fill="#2b1250"/>
    <g fill="none" stroke-width="15">${['#ff5a5f', '#ffb02e', '#ffe36e', '#37c89a', '#3fa9f5'].map((c, i) => `<circle cx="240" cy="138" r="${106 - i * 16}" stroke="${c}" opacity="${visible(i, 5, p)}"/>`).join('')}</g>
    <circle cx="240" cy="138" r="34" fill="#fff4c9"/>
    <g transform="translate(240 138) scale(${0.62 + p * 0.3})"><path d="M-22-34h44v6c0 14-14 18-14 28s14 14 14 28v6h-44v-6c0-14 14-18 14-28s-14-14-14-28z" fill="#fff" stroke="#1f2a52" stroke-width="6" stroke-linejoin="round"/><path d="M-15 30c0-9 10-13 15-18 5 5 15 9 15 18zM-13-22h26c-2 7-9 11-13 15-4-4-11-8-13-15z" fill="#e4472b"/></g>`),
};
