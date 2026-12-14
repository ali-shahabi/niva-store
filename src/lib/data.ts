export type CategoryId = "pet" | "home" | "office" | "gaming" | "lighting";

export interface Category {
  id: CategoryId;
  fa: string;
  en: string;
  taglineFa: string;
  taglineEn: string;
  color: string;
  image: string;
  subs: { fa: string; en: string }[];
}

export interface Product {
  id: string;
  category: CategoryId;
  nameFa: string;
  nameEn: string;
  brandFa: string;
  brandEn: string;
  price: number; // Toman
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  sold: number;
  isNew?: boolean;
  isBest?: boolean;
  image: string;
  descFa: string;
  descEn: string;
  featuresFa: string[];
  featuresEn: string[];
}


/** All products are handmade in the Niva wood & metal workshop. */
export const CATEGORIES: Category[] = [
  {
    id: "pet",
    fa: "محصولات حیوانات خانگی",
    en: "Pet Products",
    taglineFa: "خانه، تخت و اسباب چوبی‌فلزی برای حیوان خانگی شما",
    taglineEn: "Handmade wood & metal furniture for your pet",
    color: "#2e2e2e",
    image: "/products/1518640165980-d3e0e2aa6c1e.jpg",
    subs: [
      { fa: "خانه و تخت پت", en: "Pet Houses & Beds" },
      { fa: "درخت و اسکرچر گربه", en: "Cat Trees & Scratchers" },
      { fa: "ظرف و استند", en: "Feeders & Stands" },
      { fa: "شلف دیواری گربه", en: "Cat Wall Shelves" },
    ],
  },
  {
    id: "home",
    fa: "محصولات خانگی",
    en: "Home Products",
    taglineFa: "مبلمان چوب و فلز دست‌ساز، قلب خانه شما",
    taglineEn: "Handmade wood & metal furniture, the heart of your home",
    color: "#2e2e2e",
    image: "/products/1616486338812-3dadae4b4ace.jpg",
    subs: [
      { fa: "میز و کنسول", en: "Tables & Consoles" },
      { fa: "تخت و دراور", en: "Beds & Drawers" },
      { fa: "شلف و نیمکت", en: "Shelves & Benches" },
      { fa: "ورودی و جالباسی", en: "Entryway & Racks" },
    ],
  },
  {
    id: "office",
    fa: "محصولات اداری",
    en: "Office Products",
    taglineFa: "میز و قفسه فلزی‌چوبی برای کار حرفه‌ای",
    taglineEn: "Steel & wood desks and shelving for serious work",
    color: "#2e2e2e",
    image: "/products/stock-office-bookshelf.jpg",
    subs: [
      { fa: "میز تحریر و کار", en: "Work Desks" },
      { fa: "قفسه و کتابخانه", en: "Shelving & Bookcases" },
      { fa: "میز کنفرانس", en: "Conference Tables" },
      { fa: "پارتیشن و یونیت", en: "Partitions & Units" },
    ],
  },
  {
    id: "gaming",
    fa: "محصولات گیمینگ",
    en: "Gaming Products",
    taglineFa: "ستاپ گیمینگ چوب و فلز، ساخته‌شده در کارگاه",
    taglineEn: "Workshop-built wood & steel gaming setups",
    color: "#2e2e2e",
    image: "/products/1603481588273-2f908a9a7a1b.jpg",
    subs: [
      { fa: "میز گیمینگ", en: "Gaming Desks" },
      { fa: "استند مانیتور و کنسول", en: "Monitor & Console Stands" },
      { fa: "شلف گیمینگ", en: "Gaming Shelves" },
      { fa: "استند دسته و هدست", en: "Controller & Headset Stands" },
    ],
  },
  {
    id: "lighting",
    fa: "محصولات نورپردازی",
    en: "Lighting Products",
    taglineFa: "چراغ‌های فلزی با جزئیات چوبی، امضای خانه شما",
    taglineEn: "Metal lamps with wooden details, your home's signature",
    color: "#2e2e2e",
    image: "/products/stock-lighting-linear-chandelier.jpg",
    subs: [
      { fa: "آویز و لوستر", en: "Pendants & Chandeliers" },
      { fa: "چراغ رومیزی و مطالعه", en: "Table & Desk Lamps" },
      { fa: "چراغ ایستاده", en: "Floor Lamps" },
      { fa: "چراغ دیواری", en: "Wall Lights" },
    ],
  },
];

