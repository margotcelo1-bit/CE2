import * as Q from './questions.js';
import * as M from './memoire.js';
import { SCENES } from './scenes.js';
import { NIVEAUX } from './donnees.js';

const JEUX = {
  eclair: { nom: 'Mots invariables éclair', matiere: 'Orthographe', epoque: 'Préhistoire', but: 'Le mot apparaît, puis disparaît. Écris-le de mémoire.', fond: '#5e2e1c' },
  chantier: { nom: 'Le chantier des phrases', matiere: 'Grammaire', epoque: 'Antiquité', but: 'Assemble les blocs pour bâtir le temple. Un mot mal accordé ne s’emboîte pas.', fond: '#8a5a1d' },
  chars: { nom: 'La course des chars', matiere: 'Calcul mental', epoque: 'Antiquité', but: 'Tu as 90 secondes. Chaque bonne réponse fait avancer ton char.', fond: '#8f3320' },
  copiste: { nom: 'L’atelier du copiste', matiere: 'Orthographe', epoque: 'Moyen Âge', but: 'Le manuscrit est abîmé. Complète les mots pour le réparer.', fond: '#4d1024' },
  marche: { nom: 'Le marché médiéval', matiere: 'Monnaie', epoque: 'Moyen Âge', but: 'Additionne les prix, paie et rends la monnaie.', fond: '#1f6a62' },
  frise: { nom: 'La frise perdue', matiere: 'Nombres et fractions', epoque: 'Temps modernes', but: 'Creuse au bon endroit de la ligne graduée pour retrouver les trésors.', fond: '#125a85' },
  machine: { nom: 'La machine à conjuguer', matiere: 'Conjugaison', epoque: 'Époque contemporaine', but: 'Écris le verbe au bon temps pour faire tourner la machine.', fond: '#202b4d' },
  expedition: { nom: 'L’expédition du jour', matiere: 'Tout mélangé', epoque: 'Toutes les époques', but: 'Douze défis de tous les jeux, et un tampon à gagner chaque jour.', fond: '#2b1250' },
};
const ANIMAUX = { renard: '🦊', hibou: '🦉', loup: '🐺', lion: '🦁', tortue: '🐢', dauphin: '🐬', licorne: '🦄', dragon: '🐉', aigle: '🦅', éléphant: '🐘', abeille: '🐝', hérisson: '🦔' };
const BRAVOS = ['Bravo !', 'Exact !', 'Bien joué !', 'C’est juste !', 'Parfait !'];
const DUREE_COURSE = 90;

const app = document.getElementById('app');
const annonce = document.getElementById('annonce');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/« /g, '«\u00a0').replace(/ ([»?!:;])/g, '\u00a0$1').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const dire = (t) => { annonce.textContent = ''; requestAnimationFrame(() => { annonce.textContent = t; }); };
const nomVoyageur = (n) => (n === 'classe' ? 'Toute la classe' : `Voyageur ${n}`);
const fraction = (t) => { const m = /^(\d+)\/(\d+)$/.exec(t); return m ? `<span class="frac" aria-label="${m[1]} sur ${m[2]}"><span>${m[1]}</span><span>${m[2]}</span></span>` : esc(t); };

// Ce qui doit s'arrêter quand on quitte un écran (minuteries, écouteurs).
let nettoyages = [];
const nettoyer = () => { nettoyages.forEach((fn) => fn()); nettoyages = []; speechSynthesis?.cancel?.(); };
const attendre = (fn, ms) => { const t = setTimeout(fn, ms); nettoyages.push(() => clearTimeout(t)); };

function afficher(html, classe) {
  nettoyer();
  app.className = classe;
  app.innerHTML = html;
  scrollTo(0, 0);
  const titre = $('h1', app);
  if (titre) { titre.tabIndex = -1; titre.focus({ preventScroll: true }); document.title = `${titre.textContent} – Voyage dans le temps CE2`; }
}
const choixNiveau = (niveau) => `<div class="niveaux" role="group" aria-label="Niveau">${NIVEAUX.map((n) => `<button class="niveau ${n}" data-niveau="${n}" aria-pressed="${n === niveau}">${n}</button>`).join('')}</div>`;

