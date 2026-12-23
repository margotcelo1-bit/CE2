// Toutes les listes de mots de l'application. C'est le fichier à modifier
// pour ajouter ou retirer des mots : le site se met à jour tout seul ensuite.

export const NIVEAUX = ['vert', 'jaune', 'rouge'];

// ORTHOGRAPHE. Les lettres à trouver sont entre crochets.
export const SONS = {
  k: {
    regle: 'Le son [k] s’écrit c, qu, k, ck ou ch. Devant e et i, la lettre c ne fait jamais [k].',
    vert: { choix: ['c', 'qu', 'k'], mots: ['un [c]anard', 'un [k]angourou', 'une [qu]estion', 'un mas[qu]e', 'une é[c]ole', 'un [k]imono', 'un [c]adeau', 'une bri[qu]e', 'un [c]ahier', 'un cir[qu]e'] },
    jaune: { choix: ['c', 'qu', 'k', 'ch'], mots: ['un or[ch]estre', 'une [ch]orale', 'un [ch]ronomètre', 'un dis[qu]e', 'une é[qu]ipe', 'un cro[c]odile', 'un [k]iwi', 'un co[qu]illage', 'un es[c]alier', 'un pi[qu]e-nique'] },
    rouge: { choix: ['c', 'qu', 'ck', 'ch'], mots: ['un ar[ch]éologue', 'un é[ch]o', 'un ti[ck]et', 'une or[ch]idée', 'un jo[ck]ey', 'une [ch]rysalide', 'un co[qu]elicot', 'un cho[c]', 'l’é[qu]ilibre', 'un [ch]rysanthème'] },
  },
  s: {
    regle: 'Entre deux voyelles, « s » tout seul se prononce [z]. Pour le son [s], on écrit ss, c, ç, sc ou t. La lettre ç s’utilise devant a, o et u.',
    vert: { choix: ['s', 'ss', 'c', 'ç'], mots: ['un poi[ss]on', 'une [c]erise', 'un gar[ç]on', 'un [s]erpent', 'une le[ç]on', 'une cla[ss]e', 'un [c]itron', 'une ca[ss]erole', 'un dan[s]eur', 'une balan[ç]oire'] },
    jaune: { choix: ['s', 'ss', 'ç', 't', 'sc'], mots: ['une addi[t]ion', 'une pi[sc]ine', 'la récréa[t]ion', 'un gla[ç]on', 'un hame[ç]on', 'la le[ss]ive', 'un ma[ç]on', 'une chan[s]on', 'l’atten[t]ion', 'un dre[ss]eur'] },
    rouge: { choix: ['ss', 'c', 'ç', 't', 'sc'], mots: ['la [sc]ience', 'un a[sc]enseur', 'une opéra[t]ion', 'la pa[t]ience', 'un de[ss]ert au chocolat', 'un [sc]énario', 'une fa[ç]ade', 'une soustrac[t]ion', 'un di[sc]iple', 'une [c]icatrice'] },
  },
  z: {
    regle: 'Entre deux voyelles, un seul « s » se prononce [z], comme dans « rose ». Certains mots s’écrivent avec z ou x : il faut les retenir.',
    vert: { choix: ['s', 'z', 'ss'], mots: ['une mai[s]on', 'un [z]èbre', 'une ro[s]e', 'un lé[z]ard', 'la cui[s]ine', 'un oi[s]eau', 'un [z]éro', 'un va[s]e', 'un blou[s]on', 'un [z]oo'] },
    jaune: { choix: ['s', 'z', 'ss'], mots: ['un tré[s]or', 'du ga[z]on', 'l’hori[z]on', 'une u[s]ine', 'un ba[z]ar', 'un mu[s]ée', 'une di[z]aine', 'un vi[s]age', 'une chemi[s]e', 'une fu[s]ée'] },
    rouge: { choix: ['s', 'z', 'x', 'ss'], mots: ['le deu[x]ième', 'le si[x]ième', 'une dou[z]aine', 'le di[x]ième', 'une ri[z]ière', 'un dé[s]ert de sable', 'une médaille de bron[z]e', 'un pay[s]an', 'un cou[s]in', 'le trei[z]ième'] },
  },
};

