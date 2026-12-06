/**
 * Source unique des infos du club.
 * Les pages et les textes Markdown lisent ce fichier : rien n'est dupliqué en dur.
 * Une info manquante vaut "TODO: <question à poser à William>". Ne jamais inventer de valeur.
 */

export type Todo = `TODO: ${string}`;

export const estTodo = (valeur: unknown): valeur is Todo =>
  typeof valeur === 'string' && valeur.startsWith('TODO:');

export type Jour =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface PlageHoraire {
  libelle: string;
  /** Format HH:MM */
  ouverture: string;
  /** Format HH:MM */
  fermeture: string;
  jours: Jour[];
}

/** Règle annuelle de changement d'horaires : un jour fixe, ou le dernier dimanche du mois. */
export interface RegleDate {
  /** 1 = janvier, 12 = décembre */
  mois: number;
  jour: number | 'dernier-dimanche';
}

export interface Bascule {
  /** Premier jour des horaires d'été. */
  debutEte: RegleDate;
  /** Premier jour des horaires d'hiver. */
  debutHiver: RegleDate;
}

export interface Ville {
  nom: string;
  tempsDeTrajet: string | Todo;
}

export type ContexteWhatsApp = 'carte' | 'entreprise' | 'stage' | 'tournoi' | 'general';