/* Choix du voyageur */
function ecranVoyageur() {
  const connus = M.tous();
  afficher(`
    <header class="barre"><h1>Qui voyage aujourd’hui ?</h1>${M.actif() ? '<a class="lien" href="#/">Retour à la carte</a>' : ''}</header>
    <main class="page">
      <p class="chapeau">Touche ton numéro.</p>
      <div class="numeros">${Array.from({ length: 30 }, (_, i) => i + 1).map((n) => `<button data-n="${n}" aria-label="Numéro ${n}">${n}${connus[n] ? `<span>${ANIMAUX[connus[n].avatar] ?? ''}</span>` : ''}</button>`).join('')}
      <button class="classe" data-n="classe">Toute la classe, au tableau</button></div>
      <p class="petit">Pas de prénom ici : ton numéro et tes résultats restent sur cet appareil.</p>
    </main>`, 'ecran voyageur');
  $$('[data-n]').forEach((b) => b.addEventListener('click', () => {
    const n = b.dataset.n;
    if (n === 'classe') { M.choisir(n, 'hibou'); location.hash = '#/'; } else if (connus[n]) { M.choisir(n, connus[n].avatar); location.hash = '#/'; } else ecranAnimal(n);
  }));
}
function ecranAnimal(n) {
  afficher(`
    <header class="barre"><h1>Numéro ${n}, choisis ton animal</h1><button class="lien" id="autre">Changer de numéro</button></header>
    <main class="page"><div class="animaux">${Object.entries(ANIMAUX).map(([nom, d]) => `<button data-a="${nom}"><span>${d}</span>${nom}</button>`).join('')}</div></main>`, 'ecran voyageur');
  $('#autre').addEventListener('click', ecranVoyageur);
  $$('[data-a]').forEach((b) => b.addEventListener('click', () => { M.choisir(n, b.dataset.a); location.hash = '#/'; }));
}

/* Carte des jeux */
function ecranAccueil() {
  const v = M.actif();
  const n = M.numeroActif();
  const gagne = (id) => (id === 'expedition' ? v.tampons[`expedition ${M.jour()}`] : v.tampons[`${id} ${v.niveau}`]);
  afficher(`
    <header class="accueil">
      <div class="titre"><h1>Voyage dans le temps</h1><p>Choisis une époque et relève ses défis.</p></div>
      <div class="reglages">
        <a class="qui" href="#/voyageur"><span aria-hidden="true">${n === 'classe' ? '🏫' : ANIMAUX[v.avatar]}</span><b>${nomVoyageur(n)}</b><small>Changer</small></a>
        ${choixNiveau(v.niveau)}
        <nav><a href="#/passeport">Mon passeport</a><a href="#/bilan">Espace enseignante</a></nav>
      </div>
    </header>
    ${M.enregistrable ? '' : '<p class="alerte">Cet appareil bloque l’enregistrement : les résultats seront perdus en fermant la page.</p>'}
    <main class="carte">${Object.entries(JEUX).map(([id, j]) => `
      <a class="lieu" href="#/jeu/${id}" style="--fond:${j.fond}">
        ${SCENES[id](1)}<div><small>${j.epoque}</small><h2>${j.nom}</h2><p>${j.matiere}</p></div>
        <span class="cachet" ${gagne(id) ? '' : 'hidden'}>Tampon gagné</span>
      </a>`).join('')}</main>`, 'ecran');
  document.title = 'Voyage dans le temps CE2';
  $$('[data-niveau]').forEach((b) => b.addEventListener('click', () => {
    M.changerNiveau(b.dataset.niveau);
    ecranAccueil();
    $(`[data-niveau=${b.dataset.niveau}]`).focus();
  }));
}

/* Départ d'un jeu */
function ecranDepart(id) {
  const j = JEUX[id];
  const v = M.actif();
  afficher(`
    ${colonne(id, 1)}
    <main class="question depart"><h1>${j.nom}</h1><p class="chapeau">${j.but}</p>
      <h2>Ton niveau</h2>${choixNiveau(v.niveau)}
      ${id === 'chars' ? `<h2>Ton entraînement</h2><div class="familles" role="group" aria-label="Entraînement">${Object.entries(Q.FAMILLES).map(([f, t], i) => `<button data-f="${f}" aria-pressed="${!i}">${t}</button>`).join('')}</div><p id="record"></p>` : ''}
      <button class="grand" id="partir">C’est parti !</button></main>`, 'ecran jeu');
  let famille = 'melange';
  const majRecord = () => { if (id === 'chars') { const r = v.records[`${v.niveau} ${famille}`]; $('#record').textContent = r ? `Ton record à battre : ${r} bonne${r > 1 ? 's' : ''} réponse${r > 1 ? 's' : ''}.` : 'Pas encore de record ici.'; } };
  const presser = (b, sel) => $$(sel).forEach((x) => x.setAttribute('aria-pressed', x === b));
  $$('[data-niveau]').forEach((b) => b.addEventListener('click', () => { M.changerNiveau(b.dataset.niveau); presser(b, '[data-niveau]'); majRecord(); }));
  $$('[data-f]').forEach((b) => b.addEventListener('click', () => { famille = b.dataset.f; presser(b, '[data-f]'); majRecord(); }));
  $('#partir').addEventListener('click', () => (id === 'chars' ? course(v.niveau, famille) : partie(id, v.niveau)));
  majRecord();
}
const colonne = (id, p, info = '') => `<aside class="decor" style="--fond:${JEUX[id].fond}"><a class="lien clair" href="#/">Quitter</a><p class="nom">${JEUX[id].nom}</p><div class="scene">${SCENES[id](p)}</div><div class="info">${info}</div></aside>`;

