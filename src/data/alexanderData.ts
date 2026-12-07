import { type MapStop } from '../utils/mapLogic';

export interface BioMilestone {
  year: string;
  titleKa: string;
  descriptionKa: string;
}

export interface CampaignChapter {
  id: string;
  titleKa: string;
  yearKa: string;
  regionKa: string;
  summaryKa: string;
  outcomeKa: string;
}

export interface CaucasusPillar {
  index: string;
  titleKa: string;
  summaryKa: string;
}

export interface LegacyPillar {
  titleKa: string;
  summaryKa: string;
  statLabelKa: string;
  statValueKa: string;
}

export const IMAGES = {
  marbleBust: '/src/assets/images/alexander_marble_bust_1796650068754.jpg',
  campaignMosaic: '/src/assets/images/alexander_mosaic_campaign_1796650068900.jpg',
  caucasusGold: '/src/assets/images/caucasus_colchis_gold_1796650067671.jpg',
  hellenisticColumns: '/src/assets/images/alexandria_hellenistic_architecture_1796650069268.jpg',
};

export const BIO_MILESTONES: BioMilestone[] = [
  {
    year: 'ძვ. წ. 356',
    titleKa: 'დაბადება პელაში',
    descriptionKa:
      'მაკედონიის მეფის, ფილიპე II-ისა და ოლიმპიადას ოჯახში დაიბადა. ბავშვობიდანვე გამოირჩეოდა სიმამაცითა და მკვეთრი ამბიციით.',
  },
  {
    year: 'ძვ. წ. 343',
    titleKa: 'არისტოტელეს აღზრდა',
    descriptionKa:
      'სამი წლის განმავლობაში მიეზაში არისტოტელე ასწავლიდა ფილოსოფიას, მედიცინას, ლიტერატურასა და სახელმწიფო მართვას.',
  },
  {
    year: 'ძვ. წ. 336',
    titleKa: 'სამეფო ტახტზე ასვლა',
    descriptionKa:
      '20 წლის ასაკში მაკედონიის მეფე გახდა, დაამყარა წესრიგი ბალკანეთსა და საბერძნეთში და აღმოსავლეთის ლაშქრობისთვის მოემზადა.',
  },
  {
    year: 'ძვ. წ. 323',
    titleKa: 'გარდაცვალება ბაბილონში',
    descriptionKa:
      '32 წლის ასაკში, დაუმარცხებელი თორმეტწლიანი ლაშქრობის შემდეგ, ბაბილონში გარდაიცვალა. მისმა იმპერიამ შეცვალა ანტიკური სამყარო.',
  },
];

export const CAMPAIGN_CHAPTERS: CampaignChapter[] = [
  {
    id: 'granicus',
    titleKa: 'გრანიკოსი და მცირე აზია',
    yearKa: 'ძვ. წ. 334',
    regionKa: 'ჰელესპონტი · ანატოლია',
    summaryKa:
      'ჰელესპონტის გადალახვისთანავე ალექსანდრემ გრანიკოსის ბრძოლაში სპარსელი სატრაპები დაამარცხა და მცირე აზიის ბერძნული ქალაქები გაათავისუფლა.',
    outcomeKa: 'გზა გაეხსნა ანატოლიის შიდა რეგიონებისკენ; გორდიონში გაიხსნა ლეგენდარული კვანძი.',
  },
  {
    id: 'issus',
    titleKa: 'ისოსი და ეგვიპტე',
    yearKa: 'ძვ. წ. 333–331',
    regionKa: 'კილიკია · ლევანტი · ნილოსი',
    summaryKa:
      'ისოსის ვიწრო ველზე მეფე დარიოს III-ის უზარმაზარ არმიას სძლია. შემდეგ დაიმორჩილა ტვიროსი და ეგვიპტეში ფარაონად გამოცხადდა.',
    outcomeKa: 'დაარსდა ალექსანდრია — მომავალი ელინისტური მეცნიერებისა და კულტურის მთავარი ცენტრი.',
  },
  {
    id: 'gaugamela',
    titleKa: 'გავგამელა და პერსეპოლისი',
    yearKa: 'ძვ. წ. 331–330',
    regionKa: 'მესოპოტამია · სპარსეთი',
    summaryKa:
      'გავგამელას გადამწყვეტ ბრძოლაში აქემენიდთა იმპერიის ძალაუფლება საბოლოოდ დაემხო. ალექსანდრე შევიდა ბაბილონში, სუზასა და პერსეპოლისში.',
    outcomeKa: 'მაკედონიის მეფემ ოფიციალურად მოიპოვა აზიის მბრძანებლის ტიტული.',
  },
  {
    id: 'hydaspes',
    titleKa: 'ბაქტრია და ჰიდასპესი',
    yearKa: 'ძვ. წ. 329–326',
    regionKa: 'შუა აზია · პენჯაბი',
    summaryKa:
      'ჰინდუქუშის უღელტეხილების გადალახვის შემდეგ დაიმორჩილა ბაქტრია და სოგდიანა, ხოლო ინდოეთში მეფე პორუსი ჰიდასპესის ბრძოლაში დაამარცხა.',
    outcomeKa: 'გადაღლილი ჯარის მოთხოვნით ლაშქრობა შეწყდა და იმპერიის აღმოსავლეთი საზღვარი ინდის ხეობაზე გაივლო.',
  },
];