// Pluriels : [singulier, pluriel]
export const PLURIELS = {
  vert: [['le roi', 'les rois'], ['le château', 'les châteaux'], ['le bateau', 'les bateaux'], ['la tour', 'les tours'], ['le gâteau', 'les gâteaux'], ['la couronne', 'les couronnes'], ['le drapeau', 'les drapeaux'], ['le chevalier', 'les chevaliers'], ['la plume', 'les plumes'], ['le tableau', 'les tableaux']],
  jaune: [['le cheval', 'les chevaux'], ['le journal', 'les journaux'], ['l’animal', 'les animaux'], ['le bijou', 'les bijoux'], ['le genou', 'les genoux'], ['le hibou', 'les hiboux'], ['le feu', 'les feux'], ['le jeu', 'les jeux'], ['la souris', 'les souris'], ['le nez', 'les nez'], ['le clou', 'les clous'], ['le trou', 'les trous']],
  rouge: [['le travail', 'les travaux'], ['le vitrail', 'les vitraux'], ['le carnaval', 'les carnavals'], ['le bal', 'les bals'], ['le festival', 'les festivals'], ['le pneu', 'les pneus'], ['le détail', 'les détails'], ['le corail', 'les coraux'], ['le caillou', 'les cailloux'], ['la voix', 'les voix'], ['le canal', 'les canaux'], ['l’œil', 'les yeux']],
};

// Féminins : [masculin, féminin]
export const FEMININS = {
  vert: [['un ami', 'une amie'], ['un voisin', 'une voisine'], ['un marchand', 'une marchande'], ['un cousin', 'une cousine'], ['un géant', 'une géante'], ['un Romain', 'une Romaine'], ['un invité', 'une invitée'], ['un habitant', 'une habitante']],
  jaune: [['un boulanger', 'une boulangère'], ['un lion', 'une lionne'], ['un chien', 'une chienne'], ['un danseur', 'une danseuse'], ['un lecteur', 'une lectrice'], ['un écolier', 'une écolière'], ['un fermier', 'une fermière'], ['un vendeur', 'une vendeuse'], ['un gardien', 'une gardienne']],
  rouge: [['un empereur', 'une impératrice'], ['un prince', 'une princesse'], ['un loup', 'une louve'], ['un acteur', 'une actrice'], ['un époux', 'une épouse'], ['un tigre', 'une tigresse'], ['un directeur', 'une directrice'], ['un sportif', 'une sportive'], ['un héros', 'une héroïne'], ['un duc', 'une duchesse']],
};

// GRAMMAIRE. Noms : [singulier, pluriel, genre]. Pas de nom commençant par une voyelle
// (il faudrait écrire « l’ » ou « cet »).
export const NOMS = [
  ['chevalier', 'chevaliers', 'm'], ['roi', 'rois', 'm'], ['marchand', 'marchands', 'm'], ['soldat', 'soldats', 'm'], ['cheval', 'chevaux', 'm'], ['lion', 'lions', 'm'], ['sculpteur', 'sculpteurs', 'm'], ['gladiateur', 'gladiateurs', 'm'],
  ['reine', 'reines', 'f'], ['marchande', 'marchandes', 'f'], ['danseuse', 'danseuses', 'f'], ['louve', 'louves', 'f'], ['gardienne', 'gardiennes', 'f'], ['princesse', 'princesses', 'f'], ['lionne', 'lionnes', 'f'], ['voyageuse', 'voyageuses', 'f'],
];
// Déterminants d'une même famille : [masculin, féminin, pluriel]
export const DETERMINANTS = [['le', 'la', 'les'], ['un', 'une', 'des'], ['ce', 'cette', 'ces'], ['mon', 'ma', 'mes']];
// Adjectifs : [masc. sing., fém. sing., masc. plur., fém. plur.]
export const ADJECTIFS = [
  ['fatigué', 'fatiguée', 'fatigués', 'fatiguées'], ['élégant', 'élégante', 'élégants', 'élégantes'], ['blessé', 'blessée', 'blessés', 'blessées'], ['patient', 'patiente', 'patients', 'patientes'], ['gourmand', 'gourmande', 'gourmands', 'gourmandes'], ['rusé', 'rusée', 'rusés', 'rusées'], ['courageux', 'courageuse', 'courageux', 'courageuses'], ['joyeux', 'joyeuse', 'joyeux', 'joyeuses'], ['loyal', 'loyale', 'loyaux', 'loyales'],
];
// Verbes : [présent singulier, présent pluriel, imparfait singulier, imparfait pluriel]
export const VERBES_PHRASES = [
  ['avance', 'avancent', 'avançait', 'avançaient'], ['danse', 'dansent', 'dansait', 'dansaient'], ['court', 'courent', 'courait', 'couraient'], ['dort', 'dorment', 'dormait', 'dormaient'], ['arrive', 'arrivent', 'arrivait', 'arrivaient'], ['voyage', 'voyagent', 'voyageait', 'voyageaient'], ['mange', 'mangent', 'mangeait', 'mangeaient'], ['attend', 'attendent', 'attendait', 'attendaient'], ['part', 'partent', 'partait', 'partaient'], ['saute', 'sautent', 'sautait', 'sautaient'],
];