/* Une partie de 10 questions (12 pour l'expédition) */
function partie(id, niveau, questions = Q.serie(id, niveau, id === 'expedition' ? 12 : 10, M.actif().rates), revision = false) {
  const etat = { id, niveau, ok: 0, erreurs: [], points: [] };
  let i = 0;
  const suivante = () => {
    if (i === questions.length) return resultat(etat, questions, revision);
    const q = questions[i];
    const n = questions.length;
    afficher(`
      ${colonne(id, etat.ok / n, `<ol class="pas" aria-label="Question ${i + 1} sur ${n}">${questions.map((_, k) => `<li class="${etat.points[k] ?? (k === i ? 'ici' : '')}"></li>`).join('')}</ol>`)}
      <main class="question"><div class="enonce"><h1>${esc(q.consigne)}</h1>${'speechSynthesis' in window ? '<button class="ecouter" id="ecouter">Écouter</button>' : ''}</div>
      <div id="zone"></div><div id="retour" role="status"></div></main>`, 'ecran jeu');
    document.title = `${JEUX[id].nom} – Voyage dans le temps CE2`;
    $('#ecouter')?.addEventListener('click', () => parler(q));
    let essais = 0;
    let premiere = '';
    const retour = $('#retour');
    const finir = (juste) => {
      const reussi = juste && essais === 0;
      if (reussi) etat.ok++; else etat.erreurs.push({ jeu: q.jeu, q: q.enonce, donne: premiere, bon: q.bon, question: q });
      etat.points[i] = reussi ? 'ok' : 'rate';
      if (q.type === 'eclair' && !revision) M.noterMot(q.mot, reussi);
      $('.scene').innerHTML = SCENES[id](etat.ok / n);
      retour.className = juste ? 'juste' : 'faux';
      retour.innerHTML = `<div><b>${juste ? Q.tirer(BRAVOS) : 'La bonne réponse :'}</b> ${juste && !['blocs', 'ligne'].includes(q.type) ? '' : fraction(q.bon)}${q.type === 'ligne' && juste ? ` Tu as trouvé ${q.objet}.` : ''}${juste ? '' : `<p>${esc(q.aide)}</p>`}</div><button class="grand" id="suite">${i + 1 === n ? 'Voir mon résultat' : 'Continuer'}</button>`;
      const b = $('#suite');
      b.addEventListener('click', () => { i++; suivante(); });
      b.focus({ preventScroll: true });
      b.scrollIntoView({ block: 'nearest' });
    };
    // Chaque affichage appelle « juger ». Renvoie true si la question est terminée.
    const juger = (donne, juste, { indice, illimite } = {}) => {
      if (juste) { finir(true); return true; }
      if (!essais++) premiere = donne;
      if (essais >= 2 && !illimite) { finir(false); return true; }
      retour.className = 'indice';
      retour.innerHTML = `<div><b>Pas tout à fait.</b> ${esc(indice ?? q.aide)}${illimite ? '' : ' Essaie encore une fois.'}</div>`;
      return false;
    };
    AFFICHAGES[q.type](q, $('#zone'), juger);
  };
  suivante();
}

function parler(q) {
  const quoi = { choix: q.trou ? q.cle : q.mot, eclair: q.mot, blocs: '', ligne: typeof q.cible === 'object' ? `${q.cible.num} sur ${q.cible.den}` : q.cible, nombre: q.calcul ?? '', saisie: q.mot ?? '' }[q.type] ?? '';
  const u = new SpeechSynthesisUtterance(`${q.type === 'choix' && q.trou ? 'Complète le mot' : q.consigne}. ${String(quoi).replace(/\u202f/g, '').replace('−', 'moins').replace('×', 'fois')}`);
  u.lang = 'fr-FR'; u.rate = 0.9;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}

/* Affichage de chaque sorte de question */
const etalage = (q) => (q.panier ? `<ul class="etal">${q.panier.map((a) => `<li><span aria-hidden="true">${a.dessin}</span>${a.nom}<b>${Q.euros(a.prix)}</b></li>`).join('')}</ul>` : '');
// Garde le curseur dans la case quand on touche un bouton du clavier dessiné.
const garderCurseur = (zone) => zone.addEventListener('pointerdown', (e) => { if (e.target.closest('.touches button')) e.preventDefault(); });
const ecrire = (champ, t) => { champ.setRangeText(t, champ.selectionStart, champ.selectionEnd, 'end'); champ.focus({ preventScroll: true }); };
const secouer = (el) => { el.classList.remove('non'); void el.offsetWidth; el.classList.add('non'); };

