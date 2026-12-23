// Fabrique les questions de chaque jeu. Aucun affichage ici, pour pouvoir tout tester.
import * as D from './donnees.js';

export const hasard = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const tirer = (t) => t[hasard(0, t.length - 1)];
export const melanger = (t) => {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) { const j = hasard(0, i); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
};
const uniques = (t) => [...new Set(t)];
const jusqua = (niveau) => D.NIVEAUX.slice(0, D.NIVEAUX.indexOf(niveau) + 1);

export const nombre = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
export const euros = (c) => (c % 100 ? `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}` : `${c / 100}`) + '\u00a0€';

// Ignore les espaces en trop, les majuscules et la forme de l'apostrophe, mais pas les accents.
export const normaliser = (s) => s.normalize('NFC').trim().toLowerCase().replace(/['`´]/g, '’').replace(/\s+/g, ' ').replace(/oe/g, 'œ');
export const sansAccent = (s) => normaliser(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const lireNombre = (s) => {
  const t = s.replace(/[\s\u202f\u00a0€]/g, '').replace(',', '.');
  return /^\d+(\.\d*)?$/.test(t) ? Number(t) : NaN;
};

/* 1. L'atelier du copiste */
export function fauxPluriels(sing, plur) {
  const [, nom] = decouper(sing);
  const formes = [nom + 's', nom + 'x', nom];
  if (/(al|ail)$/.test(nom)) formes.unshift(nom.replace(/(al|ail)$/, 'aux'));
  return uniques(formes.map((n) => 'les ' + n)).filter((x) => x !== plur);
}
export function fauxFeminins(masc, fem) {
  const nom = masc.replace(/^un /, '');
  const formes = [];
  if (/teur$/.test(nom)) formes.push(nom.replace(/teur$/, 'teuse'), nom.replace(/teur$/, 'trice'));
  if (/eur$/.test(nom)) formes.push(nom + 'e', nom.replace(/eur$/, 'euse'));
  if (/er$/.test(nom)) formes.push(nom + 'e', nom.replace(/er$/, 'ère'), nom + 'ne');
  formes.push(nom + 'e', nom + 'ne', nom, nom + 'esse');
  return uniques(formes.map((n) => 'une ' + n)).filter((x) => x !== fem);
}
const decouper = (gn) => (gn.startsWith('l’') ? ['l’', gn.slice(2)] : [gn.split(' ')[0], gn.split(' ').slice(1).join(' ')]);

export function copiste(niveau) {
  const sorte = tirer(['k', 's', 'z', 'pluriel', 'feminin']);
  if (sorte.length === 1) {
    const son = D.SONS[sorte];
    const [, avant, bon, apres] = tirer(son[niveau].mots).match(/^(.*)\[(.+)\](.*)$/);
    return { type: 'choix', cle: avant + bon + apres, consigne: `Quelles lettres font le son [${sorte}] ?`, trou: [avant, apres], choix: son[niveau].choix, bon, aide: son.regle, enonce: `${avant}…${apres}` };
  }
  const pluriel = sorte === 'pluriel';
  const [base, bon] = tirer((pluriel ? D.PLURIELS : D.FEMININS)[niveau]);
  const aide = pluriel
    ? 'On ajoute souvent un s. Les noms en -eau prennent un x. Beaucoup de noms en -al font -aux. Attention, il y a des exceptions.'
    : 'On ajoute souvent un e. Parfois la fin du mot change : -er devient -ère, -eur devient -euse ou -rice.';
  const consigne = pluriel ? 'Mets ce nom au pluriel.' : 'Mets ce nom au féminin.';
  const commun = { cle: base, consigne, mot: base, bon, aide, enonce: `${pluriel ? 'Pluriel' : 'Féminin'} de « ${base} »` };
  if (niveau === 'rouge') return { ...commun, type: 'saisie', amorce: pluriel ? 'les' : 'une', bons: [bon.replace(/^\S+ /, '')] };
  const faux = (pluriel ? fauxPluriels : fauxFeminins)(base, bon).slice(0, 2);
  return { ...commun, type: 'choix', choix: melanger([bon, ...faux]) };
}

/* 2. Le chantier des phrases */
export function chantier(niveau) {
  const nom = tirer(D.NOMS);
  const pl = Math.random() < 0.55 ? 1 : 0;
  const fem = nom[2] === 'f' ? 1 : 0;
  const det = tirer(D.DETERMINANTS);
  const adj = tirer(D.ADJECTIFS);
  const v = tirer(D.VERBES_PHRASES);
  const imparfait = niveau === 'rouge' && Math.random() < 0.5 ? 2 : 0;
  const cases = [
    { nature: 'déterminant', bon: pl ? det[2] : det[fem], formes: det },
    { nature: 'nom', bon: nom[pl], fixe: true },
    ...(niveau === 'vert' ? [] : [{ nature: 'adjectif', bon: adj[pl * 2 + fem], formes: uniques(adj) }]),
    { nature: 'verbe', bon: v[imparfait + pl], formes: [v[imparfait], v[imparfait + 1]] },
  ];
  // Vert et jaune : une forme fausse de chaque sorte. Rouge : toutes les formes.
  const blocs = cases.filter((c) => !c.fixe).flatMap((c) => {
    const faux = melanger(c.formes.filter((x) => x !== c.bon));
    return [c.bon, ...(niveau === 'rouge' ? faux : faux.slice(0, niveau === 'vert' ? 1 : 2))].map((texte) => ({ texte, nature: c.nature }));
  });
  const bon = cases.map((c) => c.bon).join(' ');
  const phrase = bon[0].toUpperCase() + bon.slice(1) + '.';
  return { type: 'blocs', cle: bon, consigne: 'Construis la phrase, un bloc après l’autre.', cases, blocs: melanger(blocs), bon: phrase, enonce: `Phrase avec « ${nom[pl]} »`, aide: `Le nom « ${nom[pl]} » est ${fem ? 'féminin' : 'masculin'} ${pl ? 'pluriel' : 'singulier'}. Les autres mots s’accordent avec lui.` };
}

/* 3. La machine à conjuguer */
export const PRONOMS = ['je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles'];
const RANG = { je: 0, tu: 1, il: 2, elle: 2, on: 2, nous: 3, vous: 4, ils: 5, elles: 5 };
export const TEMPS = { present: 'présent', futur: 'futur', imparfait: 'imparfait', passe: 'passé composé' };
const REPERES = { present: 'Aujourd’hui', futur: 'Demain', imparfait: 'Autrefois', passe: 'Hier' };
const ER = { present: ['e', 'es', 'e', 'ons', 'ez', 'ent'], imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], futur: ['ai', 'as', 'a', 'ons', 'ez', 'ont'] };

// Renvoie toutes les formes acceptées.
export function conjuguer(verbe, temps, pronom) {
  const r = RANG[pronom];
  const irr = D.IRREGULIERS[verbe];
  if (temps === 'passe') {
    const participe = irr ? irr.participe : verbe.replace(/er$/, 'é');
    const aux = D.IRREGULIERS[irr?.auxiliaire ?? 'avoir'].present[r];
    if (irr?.auxiliaire !== 'être') return [`${aux} ${participe}`];
    const accords = { il: [''], ils: ['s'], elle: ['e'], elles: ['es'], nous: ['s', 'es'], vous: ['s', 'es', '', 'e'], on: ['', 's', 'es', 'e'], je: ['', 'e'], tu: ['', 'e'] }[pronom];
    return accords.map((a) => `${aux} ${participe}${a}`);
  }
  if (irr) return [irr[temps][r]];
  if (temps === 'futur') return [verbe + ER.futur[r]];
  const fin = ER[temps][r];
  let radical = verbe.slice(0, -2);
  if (/^[ao]/.test(fin)) radical = radical.replace(/g$/, 'ge').replace(/c$/, 'ç');
  return [radical + fin];
}
export function machine(niveau) {
  const irreguliers = Object.keys(D.IRREGULIERS).filter((v) => jusqua(niveau).includes(D.IRREGULIERS[v].niveau));
  const verbe = tirer(Math.random() < 0.5 ? irreguliers : jusqua(niveau).flatMap((n) => D.PREMIER_GROUPE[n]));
  const temps = tirer(D.TEMPS_PAR_NIVEAU[niveau]);
  const pronom = tirer(PRONOMS);
  const bons = conjuguer(verbe, temps, pronom);
  const elision = pronom === 'je' && /^[aeiouéêh]/.test(bons[0]);
  const amorce = elision ? 'j’' : pronom;
  const aides = {
    present: 'Au présent, pense à la terminaison qui va avec le pronom. Les verbes en -er font e, es, e, ons, ez, ent.',
    futur: 'Au futur, les terminaisons sont ai, as, a, ons, ez, ont. Pour les verbes en -er, on garde l’infinitif en entier.',
    imparfait: 'À l’imparfait, les terminaisons sont ais, ais, ait, ions, iez, aient.',
    passe: `Au passé composé, il faut deux mots : ${D.IRREGULIERS[verbe]?.auxiliaire ?? 'avoir'} au présent, puis le participe passé.`,
  };
  return { type: 'saisie', cle: `${verbe} ${temps} ${pronom}`, consigne: `Conjugue le verbe « ${verbe} » au ${TEMPS[temps]}.`, etiquettes: [verbe, TEMPS[temps]], repere: `${REPERES[temps]},`, amorce, bons, bon: `${amorce}${elision ? '' : ' '}${bons[0]}`, aide: aides[temps], enonce: `${verbe}, ${TEMPS[temps]}, « ${pronom} »` };
}

/* 4. Mots invariables éclair. Les mots ratés reviennent plus souvent. */
export function eclair(niveau, rates = {}) {
  const mots = D.INVARIABLES[niveau].flatMap((m) => Array(1 + 3 * Math.min(rates[m] ?? 0, 3)).fill(m));
  const mot = tirer(mots);
  return { type: 'eclair', cle: mot, consigne: 'Photographie le mot dans ta tête, puis écris-le.', mot, duree: { vert: 4000, jaune: 3000, rouge: 2500 }[niveau], bons: [mot], bon: mot, enonce: 'Mot à retenir', aide: `Le mot a ${mot.length} signes et commence par « ${mot[0]} ».` };
}

/* 5. La course des chars */
export const FAMILLES = { melange: 'Tout mélangé', tables: 'Tables', complements: 'Compléments', doubles: 'Doubles et moitiés', additions: 'Plus et moins' };
export function chars(niveau, famille = 'melange') {
  const fam = famille === 'melange' ? tirer(['tables', 'complements', 'doubles', 'additions']) : famille;
  const n = D.NIVEAUX.indexOf(niveau);
  let calcul, bon, aide;
  if (fam === 'tables') {
    let a = n === 0 ? tirer([2, 3, 4, 5, 10]) : n === 1 ? hasard(2, 9) : tirer([4, 6, 7, 8, 9]);
    let b = hasard(2, 9);
    if (n === 2 && Math.random() < 0.3) { a = hasard(12, 60); b = tirer([10, 100]); }
    if (n === 2 && b < 10 && Math.random() < 0.35) { calcul = `${a} × ? = ${a * b}`; bon = b; }
    else { calcul = `${a} × ${b}`; bon = a * b; }
    aide = `${a} × ${b} = ${nombre(a * b)}`;
  } else if (fam === 'complements') {
    const cible = [tirer([10, 20]), 100, 1000][n];
    const a = [() => hasard(1, cible - 1), () => hasard(5, 95), () => hasard(2, 38) * 25][n]();
    calcul = `${a} + ? = ${nombre(cible)}`; bon = cible - a; aide = `${a} + ${bon} = ${nombre(cible)}`;
  } else if (fam === 'doubles') {
    const a = [() => hasard(2, 20), () => hasard(11, 50), () => hasard(6, 50) * 5][n]();
    if (Math.random() < 0.5) { calcul = `Le double de ${a}`; bon = 2 * a; } else { calcul = `La moitié de ${2 * a}`; bon = a; }
    aide = `${a} + ${a} = ${2 * a}`;
  } else {
    const a = [() => hasard(11, 60), () => hasard(20, 90), () => hasard(110, 890)][n]();
    const b = [() => hasard(2, 9), () => tirer([9, 11, 18, 19, 21, 29]), () => tirer([19, 29, 38, 99, 101, 50])][n]();
    const moins = Math.random() < 0.5 && a >= b;
    bon = moins ? a - b : a + b; calcul = `${a} ${moins ? '−' : '+'} ${b}`; aide = `${calcul} = ${nombre(bon)}`;
  }
  return { type: 'nombre', cle: calcul, consigne: 'Calcule de tête.', calcul, bonNombre: bon, bon: nombre(bon), aide, enonce: calcul };
}

/* 6. Le marché médiéval. Tous les prix sont en centimes. */
export const PIECES = [2000, 1000, 500, 200, 100, 50, 20, 10, 5];
export function marche(niveau) {
  const pas = { vert: 50, jaune: 10, rouge: 5 }[niveau];
  const achats = melanger(D.ARTICLES).map(([nom, dessin, min, max]) => ({ nom, dessin, prix: hasard((min * 100) / pas, (max * 100) / pas) * pas }));
  const sorte = tirer({ vert: ['payer', 'total'], jaune: ['total', 'rendre', 'payer'], rouge: ['total', 'rendre'] }[niveau]);
  const panier = achats.slice(0, sorte === 'payer' ? 1 : sorte === 'rendre' ? (niveau === 'rouge' ? 2 : 1) : niveau === 'rouge' ? 3 : 2);
  const total = panier.reduce((s, a) => s + a.prix, 0);
  const cle = sorte + panier.map((a) => a.nom + a.prix).join();
  const liste = panier.map((a) => euros(a.prix)).join(' + ');
  const aideTotal = 'Additionne d’abord les euros, puis les centimes. 100 centimes font 1 euro.';
  if (sorte === 'total') return { type: 'nombre', virgule: true, cle, consigne: 'Combien coûtent ces achats en tout ?', panier, bonNombre: total / 100, unite: '€', bon: euros(total), aide: aideTotal, enonce: liste };
  if (sorte === 'payer') return { type: 'pieces', cle, consigne: 'Paie exactement le bon prix.', panier, montant: total, montrerTotal: niveau === 'vert', bon: euros(total), aide: 'Commence par la plus grosse pièce ou le plus gros billet qui ne dépasse pas le prix.', enonce: `Payer ${euros(total)}` };
  const donne = [500, 1000, 2000, 5000].find((b) => b > total && b >= 1000);
  return { type: 'pieces', cle, consigne: `Le client te donne ${euros(donne)}. Rends-lui la monnaie.`, panier, montant: donne - total, bon: euros(donne - total), aide: `Pars du prix (${euros(total)}) et ajoute des pièces jusqu’à ${euros(donne)}.`, enonce: `${euros(donne)} − ${panier.length > 1 ? `(${liste})` : liste}` };
}

/* 7. La frise perdue */
export function frise(niveau) {
  const objet = tirer(D.OBJETS);
  const base = { type: 'ligne', objet };
  if (Math.random() < 0.45) {
    const den = tirer({ vert: [2, 3, 4], jaune: [5, 6, 8, 10], rouge: [2, 3, 4, 5, 6] }[niveau]);
    const facteur = niveau === 'rouge' ? tirer([2, 3, 4, 5].filter((k) => den * k <= 12)) : 1;
    const num = hasard(1, den - 1);
    const aide = facteur > 1
      ? `Il y a ${den * facteur} parts entre 0 et 1. Pour avoir 1/${den}, il faut regrouper ${facteur} parts.`
      : `Entre 0 et 1, il y a ${den} parts égales. Compte ${num} part${num > 1 ? 's' : ''} depuis 0.`;
    return { ...base, cle: `${num}/${den}/${facteur}`, consigne: `L’objet est caché à la graduation`, cible: { num, den }, parts: den * facteur, debut: '0', fin: '1', index: num * facteur, etiquette: (i) => (i === num * facteur ? `${num}/${den}` : `${i}/${den * facteur}`), bon: `${num}/${den}`, enonce: `Placer ${num}/${den}`, aide };
  }
  const [min, pas] = tirer({
    vert: [[0, 10], [0, 100], [100, 10], [200, 100]],
    jaune: [[0, 1000], [hasard(1, 8) * 1000, 100], [hasard(11, 89) * 100, 10]],
    rouge: [[hasard(0, 9) * 500, 500], [hasard(10, 70) * 100, 50], [9900, 10], [hasard(101, 899) * 10, 1], [hasard(1, 7) * 1000, 200]],
  }[niveau]);
  const index = hasard(1, 9);
  const val = (i) => min + i * pas;
  return { ...base, cle: `${min}+${pas}x${index}`, consigne: 'L’objet est caché à la graduation', cible: nombre(val(index)), parts: 10, debut: nombre(min), fin: nombre(val(10)), index, etiquette: (i) => nombre(val(i)), bon: nombre(val(index)), enonce: `Placer ${nombre(val(index))} entre ${nombre(min)} et ${nombre(val(10))}`, aide: `De ${nombre(min)} à ${nombre(val(10))}, il y a 10 parts. Chaque graduation avance de ${nombre(pas)}.` };
}

export const FABRIQUES = { copiste, chantier, machine, eclair, chars, marche, frise };

// Une série sans question répétée. « rates » sert aux mots invariables.
export function serie(jeu, niveau, combien, rates) {
  const vues = new Set();
  const questions = [];
  const ordre = jeu === 'expedition' ? melanger([...Object.keys(FABRIQUES), 'copiste', 'machine', 'chars', 'marche', 'chantier']) : null;
  for (let essais = 0; questions.length < combien && essais < 2000; essais++) {
    const source = ordre ? ordre[questions.length % ordre.length] : jeu;
    const q = FABRIQUES[source](niveau, source === 'eclair' ? rates : undefined);
    if (vues.has(source + q.cle)) continue;
    vues.add(source + q.cle);
    questions.push({ ...q, jeu: source });
  }
  return questions;
}