// CONJUGAISON. Verbes du 1er groupe, par niveau (les niveaux s'ajoutent).
export const PREMIER_GROUPE = {
  vert: ['chanter', 'marcher', 'jouer', 'regarder', 'sauter', 'trouver', 'écouter', 'danser', 'parler', 'habiter'],
  jaune: ['manger', 'nager', 'voyager', 'lancer', 'commencer', 'avancer'],
  rouge: ['ranger', 'tracer', 'plonger', 'placer'],
};
// Formes dans l'ordre je, tu, il, nous, vous, ils.
const f = (s) => s.split(' ');
export const IRREGULIERS = {
  être: { niveau: 'vert', present: f('suis es est sommes êtes sont'), imparfait: f('étais étais était étions étiez étaient'), futur: f('serai seras sera serons serez seront'), participe: 'été' },
  avoir: { niveau: 'vert', present: f('ai as a avons avez ont'), imparfait: f('avais avais avait avions aviez avaient'), futur: f('aurai auras aura aurons aurez auront'), participe: 'eu' },
  aller: { niveau: 'jaune', present: f('vais vas va allons allez vont'), imparfait: f('allais allais allait allions alliez allaient'), futur: f('irai iras ira irons irez iront'), participe: 'allé', auxiliaire: 'être' },
  faire: { niveau: 'jaune', present: f('fais fais fait faisons faites font'), imparfait: f('faisais faisais faisait faisions faisiez faisaient'), futur: f('ferai feras fera ferons ferez feront'), participe: 'fait' },
  dire: { niveau: 'jaune', present: f('dis dis dit disons dites disent'), imparfait: f('disais disais disait disions disiez disaient'), futur: f('dirai diras dira dirons direz diront'), participe: 'dit' },
  venir: { niveau: 'jaune', present: f('viens viens vient venons venez viennent'), imparfait: f('venais venais venait venions veniez venaient'), futur: f('viendrai viendras viendra viendrons viendrez viendront'), participe: 'venu', auxiliaire: 'être' },
  pouvoir: { niveau: 'rouge', present: f('peux peux peut pouvons pouvez peuvent'), imparfait: f('pouvais pouvais pouvait pouvions pouviez pouvaient'), futur: f('pourrai pourras pourra pourrons pourrez pourront'), participe: 'pu' },
  voir: { niveau: 'rouge', present: f('vois vois voit voyons voyez voient'), imparfait: f('voyais voyais voyait voyions voyiez voyaient'), futur: f('verrai verras verra verrons verrez verront'), participe: 'vu' },
  vouloir: { niveau: 'rouge', present: f('veux veux veut voulons voulez veulent'), imparfait: f('voulais voulais voulait voulions vouliez voulaient'), futur: f('voudrai voudras voudra voudrons voudrez voudront'), participe: 'voulu' },
  prendre: { niveau: 'rouge', present: f('prends prends prend prenons prenez prennent'), imparfait: f('prenais prenais prenait prenions preniez prenaient'), futur: f('prendrai prendras prendra prendrons prendrez prendront'), participe: 'pris' },
};
// Temps travaillés à chaque niveau.
export const TEMPS_PAR_NIVEAU = {
  vert: ['present', 'futur'],
  jaune: ['present', 'futur', 'imparfait'],
  rouge: ['present', 'futur', 'imparfait', 'passe'],
};

// MOTS INVARIABLES
export const INVARIABLES = {
  vert: ['avec', 'dans', 'sous', 'chez', 'pour', 'très', 'trop', 'mais', 'hier', 'ici', 'aussi', 'alors', 'après', 'avant', 'bien', 'comme', 'entre', 'sans'],
  jaune: ['toujours', 'jamais', 'souvent', 'beaucoup', 'pendant', 'depuis', 'demain', 'encore', 'devant', 'derrière', 'parfois', 'moins', 'assez', 'ensuite', 'enfin', 'maintenant', 'autour', 'près'],
  rouge: ['aujourd’hui', 'longtemps', 'soudain', 'aussitôt', 'plutôt', 'cependant', 'autrefois', 'lorsque', 'malgré', 'davantage', 'quelquefois', 'heureusement', 'là-bas', 'bientôt', 'dehors', 'pourtant', 'ailleurs', 'auparavant'],
};

// MARCHÉ : [article, dessin, prix minimum et maximum en euros]
export const ARTICLES = [
  ['une miche de pain', '🍞', 1, 4], ['un fromage', '🧀', 3, 8], ['un panier de pommes', '🍎', 2, 6], ['un pot de miel', '🍯', 3, 9], ['une bougie', '🕯️', 1, 5], ['un bouquet', '💐', 3, 9], ['une cruche', '🏺', 4, 9], ['un parchemin', '📜', 2, 7], ['du raisin', '🍇', 2, 5], ['des œufs', '🥚', 1, 4],
];

// FRISE : objets enfouis
export const OBJETS = ['une amphore', 'un silex', 'une pièce d’or', 'un casque', 'une clé', 'une boussole', 'un vase', 'un collier', 'une épée', 'une flûte'];
