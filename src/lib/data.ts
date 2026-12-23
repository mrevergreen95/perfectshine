export const company = {
  name: 'Perfect Shine Detailing',
  clientId: 'perfectshinedetailing',
  domain: 'https://perfectshinedetailing.nl',
  skin: 1 as const,
  mapSide: 'left' as const,
  phone: '06 53 12 62 77',
  phoneLink: 'tel:+31653126277',
  whatsapp: 'https://wa.me/31653126277',
  email: 'info@hperfectshinedetailing.nl',
  leadEmail: 'info@hperfectshinedetailing.nl',
  telegramChatId: '',
  reviewUrl: '',
  portalUrl: 'https://perfectshinedetailing.leadswebdashagency.nl/api/leads',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  address: 'Gildeweg 12',
  postalCode: '2632 BA',
  city: 'Nootdorp',
  region: 'Zuid-Holland',
  geo: { lat: 52.0425, lng: 4.3917 },
  kvk: '',
  openingHours: [
    { day: 'Maandag', hours: 'Op afspraak' },
    { day: 'Dinsdag', hours: 'Op afspraak' },
    { day: 'Woensdag', hours: 'Op afspraak' },
    { day: 'Donderdag', hours: 'Op afspraak' },
    { day: 'Vrijdag', hours: 'Op afspraak' },
    { day: 'Zaterdag', hours: 'Op afspraak' },
    { day: 'Zondag', hours: 'Op afspraak' },
  ],
  defaultKeywords:
    'auto detailing Nootdorp, autopoetsen Nootdorp, lakcorrectie Den Haag, keramische coating Zuid-Holland, auto polijsten Nootdorp, interieur reiniging auto',
};

export interface Service {
  slug: string;
  name: string;
  icon: string;
  category?: string;
  shortDesc?: string;
}

export const serviceCategories = [
  { slug: 'exterieur-lakverzorging', name: 'Exterieur & Lakverzorging', icon: 'sparkles' },
  { slug: 'lakcorrectie-polijsten', name: 'Lakcorrectie & Polijsten', icon: 'polish' },
  { slug: 'coatings-bescherming', name: 'Coatings & Bescherming', icon: 'shield' },
  { slug: 'interieur-dieptereiniging', name: 'Interieur & Dieptereiniging', icon: 'seat' },
  { slug: 'aanvullende-diensten', name: 'Specifieke & Aanvullende Diensten', icon: 'plusCircle' },
];

