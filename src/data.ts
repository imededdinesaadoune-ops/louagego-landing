/* ---------- Villes ---------- */
export type City = { name: string; ar: string; region: string };

export const CITIES: City[] = [
  { name: "Tunis", ar: "تونس", region: "Grand Tunis" },
  { name: "Sousse", ar: "سوسة", region: "Sahel" },
  { name: "Sfax", ar: "صفاقس", region: "Centre-est" },
  { name: "Gabès", ar: "قابس", region: "Sud" },
  { name: "Djerba", ar: "جربة", region: "Sud" },
  { name: "Tozeur", ar: "توزر", region: "Sud-ouest" },
  { name: "Bizerte", ar: "بنزرت", region: "Nord" },
  { name: "Nabeul", ar: "نابل", region: "Cap Bon" },
  { name: "Hammamet", ar: "الحمامات", region: "Cap Bon" },
  { name: "Monastir", ar: "المنستير", region: "Sahel" },
  { name: "Kairouan", ar: "القيروان", region: "Centre" },
  { name: "Mahdia", ar: "المهدية", region: "Sahel" },
  { name: "Gafsa", ar: "قفصة", region: "Sud-ouest" },
  { name: "Médenine", ar: "مدنين", region: "Sud" },
  { name: "Tataouine", ar: "تطاوين", region: "Sud" },
  { name: "Jendouba", ar: "جندوبة", region: "Nord-ouest" },
  { name: "Béja", ar: "باجة", region: "Nord-ouest" },
  { name: "Le Kef", ar: "الكاف", region: "Nord-ouest" },
  { name: "Kasserine", ar: "القصرين", region: "Centre-ouest" },
  { name: "Sidi Bouzid", ar: "سيدي بوزيد", region: "Centre" },
  { name: "Zaghouan", ar: "زغوان", region: "Nord" },
  { name: "Siliana", ar: "سليانة", region: "Nord-ouest" },
  { name: "Kébili", ar: "قبلي", region: "Sud" },
];

/* ---------- Lignes populaires (tarifs par place, au départ de Tunis) ---------- */
export const ROUTES: { from: string; to: string; price: string; duration: string }[] = [
  { from: "Tunis", to: "Sousse", price: "13,5 TND", duration: "2 h 15" },
  { from: "Tunis", to: "Sfax", price: "22 TND", duration: "4 h" },
  { from: "Tunis", to: "Djerba", price: "36 TND", duration: "6 h 45" },
  { from: "Tunis", to: "Gabès", price: "28,5 TND", duration: "5 h 30" },
  { from: "Tunis", to: "Tozeur", price: "35 TND", duration: "6 h 30" },
  { from: "Tunis", to: "Bizerte", price: "7,5 TND", duration: "1 h 15" },
  { from: "Tunis", to: "Nabeul", price: "6,5 TND", duration: "1 h 10" },
  { from: "Tunis", to: "Hammamet", price: "7 TND", duration: "1 h 05" },
  { from: "Tunis", to: "Monastir", price: "14 TND", duration: "2 h 20" },
  { from: "Tunis", to: "Kairouan", price: "11 TND", duration: "2 h" },
  { from: "Tunis", to: "Mahdia", price: "16 TND", duration: "2 h 50" },
  { from: "Tunis", to: "Gafsa", price: "26 TND", duration: "5 h" },
  { from: "Sousse", to: "Sfax", price: "12 TND", duration: "2 h" },
  { from: "Sfax", to: "Gabès", price: "12 TND", duration: "2 h" },
  { from: "Gabès", to: "Djerba", price: "8 TND", duration: "1 h 10" },
  { from: "Sousse", to: "Monastir", price: "4 TND", duration: "30 min" },
];

export const QUICK_ROUTES: [string, string][] = [
  ["Tunis", "Sousse"],
  ["Tunis", "Sfax"],
  ["Tunis", "Djerba"],
  ["Sfax", "Gabès"],
  ["Gabès", "Djerba"],
  ["Tunis", "Bizerte"],
];

/* ---------- Stations ---------- */
export const STATIONS = [
  "Bab Alioua",
  "Bab Saadoun",
  "Sousse",
  "Sfax",
  "Gabès",
  "Houmt Souk",
  "Tozeur",
  "Bizerte",
  "Kairouan",
  "Monastir",
  "Nabeul",
  "Gafsa",
  "Médenine",
  "Mahdia",
  "Le Kef",
  "Tataouine",
];

