import test from 'node:test';
import assert from 'node:assert/strict';
import * as Q from '../site/js/questions.js';
import * as D from '../site/js/donnees.js';

const fois = (n, fn) => { for (let i = 0; i < n; i++) fn(); };

for (const niveau of D.NIVEAUX) {
  test(`copiste ${niveau} : la bonne réponse est proposée une seule fois`, () => fois(1500, () => {
    const q = Q.copiste(niveau);
    if (q.type !== 'choix') return;
    assert.equal(q.choix.filter((c) => c === q.bon).length, 1, q.cle);
    assert.equal(new Set(q.choix).size, q.choix.length, q.choix.join());
    assert.ok(q.choix.length >= 3, q.cle);
  }));

  test(`chantier ${niveau} : une seule construction possible`, () => fois(1500, () => {
    const q = Q.chantier(niveau);
    for (const c of q.cases.filter((x) => !x.fixe)) {
      assert.equal(q.blocs.filter((b) => b.texte === c.bon && b.nature === c.nature).length, 1, q.bon);
      assert.ok(q.blocs.filter((b) => b.nature === c.nature).length >= 2, q.bon);
    }
  }));

  test(`chars ${niveau} : résultats entiers, positifs, jusqu’à 10 000`, () => fois(4000, () => {
    const q = Q.chars(niveau);
    assert.ok(Number.isInteger(q.bonNombre) && q.bonNombre > 0 && q.bonNombre <= 10000, q.calcul);
    const [g, d] = q.calcul.split('=');
    const js = (s) => s.replace(/[\s\u202f]/g, '').replace('×', '*').replace('−', '-').replace('?', `(${q.bonNombre})`);
    if (d) assert.equal(eval(js(g)), eval(js(d)), q.calcul);
    else if (/\d [×+−]/.test(g)) assert.equal(eval(js(g)), q.bonNombre, q.calcul);
    else assert.equal(g.includes('double') ? parseInt(g.match(/\d+/)) * 2 : parseInt(g.match(/\d+/)) / 2, q.bonNombre);
  }));

  test(`marché ${niveau} : le montant se paie avec les pièces proposées`, () => fois(2000, () => {
    const q = Q.marche(niveau);
    const total = q.panier.reduce((s, a) => s + a.prix, 0);
    if (q.type === 'nombre') assert.equal(Q.lireNombre(q.bon), total / 100);
    else {
      assert.ok(q.montant > 0 && q.montant % 5 === 0, q.enonce);
      assert.ok(q.montant === total || /donne/.test(q.consigne));
    }
  }));

  test(`frise ${niveau} : la cible est sur une graduation, sans dépasser 10 000`, () => fois(2000, () => {
    const q = Q.frise(niveau);
    assert.ok(q.index > 0 && q.index < q.parts && q.parts <= 12, q.cle);
    if (q.cible.den) assert.equal(q.cible.num / q.cible.den, q.index / q.parts);
    else assert.ok(Q.lireNombre(q.fin) <= 10000, q.cle);
  }));

  test(`séries ${niveau} : complètes et sans doublon`, () => {
    for (const jeu of [...Object.keys(Q.FABRIQUES), 'expedition']) {
      const s = Q.serie(jeu, niveau, 12);
      assert.equal(s.length, 12, jeu);
      assert.equal(new Set(s.map((q) => q.jeu + q.cle)).size, 12, jeu);
    }
  });
}

test('orthographe : les lettres à trouver font partie des choix', () => {
  for (const son of Object.values(D.SONS)) for (const n of D.NIVEAUX) for (const m of son[n].mots) {
    const t = m.match(/^[^[\]]*\[([^[\]]+)\][^[\]]*$/);
    assert.ok(t && son[n].choix.includes(t[1]), m);
  }
});

test('conjugaison', () => {
  const cas = [
    ['manger', 'present', 'nous', 'mangeons'], ['manger', 'imparfait', 'je', 'mangeais'], ['manger', 'imparfait', 'nous', 'mangions'],
    ['lancer', 'present', 'nous', 'lançons'], ['lancer', 'imparfait', 'ils', 'lançaient'], ['lancer', 'imparfait', 'vous', 'lanciez'],
    ['jouer', 'futur', 'tu', 'joueras'], ['écouter', 'present', 'elles', 'écoutent'], ['être', 'present', 'vous', 'êtes'],
    ['aller', 'futur', 'on', 'ira'], ['faire', 'present', 'vous', 'faites'], ['chanter', 'passe', 'je', 'ai chanté'],
    ['prendre', 'passe', 'elles', 'ont pris'], ['venir', 'passe', 'elles', 'sont venues'], ['aller', 'passe', 'il', 'est allé'],
  ];
  for (const [v, t, p, attendu] of cas) assert.deepEqual(Q.conjuguer(v, t, p), [attendu]);
  assert.ok(Q.conjuguer('aller', 'passe', 'je').includes('suis allée'));
  for (const [v, i] of Object.entries(D.IRREGULIERS)) for (const t of ['present', 'imparfait', 'futur']) assert.equal(i[t].length, 6, v + t);
});

test('lecture des réponses', () => {
  assert.equal(Q.lireNombre('10 000'), 10000);
  assert.equal(Q.lireNombre('3,50'), 3.5);
  assert.ok(Number.isNaN(Q.lireNombre('')));
  assert.equal(Q.normaliser("Aujourd'hui "), 'aujourd’hui');
  assert.notEqual(Q.normaliser('tres'), Q.normaliser('très'));
  assert.equal(Q.euros(350), '3,50\u00a0€');
  assert.equal(Q.nombre(10000), '10\u202f000');
});