export const services: Service[] = [
  // Exterieur Detailing & Lakverzorging
  { slug: 'handmatige-wasbeurt', name: 'Handmatige krasvrije wasbeurt', icon: 'droplet', category: 'exterieur-lakverzorging', shortDesc: '2-emmer methode en snow foam' },
  { slug: 'lak-decontaminatie', name: 'Lak decontaminatie & kleien', icon: 'sparkles', category: 'exterieur-lakverzorging', shortDesc: 'Vliegroest, teer en hars eruit' },
  { slug: 'velgen-wielkasten-reiniging', name: 'Velgen, wielkasten & remklauwen reinigen', icon: 'wheel', category: 'exterieur-lakverzorging', shortDesc: 'Dieptereiniging tot op de nalucht' },
  { slug: 'kunststof-rubbers-trims', name: 'Kunststof, rubbers & trims voeden', icon: 'spray', category: 'exterieur-lakverzorging', shortDesc: 'Mooi en beschermd tegen uv' },
  { slug: 'cabriodak-reinigen', name: 'Cabriodak reinigen & impregneren', icon: 'roof', category: 'exterieur-lakverzorging', shortDesc: 'Schoon én waterafstotend' },
  { slug: 'motorruimte-reinigen', name: 'Motorruimte reinigen & beschermen', icon: 'engine', category: 'exterieur-lakverzorging', shortDesc: 'Nette onderhoudsklare motor' },
  // Lakcorrectie & Polijsten
  { slug: '1-staps-polijsten', name: '1-staps polijsten', icon: 'polish', category: 'lakcorrectie-polijsten', shortDesc: 'Glansherstel, lichte swirls weg' },
  { slug: 'meerstaps-lakcorrectie', name: 'Meerstaps lakcorrectie', icon: 'polish', category: 'lakcorrectie-polijsten', shortDesc: 'Diepe krassen en hologrammen weg' },
  { slug: 'spot-repair', name: 'Spot repair / krasverwijdering', icon: 'target', category: 'lakcorrectie-polijsten', shortDesc: 'Plaatselijk diepe kras behandeld' },
  { slug: 'orange-peel-wetsanding', name: 'Orange peel verminderen / wetsanding', icon: 'layers', category: 'lakcorrectie-polijsten', shortDesc: 'Spiegelglans door handmatig vlakmaken' },
  { slug: 'koplampen-polijsten', name: 'Koplampen polijsten, herstellen & verzegelen', icon: 'headlight', category: 'lakcorrectie-polijsten', shortDesc: 'Helder zicht, weer als nieuw' },
  // Coatings & Lakbescherming
  { slug: 'keramische-coating', name: 'Keramische coating / glascoating', icon: 'shield', category: 'coatings-bescherming', shortDesc: 'Jarenlange diepe glans en bescherming' },
  { slug: 'velg-en-remklauwcoating', name: 'Velg- en remklauwcoating', icon: 'wheel', category: 'coatings-bescherming', shortDesc: 'Remstof glijdt er zo af' },
  { slug: 'glascoating-ruiten', name: 'Glascoating op ruiten', icon: 'rain', category: 'coatings-bescherming', shortDesc: 'Waterafstotend, minder ruitenwisers' },
  { slug: 'wax-sealant-verzegeling', name: 'Wax, sealant & lakverzegeling', icon: 'spray', category: 'coatings-bescherming', shortDesc: 'Van klassieke wax tot moderne sealant' },
  { slug: 'ppf-steenslagfolie', name: 'PPF steenslagfolie aanbrengen', icon: 'shieldPlus', category: 'coatings-bescherming', shortDesc: 'Onzichtbare bescherming tegen steenslag' },
  { slug: 'coating-onderhoudsbeurt', name: 'Coating onderhoudsbeurt', icon: 'refresh', category: 'coatings-bescherming', shortDesc: 'Coating optimaal houden' },
  // Interieur Detailing & Dieptereiniging
  { slug: 'interieur-dieptereiniging', name: 'Complete interieur dieptereiniging', icon: 'seat', category: 'interieur-dieptereiniging', shortDesc: 'Stofzuigen, stomen en kieren' },
  { slug: 'stoelen-tapijt-reinigen', name: 'Stoelen, tapijt & vloermatten reinigen', icon: 'seat', category: 'interieur-dieptereiniging', shortDesc: 'Extractie en shampoo, vlekken eruit' },
  { slug: 'leder-reinigen-voeden', name: 'Lederen bekleding reinigen & voeden', icon: 'leather', category: 'interieur-dieptereiniging', shortDesc: 'Soepel, beschermd en mat' },
  { slug: 'hemel-gordels-reinigen', name: 'Hemelbekleding & gordels reinigen', icon: 'roof', category: 'interieur-dieptereiniging', shortDesc: 'Vlekloos, zonder vlekken na te laten' },
  { slug: 'ozonbehandeling', name: 'Ozonbehandeling & geurverwijdering', icon: 'wind', category: 'interieur-dieptereiniging', shortDesc: 'Rook, huisdieren en schimmel weg' },
  { slug: 'hondenhaar-vlekken', name: 'Hondenhaar & hardnekkige vlekken', icon: 'paw', category: 'interieur-dieptereiniging', shortDesc: 'Ook de meest aangezette bekleding' },
  { slug: 'dashboard-uv-bescherming', name: 'Dashboard & kunststof matte UV-bescherming', icon: 'sun', category: 'interieur-dieptereiniging', shortDesc: 'Mooi mat, niet vet, geen glans' },
  // Specifieke & Aanvullende Diensten
  { slug: 'verkoopklaar-maken', name: 'Verkoopklaar / showroomklaar maken', icon: 'star', category: 'aanvullende-diensten', shortDesc: 'Maximale verkoopwaarde uit uw auto' },
  { slug: 'afleveringspakket', name: 'Nieuwe auto lakbescherming (afleveringspakket)', icon: 'gift', category: 'aanvullende-diensten', shortDesc: 'Uw nieuwe auto direct goed beschermd' },
  { slug: 'detailing-op-locatie', name: 'Auto detailing op locatie (mobiel)', icon: 'van', category: 'aanvullende-diensten', shortDesc: 'Wij komen naar u toe' },
  { slug: 'oldtimer-sportwagen', name: 'Oldtimer & sportwagen detailing', icon: 'crown', category: 'aanvullende-diensten', shortDesc: 'Extra zorg voor bijzondere auto\u2019s' },
  { slug: 'wagenpark-leaseauto', name: 'Zakelijk wagenpark & leaseauto\u2019s klaarmaken', icon: 'briefcase', category: 'aanvullende-diensten', shortDesc: 'Inlever-klaar, professioneel en snel' },
  { slug: 'sticker-lijmresten', name: 'Stickers & reclame-lijmresten verwijderen', icon: 'sticker', category: 'aanvullende-diensten', shortDesc: 'Schone lak zonder plakranden' },
];