/* ---------- Chiffres clés ---------- */
export const STATS = [
  { to: 24, prefix: "", suffix: "", label: "Gouvernorats couverts" },
  { to: 8, prefix: "", suffix: "", label: "Places, siège au choix" },
  { to: 0, prefix: "", suffix: "", label: "Frais cachés, jamais" },
  { to: 2, prefix: "", suffix: " h", label: "Pour annuler, sans frais" },
];

/* ---------- Étapes ---------- */
export const STEPS = [
  {
    n: "01",
    title: "Recherchez",
    text: "Indiquez votre trajet, la date et le nombre de places dont vous avez besoin.",
  },
  {
    n: "02",
    title: "Réservez votre place",
    text: "Choisissez votre louage, votre siège, et confirmez la réservation en toute sécurité.",
  },
  {
    n: "03",
    title: "Voyagez",
    text: "Retrouvez votre conducteur à la station et profitez d'un trajet confortable, ticket en main.",
  },
];

/* ---------- Promesses (petites cartes fonctionnalités) ---------- */
export const PROMISES = [
  {
    key: "shield",
    title: "Sécurité",
    text: "Conducteurs vérifiés, véhicule identifié, voyage suivi jusqu'à l'arrivée.",
  },
  {
    key: "price",
    title: "Prix transparent",
    text: "Aucun frais caché. Ce que vous voyez est exactement ce que vous payez.",
  },
  {
    key: "qr",
    title: "Ticket QR",
    text: "Un code LG-XXXX et un QR à montrer au conducteur. Votre place est nominative.",
  },
  {
    key: "support",
    title: "Support 24/7",
    text: "Une équipe disponible à tout moment, avant le départ comme pendant le trajet.",
  },
];

/* ---------- Avantages (onglets) ---------- */
export const BENEFITS = {
  client: {
    img: "station" as const,
    alt: "Station de louages, vans blancs à bande rouge, panneaux Gabès et Sfax",
    title: "Votre siège est tenu. Sans la file du hangar.",
    items: [
      {
        key: "clock",
        t: "Le départ, à l'heure dite",
        d: "Une heure de départ claire et un siège qui vous attend. Vous arrivez, vous montrez le ticket, vous partez.",
      },
      {
        key: "wallet",
        t: "Le prix affiché est le prix payé",
        d: "Pas de discussion à la portière, pas de supplément à la station. Le tarif de la ligne, par place.",
      },
      {
        key: "shield",
        t: "Annulation gratuite jusqu'à 2 h",
        d: "Un empêchement ? La place est rendue, sans appel ni justification. Le conducteur compte sur vous ensuite.",
      },
      {
        key: "heart",
        t: "La réservation est gratuite",
        d: "Vous payez uniquement votre place, au conducteur, à bord. Aucun frais de service.",
      },
    ],
    cta: "Réserver un louage",
    card: { key: "star", k: "−10 %", v: "Sur chaque trajet avec le Pass Priorité" },
  },
  pro: {
    img: "hero" as const,
    alt: "Minibus bleu de louage sur la corniche, maisons blanches et Méditerranée",
    title: "Remplissez le van avant d'ouvrir la porte.",
    items: [
      {
        key: "trend",
        t: "Des réservations en ligne",
        d: "Vos 8 places se remplissent avant même d'ouvrir la porte. Développez vos courses, augmentez vos revenus.",
      },
      {
        key: "eye",
        t: "Une vitrine pour votre louage",
        d: "Visibilité sur les lignes que vous couvrez, badge conducteur vérifié qui rassure les voyageurs.",
      },
      {
        key: "chart",
        t: "Vos statistiques",
        d: "Suivez vos réservations et vos lignes les plus demandées, et ajustez vos départs.",
      },
      {
        key: "calendar",
        t: "Vous restez libre",
        d: "Ouvrez les réservations sur vos départs, quand vous voulez, sur les lignes que vous choisissez.",
      },
    ],
    cta: "Devenir conducteur",
    card: { key: "trend", k: "30 TND", v: "Par mois pour commencer, sans commission" },
  },
};