const CHAMP = 'autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"';
function champTexte(q, zone, juger, apres) {
  zone.innerHTML = `
    <form class="saisie">${q.etiquettes ? `<p class="etiquettes">${q.etiquettes.map((e) => `<span>${esc(e)}</span>`).join('')}</p>` : ''}${q.mot && q.type === 'saisie' ? `<p class="mot">${esc(q.mot)}</p>` : ''}
      <label for="rep" class="${q.amorce ? 'amorce' : 'invisible'}">${q.repere ? `<small>${q.repere}</small> ` : ''}${esc(q.amorce ?? 'Ta réponse')}</label>
      <input id="rep" type="text" lang="fr" ${CHAMP}><button class="grand">Valider</button></form>
    <div class="touches accents" aria-label="Lettres spéciales">${[...'éèêëàâçîïôûùœ’-'].map((c) => `<button type="button">${c}</button>`).join('')}</div>`;
  const champ = $('#rep');
  garderCurseur(zone);
  $$('.accents button', zone).forEach((b) => b.addEventListener('click', () => ecrire(champ, b.textContent)));
  champ.focus({ preventScroll: true });
  $('form', zone).addEventListener('submit', (e) => {
    e.preventDefault();
    const r = Q.normaliser(champ.value);
    if (!r || champ.disabled) return;
    const juste = q.bons.some((b) => Q.normaliser(b) === r);
    const accents = !juste && q.bons.some((b) => Q.sansAccent(b) === Q.sansAccent(r));
    const fini = juger(champ.value.trim(), juste, accents ? { indice: 'Les lettres sont bonnes. Vérifie les accents et la cédille.' } : {});
    if (fini) { champ.disabled = true; $$('button', zone).forEach((b) => { b.disabled = true; }); } else { secouer(champ); champ.select(); apres?.(); }
  });
}

function champNombre(q, zone, valider) {
  // « 12 + ? = 20 » : la case prend la place du point d'interrogation.
  const [avant, apres] = q.calcul?.includes('?') ? q.calcul.split('?').map((t) => t.trim()) : [`${q.calcul} =`];
  zone.innerHTML = `${etalage(q)}
    <form class="saisie nombre"><label for="rep" class="${q.calcul ? 'calcul' : 'invisible'}">${q.calcul ? esc(avant) : 'Ta réponse en euros'}</label>
      <span class="case"><input id="rep" type="text" inputmode="none" maxlength="7" ${CHAMP}>${q.unite ? `<b>${q.unite}</b>` : ''}</span>${apres ? `<span class="calcul">${esc(apres)}</span>` : ''}</form>
    <div class="touches pave">${[7, 8, 9, 4, 5, 6, 1, 2, 3].map((c) => `<button type="button" data-t="${c}">${c}</button>`).join('')}${q.virgule ? '<button type="button" data-t=",">,</button>' : '<button type="button" data-t="efface" aria-label="Effacer">⌫</button>'}<button type="button" data-t="0">0</button>${q.virgule ? '<button type="button" data-t="efface" aria-label="Effacer">⌫</button>' : ''}<button type="button" class="ok ${q.virgule ? 'large' : ''}" data-t="ok">Valider</button></div>`;
  const champ = $('#rep');
  const form = $('form', zone);
  garderCurseur(zone);
  champ.focus({ preventScroll: true });
  $$('[data-t]', zone).forEach((b) => b.addEventListener('click', () => {
    const t = b.dataset.t;
    if (t === 'ok') form.requestSubmit();
    else if (t === 'efface') { champ.value = champ.value.slice(0, -1); champ.focus({ preventScroll: true }); } else if (champ.value.length < 7) ecrire(champ, t);
  }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = Q.lireNombre(champ.value);
    if (Number.isNaN(n) || champ.disabled) return;
    const fini = valider(champ.value.trim() + (q.unite ? ` ${q.unite}` : ''), Math.abs(n - q.bonNombre) < 0.001);
    if (fini) { champ.disabled = true; $$('button', zone).forEach((b) => { b.disabled = true; }); } else { secouer(champ); champ.select(); }
  });
}