export const specializations = [
  {
    slug: 'meerstaps-lakcorrectie',
    name: 'Lakcorrectie & Polijsten',
    image: '/spec-polijsten.webp',
    imageAlt: 'Polijstmachine geeft een diep glanzende donkerblauwe motorkap een spiegelafwerking',
    desc: 'Swirls, krassen en hologrammen worden laag voor laag uit de lak gepolijst tot de lak weer diep spiegelt. Altijd met lakdiktemeting, zodat er veilig en krasvrij gewerkt wordt.',
  },
  {
    slug: 'keramische-coating',
    name: 'Keramische Coating / Glascoating',
    image: '/spec-coating.webp',
    imageAlt: 'Perfect ronde waterdruppels parelen af van een keramisch gecoate donkerrode auto',
    desc: 'Een keramische coating geeft jarenlange bescherming tegen uv, remstof, vuil en wasstraatkrassen. Water parelt af en uw auto blijft maandenlang gewaxt schoon glanzen.',
  },
  {
    slug: 'interieur-dieptereiniging',
    name: 'Complete Interieur Dieptereiniging',
    image: '/spec-interieur.webp',
    imageAlt: 'Gereinigd en gevoed zwart lederen autobinnenwerk met stoomreiniger naast de stoel',
    desc: 'Elke kier, naad en stof gaat eruit: gestoomd, geëxtraheerd en gevoed. Van stoelen en tapijt tot hemelbekleding, uw interieur komt weer als nieuw uit de workshop.',
  },
  {
    slug: 'koplampen-polijsten',
    name: 'Koplampen Polijsten & Herstellen',
    image: '/spec-koplampen.webp',
    imageAlt: 'Nagelnieuwe heldere koplamp van een grijze auto na professioneel polijsten',
    desc: 'Matte en vergelde koplampen polijsten wij weer kristalhelder en verzegelen ze tegen opnieuw vergelen. Meer zicht in het donker en een frissere uitstraling van uw auto.',
  },
  {
    slug: 'ozonbehandeling',
    name: 'Ozonbehandeling & Geurverwijdering',
    image: '/spec-ozon.webp',
    imageAlt: 'Ozonmachine in een spic en span schoon auto-interieur voor geurverwijdering',
    desc: 'Rook, huisdiergeuren en schimmelgeuren worden door ozon tot diep in de bekleding en ventilatiekanalen geneutraliseerd — niet gemaskeerd, maar echt weg.',
  },
  {
    slug: 'verkoopklaar-maken',
    name: 'Verkoopklaar / Showroomklaar Maken',
    image: '/spec-showroom.webp',
    imageAlt: 'Zilveren sportauto glimt onder de studiolampen in een detailingwerkplaats',
    desc: 'Uw auto verkoopklaar maken wij tot in het kleinste detail, van lak tot velgen en interieur. Zo haalt u de maximale verkoopwaarde uit uw auto, bij inleveren of verkoop.',
  },
];

export interface Location {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  neighborhoods?: string[];
}