const tousLesJours: Jour[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const site = {
  url: 'https://padelbosque.fr',
  langue: 'fr',
  /** Image de partage par défaut, générée par src/pages/og/[image].png.ts. */
  imagePartage: '/og/accueil.png',
} as const;

export const club = {
  nom: "Pad'el Bosque",
  /** Graphie tapée dans Google : sert de nom alternatif dans le JSON-LD, jamais à l'affichage. */
  nomSansApostrophe: 'Padel Bosque',
  promesse: 'Le padel en pleine nature',
  argument: 'Des terrains en pleine nature',
  /** Seule formule, avec l'adresse, où le nom Bessilles est autorisé (accord de William). */
  cadre: 'au cœur de la base départementale de Bessilles',

  adresse: {
    rue: 'Base départementale de Bessilles',
    complement: 'Entrée nord',
    codePostal: '34530',
    ville: 'Montagnac',
    departement: 'Hérault',
    region: 'Occitanie',
    pays: 'FR',
    adressePostaleExacte:
      'TODO: Quelle est l\'adresse postale exacte du club (numéro, voie) si elle existe ?' as string | Todo,
  },

  geo: 'TODO: Quelles sont les coordonnées GPS de l\'entrée nord (latitude, longitude) ?' as
    | { latitude: number; longitude: number }
    | Todo,

  telephone: {
    affichage: '06 14 97 97 49',
    international: '+33614979749',
    jsonLd: '+33 6 14 97 97 49',
  },

  email: 'padelbosque34@gmail.com',

  instagram: {
    nom: "Pad'el Bosque",
    url: 'TODO: Quel est l\'identifiant Instagram exact du club ?' as string | Todo,
  },

  ficheGoogle: 'https://g.page/r/CX5KUyD5Wy5oEBI' as string | Todo,

  /** Lien direct pour laisser un avis Google (QR code, WhatsApp, e-mails). */
  avisGoogle: 'https://g.page/r/CX5KUyD5Wy5oEBI/review',

  ouverture: {
    texte: 'le 23 novembre 2026',
    /** Mois d'ouverture confirmé (AAAA-MM) : sert à choisir la première saison d'horaires. */
    mois: '2026-11',
    /** Format AAAA-MM-JJ. Premier jour de la première plage horaire du JSON-LD. */
    date: '2026-11-23' as string | Todo,
  },

  inauguration: {
    date: 'TODO: Quelle est la date de l\'inauguration, maintenant que l\'ouverture est le 23 novembre ?' as string | Todo,
  },

  horaires: {
    hiver: {
      libelle: 'Hiver',
      ouverture: '09:00',
      fermeture: '21:00',
      jours: tousLesJours,
    },
    ete: {
      libelle: 'Été',
      ouverture: '08:00',
      fermeture: '22:30',
      jours: tousLesJours,
    },
  } satisfies Record<string, PlageHoraire>,

  /**
   * Dates de passage aux horaires d'été et d'hiver.
   * Proposition à valider avec William : dernier dimanche de mars / dernier dimanche d'octobre, soit
   * { debutEte: { mois: 3, jour: 'dernier-dimanche' }, debutHiver: { mois: 10, jour: 'dernier-dimanche' } }
   * Une fois renseignées, le JSON-LD publie les deux plages avec validFrom et validThrough.
   */
  bascule:
    'TODO: À quelles dates passez-vous aux horaires d\'été et d\'hiver ? Proposition : dernier dimanche de mars / dernier dimanche d\'octobre, à valider avec William.' as
      | Bascule
      | Todo,

  tarif: {
    prixParJoueur: 8,
    devise: 'EUR',
    dureeCreneauMinutes: 90,
    joueursParTerrain: 4,
    mention: 'même prix à toute heure.',
  },

  terrains: {
    nombre: 4,
    caracteristiques: ['extérieurs', 'panoramiques', 'éclairés'],
  },

  parking: {
    places: 2000,
    gratuit: true,
  },

  equipements: ['Vestiaires', 'Douches', 'Bar', 'Restauration', 'Espace détente'],

  materiel: ['Location de raquettes', 'Vente de balles', 'Boutique : matériel et textile'],

  accessibilite: 'Accès PMR',

  publics: [
    'Joueurs de padel',
    'Entreprises',
    'Enfants et familles',
    'Débutants',
    'Touristes l\'été',
  ],

  activites: [
    { titre: 'Cours de padel', lien: null },
    { titre: 'Stages enfants', lien: '/stages-padel-enfants' },
    { titre: 'Tournois et ligues internes', lien: '/tournois-ligues-padel' },
    { titre: 'Soirées', lien: '/tournois-ligues-padel' },
    { titre: 'Offre entreprise', lien: '/padel-entreprise-team-building' },
    { titre: 'Anniversaires et privatisations', lien: null },
  ] as { titre: string; lien: string | null }[],

  formules:
    'TODO: Proposerez-vous d\'autres abonnements ou carnets que la carte de 10 parties ? Si oui, lesquels et à quel prix ?' as
      | string
      | Todo,
};

/** Professeur de padel du club (annoncé par le club, décembre 2026). Les cours se réservent auprès de lui. */
export const coach = {
  nom: 'Flo Sanchez',
  role: 'professeur de padel',
  /** Classement français annoncé par le club. Il change au fil de la saison : à tenir à jour. */
  classement: '561e joueur français',
  telephone: {
    affichage: '06 25 98 34 93',
    international: '+33625983493',
  },
  formules:
    'TODO: Quelles formules de cours avec Flo (individuel, collectif, durée, adultes, enfants) et à quels prix ?' as
      | string
      | Todo,
};

/**
 * Application du club : réservation des terrains et achat de la carte.
 * Les deux adresses des stores sont aussi dans vercel.json (redirection de /app selon l'appareil).
 * npm run verifier contrôle qu'elles sont identiques.
 */
export const application = {
  nom: "Pad'elbosque",
  editeur: 'LIVEXPERIENCE',
  /** Identifiant App Store : sert au bandeau Safari « Ouvrir dans l'App Store ». */
  idAppStore: '6827471140',
  appStore: 'https://apps.apple.com/fr/app/padelbosque/id6827471140',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.livexperience.padelbosque',
  /** Lien unique à diffuser : iPhone vers l'App Store, Android vers Google Play, ordinateur vers la page /app. */
  lien: '/app',
};

/** La carte de parties, vendue dans l'application du club. Une partie : un créneau, pour un joueur. */
export const carte = {
  parties: 10,
  prix: 70,
  devise: 'EUR',
  nombreCartes: 100,
  venteJusqua: 'épuisement',
  validite: 'TODO: Jusqu\'à quelle date les parties de la carte sont-elles valables ?' as string | Todo,
  accroche: '100 cartes, pas une de plus.',
  limite: 'Une seule carte par personne, nominative.',
};

/** Prix d'une partie avec la carte. */
export const prixPartieCarte = () => carte.prix / carte.parties;

/** Prix des parties de la carte, jouées à l'unité. */
export const valeurCarte = () => carte.parties * club.tarif.prixParJoueur;

/** Ce que la carte fait gagner par rapport au prix à l'unité. */
export const economieCarte = () => valeurCarte() - carte.prix;

export const liens = {
  /** Numéro au format wa.me, sans + ni espaces. */
  whatsappNumero: '33614979749',
  googleMaps:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Base départementale de Bessilles, 34530 Montagnac'),
};

/** Villes à moins de 10 minutes, avec le temps de trajet annoncé par le club. */
const proches = { temps: '8 min', villes: ['Montagnac', 'Mèze', 'Villeveyrac', 'Saint-Pargoire'] };

export const acces = {
  repere: 'Entrée nord de la base départementale',
  tempsProche: proches.temps,
  proximite: `à seulement ${proches.temps} de ${proches.villes.join(', ').replace(/, ([^,]*)$/, ' et $1')}`,
  villes: [
    ...proches.villes.map((nom) => ({ nom, tempsDeTrajet: proches.temps })),
    { nom: 'Pézenas', tempsDeTrajet: 'TODO: Temps de trajet en voiture depuis Pézenas jusqu\'à l\'entrée nord ? (Julien, mesure sur Google Maps)' },
    { nom: 'Sète', tempsDeTrajet: 'TODO: Temps de trajet en voiture depuis Sète jusqu\'à l\'entrée nord ? (Julien, mesure sur Google Maps)' },
    { nom: 'Agde', tempsDeTrajet: 'TODO: Temps de trajet en voiture depuis Agde jusqu\'à l\'entrée nord ? (Julien, mesure sur Google Maps)' },
    { nom: 'Béziers', tempsDeTrajet: 'TODO: Temps de trajet en voiture depuis Béziers jusqu\'à l\'entrée nord ? (Julien, mesure sur Google Maps)' },
  ] as Ville[],
  itineraire: 'TODO: Quel itinéraire conseiller pour rejoindre l\'entrée nord (route, panneau, repère) ?' as
    | string
    | Todo,
};

export const entreprise = {
  formats: 'TODO: Quels formats proposez-vous aux entreprises (demi-journée, soirée, tournoi interne) ?' as
    | string
    | Todo,
  capacite: 'TODO: Combien de personnes au maximum pour un événement d\'entreprise ?' as string | Todo,
  tarif: 'TODO: Quel tarif pour une privatisation ou un événement d\'entreprise ?' as string | Todo,
  encadrement: 'TODO: Un encadrant ou un coach peut-il animer l\'événement ?' as string | Todo,
};

export const stagesEnfants = {
  ages: 'TODO: À partir de quel âge et jusqu\'à quel âge les enfants peuvent-ils participer ?' as
    | string
    | Todo,
  periodes: 'TODO: Pendant quelles vacances scolaires auront lieu les premiers stages ?' as
    | string
    | Todo,
  deroule: 'TODO: Quel est le déroulé d\'une journée de stage (horaires, durée, demi-journée ou journée) ?' as
    | string
    | Todo,
  encadrement: 'TODO: Qui encadre les stages et avec quel diplôme ?' as string | Todo,
  tarif: 'TODO: Quel est le prix d\'un stage ?' as string | Todo,
  materiel: 'TODO: Le matériel est-il fourni pendant les stages ?' as string | Todo,
  niveaux: 'TODO: Les stages sont-ils ouverts aux enfants qui n\'ont jamais joué ? Y a-t-il des groupes de niveau ?' as
    | string
    | Todo,
};

export const tournois = {
  calendrier: 'TODO: Quel calendrier pour les tournois et les ligues internes ?' as string | Todo,
  formatLigue: 'TODO: Comment fonctionnera une ligue interne (niveaux, durée, rencontres) ?' as
    | string
    | Todo,
  homologation: 'TODO: Organiserez-vous des tournois homologués FFT ?' as string | Todo,
  inscription: 'TODO: Comment s\'inscrire à un tournoi et quel est le prix d\'inscription ?' as
    | string
    | Todo,
  soirees: 'TODO: Quel format pour les soirées (fréquence, jour, principe) ?' as string | Todo,
  niveaux: 'TODO: Les tournois et les ligues seront-ils ouverts à tous les niveaux ?' as string | Todo,
};

export const anniversaires =
  'TODO: Quelle formule et quel prix pour un anniversaire ou une privatisation ?' as string | Todo;

export const legal = {
  raisonSociale: "PAD'EL BOSQUE" as string | Todo,
  formeJuridique: 'SARL au capital de 6 000 €' as string | Todo,
  rcs: '999 918 162 R.C.S. Béziers' as string | Todo,
  siret: '99991816200028' as string | Todo,
  siege: 'Base départementale de Bessilles, 34530 Montagnac' as string | Todo,
  directeurPublication: 'Fanny Ramos, gérante' as string | Todo,
  tva: 'FR10999918162' as string | Todo,
  realisation: {
    nom: 'Julien Brionne',
    url: 'https://www.julien-brionne.fr',
  },
  hebergeur: {
    nom: 'Vercel Inc.' as string | Todo,
    adresse: '440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis' as string | Todo,
  },
};

export const provisoire = {
  imagePartage: 'Image de partage provisoire, texte seul, en attendant le logo et les photos.',
  photoCoach: "Portrait recadré dans l'affiche d'annonce du club (190 px de côté). À remplacer par la photo d'origine.",
};

/** Prix d'un terrain pour un créneau : prix par joueur x joueurs par terrain. */
export const prixTerrain = () => club.tarif.prixParJoueur * club.tarif.joueursParTerrain;

/** Montant en euros, format français : "8 €", "49 €". */
export const euros = (montant: number) =>
  `${montant.toLocaleString('fr-FR')} €`;

/** "09:00" devient "9h", "22:30" devient "22h30". */
export const heure = (hhmm: string) => {
  const [h, m] = hhmm.split(':');
  return `${Number(h)}h${m === '00' ? '' : m}`;
};

export const plageTexte = (p: PlageHoraire) =>
  `${heure(p.ouverture)} à ${heure(p.fermeture)}`;

const nomsMois = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

/** { mois: 3, jour: 'dernier-dimanche' } devient "dernier dimanche de mars". */
export const regleTexte = (r: RegleDate) =>
  r.jour === 'dernier-dimanche'
    ? `dernier dimanche ${/^[ao]/.test(nomsMois[r.mois - 1]) ? 'd\'' : 'de '}${nomsMois[r.mois - 1]}`
    : `${r.jour === 1 ? '1er' : r.jour} ${nomsMois[r.mois - 1]}`;

/** Date (UTC, minuit) d'une règle pour une année donnée. */
export function dateRegle(r: RegleDate, annee: number): Date {
  if (r.jour !== 'dernier-dimanche') return new Date(Date.UTC(annee, r.mois - 1, r.jour));
  const fin = new Date(Date.UTC(annee, r.mois, 0));
  fin.setUTCDate(fin.getUTCDate() - fin.getUTCDay());
  return fin;
}

export interface Saison {
  plage: PlageHoraire;
  /** Absent pour la première saison tant que la date exacte d'ouverture est inconnue. */
  du?: Date;
  au: Date;
}

/**
 * Première saison d'ouverture, puis la suivante. La première commence à la date d'ouverture, pas au début
 * de la saison calendaire. Après l'ouverture : saison en cours, puis la suivante.
 * Le site doit être reconstruit au moins une fois par an.
 */
export function saisons(b: Bascule, aujourdhui = new Date()): [Saison, Saison] {
  const veille = (d: Date) => new Date(d.getTime() - 86_400_000);
  const ouverture = estTodo(club.ouverture.date) ? null : new Date(`${club.ouverture.date}T00:00:00Z`);
  const moisOuverture = new Date(`${club.ouverture.mois}-01T00:00:00Z`);
  const ref = new Date(Math.max(aujourdhui.getTime(), (ouverture ?? moisOuverture).getTime()));
  const a = ref.getUTCFullYear();
  const ete = (y: number) => dateRegle(b.debutEte, y);
  const hiver = (y: number) => dateRegle(b.debutHiver, y);
  const { hiver: h, ete: e } = club.horaires;
  const [premiere, seconde]: [Saison, Saison] =
    ref < ete(a)
      ? [
          { plage: h, du: hiver(a - 1), au: veille(ete(a)) },
          { plage: e, du: ete(a), au: veille(hiver(a)) },
        ]
      : ref < hiver(a)
        ? [
            { plage: e, du: ete(a), au: veille(hiver(a)) },
            { plage: h, du: hiver(a), au: veille(ete(a + 1)) },
          ]
        : [
            { plage: h, du: hiver(a), au: veille(ete(a + 1)) },
            { plage: e, du: ete(a + 1), au: veille(hiver(a + 1)) },
          ];
  // Aucune plage ne commence avant l'ouverture : la première part de la date d'ouverture,
  // ou n'a pas de début tant que cette date est inconnue.
  if (premiere.du && premiere.du < (ouverture ?? moisOuverture)) premiere.du = ouverture ?? undefined;
  return [premiere, seconde];
}

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export const adresseTexte = () =>
  `${club.adresse.rue}, ${club.adresse.codePostal} ${club.adresse.ville}`;