const AFFICHAGES = {
  choix(q, zone, juger) {
    zone.innerHTML = `<p class="mot">${q.trou ? `${esc(q.trou[0])}<span class="trou">…</span>${esc(q.trou[1])}` : esc(q.mot)}</p>
      <div class="choix">${q.choix.map((c) => `<button>${esc(c)}</button>`).join('')}</div>`;
    $$('.choix button', zone).forEach((b) => b.addEventListener('click', () => {
      const c = b.textContent;
      const juste = c === q.bon;
      b.classList.add(juste ? 'bon' : 'mauvais');
      b.disabled = true;
      if (juger(c, juste)) {
        $$('.choix button', zone).forEach((x) => { x.disabled = true; if (x.textContent === q.bon) x.classList.add('bon'); });
        if (q.trou) { $('.trou', zone).textContent = q.bon; $('.trou', zone).classList.add('plein'); }
      }
    }));
  },
  saisie: champTexte,
  eclair(q, zone, juger) {
    const montrer = () => {
      zone.innerHTML = `<p class="flash">${esc(q.mot)}</p><div class="sablier" style="--d:${q.duree}ms"></div>`;
      dire(q.mot);
      attendre(() => champTexte(q, zone, juger, () => attendre(() => {
        $('#retour').textContent = '';
        pret('Revoir le mot');
      }, 1800)), q.duree);
    };
    const pret = (texte) => {
      zone.innerHTML = `<p class="flash cache" aria-hidden="true">?</p><button class="grand" id="voir">${texte}</button>`;
      $('#voir').addEventListener('click', montrer);
      $('#voir').focus({ preventScroll: true });
    };
    pret('Montrer le mot');
  },
  nombre: champNombre,
  blocs(q, zone, juger) {
    let pos = 0;
    const avancer = () => { while (q.cases[pos]?.fixe) pos++; };
    avancer();
    const dessiner = () => {
      $('.mur', zone).innerHTML = q.cases.map((c, k) => `<li class="${c.fixe || k < pos ? 'pose' : k === pos ? 'attend' : ''}"><small>${c.nature}</small><b>${c.fixe || k < pos ? esc(c.bon) : k === pos ? '?' : ''}</b></li>`).join('');
      $('.demande', zone).innerHTML = pos < q.cases.length ? `Cherche ${q.cases[pos].nature === 'adjectif' ? 'l’' : 'le '}<b>${q.cases[pos].nature}</b>.` : '';
    };
    zone.innerHTML = `<ol class="mur"></ol><p class="demande"></p><div class="choix blocs">${q.blocs.map((b, k) => `<button data-k="${k}">${esc(b.texte)}</button>`).join('')}</div>`;
    dessiner();
    $$('.blocs button', zone).forEach((b) => b.addEventListener('click', () => {
      const bloc = q.blocs[b.dataset.k];
      const c = q.cases[pos];
      if (!c) return;
      if (bloc.nature === c.nature && bloc.texte === c.bon) {
        b.classList.add('parti'); b.disabled = true;
        pos++; avancer(); dessiner();
        if (pos >= q.cases.length) { $$('.blocs button', zone).forEach((x) => { x.disabled = true; }); juger('', true); } else { $('#retour').className = ''; $('#retour').textContent = ''; }
      } else {
        secouer(b);
        const indice = bloc.nature !== c.nature ? `« ${bloc.texte} » est un ${bloc.nature}. Il faut un ${c.nature}.` : `« ${bloc.texte} » ne s’accorde pas. ${q.aide}`;
        juger(`« ${bloc.texte} » au lieu de « ${c.bon} »`, false, { indice, illimite: true });
      }
    }));
  },
  pieces(q, zone, juger) {
    const pose = [];
    const nom = (c) => (c >= 100 ? `${c / 100} €` : `${c} c`);
    const classe = (c) => (c >= 500 ? `billet b${c / 100}` : `piece p${c}`);
    const max = q.montant >= 2000 ? 2000 : 1000;
    zone.innerHTML = `${etalage(q)}<div class="comptoir"><div id="pose"></div><p id="total"></p></div>
      <div class="bourse">${Q.PIECES.filter((c) => c <= max && c >= (q.montrerTotal ? 50 : 5)).map((c) => `<button class="${classe(c)}" data-c="${c}">${nom(c)}</button>`).join('')}</div>
      <button class="grand" id="valider">Valider</button>`;
    const somme = () => pose.reduce((a, b) => a + b, 0);
    let fini = false;
    const maj = () => {
      $('#pose').innerHTML = pose.length ? pose.map((c, k) => `<button class="${classe(c)}" data-k="${k}" aria-label="Retirer ${nom(c)}">${nom(c)}</button>`).join('') : '<span>Pose ici les pièces et les billets. Touche-les pour les reprendre.</span>';
      $('#total').textContent = q.montrerTotal && pose.length ? `Sur le comptoir : ${Q.euros(somme())}` : '';
    };
    maj();
    $('.bourse', zone).addEventListener('click', (e) => { const c = e.target.dataset.c; if (c && !fini && pose.length < 24) { pose.push(Number(c)); maj(); } });
    $('#pose').addEventListener('click', (e) => { const k = e.target.dataset.k; if (k && !fini) { pose.splice(k, 1); maj(); } });
    $('#valider').addEventListener('click', () => {
      if (!pose.length) return;
      const s = somme();
      fini = juger(Q.euros(s), s === q.montant, { indice: `${s > q.montant ? 'Il y a trop d’argent.' : 'Il n’y a pas assez d’argent.'} ${q.aide}` });
      if (fini) $('#valider').hidden = true; else secouer($('.comptoir', zone));
    });
  },
  ligne(q, zone, juger) {
    const cible = typeof q.cible === 'object' ? `${q.cible.num}/${q.cible.den}` : q.cible;
    zone.innerHTML = `<p class="mot cible">${fraction(cible)}</p>
      <div class="ligne" style="--n:${q.parts}">${Array.from({ length: q.parts + 1 }, (_, i) => `<button data-i="${i}" ${i === 0 || i === q.parts ? 'disabled' : `aria-label="Graduation ${i} sur ${q.parts}"`}><i></i><span>${i === 0 ? q.debut : i === q.parts ? q.fin : ''}</span></button>`).join('')}</div>
      <p class="petit">Touche la graduation où tu veux creuser.</p>`;
    $$('.ligne button', zone).forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.i);
      const juste = i === q.index;
      b.classList.add(juste ? 'bon' : 'mauvais');
      b.disabled = true;
      if (!juste) $('span', b).innerHTML = fraction(q.etiquette(i));
      if (juger(q.etiquette(i), juste)) {
        $$('.ligne button', zone).forEach((x) => { x.disabled = true; });
        const t = $(`.ligne [data-i="${q.index}"]`, zone);
        t.classList.add('bon'); $('span', t).innerHTML = fraction(cible);
      }
    }));
  },
};