export const CAUCASUS_PILLARS: CaucasusPillar[] = [
  {
    index: '01',
    titleKa: '„ქართლის ცხოვრება“ და აზოს ეპიზოდი',
    summaryKa:
      'ქართული საისტორიო ტრადიცია („მოქცევაჲ ქართლისაჲ“ და „ქართლის ცხოვრება“) ალექსანდრეს ლაშქრობას ქართლშიც უკავშირებს: გადმოცემით, მან მცხეთაში მმართველად აზო დატოვა, რომლის დამხობის შემდეგაც ფარნავაზ I-მა ერთიანი ქართლის სამეფო შექმნა.',
  },
  {
    index: '02',
    titleKa: 'ისტორიული რეალობა და კავკასიის კარი',
    summaryKa:
      'თანამედროვე ისტორიოგრაფიით, ალექსანდრეს მთავარმა არმიამ კავკასიონის ქედს სამხრეთიდან, სპარსეთის გავლით აუარა. თუმცა ანტიკური წყაროები ხშირად მოიხსენიებენ კავკასიისა და დარიალის („ალექსანდრეს კარის“) სტრატეგიულ მნიშვნელობას.',
  },
  {
    index: '03',
    titleKa: 'კოლხეთი, იბერია და ელინისტური კვალი',
    summaryKa:
      'ალექსანდრეს ეპოქის შემდეგ კავკასია ელინისტური სამყაროს ნაწილი გახდა. ვანსა და მცხეთაში ფართოდ ვრცელდებოდა ალექსანდრეს ოქროს სტატერების ადგილობრივი მინაბაძები, ბერძნული ენა, არქიტექტურა და სავაჭრო გზები.',
  },
];

export const LEGACY_PILLARS: LegacyPillar[] = [
  {
    titleKa: 'ელინიზმის დაბადება',
    summaryKa:
      'ბერძნული და აღმოსავლური კულტურების შერწყმამ ახალი, სამსაუკუნოვანი ელინისტური ცივილიზაცია ჩამოაყალიბა.',
    statLabelKa: 'ეპოქის ხანგრძლივობა',
    statValueKa: '300 წელი',
  },
  {
    titleKa: 'ახალი ქალაქები',
    summaryKa:
      'ხმელთაშუაზღვისპირეთიდან ინდის ხეობამდე დაარსებულმა ქალაქებმა სავაჭრო და სამეცნიერო ქსელი შეკრა.',
    statLabelKa: 'დაარსებული ალექსანდრიები',
    statValueKa: '20+ ქალაქი',
  },
  {
    titleKa: 'სამხედრო ხელოვნება',
    summaryKa:
      'დაუმარცხებელმა სტრატეგიამ — მაკედონური ფალანგისა და კავალერიის კოორდინაციამ — საუკუნეების განმავლობაში განსაზღვრა ტაქტიკა.',
    statLabelKa: 'გავლილი მანძილი',
    statValueKa: '18 000 კმ',
  },
];

