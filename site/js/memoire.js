// Tout est enregistré dans le navigateur de l'appareil. Rien n'est envoyé ailleurs.
const CLE = 'ce2-voyage-v1';
const vide = () => ({ actif: null, voyageurs: {} });
let donnees = vide();
export let enregistrable = true;

try {
  const lu = JSON.parse(localStorage.getItem(CLE));
  if (lu && typeof lu.voyageurs === 'object') donnees = lu;
} catch { /* premier lancement, ou stockage bloqué */ }

const sauver = () => {
  try { localStorage.setItem(CLE, JSON.stringify(donnees)); enregistrable = true; } catch { enregistrable = false; }
};

export const tous = () => donnees.voyageurs;
export const actif = () => donnees.voyageurs[donnees.actif] ?? null;
export const numeroActif = () => donnees.actif;

export function choisir(numero, avatar) {
  donnees.actif = numero;
  donnees.voyageurs[numero] ??= { avatar, niveau: 'vert', parties: [], records: {}, rates: {}, tampons: {} };
  donnees.voyageurs[numero].avatar = avatar;
  sauver();
}
export function changerNiveau(niveau) { actif().niveau = niveau; sauver(); }

export function noterMot(mot, juste) {
  const r = actif().rates;
  if (juste) { if (r[mot] > 1) r[mot]--; else delete r[mot]; } else r[mot] = (r[mot] ?? 0) + 1;
  sauver();
}

export const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Renvoie les nouveautés à fêter : tampon gagné, record battu.
export function finDePartie({ jeu, niveau, ok, total, erreurs, record }) {
  const v = actif();
  v.parties.push({ jeu, niveau, date: jour(), ok, total, erreurs });
  v.parties = v.parties.slice(-300);
  const nouveau = {};
  if (record) {
    const ancien = v.records[record] ?? 0;
    if (ok > ancien) { v.records[record] = ok; nouveau.record = true; }
    nouveau.ancien = ancien;
  }
  const merite = jeu === 'expedition' ? true : total >= 8 && ok / total >= 0.8;
  const cle = jeu === 'expedition' ? `expedition ${jour()}` : `${jeu} ${niveau}`;
  if (merite && !v.tampons[cle]) { v.tampons[cle] = jour(); nouveau.tampon = true; }
  sauver();
  return nouveau;
}
export function effacer(numero) {
  if (numero === undefined) donnees = vide();
  else { delete donnees.voyageurs[numero]; if (String(donnees.actif) === String(numero)) donnees.actif = null; }
  sauver();
}