export const PRODUCTS: Product[] = [
  // ---- PET : wood & metal, made in the workshop ----
  {
    id: "pet-wood-dog-house",
    category: "pet",
    nameFa: "خانه چوبی سگ با سقف فلزی شیب‌دار و کف پایه‌دار",
    nameEn: "Wooden Dog House with Sloped Metal Roof & Raised Floor",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 8900000, oldPrice: 10400000, rating: 4.8, reviewsCount: 412, stock: 6, sold: 380, isBest: true,
    image: "/products/1518640165980-d3e0e2aa6c1e.jpg",
    descFa: "ساخته می‌شود در کارگاه نیوا از چوب روس ضد آب و فریم فلزی رنگ پودری. کف پایه‌دار آن حیوان را از رطوبت زمین دور نگه می‌دارد و سقف فلزی شیب‌دار، باران را دفع می‌کند. مناسب سگ‌های متوسط تا بزرگ و قابل ساخت در ابعاد سفارشی.",
    descEn: "Built in the Niva workshop from waterproof pine and powder-coated steel frame. The raised floor keeps your dog dry and the sloped metal roof sheds rain. For medium-large dogs, custom sizes available.",
    featuresFa: ["چوب روس آغشته ضد آب", "سقف فلزی رنگ پودری ضد زنگ", "کف پایه‌دار و قابل شستشو", "ساخت سفارشی ابعاد"],
    featuresEn: ["Waterproof treated pine", "Rust-proof powder-coated steel roof", "Raised washable floor", "Custom sizes made to order"],
  },
  {
    id: "pet-cat-tree",
    category: "pet",
    nameFa: "درخت گربه چوبی با اسکرچر کنفی و پایه فلزی سنگین",
    nameEn: "Wooden Cat Tree with Hemp Scratcher & Heavy Steel Base",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 6700000, rating: 4.7, reviewsCount: 296, stock: 9, sold: 540, isNew: true,
    image: "/products/1601758065893-25c11bfa69b5.jpg",
    descFa: "برج گربه دست‌ساز کارگاه نیوا: ستون چوبی با طناب کنفی طبیعی برای اسکرچ، سکوی نشیمن چوب گردو و پایه فولادی سنگین ضد واژگونی. ارتفاع ۱۳۰ سانتی‌متر و مناسب چند گربه.",
    descEn: "Handmade Niva workshop cat tower: wooden post wrapped in natural hemp, walnut touch platform and a heavy anti-tip steel base. 130 cm tall, multi-cat friendly.",
    featuresFa: ["طناب کنفی طبیعی", "پایه فولادی ضد واژگونی", "ارتفاع ۱۳۰ سانتی‌متر", "مونتاژ با پیچ و ابزار داخل جعبه"],
    featuresEn: ["Natural hemp rope", "Anti-tip steel base", "130 cm tall", "Assembly hardware included"],
  },
  {
    id: "pet-feeder-stand",
    category: "pet",
    nameFa: "ظرف غذای پایه‌دار چوب و فلز با دو کاسه استیل",
    nameEn: "Raised Wood & Steel Feeder Stand with Two Steel Bowls",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 1950000, oldPrice: 2400000, rating: 4.6, reviewsCount: 688, stock: 24, sold: 1720, isBest: true,
    image: "/products/1570402383251-9f8a173630da.jpg",
    descFa: "استند غذای مرتفع چوب و فلز با دو کاسه استیل ضد زنگ جداشونده. ارتفاع ۲۸ سانتی‌متر برای گربه و سگ کوچک، فشار گردن را کم می‌کند و ریخت‌وپاش غذا را از روی زمین جمع می‌کند.",
    descEn: "Raised wood & steel feeder with two removable stainless bowls. 28 cm height for cats and small dogs reduces neck strain and keeps floors clean.",
    featuresFa: ["دو کاسه استیل جداشونده", "قاب چوب گردو و پایه فلزی", "قابل شستشو در ماشین ظرفشویی", "لاستیک ضد لغزش زیر پایه"],
    featuresEn: ["Two removable steel bowls", "Walnut frame, steel legs", "Dishwasher-safe bowls", "Non-slip feet"],
  },
  {
    id: "pet-wood-bed",
    category: "pet",
    nameFa: "تخت خواب چوبی پت با فریم فلزی و تشک پارچه‌ای قابل شستشو",
    nameEn: "Wooden Pet Bed with Steel Frame & Washable Cushion",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 3650000, rating: 4.7, reviewsCount: 354, stock: 15, sold: 720,
    image: "/products/1535126320463-c5c1b26b3e66.jpg",
    descFa: "تخت پت دست‌ساز با فریم چوب راش و پایه‌های فلزی؛ تشک ضد آب با روکش زیپ‌دار قابل شستشو است. در سه سایز کوچک، متوسط و بزرگ ساخته می‌شود.",
    descEn: "Handmade pet bed with beech wood frame and steel legs; waterproof cushion with a washable zip cover. Made in S/M/L sizes.",
    featuresFa: ["فریم چوب راش و فلز", "تشک ضد آب، روکش قابل شستشو", "سه سایز استاندارد"],
    featuresEn: ["Beech & steel frame", "Waterproof washable cushion", "Three standard sizes"],
  },
  {
    id: "pet-cat-wall-shelves",
    category: "pet",
    nameFa: "ست شلف دیواری گربه چوبی با براکت فلزی (۳ عددی)",
    nameEn: "Wooden Cat Wall Shelves with Steel Brackets (Set of 3)",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 2750000, oldPrice: 3200000, rating: 4.5, reviewsCount: 271, stock: 31, sold: 860, isNew: true,
    image: "/products/1603118034132-a21911e496bb.jpg",
    descFa: "مسیر صعود دیواری گربه با سه شلف چوب گردو و براکت‌های فولادی مخفی؛ تحمل وزن تا ۱۲ کیلوگرم برای هر شلف. پیچ و رول‌پلاک نصب داخل بسته است.",
    descEn: "Wall climbing route for cats: three walnut shelves with hidden steel brackets, rated 12 kg per shelf. Mounting hardware included.",
    featuresFa: ["چوب گردو طبیعی", "براکت فولادی مخفی، تحمل ۱۲ کیلو", "نصب روی دیوار گچی و بتنی"],
    featuresEn: ["Natural walnut wood", "Hidden steel brackets, 12 kg rated", "Fits drywall & concrete"],
  },
  {
    id: "pet-food-storage-box",
    category: "pet",
    nameFa: "باکس چوبی نگهداری غذای پت با درب لولایی فلزی و دستگیره چرم",
    nameEn: "Wooden Pet Food Storage Box with Metal Hinge & Leather Handle",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 2200000, rating: 4.4, reviewsCount: 203, stock: 18, sold: 490,
    image: "/products/1607437817193-3b3b029b5b75.jpg",
    descFa: "صندوق چوبی دست‌ساز برای نگهداری ۱۰ کیلو غذای پت؛ درب لولایی نرم‌بند و دستگیره چرم طبیعی. داخل آن با روکش ضد رطوبت پوشانده شده تا غذا تازه بماند.",
    descEn: "Handmade wooden chest storing 10 kg of pet food; soft-close metal hinge and natural leather handle. Moisture-lined interior keeps food fresh.",
    featuresFa: ["ظرفیت ۱۰ کیلوگرم", "داخل ضد رطوبت", "لولای نرم‌بند فلزی"],
    featuresEn: ["10 kg capacity", "Moisture-proof lining", "Soft-close metal hinge"],
  },
  {
    id: "pet-stairs",
    category: "pet",
    nameFa: "پله چوبی دوپله سگ و گربه با قاب فلزی و سطح ضد لغزش",
    nameEn: "2-Step Wooden Pet Stairs with Steel Frame & Anti-Slip Treads",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 2450000, oldPrice: 2900000, rating: 4.6, reviewsCount: 318, stock: 12, sold: 610,
    image: "/products/1583337130417-3346a1be7dee.jpg",
    descFa: "پله دست‌ساز برای سگ‌های مسن و نژادهای کوتاه‌پا؛ قاب فلزی جوشکاری‌شده و پله‌های چوبی با نوار ضد لغزش. ارتفاع ۴۰ سانتی‌متر، مناسب رسیدن به مبل و تخت.",
    descEn: "Handmade stairs for senior and short-legged dogs; welded steel frame and wooden steps with anti-slip strips. 40 cm tall, for sofa and bed access.",
    featuresFa: ["قاب فولادی جوشکاری تمیز", "سطح ضد لغزش", "تحمل وزن تا ۵۰ کیلوگرم"],
    featuresEn: ["Clean welded steel frame", "Anti-slip treads", "Supports up to 50 kg"],
  },
  {
    id: "pet-aquarium-stand",
    category: "pet",
    nameFa: "استند آکواریوم چوب و فلز صنعتی برای مخازن تا ۱۰۰ لیتر",
    nameEn: "Industrial Wood & Steel Aquarium Stand, Up to 100 L",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 5850000, rating: 4.7, reviewsCount: 154, stock: 7, sold: 260,
    image: "/products/1522069169874-c58ec4b76be5.jpg",
    descFa: "میز پایه آکواریوم ساخت کارگاه: صفحه چوب بلوط مقاوم در برابر رطوبت روی فریم فولادی رنگ پودری، با شلف پایینی برای فیلتر و لوازم. تحمل بار تست‌شده تا ۱۸۰ کیلوگرم.",
    descEn: "Workshop-built aquarium stand: moisture-resistant oak top on powder-coated steel frame, with lower shelf for filter and supplies. Load-tested to 180 kg.",
    featuresFa: ["تحمل بار ۱۸۰ کیلوگرم", "صفحه ضد رطوبت", "شلف پایینی لوازم", "ابعاد سفارشی پذیرفته می‌شود"],
    featuresEn: ["180 kg load rating", "Moisture-resistant top", "Accessory shelf", "Custom sizes welcome"],
  },

  // ---- HOME ----
  {
    id: "home-dining-table",
    category: "home",
    nameFa: "میز ناهارخوری چوب گردو با پایه فلزی مشکی (۶ نفره)",
    nameEn: "Walnut Dining Table with Black Steel Legs (6-Seater)",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 38500000, oldPrice: 45000000, rating: 4.9, reviewsCount: 486, stock: 4, sold: 290, isBest: true,
    image: "/products/1474221550179-c492fb337327.jpg",
    descFa: "میز ناهارخوری دست‌ساز کارگاه نیوا با صفحه چوب گردو یکپارچه (ضخامت ۴ سانتی‌متر) و پایه‌های فولادی مشکی رنگ پودری. پرداخت با روغن طبیعی دانمارکی؛ لبه‌ها نرم و دست‌ساز پرداخت شده‌اند. ابعاد استاندارد ۱۸۰×۹۰ و امکان سفارش ابعاد دلخواه.",
    descEn: "Handmade Niva dining table with solid walnut top (4 cm thick) and black powder-coated steel legs. Finished with natural Danish oil, edges hand-sanded. Standard 180×90 cm, custom sizes on request.",
    featuresFa: ["چوب گردو یکپارچه ۴ سانتی", "پایه فولادی رنگ پودری", "پرداخت روغن طبیعی", "ساخت سفارشی ابعاد"],
    featuresEn: ["Solid 4 cm walnut top", "Powder-coated steel legs", "Natural oil finish", "Custom sizes available"],
  },
  {
    id: "home-tv-console",
    category: "home",
    nameFa: "کنسول تلویزیون چوب و فلز با درهای ریلی و مدیریت کابل",
    nameEn: "Wood & Steel TV Console with Sliding Doors & Cable Management",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 16800000, oldPrice: 19500000, rating: 4.7, reviewsCount: 372, stock: 5, sold: 410,
    image: "/products/1593784991095-a205069470b6.jpg",
    descFa: "کنسول ۱۸۰ سانتی‌متری کارگاه نیوا با بدنه چوب راش و فریم فلزی؛ درهای ریلی نرم‌بند، شیار عبور کابل پشت و شلف داخلی قابل تنظیم. مناسب تلویزیون تا ۷۵ اینچ.",
    descEn: "180 cm Niva console with beech body and steel frame; soft sliding doors, rear cable channel and adjustable inner shelf. Fits TVs up to 75 inch.",
    featuresFa: ["درهای ریلی نرم‌بند", "مدیریت کابل مخفی", "شلف داخلی قابل تنظیم"],
    featuresEn: ["Soft sliding doors", "Hidden cable management", "Adjustable inner shelf"],
  },
  {
    id: "home-wall-shelves",
    category: "home",
    nameFa: "ست شلف دیواری چوبی با براکت فلزی مخفی (۳ سایز)",
    nameEn: "Wooden Wall Shelves with Hidden Steel Brackets (3 Sizes)",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 4850000, rating: 4.6, reviewsCount: 529, stock: 28, sold: 1150, isNew: true,
    image: "/products/1595428774223-ef52624120d2.jpg",
    descFa: "سه شلف چوب بلوط با پرداخت روغن طبیعی و براکت فولادی مخفی؛ در سه عمق ۲۰، ۲۵ و ۳۰ سانتی‌متر. هر شلف تا ۱۵ کیلوگرم بار تحمل می‌کند و نصب آن کمتر از ده دقیقه است.",
    descEn: "Three oak shelves with natural oil finish and hidden steel brackets; in 20/25/30 cm depths. Each holds 15 kg and installs in under ten minutes.",
    featuresFa: ["چوب بلوط طبیعی", "براکت مخفی فولادی", "تحمل بار ۱۵ کیلوگرم هر شلف"],
    featuresEn: ["Natural oak wood", "Hidden steel brackets", "15 kg per shelf"],
  },
  {
    id: "home-coat-rack",
    category: "home",
    nameFa: "جالباسی ایستاده فلزی با نیمکت نشیمن چوبی ورودی",
    nameEn: "Steel Coat Rack Bench with Wooden Seat for Entryways",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 6250000, oldPrice: 7400000, rating: 4.5, reviewsCount: 264, stock: 11, sold: 530,
    image: "/products/1506439773649-6e0eb8cfb237.jpg",
    descFa: "سازه ورودی کارگاه نیوا: فریم فولادی مشکی با قلاب‌های جوشی برای لباس و کیف، نشیمن چوب راش برای نشستن هنگام پوشیدن کفش و طبقه پایینی جای کفش.",
    descEn: "Niva entryway piece: black steel frame with welded hooks for coats and bags, beech seat for putting on shoes, and a lower shoe shelf.",
    featuresFa: ["۶ قلاب فولادی جوشکاری‌شده", "نشیمن چوب راش", "طبقه جای کفش"],
    featuresEn: ["6 welded steel hooks", "Beech wood seat", "Shoe shelf below"],
  },
  {
    id: "home-side-table",
    category: "home",
    nameFa: "میز عسلی چوب گردو با پایه فلزی حلقه‌ای",
    nameEn: "Walnut Side Table with Ring Steel Base",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 3450000, rating: 4.6, reviewsCount: 341, stock: 19, sold: 780,
    image: "/products/1532372320572-cda25653a26d.jpg",
    descFa: "میز کنار مبل دست‌ساز با صفحه گرد چوب گردو و پایه حلقه‌ای فولادی؛ سبک، جابه‌جا شونده و با پرداخت روغن براق طبیعی. پایه آن زیر مبل می‌خزد تا همیشه در دسترس باشد.",
    descEn: "Handmade sofa side table with round walnut top and steel ring base; light, movable, natural oil sheen. The base slides under the sofa for easy reach.",
    featuresFa: ["صفحه گرد چوب گردو", "پایه حلقه‌ای فولادی", "وزن زیر ۵ کیلوگرم"],
    featuresEn: ["Round walnut top", "Steel ring base", "Under 5 kg"],
  },
  {
    id: "home-bed-frame",
    category: "home",
    nameFa: "تخت خواب دو نفره چوب و فلز با تاج چوبی (۱۶۰×۲۰۰)",
    nameEn: "160×200 Wood & Steel Double Bed with Wooden Headboard",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 29500000, oldPrice: 34000000, rating: 4.8, reviewsCount: 298, stock: 3, sold: 210, isBest: true,
    image: "/products/1618220179428-22790b461013.jpg",
    descFa: "تخت خواب دست‌ساز کارگاه نیوا با فریم چوب راش و پایه‌های فولادی؛ تاج چوبی پهن با پرداخت روغن طبیعی و اتصالات پیچ‌ومهره‌ای بدون صدا. قابل سفارش در همه سایزهای استاندارد و سفارشی.",
    descEn: "Handmade Niva bed with beech frame and steel legs; wide wooden headboard with natural oil finish and silent bolted joints. All standard and custom sizes.",
    featuresFa: ["تاج چوبی پهن دست‌پرداخت", "اتصالات بدون صدا", "همه سایزها + سفارشی"],
    featuresEn: ["Wide hand-finished headboard", "Silent bolted joints", "All sizes + custom"],
  },
  {
    id: "home-bench",
    category: "home",
    nameFa: "نیمکت ورودی و کنار تخت چوب و فلز (۱۲۰ سانتی‌متر)",
    nameEn: "120 cm Entry / Bed Bench in Wood & Steel",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 7950000, rating: 4.5, reviewsCount: 187, stock: 8, sold: 340,
    image: "/products/1637489550183-7da04b8029ac.jpg",
    descFa: "نیمکت چندکاره کارگاه نیوا با صفحه چوب بلوط ضخیم و قاب فولادی؛ برای ورودی، پای تخت یا کنار میز ناهارخوری. تحمل بار ۲۵۰ کیلوگرم و پایه‌های قابل تنظیم ارتفاع.",
    descEn: "Multi-use Niva bench with thick oak top and steel frame; for entryways, bed foot or dining side. 250 kg rated with adjustable feet.",
    featuresFa: ["تحمل بار ۲۵۰ کیلوگرم", "پایه قابل تنظیم", "چوب بلوط ضخیم ۴ سانتی"],
    featuresEn: ["250 kg load rating", "Adjustable feet", "Thick 4 cm oak top"],
  },
  {
    id: "home-drawer-cabinet",
    category: "home",
    nameFa: "دراور چوبی دست‌ساز با دستگیره‌های فلزی برنجی (۴ کشو)",
    nameEn: "Handmade Wooden Chest of Drawers with Brass Pulls (4 Drawers)",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 11800000, oldPrice: 13600000, rating: 4.7, reviewsCount: 223, stock: 6, sold: 390, isNew: true,
    image: "/products/1579283111509-855c7eea1c49.jpg",
    descFa: "دراور چهارکشوی کارگاه نیوا از چوب راش با ریل ساچمه‌ای نرم‌بند و دستگیره برنجی دست‌ساز. داخل کشوها چوب کاج روشن و بدون درز است تا لباس آسیب نبیند.",
    descEn: "Four-drawer Niva chest in beech with soft ball-bearing runners and handmade brass pulls. Smooth pine-lined drawers protect your clothes.",
    featuresFa: ["ریل ساچمه‌ای نرم‌بند", "دستگیره برنجی دست‌ساز", "داخل کشو چوب کاج"],
    featuresEn: ["Soft ball-bearing runners", "Handmade brass pulls", "Pine-lined drawers"],
  },

  // ---- OFFICE ----
  {
    id: "office-desk",
    category: "office",
    nameFa: "میز تحریر صنعتی صفحه چوب راش با فریم فولادی (۱۴۰×۷۰)",
    nameEn: "Industrial Beech-Top Desk with Steel Frame (140×70)",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 12800000, oldPrice: 14900000, rating: 4.7, reviewsCount: 634, stock: 10, sold: 920, isBest: true,
    image: "/products/1518455027359-f3f8164ba6bd.jpg",
    descFa: "میز کار دست‌ساز کارگاه نیوا برای دورکاری و دفتر: صفحه چوب راش دولایه ضد خط با فریم فولادی رنگ پودری و سینی مدیریت کابل زیر میز. تحمل بار ۸۰ کیلوگرم و مونتاژ کمتر از پانزده دقیقه.",
    descEn: "Handmade Niva work desk for home office and workspace: laminated beech top on powder-coated steel frame with under-desk cable tray. 80 kg rated, assembles in under 15 minutes.",
    featuresFa: ["صفحه چوب راش ضد خط", "سینی مدیریت کابل", "تحمل بار ۸۰ کیلوگرم", "ابعاد سفارشی"],
    featuresEn: ["Scratch-resistant beech top", "Cable tray", "80 kg load rating", "Custom sizes"],
  },
  {
    id: "office-standing-desk",
    category: "office",
    nameFa: "میز ایستاده‌نشستنی برقی با صفحه چوب بلوط و فریم فولادی",
    nameEn: "Electric Sit-Stand Desk with Oak Top & Steel Frame",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 24500000, rating: 4.6, reviewsCount: 388, stock: 6, sold: 460,
    image: "/products/1524758631624-e2822e304c36.jpg",
    descFa: "میز برقی ارتفاع‌متغیر ساخت نیوا با موتور دوگانه بی‌صدا، حافظه چهار ارتفاع و صفحه چوب بلوط طبیعی. بازه ارتفاع ۶۲ تا ۱۲۷ سانتی‌متر برای نشستن و ایستادن سالم.",
    descEn: "Electric height-adjustable Niva desk with silent dual motors, 4-height memory and natural oak top. 62–127 cm range for healthy sit-stand work.",
    featuresFa: ["موتور دوگانه بی‌صدا", "حافظه ۴ ارتفاع", "سنسور ضد برخورد", "صفحه چوب بلوط طبیعی"],
    featuresEn: ["Silent dual motors", "4-height memory", "Anti-collision sensor", "Natural oak top"],
  },
  {
    id: "office-bookshelf",
    category: "office",
    nameFa: "کتابخانه فلزی‌چوبی ۵ طبقه با فریم فولادی مشکی",
    nameEn: "5-Tier Steel & Wood Bookcase with Black Steel Frame",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 14500000, oldPrice: 16900000, rating: 4.7, reviewsCount: 302, stock: 7, sold: 510,
    image: "/products/stock-office-bookshelf.jpg",
    descFa: "کتابخانه دست‌ساز کارگاه نیوا با پنج شلف چوب راش روی قاب فولادی؛ هر طبقه تا ۳۵ کیلوگرم تحمل می‌کند. پشت باز است تا برای جداکننده فضا هم استفاده شود.",
    descEn: "Handmade Niva bookcase with five beech shelves on a steel frame; each tier holds 35 kg. Open back doubles as a room divider.",
    featuresFa: ["تحمل ۳۵ کیلوگرم هر طبقه", "قابل استفاده به‌عنوان پارتیشن", "پایه‌های قابل تنظیم"],
    featuresEn: ["35 kg per tier", "Works as a divider", "Adjustable feet"],
  },
  {
    id: "office-partition",
    category: "office",
    nameFa: "پارتیشن اداری چوب و فلز با پنل آکوستیک (۱۸۰×۱۲۰)",
    nameEn: "180×120 Wood & Steel Office Partition with Acoustic Panel",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 9850000, rating: 4.4, reviewsCount: 176, stock: 14, sold: 340, isNew: true,
    image: "/products/1497366216548-37526070297c.jpg",
    descFa: "جداکننده فضای کار ساخت کارگاه نیوا با فریم فولادی، پنل چوبی و لایه آکوستیک کاهش صدا. پایه‌های پهن ضد واژگونی و اتصال ماژولار برای چیدمان‌های چندنفره.",
    descEn: "Niva workspace divider with steel frame, wooden panel and sound-dampening acoustic layer. Wide anti-tip feet and modular connectors for team layouts.",
    featuresFa: ["کاهش صدای محیط", "اتصال ماژولار چندتایی", "نصب بدون سوراخ‌کاری"],
    featuresEn: ["Reduces ambient noise", "Modular multi-link design", "Tool-free installation"],
  },
  {
    id: "office-monitor-riser",
    category: "office",
    nameFa: "پایه مانیتور چوب گردو و فلز با محفظه زیرین و شیار کابل",
    nameEn: "Walnut & Steel Monitor Riser with Under-Shelf & Cable Slot",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 2950000, oldPrice: 3500000, rating: 4.6, reviewsCount: 845, stock: 33, sold: 2280,
    image: "/products/stock-office-monitor-riser.jpg",
    descFa: "رایزر مانیتور دست‌ساز نیوا با صفحه چوب گردو و پایه‌های فولادی؛ ارتفاع ۱۲ سانتی‌متر برای سلامت گردن و فضای زیرین برای کیبورد و دفتر. تحمل بار تا ۳۰ کیلوگرم.",
    descEn: "Handmade Niva monitor riser with walnut top and steel legs; 12 cm raise for neck health plus under-shelf space for keyboard and notebooks. Holds 30 kg.",
    featuresFa: ["چوب گردو طبیعی", "تحمل بار ۳۰ کیلوگرم", "شیار عبور کابل"],
    featuresEn: ["Natural walnut wood", "30 kg load rating", "Cable slot"],
  },
  {
    id: "office-drawer-unit",
    category: "office",
    nameFa: "یونیت کشودار متحرک چوب و فلز زیر میزی (۳ کشو)",
    nameEn: "Mobile 3-Drawer Under-Desk Unit in Wood & Steel",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 6450000, rating: 4.5, reviewsCount: 429, stock: 16, sold: 870,
    image: "/products/1569235186275-626cb53b83ce.jpg",
    descFa: "کشودار چرخ‌دار کارگاه نیوا برای زیر میز تحریر یا کنار آن؛ بدنه چوب راش، فریم و دسته‌های فلزی، ریل نرم‌بند و چرخ‌های قفل‌دار برای جابه‌جایی آسان.",
    descEn: "Rolling Niva drawer unit for under or beside your desk; beech body, steel frame and handles, soft runners and locking casters.",
    featuresFa: ["چرخ قفل‌دار", "ریل نرم‌بند", "دسته فلزی دست‌ساز"],
    featuresEn: ["Locking casters", "Soft runners", "Handmade steel handles"],
  },
  {
    id: "office-conference-table",
    category: "office",
    nameFa: "میز کنفرانس چوب گردو با پایه‌های فولادی (۳۰۰×۱۲۰)",
    nameEn: "300×120 Walnut Conference Table with Steel Legs",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 42500000, oldPrice: 49000000, rating: 4.8, reviewsCount: 158, stock: 2, sold: 140, isBest: true,
    image: "/products/1431540015161-0bf868a2d407.jpg",
    descFa: "میز جلسات دست‌ساز نیوا برای ۱۰ نفر: صفحه یکپارچه چوب گردو ۴ سانتی‌متری با پایه‌های فولادی پهن و مدیریت کابل مرکزی. ساخت سفارشی با ابعاد و پرداخت دلخواه، زمان تحویل ۱۴ تا ۲۱ روز کاری.",
    descEn: "Handmade Niva meeting table for 10: one-piece 4 cm walnut top, wide steel legs and central cable management. Fully custom size and finish, delivered in 14–21 workdays.",
    featuresFa: ["ظرفیت ۱۰ نفر", "مدیریت کابل مرکزی", "ساخت کاملاً سفارشی"],
    featuresEn: ["Seats 10", "Central cable management", "Fully custom built"],
  },
  {
    id: "office-laptop-desk",
    category: "office",
    nameFa: "میز لپ‌تاپ تاشو چوب و فلز برای مبل و تخت",
    nameEn: "Foldable Wood & Steel Laptop Desk for Sofa & Bed",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 3850000, oldPrice: 4400000, rating: 4.4, reviewsCount: 512, stock: 21, sold: 1330,
    image: "/products/1496181133206-80ce9b88a853.jpg",
    descFa: "میز تاشوی دست‌ساز نیوا با صفحه چوبی شیار‌دار برای گردش هوا و پایه‌های فولادی تاشو؛ در حالت بسته تخت می‌شود و کنار مبل جا می‌گیرد. مناسب لپ‌تاپ تا ۱۷ اینچ.",
    descEn: "Handmade foldable Niva desk with vented wooden top and folding steel legs; folds flat beside the sofa. Fits laptops up to 17 inch.",
    featuresFa: ["تاشو و کم‌جا", "شیار گردش هوا", "قابل استفاده روی مبل و تخت"],
    featuresEn: ["Folds flat", "Ventilation grooves", "For sofa & bed use"],
  },

  // ---- GAMING ----
  {
    id: "gaming-desk",
    category: "gaming",
    nameFa: "میز گیمینگ چوب و فلز با سینی کابل و شلف مانیتور یکپارچه",
    nameEn: "Wood & Steel Gaming Desk with Cable Tray & Monitor Shelf",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 16900000, oldPrice: 19800000, rating: 4.8, reviewsCount: 742, stock: 8, sold: 1180, isBest: true,
    image: "/products/1616588589676-62b3bd4ff6d2.jpg",
    descFa: "ستاپ کامل گیمینگ ساخت کارگاه نیوا: صفحه چوب راش ۱۷۰×۸۰، شلف مرتفع مانیتور، سینی کابل فولادی زیر میز و پایه‌های فلزی تقویت‌شده با جای PC. ابعاد و رنگ فریم سفارشی پذیرفته می‌شود.",
    descEn: "Complete gaming setup by the Niva workshop: 170×80 beech top, raised monitor shelf, steel cable tray and reinforced legs with PC bay. Custom size and frame color available.",
    featuresFa: ["شلف مانیتور یکپارچه", "سینی کابل فولادی", "جای PC با گردش هوا", "ساخت سفارشی"],
    featuresEn: ["Integrated monitor shelf", "Steel cable tray", "Vented PC bay", "Custom built"],
  },
  {
    id: "gaming-monitor-arm",
    category: "gaming",
    nameFa: "بازوی مانیتور فلزی دوصفحه‌ای با پایه رومیزی چوبی",
    nameEn: "Dual Steel Monitor Arm with Wooden Desk Base",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 3650000, rating: 4.5, reviewsCount: 391, stock: 26, sold: 940,
    image: "/products/1603481588273-2f908a9a7a1b.jpg",
    descFa: "بازوی دو مانیتوره ساخت نیوا با فنر تنظیم وزن، کلمپ فولادی و پایه چوبی رومیزی برای محافظت از صفحه میز. مناسب مانیتورهای ۱۷ تا ۳۲ اینچ تا هر کدام ۹ کیلوگرم.",
    descEn: "Niva dual monitor arm with weight-spring tension, steel clamp and wooden desk base that protects your tabletop. For 17–32 inch monitors up to 9 kg each.",
    featuresFa: ["تنظیم فنری وزن", "تحمل ۹ کیلوگرم هر بازو", "مدیریت کابل داخلی"],
    featuresEn: ["Spring tension adjustment", "9 kg per arm", "Internal cable routing"],
  },
  {
    id: "gaming-wall-shelf",
    category: "gaming",
    nameFa: "شلف دیواری گیمینگ فلز و چوب با نور مخفی LED و جای کنسول",
    nameEn: "Steel & Wood Gaming Wall Shelf with Hidden LED & Console Bay",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 5450000, oldPrice: 6300000, rating: 4.6, reviewsCount: 287, stock: 13, sold: 620, isNew: true,
    image: "/products/stock-gaming-wall-shelf.jpg",
    descFa: "شلف دیواری ستاپ گیمینگ نیوا از چوب راش و براکت فولادی با نوار LED مخفی و محفظه تهویه‌دار کنسول. کلکسیون بازی‌ها و فیگورها را با نورپردازی حرفه‌ای نمایش دهید.",
    descEn: "Niva gaming setup wall shelf in beech and steel with hidden LED strip and a vented console bay. Display your collection with pro lighting.",
    featuresFa: ["نور مخفی LED آماده نصب", "محفظه تهویه‌دار کنسول", "براکت فولادی مخفی"],
    featuresEn: ["Ready hidden LED", "Vented console bay", "Hidden steel brackets"],
  },
  {
    id: "gaming-console-stand",
    category: "gaming",
    nameFa: "استند کنسول و دسته بازی چوب گردو با پایه فلزی",
    nameEn: "Walnut Console & Controller Stand with Steel Base",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 2450000, rating: 4.4, reviewsCount: 356, stock: 29, sold: 1040,
    image: "/products/1606144042614-b2417e99c4e3.jpg",
    descFa: "استند رومیزی دست‌ساز نیوا برای کنسول و دو دسته بازی؛ صفحه چوب گردو با شیار شارژ دسته و پایه فلزی سنگین ضد لغزش. دسته‌ها همیشه شارژ و مرتب کنار کنسول می‌مانند.",
    descEn: "Handmade Niva desktop stand for console and two controllers; walnut top with controller charging groove and heavy non-slip steel base. Controllers stay charged and tidy.",
    featuresFa: ["جای دو دسته با شیار شارژ", "پایه سنگین ضد لغزش", "چوب گردو طبیعی"],
    featuresEn: ["Two-controller charging groove", "Heavy anti-slip base", "Natural walnut wood"],
  },
  {
    id: "gaming-desk-shelf",
    category: "gaming",
    nameFa: "شلف روی میز چوب و فلز با کشو و جای شارژ موبایل",
    nameEn: "Desktop Wood & Steel Shelf with Drawer & Phone Charging Slot",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 2850000, oldPrice: 3300000, rating: 4.5, reviewsCount: 463, stock: 22, sold: 1210,
    image: "/products/1598550476439-6847785fcea6.jpg",
    descFa: "طبقه روی‌میزی کارگاه نیوا برای ستاپ گیمینگ و اداری: صفحه چوب راش، کشوی نرم‌بند و شیار شارژ موبایل. مانیتور را بالا می‌آورد و سطح میز را دو برابر می‌کند.",
    descEn: "Niva desktop shelf for gaming and office setups: beech top, soft drawer and phone charging slot. Raises your monitor and doubles desk space.",
    featuresFa: ["کشوی نرم‌بند", "شیار شارژ موبایل", "تحمل بار ۲۵ کیلوگرم"],
    featuresEn: ["Soft drawer", "Phone charging slot", "25 kg load rating"],
  },
  {
    id: "gaming-controller-stand",
    category: "gaming",
    nameFa: "استند دسته و هدست چوب گردو با پایه فلزی مشکی",
    nameEn: "Walnut Controller & Headset Stand with Black Steel Base",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 980000, rating: 4.3, reviewsCount: 274, stock: 47, sold: 1890, isNew: true,
    image: "/products/1606144042614-b2417e99c4e3.jpg",
    descFa: "نگه‌دارنده رومیزی دست‌ساز نیوا برای دسته بازی و هدست؛ ترکیب صفحه چوب گردو و ستون فلزی مشکی مات. روی میز گیمینگ‌تان مثل یک تکه دکور حرفه‌ای می‌درخشد.",
    descEn: "Handmade Niva desktop holder for controller and headset; walnut plate with matte black steel post. Looks like a pro decor piece on your gaming desk.",
    featuresFa: ["جای دسته + قلاب هدست", "چوب گردو و فلز مات", "پایه سنگین ضد واژگونی"],
    featuresEn: ["Controller cradle + headset hook", "Walnut & matte steel", "Heavy anti-tip base"],
  },
  {
    id: "gaming-pc-stand",
    category: "gaming",
    nameFa: "پایه کامپیوتر چرخ‌دار فلزی با سکوی چوبی و گردش هوا",
    nameEn: "Rolling Steel PC Stand with Wooden Platform & Ventilation",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 3250000, oldPrice: 3800000, rating: 4.4, reviewsCount: 318, stock: 17, sold: 760,
    image: "/products/1593305841991-05c297ba4575.jpg",
    descFa: "استند PC کارگاه نیوا با فریم فولادی، سکوی چوبی و چهار چرخ قفل‌دار؛ کیس را از زمین جدا می‌کند تا خنک‌تر بماند و تمیز کردن زیر میز هم آسان شود. عرض قابل تنظیم ۱۸ تا ۲۶ سانتی‌متر.",
    descEn: "Niva PC stand with steel frame, wooden platform and four locking casters; lifts your case off the floor to run cooler and makes cleaning easy. Adjustable 18–26 cm width.",
    featuresFa: ["عرض قابل تنظیم", "چرخ قفل‌دار", "گردش هوای بهتر کیس"],
    featuresEn: ["Adjustable width", "Locking casters", "Better case airflow"],
  },
  {
    id: "gaming-headphone-stand",
    category: "gaming",
    nameFa: "استند هدست چوبی با پایه فلزی و سینی نگهداری اکسسوری",
    nameEn: "Wooden Headphone Stand with Steel Base & Accessory Tray",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 1150000, rating: 4.5, reviewsCount: 502, stock: 39, sold: 1640,
    image: "/products/stock-gaming-headphone-stand.jpg",
    descFa: "استند هدست دست‌ساز نیوا با بازوی چوبی منحنی، پایه فلزی سنگین و سینی زیرین برای دانگل و کابل. هدست تخت نمی‌شود و همیشه سر جایش روی میز است.",
    descEn: "Handmade Niva headphone stand with curved wooden arm, heavy steel base and tray for dongle and cables. Headphones keep their shape and stay in place.",
    featuresFa: ["بازوی چوبی ارگونومیک", "سینی اکسسوری", "پایه سنگین فلزی"],
    featuresEn: ["Ergonomic wooden arm", "Accessory tray", "Heavy steel base"],
  },

  // ---- LIGHTING ----
  {
    id: "lighting-industrial-pendant",
    category: "lighting",
    nameFa: "آویز صنعتی فلزی مشکی با حلقه چوب گردو و لامپ ادیسونی",
    nameEn: "Black Industrial Pendant with Walnut Ring & Edison Bulb",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 2950000, oldPrice: 3500000, rating: 4.7, reviewsCount: 441, stock: 20, sold: 980, isBest: true,
    image: "/products/1565814329452-e1efa11c5b89.jpg",
    descFa: "آویز صنعتی ساخت کارگاه نیوا: کلاهک فلزی رنگ پودری مشکی، حلقه چوب گردو دست‌تراش و سیم قابل تنظیم ارتفاع تا ۱۵۰ سانتی‌متر. لامپ ادیسونی فیلامنتی همراه محصول است.",
    descEn: "Industrial pendant by the Niva workshop: powder-coated black metal shade, hand-turned walnut ring and height-adjustable cord to 150 cm. Edison filament bulb included.",
    featuresFa: ["حلقه چوب گردو دست‌تراش", "ارتفاع قابل تنظیم تا ۱۵۰", "لامپ ادیسونی همراه"],
    featuresEn: ["Hand-turned walnut ring", "Height adjustable to 150 cm", "Edison bulb included"],
  },
  {
    id: "lighting-wood-table-lamp",
    category: "lighting",
    nameFa: "چراغ رومیزی فلز و چوب با دیمر لمسی و نور گرم",
    nameEn: "Wood & Steel Table Lamp with Touch Dimmer & Warm Light",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 1850000, rating: 4.6, reviewsCount: 529, stock: 27, sold: 1370,
    image: "/products/1543198126-a8ad8e47fb22.jpg",
    descFa: "چراغ رومیزی دست‌ساز نیوا با پایه چوب راش تراش‌خورده، بازوی فلزی و دیمر لمسی سه‌مرحله‌ای. نور گرم ۲۷۰۰ کلوین برای کنار تخت و میز تحریر.",
    descEn: "Handmade Niva table lamp with turned beech base, steel arm and 3-step touch dimmer. Warm 2700K light for bedside and desk.",
    featuresFa: ["دیمر لمسی سه‌مرحله‌ای", "پایه چوب راش تراش‌خورده", "نور گرم ۲۷۰۰ کلوین"],
    featuresEn: ["3-step touch dimmer", "Turned beech base", "2700K warm light"],
  },
  {
    id: "lighting-tripod-floor-lamp",
    category: "lighting",
    nameFa: "چراغ ایستاده سه‌پایه چوبی فلزی با شید پارچه‌ای",
    nameEn: "Wood & Steel Tripod Floor Lamp with Fabric Shade",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 4250000, oldPrice: 4900000, rating: 4.7, reviewsCount: 358, stock: 12, sold: 640, isNew: true,
    image: "/products/1586023492125-27b2c045efd7.jpg",
    descFa: "چراغ ایستاده کارگاه نیوا با سه پایه چوب بلوط، مفصل و شید پارچه‌ای قابل تنظیم؛ ارتفاع ۱۶۵ سانتی‌متر و نور متمرکز قابل هدایت روی مبل مطالعه یا گوشه دنج خانه.",
    descEn: "Niva workshop floor lamp with three oak legs, joint and adjustable fabric shade; 165 cm tall with directed light for reading chairs and cozy corners.",
    featuresFa: ["سه‌پایه چوب بلوط", "شید قابل تنظیم زاویه", "ارتفاع ۱۶۵ سانتی‌متر"],
    featuresEn: ["Oak tripod legs", "Adjustable shade angle", "165 cm tall"],
  },
  {
    id: "lighting-linear-chandelier",
    category: "lighting",
    nameFa: "لوستر خطی مدرن فلزی با نوار چوبی (۱۲۰ سانتی‌متر)",
    nameEn: "120 cm Modern Linear Chandelier in Steel with Wood Beam",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 8450000, rating: 4.8, reviewsCount: 267, stock: 8, sold: 420, isBest: true,
    image: "/products/stock-lighting-linear-chandelier.jpg",
    descFa: "لوستر خطی دست‌ساز نیوا برای روی میز ناهارخوری: تیر چوب گردو با چهار چراغ فلزی مشکی و سیم‌های بافته‌شده قابل تنظیم. طول استاندارد ۱۲۰ و سفارش طول دلخواه ممکن است.",
    descEn: "Handmade Niva linear chandelier for dining tables: walnut beam, four black metal lamps and adjustable braided cords. Standard 120 cm, custom lengths available.",
    featuresFa: ["تیر چوب گردو یکپارچه", "چهار چراغ فلزی مستقل", "طول سفارشی"],
    featuresEn: ["Solid walnut beam", "Four independent lamps", "Custom lengths"],
  },
  {
    id: "lighting-wall-sconce",
    category: "lighting",
    nameFa: "چراغ دیواری فلزی دوجهته با صفحه پشتی چوبی",
    nameEn: "Up-Down Steel Wall Light with Wooden Backplate",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 1450000, oldPrice: 1750000, rating: 4.5, reviewsCount: 392, stock: 34, sold: 910,
    image: "/products/stock-lighting-wall-sconce.jpg",
    descFa: "نور دیواری کارگاه نیوا با بدنه فلزی مشکی و صفحه پشتی چوب راش؛ نور را همزمان بالا و پایین پخش می‌کند و روی دیوار خطوط نور زیبایی می‌سازد. مناسب راهرو و کنار تخت.",
    descEn: "Niva workshop wall light with black steel body and beech backplate; casts light up and down in beautiful wall lines. For hallways and bedside.",
    featuresFa: ["نور دوجهته بالا و پایین", "صفحه پشتی چوب راش", "نصب آسان با پیچ مخفی"],
    featuresEn: ["Up-down dual light", "Beech backplate", "Easy concealed mounting"],
  },
  {
    id: "lighting-articulated-desk-lamp",
    category: "lighting",
    nameFa: "چراغ مطالعه بازویی فلزی با مفصل چوبی و نور متمرکز LED",
    nameEn: "Articulated Steel Desk Lamp with Wooden Joints & Focused LED",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 2250000, rating: 4.6, reviewsCount: 474, stock: 23, sold: 1090,
    image: "/products/1510074468346-504b4d8a8630.jpg",
    descFa: "چراغ بازویی کارگاه نیوا با فنر تعادل، مفصل‌های چوب بلوط و کلاهک فلزی؛ نور LED متمرکز بدون پراکندگی برای میز تحریر و نقاشی. بازو تا ۸۰ سانتی‌متر امتداد می‌یابد.",
    descEn: "Articulated Niva desk lamp with balance spring, oak joints and steel shade; focused LED light without glare for desks and drafting. Arm extends to 80 cm.",
    featuresFa: ["فنر تعادل و مفصل نرم", "نور متمرکز بدون خیرگی", "امتداد بازو تا ۸۰ سانتی"],
    featuresEn: ["Balance spring, smooth joints", "Focused glare-free light", "80 cm arm reach"],
  },
  {
    id: "lighting-led-under-shelf",
    category: "lighting",
    nameFa: "نور مخفی LED زیر شلف چوبی با قاب فلزی (ست دوتایی)",
    nameEn: "Hidden LED Under-Shelf Light with Steel Channel (Set of 2)",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 1650000, oldPrice: 1980000, rating: 4.4, reviewsCount: 618, stock: 41, sold: 1730, isNew: true,
    image: "/products/stock-lighting-led-under-shelf.jpg",
    descFa: "نور زیر شلفی کارگاه نیوا با پروفیل آلومینیوم و دیفیوزر مات؛ زیر هر شلف چوبی خانه‌تان نور یکنواخت گرم می‌سازد. همراه درایور و سنسور حرکتی اختیاری.",
    descEn: "Niva under-shelf lighting with aluminum channel and matte diffuser; even warm light under every wooden shelf in your home. Driver included, motion sensor optional.",
    featuresFa: ["دیفیوزر ضد خیرگی", "درایور همراه", "نصب با گیره فلزی"],
    featuresEn: ["Anti-glare diffuser", "Driver included", "Clip-on steel mounting"],
  },
  {
    id: "lighting-edison-pendant",
    category: "lighting",
    nameFa: "آویز ادیسونی فلزی مشکی با سیم کنفی و سوکت برنجی",
    nameEn: "Black Edison Pendant with Braided Cord & Brass Socket",
    brandFa: "کارگاه نیوا", brandEn: "Niva Workshop",
    price: 1250000, rating: 4.5, reviewsCount: 703, stock: 46, sold: 2050,
    image: "/products/1565538810643-b5bdb714032a.jpg",
    descFa: "آویز مینیمال کارگاه نیوا برای بالای جزیره آشپزخانه و کافه: سوکت برنجی دست‌ساز، سیم کنفی بافته‌شده و لامپ ادیسونی فیلامنتی کهربایی همراه محصول.",
    descEn: "Minimal Niva pendant for kitchen islands and cafes: handmade brass socket, braided cord and amber Edison filament bulb included.",
    featuresFa: ["سوکت برنجی دست‌ساز", "سیم کنفی بافته‌شده", "لامپ ادیسونی همراه"],
    featuresEn: ["Handmade brass socket", "Braided cord", "Edison bulb included"],
  },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const getCategory = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;
export const byCategory = (id: CategoryId) => PRODUCTS.filter((p) => p.category === id);
export const discountOf = (p: Product) =>
  p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

export const USD_RATE = 55000;

export function formatPrice(toman: number, locale: "fa" | "en"): string {
  if (locale === "fa") {
    return new Intl.NumberFormat("fa-IR").format(toman);
  }
  const usd = toman / USD_RATE;
  return usd >= 100
    ? `$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(usd)}`
    : `$${usd.toFixed(2)}`;
}

export interface Review {
  nameFa: string;
  nameEn: string;
  rating: number;
  textFa: string;
  textEn: string;
  dateFa: string;
  dateEn: string;
}

const REVIEW_POOL: Review[] = [
  { nameFa: "سارا محمدی", nameEn: "Sara M.", rating: 5, textFa: "جنس چوب و تمیزی جوشکاری‌ها دقیقاً همان کیفیتی است که در کارگاه‌های حرفه‌ای می‌بینید. محصول دست‌ساز واقعاً با کالای کارخانه‌ای فرق دارد؛ محکم و خوش‌ساخت.", textEn: "Wood quality and clean welds are exactly what you expect from a pro workshop. Handmade really feels different from factory goods — solid and well built.", dateFa: "۱۲ آبان ۱۴۰۴", dateEn: "Nov 3, 2025" },
  { nameFa: "امیر رضایی", nameEn: "Amir R.", rating: 4, textFa: "ابعاد سفارشی خواستم و دقیقاً همان چیزی شد که می‌خواستم. زمان ساخت کمی طول کشید ولی نتیجه‌اش می‌ارزید. پشتیبانی کارگاه هم وسط کار عکس پیشرفت کار را می‌فرستاد.", textEn: "I ordered custom dimensions and got exactly what I wanted. Build took a bit, but worth it. The workshop even sent progress photos during the build.", dateFa: "۲۸ مهر ۱۴۰۴", dateEn: "Oct 20, 2025" },
  { nameFa: "مریم کریمی", nameEn: "Maryam K.", rating: 5, textFa: "دومین سفارش من از کارگاه نیواست. پرداخت روغن طبیعی چوب فوق‌العاده است و بوی چوب تازه می‌دهد. بسته‌بندی برای ارسال هم خیلی محکم بود.", textEn: "My second order from the Niva workshop. The natural oil finish on the wood is superb and smells like fresh timber. Shipping packaging was very sturdy.", dateFa: "۵ مهر ۱۴۰۴", dateEn: "Sep 27, 2025" },
  { nameFa: "رضا احمدی", nameEn: "Reza A.", rating: 4, textFa: "فریم فلزی رنگ پودری خیلی تمیز اجرا شده و هیچ خط و خش ندارد. فقط ای کاش امکان انتخاب رنگ چوب بیشتری بود. در کل خیلی راضی‌ام و به دوستانم پیشنهاد کردم.", textEn: "Powder-coated steel frame is flawlessly finished, no scratches at all. Only wish there were more wood tone options. Overall very happy, already recommended to friends.", dateFa: "۱۸ شهریور ۱۴۰۴", dateEn: "Sep 9, 2025" },
];

export function reviewsFor(productId: string): Review[] {
  let hash = 0;
  for (let i = 0; i < productId.length; i++) hash = (hash * 31 + productId.charCodeAt(i)) >>> 0;
  return [0, 1, 2].map((k) => REVIEW_POOL[(hash + k) % REVIEW_POOL.length]);
}

export const SPECS: Record<CategoryId, { fa: [string, string][]; en: [string, string][] }> = {
  pet: {
    fa: [["ساخت", "دست‌ساز در کارگاه نیوا"], ["متریال", "چوب طبیعی + فریم فلزی رنگ پودری"], ["زمان ساخت سفارشی", "۷ تا ۱۴ روز کاری"], ["ابعاد سفارشی", "پذیرفته می‌شود"]],
    en: [["Built", "Handmade in the Niva workshop"], ["Materials", "Natural wood + powder-coated steel frame"], ["Custom build time", "7–14 workdays"], ["Custom dimensions", "Available on request"]],
  },
  home: {
    fa: [["ساخت", "دست‌ساز در کارگاه نیوا"], ["متریال", "چوب گردو / بلوط / راش + فولاد"], ["پرداخت", "روغن طبیعی دانمارکی"], ["گارانتی", "۵ سال گارانتی سازه کارگاه"]],
    en: [["Built", "Handmade in the Niva workshop"], ["Materials", "Walnut / oak / beech + steel"], ["Finish", "Natural Danish oil"], ["Warranty", "5-year workshop frame warranty"]],
  },
  office: {
    fa: [["ساخت", "دست‌ساز در کارگاه نیوا"], ["متریال", "چوب راش / بلوط + فولاد رنگ پودری"], ["زمان ساخت سفارشی", "۱۰ تا ۲۱ روز کاری"], ["گارانتی", "۵ سال گارانتی سازه + خدمات"]],
    en: [["Built", "Handmade in the Niva workshop"], ["Materials", "Beech / oak + powder-coated steel"], ["Custom build time", "10–21 workdays"], ["Warranty", "5-year frame warranty + service"]],
  },
  gaming: {
    fa: [["ساخت", "دست‌ساز در کارگاه نیوا"], ["متریال", "چوب راش / گردو + فولاد تقویت‌شده"], ["ابعاد سفارشی", "پذیرفته می‌شود"], ["مدیریت کابل", "سینی و شیار کابل داخلی"]],
    en: [["Built", "Handmade in the Niva workshop"], ["Materials", "Beech / walnut + reinforced steel"], ["Custom dimensions", "Available on request"], ["Cable management", "Built-in tray & channels"]],
  },
  lighting: {
    fa: [["ساخت", "دست‌ساز در کارگاه نیوا"], ["متریال", "فلز رنگ پودری + چوب طبیعی / برنج"], ["لامپ", "LED کم‌مصرف / ادیسونی"], ["دمای رنگ نور", "۲۷۰۰ تا ۴۰۰۰ کلوین"]],
    en: [["Built", "Handmade in the Niva workshop"], ["Materials", "Powder-coated metal + natural wood / brass"], ["Bulb", "Low-consumption LED / Edison"], ["Color temperature", "2700–4000 K"]],
  },
};