export const MAP_STOPS: MapStop[] = [
  {
    id: 'pella',
    order: 1,
    nameKa: 'პელა',
    regionKa: 'მაკედონია',
    yearLabel: 'ძვ. წ. 336',
    lat: 40.76,
    lon: 22.52,
    phase: 'west',
    isMainRoute: true,
    summaryKa: 'მაკედონიის სამეფო დედაქალაქი და ლაშქრობის საწყისი წერტილი. აქედან ალექსანდრემ დაიძრა აზიის დასაპყრობად.',
    metricLabelKa: 'არმიის რიცხოვნობა',
    metricValueKa: '~40 000 მეომარი',
  },
  {
    id: 'granicus',
    order: 2,
    nameKa: 'გრანიკოსი',
    regionKa: 'მცირე აზია',
    yearLabel: 'ძვ. წ. 334',
    lat: 40.23,
    lon: 27.24,
    phase: 'west',
    isMainRoute: true,
    summaryKa: 'პირველი დიდი გამარჯვება სპარსეთის სატრაპების გაერთიანებულ ჯარზე მდინარე გრანიკოსთან.',
    metricLabelKa: 'სტატუსი',
    metricValueKa: 'პირველი გამარჯვება',
  },
  {
    id: 'gordium',
    order: 3,
    nameKa: 'გორდიონი',
    regionKa: 'ფრიგია',
    yearLabel: 'ძვ. წ. 333',
    lat: 39.65,
    lon: 31.99,
    phase: 'west',
    isMainRoute: true,
    summaryKa: 'ანატოლიის გულში, ლეგენდარული გორდიონის კვანძის გაკვეთამ მას აზიის მბრძანებლობა უწინასწარმეტყველა.',
    metricLabelKa: 'სიმბოლო',
    metricValueKa: 'გორდიონის კვანძი',
  },
  {
    id: 'issus',
    order: 4,
    nameKa: 'ისოსი',
    regionKa: 'კილიკია',
    yearLabel: 'ძვ. წ. 333',
    lat: 36.84,
    lon: 36.17,
    phase: 'west',
    isMainRoute: true,
    summaryKa: 'ალექსანდრემ პირადად შეუტია დარიოს III-ის არმიას და სპარსეთის მეფე უკანდახევაზე იძულებული გახადა.',
    metricLabelKa: 'შედეგი',
    metricValueKa: 'დარიოს III-ის დამარცხება',
  },
  {
    id: 'alexandria',
    order: 5,
    nameKa: 'ალექსანდრია',
    regionKa: 'ეგვიპტე',
    yearLabel: 'ძვ. წ. 331',
    lat: 31.2,
    lon: 29.92,
    phase: 'west',
    isMainRoute: true,
    summaryKa: 'ნილოსის დელტასთან დაარსებული ელინისტური მეგაპოლისი, რომელიც მალევე მეცნიერების მთავარ კერად იქცა.',
    metricLabelKa: 'მემკვიდრეობა',
    metricValueKa: 'მუზეიონი და ბიბლიოთეკა',
  },
  {
    id: 'gaugamela',
    order: 6,
    nameKa: 'გავგამელა',
    regionKa: 'მესოპოტამია',
    yearLabel: 'ძვ. წ. 331',
    lat: 36.36,
    lon: 43.25,
    phase: 'east',
    isMainRoute: true,
    summaryKa: 'აქემენიდთა იმპერიის ბედის გადამწყვეტი ბრძოლა, რომლის შემდეგაც სპარსეთის წინააღმდეგობა მოიშალა.',
    metricLabelKa: 'მნიშვნელობა',
    metricValueKa: 'იმპერიის დაცემა',
  },
  {
    id: 'persepolis',
    order: 7,
    nameKa: 'პერსეპოლისი',
    regionKa: 'სპარსეთი',
    yearLabel: 'ძვ. წ. 330',
    lat: 29.93,
    lon: 52.89,
    phase: 'east',
    isMainRoute: true,
    summaryKa: 'აქემენიდთა საზეიმო დედაქალაქის აღება. აქ დასრულდა ბერძნულ-სპარსული საუკუნოვანი მეტოქეობა.',
    metricLabelKa: 'ეტაპი',
    metricValueKa: 'სპარსეთის გული',
  },
  {
    id: 'bactra',
    order: 8,
    nameKa: 'ბაქტრა',
    regionKa: 'ბაქტრია (შუა აზია)',
    yearLabel: 'ძვ. წ. 329–327',
    lat: 36.76,
    lon: 66.89,
    phase: 'east',
    isMainRoute: true,
    summaryKa: 'მძიმე სამთო ლაშქრობები შუა აზიაში და როქსანაზე ქორწინება — აღმოსავლეთთან პოლიტიკური დაახლოების ჟესტი.',
    metricLabelKa: 'კავშირი',
    metricValueKa: 'ბაქტრიული ზავი',
  },
  {
    id: 'hydaspes',
    order: 9,
    nameKa: 'ჰიდასპესი',
    regionKa: 'ინდოეთი (პენჯაბი)',
    yearLabel: 'ძვ. წ. 326',
    lat: 32.93,
    lon: 73.73,
    phase: 'east',
    isMainRoute: true,
    summaryKa: 'უკანასკნელი დიდი ბრძოლა მდინარე ჰიდასპესთან მეფე პორუსის საბრძოლო სპილოების წინააღმდეგ.',
    metricLabelKa: 'საზღვარი',
    metricValueKa: 'აღმოსავლეთის ზღვარი',
  },
  {
    id: 'babylon',
    order: 10,
    nameKa: 'ბაბილონი',
    regionKa: 'ბაბილონეთი',
    yearLabel: 'ძვ. წ. 323',
    lat: 32.54,
    lon: 44.42,
    phase: 'east',
    isMainRoute: true,
    summaryKa: 'იმპერიის დედაქალაქად გამოცხადებული ბაბილონი, სადაც ალექსანდრე ახალი გეგმების სამზადისში გარდაიცვალა.',
    metricLabelKa: 'ასაკი',
    metricValueKa: '32 წელი',
  },
  {
    id: 'caucasus-georgia',
    order: 11,
    nameKa: 'საქართველო: კოლხეთი და იბერია',
    regionKa: 'კავკასია (ვანი · მცხეთა)',
    yearLabel: 'ძვ. წ. IV–III სს.',
    lat: 42.05,
    lon: 43.8,
    phase: 'caucasus',
    isMainRoute: false,
    summaryKa:
      'მთავარმა ლაშქრობამ კავკასიას სამხრეთით აუარა, თუმცა „ქართლის ცხოვრება“ ინახავს ალექსანდრესა და აზოს გადმოცემას. კოლხეთსა და იბერიაში ფართოდ გავრცელდა ალექსანდრეს სტატერების მინაბაძები და ელინისტური კულტურა.',
    metricLabelKa: 'კულტურული კავშირი',
    metricValueKa: 'ვანი · მცხეთა · სტატერები',
  },
];

