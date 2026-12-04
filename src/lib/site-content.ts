import inside from "@/assets/eldepo-inside.png.asset.json";
import inside1 from "@/assets/eldepo-inside1.png.asset.json";
import khinkali from "@/assets/eldepo-khinkali.png.asset.json";
import lobiani from "@/assets/eldepo-lobiani.png.asset.json";
import outside from "@/assets/eldepo-outside.png.asset.json";

export type Lang = "ka" | "en";
export type Bilingual = Record<Lang, string>;

export const SECTION_IDS = ["home", "story", "menu", "gallery", "visit"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export const PHONE_DISPLAY = "+995 431 24 42 73";
export const PHONE_HREF = "tel:+995431244273";
export const MAPS_URL =
  "https://www.google.com/maps/place/Eldepo/@42.2681002,42.6978818,17z/data=!4m6!3m5!1s0x405c8cefa6dac451:0x766e83eb2214d6be!8m2!3d42.2681002!4d42.6978818!16s%2Fg%2F11h9z71z_2";
export const MAPS_EMBED_URL = "https://www.google.com/maps?q=42.2681002,42.6978818&z=17&output=embed";

export const images = {
  hero: { src: outside.url, width: 1360, height: 612 },
  khinkali: { src: khinkali.url, width: 1360, height: 1020 },
  lobiani: { src: lobiani.url, width: 1360, height: 1020 },
  inside: { src: inside.url, width: 765, height: 1020 },
  inside1: { src: inside1.url, width: 574, height: 1020 },
};

const ka = {
  brand: "ელ დეპო",
  nav: {
    home: "მთავარი",
    story: "ატმოსფერო",
    menu: "მენიუ",
    gallery: "გალერეა",
    visit: "გვესტუმრეთ",
  } satisfies Record<SectionId, string>,
  navLabel: "მთავარი ნავიგაცია",
  call: "დარეკვა",
  hero: {
    eyebrow: "ტრადიციული ქართული სამზარეულო • ქუთაისი",
    title: "ქუთაისის ლეგენდარული ქართული სუფრა",
    titleAccent: "24/7",
    lead: "ხინკალი ღამის სამ საათზე, ცხელი ხაჭაპური შუადღისას — ელ დეპოს კარი არასდროს იკეტება.",
    open: "ღიაა 24/7",
    reviews: "3 700+ შეფასება",
    ratingLabel: "შეფასება 4.2 ხუთიდან",
    ctaMenu: "მენიუს ნახვა",
    ctaVisit: "როგორ მოგვაგნოთ",
    heroAlt: "ელ დეპოს განათებული ფასადი ღამით, ქუთაისი",
  },
  story: {
    eyebrow: "რატომ ელ დეპო",
    title: "უბრალო, ხმაურიანი და ნამდვილი — როგორც თავად ქუთაისი",
    lead: "აქ არავინ გთხოვთ ჯავშანს და არავინ გაჩქარებთ. სტუდენტები, ტაქსისტები, მოგზაურები და ძველი ქუთაისელები ერთ დარბაზში სხედან — დღის ორ საათზეც და ღამის სამზეც.",
    features: [
      {
        title: "ნამდვილი გემო, ზედმეტი პათოსის გარეშე",
        text: "კერძები ისეთია, როგორსაც ქუთაისში სახლში ამზადებენ — გულუხვი ულუფებით.",
      },
      {
        title: "სავსე სუფრა 10–20 ლარად",
        text: "ხინკალი, ხაჭაპური და კათხა ლუდი ჯიბეს არ დააზარალებს.",
      },
      {
        title: "ქუთაისელები და მოგზაურები ერთად",
        text: "ცოცხალი, მხიარული დარბაზი, სადაც ყველა თავს შინ გრძნობს.",
      },
      {
        title: "მყუდრო დარბაზები",
        text: "რბილი სავარძლები, თბილი შუქი და აგურის კედლები.",
      },
      {
        title: "ბარი და ცალკე დარბაზი",
        text: "ადგილზე ბარი და ცალკე ოთახი თქვენი სუფრისთვის.",
      },
      {
        title: "ღამის სტუმართმოყვარეობა",
        text: "რა დროსაც არ უნდა მოხვიდეთ — სამზარეულო მუშაობს.",
      },
    ],
    stats: [
      { value: "24/7", label: "ყოველდღე, დასვენების გარეშე" },
      { value: "4.2 ★", label: "Google-ის შეფასება" },
      { value: "3 700+", label: "სტუმრის შეფასება" },
      { value: "10–20 ₾", label: "ერთ სტუმარზე" },
    ],
    photoKhinkali: "ცხელი ხინკალი თეფშზე",
    photoInside: "ელ დეპოს დარბაზი",
  },
  menu: {
    eyebrow: "მენიუ",
    title: "რას მიირთმევთ ელ დეპოში",
    lead: "გაეცანით ჩვენს საფირმო კერძებს. შეკვეთა ხდება ადგილზე, მაგიდასთან.",
    tabsLabel: "მენიუს კატეგორიები",
    priceNote: "ფასები საორიენტაციოა და შესაძლოა შეიცვალოს. ზუსტი ფასები იხილეთ რესტორანში.",
    currency: "₾",
  },
  gallery: {
    eyebrow: "გალერეა",
    title: "ელ დეპო ფოტოებში",
    lead: "კერძები, დარბაზი და ქუჩა, საიდანაც ყველაფერი იწყება.",
    placeholder: "ფოტოს ადგილი",
    open: "ფოტოს გადიდება",
    close: "დახურვა",
    prev: "წინა ფოტო",
    next: "შემდეგი ფოტო",
  },
  visit: {
    eyebrow: "გვესტუმრეთ",
    title: "გელოდებით — ნებისმიერ დროს",
    addressLabel: "მისამართი",
    address: "იოსებ გრიშაშვილის ქ. 10, ქუთაისი, საქართველო",
    phoneLabel: "ტელეფონი",
    hoursLabel: "სამუშაო საათები",
    hours: "ღიაა 24 საათი, კვირაში 7 დღე",
    openNow: "ახლა ღიაა",
    busyTitle: "როდის რამდენი ხალხია",
    busy: [
      { time: "06:00 – 12:00", label: "დილა", note: "მშვიდი და წყნარი", level: 25 },
      { time: "12:00 – 17:00", label: "შუადღე", note: "ზომიერად დატვირთული", level: 55 },
      { time: "18:00 – 00:00", label: "საღამო", note: "ხალხმრავალი და ხმაურიანი", level: 95 },
      { time: "00:00 – 06:00", label: "ღამე", note: "ღამის სტუმრების დრო", level: 60 },
    ],
    payTitle: "გადახდა",
    pay: "ვიღებთ ბარათებს და უკონტაქტო გადახდას (NFC), ასევე ნაღდ ფულს.",
    parkTitle: "პარკინგი",
    park: "უფასო პარკინგი ქუჩაზე, რესტორნის წინ.",
    mapsButton: "Google Maps-ში გახსნა",
    mapTitle: "ელ დეპოს მდებარეობა რუკაზე",
  },
  footer: "ტრადიციული ქართული რესტორანი ქუთაისში. ღიაა ყოველთვის.",
  langSwitch: "ენის შეცვლა",
};

const en: typeof ka = {
  brand: "El Depo",
  nav: { home: "Home", story: "Atmosphere", menu: "Menu", gallery: "Gallery", visit: "Visit Us" },
  navLabel: "Main navigation",
  call: "Call",
  hero: {
    eyebrow: "Traditional Georgian kitchen • Kutaisi",
    title: "Kutaisi's Legendary Georgian Table",
    titleAccent: "24/7",
    lead: "Khinkali at three in the morning, hot khachapuri at noon. The doors of El Depo never close.",
    open: "Open 24/7",
    reviews: "3,700+ reviews",
    ratingLabel: "Rated 4.2 out of 5",
    ctaMenu: "Explore the menu",
    ctaVisit: "Find us",
    heroAlt: "The lit-up front of El Depo at night in Kutaisi",
  },
  story: {
    eyebrow: "Why El Depo",
    title: "Simple, loud and real, just like Kutaisi itself",
    lead: "Nobody asks for a reservation and nobody rushes you. Students, taxi drivers, travelers and old Kutaisi locals share one room, at 2 PM and at 3 AM alike.",
    features: [
      {
        title: "Real flavor, no frills",
        text: "Dishes the way Kutaisi cooks them at home, in generous portions.",
      },
      {
        title: "A full table for 10–20 GEL",
        text: "Khinkali, khachapuri and a mug of beer without hurting your pocket.",
      },
      {
        title: "Locals and travelers together",
        text: "A lively, cheerful room where everyone feels at home.",
      },
      {
        title: "Cozy dining rooms",
        text: "Soft booths, warm light and brick walls.",
      },
      {
        title: "Bar and private room",
        text: "A bar on site and a separate room for your own table.",
      },
      {
        title: "Late-night hospitality",
        text: "Whenever you arrive, the kitchen is working.",
      },
    ],
    stats: [
      { value: "24/7", label: "Every day, no breaks" },
      { value: "4.2 ★", label: "Google rating" },
      { value: "3,700+", label: "Guest reviews" },
      { value: "10–20 ₾", label: "Per guest" },
    ],
    photoKhinkali: "Hot khinkali on a plate",
    photoInside: "The dining room at El Depo",
  },
  menu: {
    eyebrow: "Menu",
    title: "What to eat at El Depo",
    lead: "Browse our signature dishes. Ordering happens at your table, in the restaurant.",
    tabsLabel: "Menu categories",
    priceNote: "Prices are indicative and may change. See the restaurant for exact prices.",
    currency: "GEL",
  },
  gallery: {
    eyebrow: "Gallery",
    title: "El Depo in pictures",
    lead: "The food, the dining room and the street where it all begins.",
    placeholder: "Photo frame",
    open: "Enlarge photo",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
  },
  visit: {
    eyebrow: "Visit us",
    title: "We are waiting for you, at any hour",
    addressLabel: "Address",
    address: "10 Ioseb Grishashvili St, Kutaisi, Georgia",
    phoneLabel: "Phone",
    hoursLabel: "Opening hours",
    hours: "Open 24 Hours, 7 Days a Week",
    openNow: "Open now",
    busyTitle: "How busy it gets",
    busy: [
      { time: "06:00 – 12:00", label: "Morning", note: "Quiet and calm", level: 25 },
      { time: "12:00 – 17:00", label: "Afternoon", note: "Steady", level: 55 },
      { time: "18:00 – 00:00", label: "Evening", note: "Lively and full", level: 95 },
      { time: "00:00 – 06:00", label: "Night", note: "The late-night crowd", level: 60 },
    ],
    payTitle: "Payment",
    pay: "Cards and contactless (NFC) are accepted, as well as cash.",
    parkTitle: "Parking",
    park: "Free street parking in front of the restaurant.",
    mapsButton: "Open in Google Maps",
    mapTitle: "El Depo on the map",
  },
  footer: "Traditional Georgian restaurant in Kutaisi. Always open.",
  langSwitch: "Change language",
};

export type Copy = typeof ka;
export const copy: Record<Lang, Copy> = { ka, en };

export const homePath = { ka: "/", en: "/en" } as const;

/* ---------- menu (view only; prices in GEL are estimates) ---------- */
export type MenuItem = {
  ka: string;
  en: string;
  desc: Bilingual;
  price: number;
  unit?: Bilingual;
};
export type MenuCategory = { id: string; label: Bilingual; items: MenuItem[] };

const piece: Bilingual = { ka: "ცალი", en: "piece" };

export const DEFAULT_CATEGORY: MenuCategory = {
  id: "khinkali",
  label: { ka: "საფირმო ხინკალი", en: "Signature Khinkali" },
  items: [
    {
      ka: "ხინკალი ქალაქური",
      en: "Kalakuri Khinkali",
      desc: {
        ka: "საქონლისა და ღორის ხორცი, ქინძი და ცხელი წვენი ყოველ ლუკმაში.",
        en: "Beef and pork with fresh coriander and hot broth in every bite.",
      },
      price: 1.5,
      unit: piece,
    },
    {
      ka: "ხინკალი მთიული",
      en: "Mtiuluri Khinkali",
      desc: {
        ka: "მთის რეცეპტი: დაკეპილი ხორცი, შავი პილპილი და ძირა, მწვანილის გარეშე.",
        en: "The mountain recipe: chopped meat, black pepper and caraway, no herbs.",
      },
      price: 1.6,
      unit: piece,
    },
    {
      ka: "ხინკალი ყველით",
      en: "Cheese Khinkali",
      desc: {
        ka: "ნაზი იმერული ყველი თხელ ცომში, კარაქით.",
        en: "Soft Imeretian cheese in thin dough, served with butter.",
      },
      price: 1.5,
      unit: piece,
    },
    {
      ka: "ხინკალი სოკოთი",
      en: "Mushroom Khinkali",
      desc: {
        ka: "მოშუშული სოკო ხახვითა და მწვანილით.",
        en: "Stewed mushrooms with onion and herbs.",
      },
      price: 1.4,
      unit: piece,
    },
    {
      ka: "ხინკალი კარტოფილით",
      en: "Potato Khinkali",
      desc: {
        ka: "კარტოფილის პიურე მოხრაკული ხახვით.",
        en: "Mashed potato with fried onion.",
      },
      price: 1.2,
      unit: piece,
    },
    {
      ka: "შემწვარი ხინკალი",
      en: "Fried Khinkali",
      desc: {
        ka: "ოქროსფრად შემწვარი, ხრაშუნა ქერქით.",
        en: "Fried until golden, with a crisp crust.",
      },
      price: 1.8,
      unit: piece,
    },
  ],
};

export const menuCategories: MenuCategory[] = [
  DEFAULT_CATEGORY,
  {
    id: "bakery",
    label: { ka: "ხაჭაპური და ცომეული", en: "Khachapuri & Bakery" },
    items: [
      {
        ka: "იმერული ხაჭაპური",
        en: "Imeretian Khachapuri",
        desc: {
          ka: "მრგვალი, თხელი და ყველით სავსე, ქუთაისის კლასიკა.",
          en: "Round, thin and full of cheese. The Kutaisi classic.",
        },
        price: 12,
      },
      {
        ka: "აჭარული ხაჭაპური",
        en: "Adjarian Khachapuri",
        desc: {
          ka: "ნავის ფორმის, გამდნარი ყველით, კვერცხის გულითა და კარაქით.",
          en: "Boat-shaped, with melted cheese, an egg yolk and butter.",
        },
        price: 15,
      },
      {
        ka: "მეგრული ხაჭაპური",
        en: "Megrelian Khachapuri",
        desc: {
          ka: "ყველი შიგნით და ყველი ზემოდან, ორმაგი სიამოვნება.",
          en: "Cheese inside and cheese on top. Double the pleasure.",
        },
        price: 16,
      },
      {
        ka: "ლობიანი",
        en: "Lobiani",
        desc: {
          ka: "ფენოვანი ცომი სანელებლიანი ლობიოს გულით.",
          en: "Layered dough filled with spiced beans.",
        },
        price: 9,
      },
      {
        ka: "მჭადი",
        en: "Mchadi",
        desc: {
          ka: "ხრაშუნა სიმინდის ფქვილის კვერი, ლობიოს საუკეთესო მეგობარი.",
          en: "Crisp cornbread, the best friend of lobio.",
        },
        price: 2,
        unit: piece,
      },
      {
        ka: "შოთის პური",
        en: "Shoti Bread",
        desc: {
          ka: "თონეში გამომცხვარი ქართული პური.",
          en: "Georgian bread baked in a clay oven.",
        },
        price: 2,
      },
    ],
  },
  {
    id: "claypot",
    label: { ka: "ქოთნის კერძები და მაყალი", en: "Hot Clay-Pot Classics & Grill" },
    items: [
      {
        ka: "ლობიო ქოთანში",
        en: "Lobio in a Clay Pot",
        desc: {
          ka: "ნელ ცეცხლზე მოშუშული ლობიო მწვანილითა და სანელებლებით, თიხის ქოთანში.",
          en: "Slow-stewed beans with herbs and spices, served in a clay pot.",
        },
        price: 9,
      },
      {
        ka: "ოჯახური",
        en: "Ojakhuri",
        desc: {
          ka: "შემწვარი ღორის ხორცი კარტოფილითა და ხახვით, კეცზე.",
          en: "Fried pork with potatoes and onion on a clay pan.",
        },
        price: 17,
      },
      {
        ka: "ღორის მწვადი",
        en: "Pork Mtsvadi",
        desc: {
          ka: "ნახშირზე შემწვარი მწვადი ხახვითა და ტყემლით.",
          en: "Charcoal-grilled skewers with onion and tkemali plum sauce.",
        },
        price: 16,
      },
      {
        ka: "ქაბაბი",
        en: "Kabab",
        desc: {
          ka: "წვნიანი ქაბაბი ლავაშში, სუმახითა და ხახვით.",
          en: "Juicy kabab wrapped in lavash with sumac and onion.",
        },
        price: 14,
      },
      {
        ka: "ჩაშუშული",
        en: "Chashushuli",
        desc: {
          ka: "ცხარე საქონლის ხორცი პომიდვრის სოუსში.",
          en: "Spicy beef stewed in tomato sauce.",
        },
        price: 18,
      },
      {
        ka: "შქმერული",
        en: "Shkmeruli",
        desc: {
          ka: "წიწილა ნივრიან რძის სოუსში, კეცზე.",
          en: "Chicken in a garlic and milk sauce on a clay pan.",
        },
        price: 28,
      },
    ],
  },
  {
    id: "drinks",
    label: { ka: "სასმელები, ლუდი და ჭაჭა", en: "Drinks, Beer & Chacha" },
    items: [
      {
        ka: "ლუდი არგო, ჩამოსასხმელი",
        en: "Argo Draft Beer",
        desc: { ka: "ცივი ქართული ლუდი, 0.5 ლ.", en: "Cold Georgian lager, 0.5 l." },
        price: 5,
      },
      {
        ka: "სტაროპრამენი",
        en: "Staropramen",
        desc: { ka: "ჩეხური ლუდი, 0.5 ლ.", en: "Czech lager, 0.5 l." },
        price: 7,
      },
      {
        ka: "სახლის თეთრი ღვინო",
        en: "House White Wine",
        desc: {
          ka: "იმერული თეთრი ღვინო დოქით, 1 ლ.",
          en: "Imeretian white wine by the jug, 1 l.",
        },
        price: 14,
      },
      {
        ka: "სახლის წითელი ღვინო",
        en: "House Red Wine",
        desc: { ka: "საფერავი დოქით, 1 ლ.", en: "Saperavi by the jug, 1 l." },
        price: 16,
      },
      {
        ka: "ჭაჭა",
        en: "Chacha",
        desc: {
          ka: "ქართული ყურძნის არაყი, 50 მლ. ფრთხილად — ძლიერია!",
          en: "Georgian grape spirit, 50 ml. Careful, it is strong!",
        },
        price: 4,
      },
      {
        ka: "ქართული ლიმონათი",
        en: "Georgian Lemonade",
        desc: {
          ka: "ტარხუნა, მსხალი ან ნაღები.",
          en: "Tarragon, pear or cream soda.",
        },
        price: 4,
      },
    ],
  },
];

/* ---------- gallery ---------- */
export type GalleryItem =
  | { kind: "photo"; src: string; width: number; height: number; alt: Bilingual }
  | { kind: "frame"; label: Bilingual; tall?: boolean };

export const galleryItems: GalleryItem[] = [
  { kind: "photo", ...images.khinkali, alt: { ka: "ხინკალი თეფშზე", en: "A plate of khinkali" } },
  {
    kind: "photo",
    ...images.inside,
    alt: { ka: "დარბაზი და ბარი თაღის მიღმა", en: "The dining room with the bar behind the arch" },
  },
  {
    kind: "photo",
    ...images.hero,
    alt: { ka: "ელ დეპოს ფასადი ღამით", en: "The front of El Depo at night" },
  },
  { kind: "frame", label: { ka: "ხაჭაპური", en: "Khachapuri" } },
  {
    kind: "photo",
    ...images.inside1,
    alt: { ka: "მყუდრო კუთხე ნახატებით", en: "A cozy corner with paintings on the wall" },
  },
  { kind: "photo", ...images.lobiani, alt: { ka: "დაჭრილი ლობიანი", en: "Sliced lobiani" } },
  { kind: "frame", label: { ka: "ლობიო ქოთანში", en: "Lobio in a clay pot" }, tall: true },
  { kind: "frame", label: { ka: "ბარი", en: "The bar" } },
];