export const locations: Location[] = [
  { slug: 'nootdorp', name: 'Nootdorp', lat: 52.0425, lng: 4.3917, neighborhoods: ['Centrum', 'Gildeweg', 'Dorpsthart', 'Buitenplaats Nootdorp'] },
  { slug: 'delft', name: 'Delft', lat: 52.0116, lng: 4.3571, neighborhoods: ['Centrum', 'Buitenhof', 'Voorhof', 'Tanthof'] },
  { slug: 'den-haag', name: 'Den Haag', lat: 52.0705, lng: 4.3007, neighborhoods: ['Centrum', 'Scheveningen', 'Loosduinen', 'Laak'] },
  { slug: 'rijswijk', name: 'Rijswijk', lat: 52.0357, lng: 4.3237, neighborhoods: ['Centrum', 'Hoekpolder', 'Sionskamp', 'Steenvoort'] },
  { slug: 'zoetermeer', name: 'Zoetermeer', lat: 52.0575, lng: 4.4942, neighborhoods: ['Centrum', 'Buytenwegh', 'Meerhof', 'Rokabrug'] },
  { slug: 'pijnacker-nootdorp', name: 'Pijnacker', lat: 52.0303, lng: 4.4286, neighborhoods: ['Centrum', 'Nobiehoek', 'Oostveen', 'Nordfelt'] },
  { slug: 'delfgauw', name: 'Delfgauw', lat: 52.0353, lng: 4.3997, neighborhoods: ['Delfgauw-Noord', 'Delfgauw-Zuid', 'Plassendael'] },
  { slug: 'ypenburg', name: 'Den Haag Ypenburg', lat: 52.0528, lng: 4.3828, neighborhoods: ['Ypenburg-Centrum', 'Ypenburg-Noord', 'Nieuwveld'] },
  { slug: 'wateringse-veld', name: 'Den Haag Wateringse Veld', lat: 52.0586, lng: 4.2905, neighborhoods: ['Wateringse Veld', 'De Bohemia'] },
  { slug: 'monster', name: 'Monster', lat: 52.0262, lng: 4.3062, neighborhoods: ['Centrum', 'Zandmotor-kust'] },
  { slug: 'naaldwijk', name: 'Naaldwijk', lat: 51.9953, lng: 4.2459, neighborhoods: ['Centrum', 'Westland-Noord'] },
  { slug: 'berkel-en-rodensis', name: 'Berkel en Rodenrijs', lat: 52.0067, lng: 4.4522, neighborhoods: ['Centrum', 'Dorpskom', 'Nieuwkerk'] },
  { slug: 'bleiswijk', name: 'Bleiswijk', lat: 52.0222, lng: 4.4908, neighborhoods: ['Centrum', 'De Droogte'] },
  { slug: 'schipluiden', name: 'Schipluiden', lat: 51.9892, lng: 4.3272, neighborhoods: ['Centrum', 'Midden-Delfland'] },
  { slug: 'hoogvliet', name: 'Hoogvliet (Rotterdam)', lat: 51.8439, lng: 4.3383, neighborhoods: ['Centrum', 'Meeuwenplaat', 'Oostervliet'] },
];

export const galleryImages = [
  {
    src: '/gallery-1.webp',
    alt: 'Donkerblauwe auto volledig bedekt met dik wit snow foam tijdens de krasvrije voorwas',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-2.webp',
    alt: 'Glanzende donkere velg met rode remklauw wordt met een zachte borstel dieptegereinigd',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-3.webp',
    alt: 'Klei-behandeling glijdt over een spiegelglanzende witte lak tijdens de decontaminatie',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-4.webp',
    alt: 'Transparante PPF steenslagfolie wordt met een rakel op een zwarte motorkap aangebracht',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-5.webp',
    alt: 'Cognaskleurig lederen autostoel wordt met een applicatorpad gevoed en beschermd',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-6.webp',
    alt: 'Spic en span gereinigde motorruimte met nette kunststof delen en schone metalen',
    width: 800,
    height: 450,
  },
];

export const usps = [
  { icon: 'star', title: 'Krasvrije behandeling', subtext: '2-emmer methode, microvezel en premium producten — altijd met oog voor detail.' },
  { icon: 'shield', title: 'Premium bescherming', subtext: 'Keramische coatings en PPF die uw lak jarenlang in topconditie houden.' },
  { icon: 'polish', title: 'Lakdikte-gemeten lakcorrectie', subtext: 'Elke correctie begint met een lakdiktemeting, zo polijsten wij veilig en verantwoord.' },
  { icon: 'clock', title: 'Ook op locatie', subtext: 'Mobiele detailing bij u thuis of op het werk, in heel Zuid-Holland.' },
];