// Geographic coastline & sea polygons in [lat, lon] coordinates for clean SVG cartography
export const SEA_POLYGONS: Array<{ id: string; labelKa?: string; labelPos?: [number, number]; coords: Array<[number, number]> }> = [
  {
    id: 'mediterranean',
    labelKa: 'ხმელთაშუა ზღვა',
    labelPos: [34.2, 25.0],
    coords: [
      [37.8, 18.0],
      [39.8, 19.8],
      [38.4, 21.4],
      [37.0, 22.4],
      [38.1, 24.0],
      [39.6, 23.0],
      [40.6, 24.8],
      [40.1, 26.2],
      [38.8, 26.8],
      [37.2, 27.4],
      [36.5, 29.0],
      [36.8, 30.8],
      [36.2, 33.8],
      [36.8, 35.9],
      [35.4, 35.8],
      [33.8, 35.4],
      [31.8, 34.5],
      [31.1, 33.4],
      [31.4, 31.8],
      [31.3, 29.8],
      [31.4, 27.0],
      [32.1, 23.8],
      [32.8, 20.4],
      [31.6, 18.0],
    ],
  },
  {
    id: 'black-sea',
    labelKa: 'შავი ზღვა',
    labelPos: [43.2, 34.4],
    coords: [
      [41.2, 29.0],
      [42.1, 27.9],
      [43.6, 28.4],
      [44.8, 29.5],
      [45.8, 31.2],
      [45.3, 32.8],
      [44.7, 34.5],
      [45.2, 36.6],
      [44.4, 38.2],
      [43.4, 39.8],
      [42.2, 41.6],
      [41.5, 41.5],
      [41.0, 39.5],
      [41.4, 37.2],
      [42.0, 35.1],
      [41.4, 32.4],
    ],
  },
  {
    id: 'caspian-sea',
    labelKa: 'კასპიის ზღვა',
    labelPos: [40.8, 50.6],
    coords: [
      [45.6, 48.0],
      [45.7, 50.2],
      [45.2, 52.0],
      [44.0, 51.4],
      [42.8, 52.4],
      [41.4, 52.8],
      [39.8, 53.2],
      [37.4, 53.9],
      [36.7, 52.4],
      [37.4, 49.8],
      [38.9, 49.0],
      [40.4, 50.2],
      [41.7, 48.6],
      [43.2, 47.6],
      [44.6, 47.2],
    ],
  },
  {
    id: 'persian-gulf',
    labelKa: 'სპარსეთის ყურე',
    labelPos: [26.8, 51.5],
    coords: [
      [30.0, 48.3],
      [29.6, 50.2],
      [28.2, 51.5],
      [26.9, 53.4],
      [26.5, 56.2],
      [25.6, 56.3],
      [24.4, 54.4],
      [24.8, 52.2],
      [25.8, 50.8],
      [27.2, 49.5],
      [29.2, 47.9],
    ],
  },
  {
    id: 'red-sea',
    labelKa: 'წითელი ზღვა',
    labelPos: [25.8, 35.4],
    coords: [
      [29.9, 32.5],
      [28.2, 33.8],
      [27.6, 34.7],
      [25.4, 36.8],
      [22.0, 39.0],
      [22.0, 37.0],
      [24.2, 35.5],
      [27.4, 33.7],
    ],
  },
  {
    id: 'arabian-sea',
    coords: [
      [25.6, 56.3],
      [25.3, 59.5],
      [25.1, 63.2],
      [24.8, 67.0],
      [23.5, 68.5],
      [22.0, 69.2],
      [22.0, 58.5],
      [23.8, 56.8],
    ],
  },
];

// Stylized Caucasus Mountain range contour polyline [lat, lon]
export const CAUCASUS_RIDGE_COORDS: Array<[number, number]> = [
  [44.0, 39.2],
  [43.4, 41.2],
  [42.8, 43.3],
  [42.5, 45.2],
  [41.4, 47.4],
  [40.7, 49.2],
];

// Stylized Tigris / Euphrates / Nile / Indus rivers [lat, lon]
export const RIVER_PATHS: Array<{ id: string; coords: Array<[number, number]> }> = [
  {
    id: 'nile',
    coords: [
      [31.2, 30.2],
      [30.0, 31.2],
      [27.2, 31.0],
      [24.1, 32.9],
      [22.0, 31.5],
    ],
  },
  {
    id: 'euphrates',
    coords: [
      [38.5, 39.2],
      [36.5, 38.2],
      [34.5, 41.2],
      [32.54, 44.42],
      [30.8, 47.2],
      [29.9, 48.3],
    ],
  },
  {
    id: 'indus',
    coords: [
      [35.2, 74.5],
      [33.8, 72.3],
      [31.0, 71.0],
      [28.5, 70.0],
      [25.4, 68.3],
      [24.2, 67.5],
    ],
  },
];