/* ---------- Témoignages ---------- */
export const TESTIMONIALS = [
  {
    name: "Amira Ben Youssef",
    role: "Architecte · La Marsa",
    route: "Tunis → Sousse",
    text: "J'ai choisi le siège 1 depuis le café. À Bab Alioua, je suis montée, j'ai montré le ticket. Personne ne m'a demandé de me pousser.",
    image: "amira" as const,
    rating: 5,
    color: "from-amber-400 to-orange-500",
  },
  {
    name: "Youssef Kammoun",
    role: "Ingénieur · Sfax",
    route: "Sfax → Gabès",
    text: "Le prix était le prix. Pas de discussion à la portière, pas de place déjà promise à quelqu'un d'autre. Je repars chaque jeudi.",
    image: "youssef" as const,
    rating: 5,
    color: "from-sky-400 to-cyan-500",
  },
  {
    name: "Sara Trabelsi",
    role: "Étudiante · Tunis",
    route: "Tunis → Djerba",
    text: "J'ai annulé deux heures avant, sans appel. La place est revenue, et j'ai repris le vendredi. C'est ça, le louage quand il est simple.",
    image: "sara" as const,
    rating: 5,
    color: "from-emerald-400 to-teal-500",
  },
];

/* ---------- Forfaits conducteurs ---------- */
export const DRIVER_PLANS = [
  {
    id: "month",
    name: "Mensuel",
    desc: "Pour tester et ouvrir vos réservations.",
    price: 30,
    unit: "TND / mois",
    note: "Sans engagement",
    features: ["Visibilité de votre louage", "Réservations en ligne", "Support dédié", "Aucune commission sur vos courses"],
    cta: "Choisir le mensuel",
  },
  {
    id: "semester",
    name: "6 mois",
    desc: "Pour les conducteurs qui veulent remplir le van.",
    price: 100,
    unit: "TND / 6 mois",
    note: "Soit 16,7 TND / mois",
    save: "−20 %",
    popular: true,
    features: ["Tout le forfait mensuel", "−20 % de réduction", "Accès aux statistiques", "Aucune commission sur vos courses"],
    cta: "Choisir 6 mois",
  },
  {
    id: "year",
    name: "Annuel",
    desc: "Pour les louages qui tournent toute l'année.",
    price: 180,
    unit: "TND / an",
    note: "Soit 15 TND / mois",
    save: "−25 %",
    features: ["Tout le forfait 6 mois", "−25 % de réduction", "Badge conducteur vérifié", "Aucune commission sur vos courses"],
    cta: "Choisir l'annuel",
  },
];

/* ---------- FAQ ---------- */
export const FAQ = [
  {
    q: "Comment réserver une place ?",
    a: "Indiquez le départ, l'arrivée, la date et le nombre de places. Choisissez un louage, sélectionnez vos sièges, laissez votre nom et votre numéro. Vous recevez un ticket avec un code et un QR à montrer au conducteur.",
  },
  {
    q: "La réservation est-elle payante ?",
    a: "Non. Réserver sur LouageGo est gratuit. Vous payez uniquement votre place, au prix affiché, au conducteur à bord. Aucun frais de service, aucun supplément à la station.",
  },
  {
    q: "Le prix affiché est-il le prix final ?",
    a: "Oui. Le tarif est celui de la ligne, par place. Ce que vous voyez avant de confirmer est ce que vous réglez. Le Pass Priorité applique −10 % et le nouveau montant est écrit sur le ticket.",
  },
  {
    q: "Puis-je annuler ?",
    a: "Oui, gratuitement jusqu'à 2 heures avant le départ. La place est alors rendue. En dessous de 2 heures, l'annulation n'est plus possible : le conducteur compte sur vous pour remplir le van.",
  },
  {
    q: "Comment fonctionne le ticket ?",
    a: "Chaque réservation génère un code du type LG-XXXX et un QR. À la montée, le conducteur le scanne ou lit le code. Le ticket reste dans Mes places, même si vous fermez la page.",
  },
  {
    q: "Combien de places dans un louage ?",
    a: "Huit places passagers, en plus du conducteur. Vous choisissez votre siège : avant, couloir ou banquette arrière. Une place réservée ne peut pas être reprise par un autre voyageur.",
  },
  {
    q: "Quelles villes sont couvertes ?",
    a: "Les 24 gouvernorats, des grandes lignes — Tunis, Sousse, Sfax, Gabès, Djerba, Tozeur — aux liaisons plus courtes comme Nabeul, Bizerte, Kairouan ou Monastir. Si une ligne directe n'existe pas encore, vous pouvez la demander.",
  },
  {
    q: "Je conduis un louage. Comment rejoindre LouageGo ?",
    a: "Choisissez un forfait conducteur — 30 TND par mois, 100 TND pour 6 mois, ou 180 TND par an — puis laissez votre numéro et votre véhicule. Nous vérifions le dossier et ouvrons les réservations en ligne sur vos départs.",
  },
];