/* La course des chars : 90 secondes, contre son propre record */
function course(niveau, famille) {
  const cle = `${niveau} ${famille}`;
  const record = M.actif().records[cle] ?? 0;
  const but = Math.max(12, Math.ceil(record * 1.15));
  const etat = { id: 'chars', niveau, famille, ok: 0, total: 0, erreurs: [], record: cle };
  let reste = DUREE_COURSE;
  let pause = false;
  let precedente = '';
  afficher(`${colonne('chars', 0, `<p class="chrono"><b id="temps">${reste}</b> s</p><p id="score">0 bonne réponse</p>${record ? `<p>Record : ${record} (le char pâle)</p>` : ''}`)}
    <main class="question"><h1>Calcule de tête</h1><div id="zone"></div><div id="retour" role="status"></div></main>`, 'ecran jeu');
  const decor = () => { $('.scene').innerHTML = SCENES.chars(etat.ok / but, record / but); };
  const fin = () => resultat(etat, null, false);
  const suivante = () => {
    pause = false;
    if (reste <= 0) return fin();
    $('#retour').className = ''; $('#retour').textContent = '';
    let q;
    do q = Q.chars(niveau, famille); while (q.cle === precedente);
    precedente = q.cle;
    champNombre(q, $('#zone'), (donne, juste) => {
      etat.total++;
      if (juste) {
        etat.ok++; decor();
        $('#score').textContent = `${etat.ok} bonne${etat.ok > 1 ? 's' : ''} réponse${etat.ok > 1 ? 's' : ''}`;
        setTimeout(suivante, 0);
        return true;
      }
      pause = true;
      etat.erreurs.push({ jeu: 'chars', q: q.enonce, donne, bon: q.bon });
      $('#retour').className = 'faux';
      $('#retour').innerHTML = `<div><b>Retiens :</b> ${esc(q.aide)}<p>Le temps est arrêté.</p></div><button class="grand" id="suite">Repartir</button>`;
      $('#suite').addEventListener('click', suivante);
      setTimeout(() => $('#suite')?.focus(), 0);
      return true;
    });
  };
  const horloge = setInterval(() => {
    if (pause) return;
    reste--;
    $('#temps').textContent = Math.max(reste, 0);
    if (reste <= 0) fin();
  }, 1000);
  nettoyages.push(() => clearInterval(horloge));
  decor();
  suivante();
}

/* Résultat */
function resultat(etat, questions, revision) {
  const total = questions ? questions.length : etat.total;
  const { id, niveau, ok, erreurs } = etat;
  const gains = revision || !total ? {} : M.finDePartie({ jeu: id, niveau, ok, total, erreurs: erreurs.map(({ jeu, q, donne, bon }) => ({ jeu, q, donne, bon })), record: etat.record });
  const titre = !total ? 'La course est finie' : ok === total ? 'Sans faute !' : ok / total >= 0.8 ? 'Superbe voyage !' : ok / total >= 0.5 ? 'Beau voyage !' : 'Tu progresses, continue !';
  afficher(`
    ${colonne(id, 1, gains.tampon ? '<p class="cachet grandcachet">Tampon gagné</p>' : '')}
    <main class="question fin"><h1>${titre}</h1>
      <p class="score"><b>${ok}</b> ${id === 'chars' ? `bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''} en ${DUREE_COURSE} secondes` : `sur ${total} du premier coup`}</p>
      ${gains.record ? `<p class="chapeau">${gains.ancien ? `Nouveau record ! Avant, c’était ${gains.ancien}.` : 'C’est ton premier record.'}</p>` : ''}
      ${!gains.tampon && !revision && !['chars', 'expedition'].includes(id) && ok / total < 0.8 ? '<p class="chapeau">Il faut 8 réponses sur 10 pour gagner le tampon.</p>' : ''}
      ${erreurs.length ? `<h2>À revoir</h2><ul class="erreurs">${erreurs.map((e) => `<li><span>${esc(e.q)}</span>${e.donne ? `<s>${esc(e.donne)}</s>` : ''}<b>${esc(e.bon)}</b></li>`).join('')}</ul>` : ''}
      <div class="actions">${erreurs.length && questions ? '<button class="grand" id="revoir">Refaire mes erreurs</button>' : ''}<button class="grand second" id="rejouer">Rejouer</button><a class="grand second" href="#/">Retour à la carte</a></div></main>`, 'ecran jeu');
  $('#revoir')?.addEventListener('click', () => partie(id, niveau, erreurs.map((e) => e.question), true));
  $('#rejouer').addEventListener('click', () => (id === 'chars' ? course(niveau, etat.famille) : partie(id, niveau)));
}

/* Passeport */
const dateFr = (j) => new Date(`${j}T12:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
function ecranPasseport() {
  const v = M.actif();
  const exp = Object.keys(v.tampons).filter((t) => t.startsWith('expedition ')).map((t) => t.slice(11)).sort().reverse();
  const ids = Object.keys(JEUX).filter((i) => i !== 'expedition');
  const nb = Object.keys(v.tampons).length - exp.length;
  afficher(`
    <header class="barre"><h1>Mon passeport</h1><a class="lien" href="#/">Retour à la carte</a></header>
    <main class="page"><p class="chapeau">${nb} tampon${nb > 1 ? 's' : ''} sur ${ids.length * 3}. Pour gagner un tampon, réussis 8 réponses sur 10.</p>
      <div class="passeport">${ids.map((id) => `<section><h2>${JEUX[id].nom}</h2><div>${NIVEAUX.map((n) => { const g = v.tampons[`${id} ${n}`]; return `<figure class="${n} ${g ? 'gagne' : ''}"><span>${SCENES[id](1)}</span><figcaption>${n}<br><small>${g ? dateFr(g) : 'à gagner'}</small></figcaption></figure>`; }).join('')}</div></section>`).join('')}
      <section><h2>${JEUX.expedition.nom}</h2>${exp.length ? `<p><b>${exp.length}</b> expédition${exp.length > 1 ? 's' : ''} terminée${exp.length > 1 ? 's' : ''}.</p><p class="petit">${exp.slice(0, 6).map(dateFr).join(', ')}</p>` : '<p>Termine une expédition pour ton premier tampon.</p>'}</section></div>
    </main>`, 'ecran');
}

/* Espace enseignante */
function ecranBilan(ouvert) {
  const voyageurs = M.tous();
  const nums = Object.keys(voyageurs).sort((a, b) => (a === 'classe') - (b === 'classe') || a - b);
  const moyenne = (v, id) => {
    const p = v.parties.filter((x) => x.jeu === id);
    const t = p.reduce((s, x) => s + x.total, 0);
    return p.length ? { n: p.length, taux: Math.round((100 * p.reduce((s, x) => s + x.ok, 0)) / t) } : null;
  };
  const v = voyageurs[ouvert];
  const frequentes = () => {
    const m = new Map();
    for (const p of v.parties) for (const e of p.erreurs) { const k = `${e.jeu}|${e.q}|${e.bon}`; const o = m.get(k) ?? { ...e, n: 0, reponses: new Set() }; o.n++; if (e.donne) o.reponses.add(e.donne); m.set(k, o); }
    return [...m.values()].sort((a, b) => b.n - a.n).slice(0, 25);
  };
  const entete = `<header class="barre"><h1>Espace enseignante</h1><a class="lien" href="${M.actif() ? '#/' : '#/voyageur'}">Retour</a></header>`;
  if (!nums.length) return afficher(`${entete}<main class="page"><p class="chapeau">Aucun résultat sur cet appareil pour l’instant. Les bilans apparaîtront ici après les premières parties.</p></main>`, 'ecran');
  afficher(`${entete}
    <main class="page"><p class="chapeau">Réponses justes du premier coup, pour les élèves qui ont joué sur cet appareil. Chaque appareil garde ses propres résultats.</p>
      <div class="defile"><table><thead><tr><th scope="col">Élève</th>${Object.values(JEUX).map((j) => `<th scope="col">${j.nom.replace(/^(Le |La |L’)/, '').replace(/^./, (c) => c.toUpperCase())}</th>`).join('')}</tr></thead>
      <tbody>${nums.map((n) => `<tr class="${n === ouvert ? 'choisi' : ''}"><th scope="row"><button data-v="${n}">${n === 'classe' ? 'Classe' : `${n} ${ANIMAUX[voyageurs[n].avatar] ?? ''}`}</button></th>${Object.keys(JEUX).map((id) => { const m = moyenne(voyageurs[n], id); return m ? `<td class="${m.taux >= 80 ? 'haut' : m.taux >= 50 ? 'milieu' : 'bas'}"><b>${m.taux} %</b><small>${m.n} partie${m.n > 1 ? 's' : ''}</small></td>` : '<td>–</td>'; }).join('')}</tr>`).join('')}</tbody></table></div>
      ${v ? `<section class="detail"><h2>${nomVoyageur(ouvert)} : erreurs les plus fréquentes</h2>${frequentes().length ? `<ul class="erreurs">${frequentes().map((e) => `<li><span>${esc(e.q)}${e.n > 1 ? ` <em>(${e.n} fois)</em>` : ''}</span>${e.reponses.size ? `<s>${esc([...e.reponses].slice(0, 3).join(', '))}</s>` : ''}<b>${esc(e.bon)}</b></li>`).join('')}</ul>` : '<p>Aucune erreur enregistrée.</p>'}<button class="lien danger" data-effacer="${ouvert}">Effacer les résultats de ${ouvert === 'classe' ? 'la classe entière' : `l’élève ${ouvert}`}</button></section>` : '<p>Touche un numéro pour voir ses erreurs les plus fréquentes.</p>'}
      <div class="actions"><button class="grand second" id="csv">Télécharger pour un tableur</button><button class="grand second" id="imprimer">Imprimer</button><button class="lien danger" data-effacer="tout">Tout effacer sur cet appareil</button></div>
      <dialog id="sur"><p></p><div class="actions"><button class="grand second" id="non">Annuler</button><button class="grand rougevif" id="oui">Effacer</button></div></dialog>
    </main>`, 'ecran bilan');
  $$('[data-v]').forEach((b) => b.addEventListener('click', () => { ecranBilan(b.dataset.v); $('.detail').scrollIntoView({ block: 'nearest' }); }));
  $('#imprimer').addEventListener('click', () => print());
  $('#csv').addEventListener('click', () => {
    const cell = (s) => { const t = String(s); return `"${(/^[=+\-@]/.test(t) ? `'${t}` : t).replace(/"/g, '""')}"`; };
    const lignes = [['Élève', 'Date', 'Jeu', 'Niveau', 'Justes', 'Total', 'Erreurs']];
    for (const n of nums) for (const p of voyageurs[n].parties) lignes.push([n, p.date, JEUX[p.jeu].nom, p.niveau, p.ok, p.total, p.erreurs.map((e) => `${e.q} : ${e.donne || '?'} au lieu de ${e.bon}`).join(' | ')]);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + lignes.map((l) => l.map(cell).join(';')).join('\r\n')], { type: 'text/csv' }));
    a.download = `bilan-ce2-${M.jour()}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  const sur = $('#sur');
  $$('[data-effacer]').forEach((b) => b.addEventListener('click', () => {
    const quoi = b.dataset.effacer;
    $('p', sur).textContent = quoi === 'tout' ? 'Effacer tous les élèves et tous les résultats de cet appareil ? C’est définitif.' : `Effacer les résultats et le passeport de ${quoi === 'classe' ? 'la classe entière' : `l’élève ${quoi}`} ? C’est définitif.`;
    $('#oui').onclick = () => { sur.close(); M.effacer(quoi === 'tout' ? undefined : quoi); ecranBilan(); };
    sur.showModal();
  }));
  $('#non').addEventListener('click', () => sur.close());
}

function router() {
  const [, page, id] = location.hash.split('/');
  if (page === 'bilan') return ecranBilan();
  if (page === 'voyageur' || !M.actif()) return ecranVoyageur();
  if (page === 'passeport') return ecranPasseport();
  if (page === 'jeu' && Object.hasOwn(JEUX, id)) return ecranDepart(id);
  return ecranAccueil();
}
addEventListener('hashchange', router);
router();
