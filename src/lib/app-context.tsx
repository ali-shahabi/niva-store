"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2 } from "lucide-react";
import { PRODUCTS, type Product } from "./data";

export type Locale = "fa" | "en";

export const dict = {
  fa: {
    brand: "نیوا",
    brandEn: "NIVA",
    tagline: "کارگاه چوب و فلز نیوا",
    topStrip: "فضای شما، ساخت ما: همین امروز یک طرح اختصاصی رایگان بگیرید",
    search: "جستجو در نیوا…",
    searchHint: "محصول، دسته یا برند…",
    cart: "سبد خرید",
    favorites: "علاقه‌مندی‌ها",
    login: "ورود | ثبت‌نام",
    logout: "خروج",
    home: "خانه",
    shop: "همه محصولات",
    categories: "دسته‌بندی‌ها",
    allCats: "همه دسته‌ها",
    deals: "پیشنهاد شگفت‌انگیز",
    endsIn: "پایان تخفیف تا",
    addToCart: "افزودن به سبد",
    buyNow: "خرید فوری",
    تومان: "تومان",
    off: "٪ تخفیف",
    inStock: "موجود در انبار",
    outOfStock: "ناموجود",
    onlyLeft: "فقط",
    left: "عدد مانده",
    bestSeller: "پرفروش",
    new: "جدید",
    rating: "امتیاز",
    reviews: "دیدگاه",
    results: "محصول",
    sortBy: "مرتب‌سازی",
    sortPopular: "محبوب‌ترین",
    sortCheap: "ارزان‌ترین",
    sortExpensive: "گران‌ترین",
    sortRating: "بالاترین امتیاز",
    sortNewest: "جدیدترین",
    sortDiscount: "بیشترین تخفیف",
    filters: "فیلترها",
    priceUpTo: "قیمت تا",
    onlyAvailable: "فقط موجود",
    onlyDiscounted: "فقط تخفیف‌دار",
    minRating: "امتیاز حداقل ۴",
    clearFilters: "حذف همه فیلترها",
    noResults: "محصولی پیدا نشد",
    noResultsHint: "فیلترها را تغییر بده یا عبارت دیگری جستجو کن.",
    viewAll: "مشاهده همه",
    shopNow: "خرید کنید",
    heroTitle: "مبلمان چوب و فلز، دست‌ساز در کارگاه ما",
    heroSub: "هر قطعه را خودمان در کارگاه نیوا از چوب طبیعی و فولاد می‌سازیم؛ موجودها آماده ارسال‌اند و ابعاد دلخواه شما را هم سفارشی می‌سازیم — با گارانتی ۵ ساله سازه.",
    heroCta: "شروع خرید",
    heroCta2: "پیشنهادهای امروز",
    bestSellers: "پرفروش‌ترین‌ها",
    shopByCat: "خرید بر اساس دسته‌بندی",
    trust1: "ساخت و ارسال سریع",
    trust1s: "موجودها ۴۸ ساعته، سفارشی‌ها ۷ تا ۱۴ روز کاری",
    trust2: "ساخت دست‌ساز کارگاه",
    trust2s: "چوب طبیعی و فولاد، جوشکاری و پرداخت دستی",
    trust3: "۷ روز بازگشت",
    trust3s: "بدون قید و شرط، بازگشت وجه سریع",
    trust4: "پرداخت امن و اقساطی",
    trust4s: "درگاه امن بانکی و خرید ۴ قسطه",
    catProducts: "محصول",
    toCat: "ورود به دسته",
    related: "محصولات مرتبط",
    features: "ویژگی‌های محصول",
    specs: "مشخصات فنی",
    customerReviews: "دیدگاه خریداران",
    seller: "فروشنده",
    officialSeller: "کارگاه نیوا (تولیدکننده)",
    warrantyNote: "ساخته‌شده در کارگاه نیوا · گارانتی ۵ ساله سازه",
    installment: "قابل خرید در ۴ قسط بدون کارمزد",
    qty: "تعداد",
    share: "اشتراک‌گذاری",
    addedToCart: "به سبد خرید اضافه شد",
    addedToFav: "به علاقه‌مندی‌ها اضافه شد",
    removedFromFav: "از علاقه‌مندی‌ها حذف شد",
    copied: "لینک محصول کپی شد",
    cartTitle: "سبد خرید شما",
    cartEmpty: "سبد خرید خالی است",
    cartEmptyHint: "هنوز چیزی به سبد اضافه نکرده‌اید. از پیشنهادهای امروز شروع کنید!",
    cartEmptyHintEn: "",
    continueShopping: "ادامه خرید",
    subtotal: "جمع جزء",
    discount: "تخفیف",
    shipping: "هزینه ارسال",
    free: "رایگان",
    total: "مبلغ قابل پرداخت",
    promo: "کد تخفیف",
    promoPlaceholder: "مثلاً NIVA10",
    promoApply: "اعمال",
    promoOk: "کد تخفیف اعمال شد",
    promoBad: "کد تخفیف معتبر نیست",
    checkout: "ادامه و ثبت سفارش",
    remove: "حذف",
    checkoutTitle: "ثبت سفارش",
    shippingInfo: "اطلاعات ارسال",
    fullName: "نام و نام خانوادگی",
    phone: "شماره موبایل",
    city: "شهر",
    address: "آدرس کامل",
    postal: "کد پستی",
    deliveryMethod: "روش ارسال",
    paymentMethod: "روش پرداخت",
    payOnline: "پرداخت آنلاین (درگاه امن)",
    payCod: "پرداخت در محل",
    payInstallment: "پرداخت اقساطی ۴ قسطه",
    standardPost: "پست پیشتاز",
    express: "پیک سریع (فقط تهران)",
    courier: "تیپاکس ویژه",
    placeOrder: "ثبت سفارش و پرداخت",
    orderSuccess: "سفارش شما ثبت شد!",
    orderSuccessHint: "کد سفارش شما:",
    orderTrackHint: "می‌توانید وضعیت سفارش را از صفحه سفارش‌های من پیگیری کنید.",
    myOrders: "سفارش‌های من",
    backHome: "بازگشت به خانه",
    favTitle: "علاقه‌مندی‌های من",
    favEmpty: "هنوز چیزی را نشان نکرده‌اید",
    favEmptyHint: "با قلب روی هر محصول، آن را اینجا نگه دارید.",
    loginTitle: "ورود به نیوا",
    loginSub: "با شماره موبایل وارد شوید؛ کد تأیید پیامک می‌شود.",
    phonePlaceholder: "۰۹۱۲ ۳۴۵ ۶۷۸۹",
    sendCode: "ارسال کد تأیید",
    codeLabel: "کد تأیید",
    codeHint: "کد ۴ رقمی ارسال‌شده را وارد کنید.",
    verify: "تأیید و ورود",
    nameLabel: "نام شما (اختیاری)",
    changePhone: "تغییر شماره",
    invalidPhone: "شماره موبایل معتبر نیست",
    invalidCode: "کد باید ۴ رقم باشد",
    welcome: "خوش آمدید",
    newsletterTitle: "در جریان تخفیف‌ها باشید",
    newsletterSub: "هر هفته بهترین پیشنهادهای هر ۵ دسته را برایتان می‌فرستیم. بدون اسپم.",
    newsletterPh: "ایمیل شما",
    subscribe: "عضویت",
    subscribed: "عضویت شما ثبت شد. به‌زودی خبرهای خوب می‌رسد!",
    footerAbout: "نیوا کارگاه تولید محصولات چوبی‌فلزی دست‌ساز است؛ از مبلمان خانه و میز اداری تا خانه پت، ستاپ گیمینگ و چراغ‌های فلزی. هر قطعه در کارگاه خودمان با چوب طبیعی و فولاد ساخته می‌شود و امکان سفارش ابعاد دلخواه وجود دارد.",
    quickLinks: "دسترسی سریع",
    customerService: "خدمات مشتریان",
    contactUs: "تماس با ما",
    aboutUs: "درباره نیوا",
    faq: "پرسش‌های متداول",
    shippingGuide: "راهنمای ارسال و بازگشت",
    privacy: "حریم خصوصی",
    terms: "قوانین و مقررات",
    support247: "پشتیبانی ۷ روز هفته",
    phoneNum: "۰۲۱-۹۱۰۰۹۱۰۰",
    email: "support@niva.shop",
    addressTxt: "تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۲۴۲۰",
    copyRight: "© ۱۴۰۴ فروشگاه نیوا — تمامی حقوق محفوظ است.",
    allRights: "تمامی قیمت‌ها به تومان است.",
    testimonials: "مشتریان نیوا چه می‌گویند؟",
    brands: "چوب‌ها و پرداخت‌های کارگاه",
    petBannerTitle: "خانه و تخت چوبی پت، به سفارش شما",
    petBannerSub: "ابعاد، رنگ چوب و رنگ فریم را خودتان انتخاب کنید؛ ما در کارگاه می‌سازیم و درب منزل تحویل می‌دهیم.",
    petBannerCta: "مشاهده محصولات پت",
    officeBannerTitle: "میز کار صنعتی، ساخته‌شده برای فضای شما",
    officeBannerSub: "صفحه چوب راش و فریم فولادی با مدیریت کابل؛ در ابعاد دلخواه شما با گارانتی ۵ ساله سازه.",
    officeBannerCta: "مشاهده میزهای اداری",
    gamingTitle: "قلمرو گیمینگ",
    gamingSub: "میز و استندهای چوب و فلز ساخته‌شده در کارگاه نیوا؛ محکم، سفارشی و خوش‌قواره.",
    lightTitle: "نور، امضای خانه شما",
    lightSub: "چراغ‌های فلزی با جزئیات چوب گردو و برنج، دست‌ساز در کارگاه نیوا.",
    homeIdeas: "ایده‌های خانه از مجله نیوا",
    qtyAdded: "عدد اضافه شد",
    breadcrumbHome: "خانه",
    description: "توضیحات",
    colors: "چوب / پرداخت",
    similarCats: "شاید اینها را هم دوست داشته باشید",
    searchPopular: "جستجوهای پرتکرار",
    gridView: "نمایش شبکه‌ای",
    listView: "نمایش فهرستی",
    showing: "نمایش",
    of: "از",
    daysLeft: "",
    remaining: "باقی‌مانده",
    soldCount: "فروش",
    guarantee: "گارانتی ۵ ساله سازه",
    fastDelivery: "ارسال از انبار تهران",
    trackOrder: "پیگیری سفارش",
    orderCode: "کد سفارش",
    orderDate: "تاریخ ثبت",
    orderStatus: "وضعیت",
    processing: "در حال آماده‌سازی",
    itemsCount: "قلم کالا",
    sortLabel: "مرتب‌سازی بر اساس",
    catNotFound: "دسته‌بندی پیدا نشد",
  },
  en: {
    brand: "NIVA",
    brandEn: "NIVA",
    tagline: "Niva Wood & Steel Workshop",
    topStrip: "Your space, our makers: get a free custom design plan today",
    search: "Search Niva…",
    searchHint: "Product, category or brand…",
    cart: "Cart",
    favorites: "Favorites",
    login: "Login | Sign up",
    logout: "Log out",
    home: "Home",
    shop: "All Products",
    categories: "Categories",
    allCats: "All categories",
    deals: "Flash Deals",
    endsIn: "Ends in",
    addToCart: "Add to cart",
    buyNow: "Buy now",
    تومان: "",
    off: "% off",
    inStock: "In stock",
    outOfStock: "Out of stock",
    onlyLeft: "Only",
    left: "left",
    bestSeller: "Best seller",
    new: "New",
    rating: "Rating",
    reviews: "reviews",
    results: "products",
    sortBy: "Sort by",
    sortPopular: "Most popular",
    sortCheap: "Cheapest",
    sortExpensive: "Most expensive",
    sortRating: "Highest rated",
    sortNewest: "Newest",
    sortDiscount: "Biggest discount",
    filters: "Filters",
    priceUpTo: "Max price",
    onlyAvailable: "In stock only",
    onlyDiscounted: "On sale only",
    minRating: "Rating 4+",
    clearFilters: "Clear all filters",
    noResults: "No products found",
    noResultsHint: "Try adjusting filters or a different search term.",
    viewAll: "View all",
    shopNow: "Shop now",
    heroTitle: "Wood & steel furniture, handmade in our workshop",
    heroSub: "Every piece is built by us in the Niva workshop from natural wood and steel. In-stock items ship fast, and your dimensions are made to order — with a 5-year frame warranty.",
    heroCta: "Start shopping",
    heroCta2: "Today's deals",
    bestSellers: "Best sellers",
    shopByCat: "Shop by category",
    trust1: "Built & shipped fast",
    trust1s: "In-stock in 48 h, custom builds in 7–14 workdays",
    trust2: "Workshop handmade",
    trust2s: "Natural wood & steel, hand-welded & finished",
    trust3: "7-day returns",
    trust3s: "No questions asked, fast refunds",
    trust4: "Secure & installment pay",
    trust4s: "Secure gateway or 4 interest-free payments",
    catProducts: "products",
    toCat: "Enter category",
    related: "Related products",
    features: "Product features",
    specs: "Specifications",
    customerReviews: "Customer reviews",
    seller: "Seller",
    officialSeller: "Niva Workshop (Maker)",
    warrantyNote: "Built in the Niva workshop · 5-year frame warranty",
    installment: "Available in 4 interest-free payments",
    qty: "Qty",
    share: "Share",
    addedToCart: "Added to cart",
    addedToFav: "Added to favorites",
    removedFromFav: "Removed from favorites",
    copied: "Product link copied",
    cartTitle: "Your cart",
    cartEmpty: "Your cart is empty",
    cartEmptyHint: "Nothing here yet. Start with today's deals!",
    cartEmptyHintEn: "",
    continueShopping: "Continue shopping",
    subtotal: "Subtotal",
    discount: "Discount",
    shipping: "Shipping",
    free: "Free",
    total: "Total payable",
    promo: "Promo code",
    promoPlaceholder: "e.g. NIVA10",
    promoApply: "Apply",
    promoOk: "Promo applied",
    promoBad: "Invalid promo code",
    checkout: "Proceed to checkout",
    remove: "Remove",
    checkoutTitle: "Checkout",
    shippingInfo: "Shipping information",
    fullName: "Full name",
    phone: "Mobile number",
    city: "City",
    address: "Full address",
    postal: "Postal code",
    deliveryMethod: "Delivery method",
    paymentMethod: "Payment method",
    payOnline: "Online payment (secure gateway)",
    payCod: "Cash on delivery",
    payInstallment: "4 interest-free installments",
    standardPost: "Standard post",
    express: "Express courier (Tehran only)",
    courier: "Tipax courier",
    placeOrder: "Place order & pay",
    orderSuccess: "Your order was placed!",
    orderSuccessHint: "Your order code:",
    orderTrackHint: "Track your order anytime from My Orders.",
    myOrders: "My orders",
    backHome: "Back to home",
    favTitle: "My favorites",
    favEmpty: "No favorites yet",
    favEmptyHint: "Tap the heart on any product to keep it here.",
    loginTitle: "Welcome to Niva",
    loginSub: "Sign in with your mobile number; we'll text you a code.",
    phonePlaceholder: "+98 912 345 6789",
    sendCode: "Send verification code",
    codeLabel: "Verification code",
    codeHint: "Enter the 4-digit code we sent you.",
    verify: "Verify & sign in",
    nameLabel: "Your name (optional)",
    changePhone: "Change number",
    invalidPhone: "Invalid mobile number",
    invalidCode: "Code must be 4 digits",
    welcome: "Welcome",
    newsletterTitle: "Never miss a deal",
    newsletterSub: "Every week, the best offers from all 5 categories. No spam, ever.",
    newsletterPh: "Your email",
    subscribe: "Subscribe",
    subscribed: "You're in! Good news coming your way soon.",
    footerAbout: "Niva is a workshop making handmade wood & steel products — home furniture, office desks, pet houses, gaming setups and metal lighting. Every piece is built in our own workshop from natural wood and steel, with custom dimensions on request.",
    quickLinks: "Quick links",
    customerService: "Customer service",
    contactUs: "Contact us",
    aboutUs: "About Niva",
    faq: "FAQ",
    shippingGuide: "Shipping & returns",
    privacy: "Privacy policy",
    terms: "Terms & conditions",
    support247: "Support, 7 days a week",
    phoneNum: "+98 21 9100 9100",
    email: "support@niva.shop",
    addressTxt: "No. 2420, Valiasr St., Tehran, Iran",
    copyRight: "© 2025 Niva Store — All rights reserved.",
    allRights: "Prices shown in USD for international shoppers.",
    testimonials: "What Niva customers say",
    brands: "Workshop woods & finishes",
    petBannerTitle: "Custom wooden pet houses & beds",
    petBannerSub: "You choose the size, wood tone and frame color; we build it in the workshop and deliver to your door.",
    petBannerCta: "Shop pet furniture",
    officeBannerTitle: "Industrial desks, built for your space",
    officeBannerSub: "Beech tops on steel frames with cable management — made to your dimensions with a 5-year frame warranty.",
    officeBannerCta: "Shop office desks",
    gamingTitle: "The Gaming Arena",
    gamingSub: "Wood & steel desks and stands built in the Niva workshop — solid, custom and sharp-looking.",
    lightTitle: "Light, your home's signature",
    lightSub: "Metal lamps with walnut and brass details, handmade in the Niva workshop.",
    homeIdeas: "Home ideas from the Niva Journal",
    qtyAdded: "added",
    breadcrumbHome: "Home",
    description: "Description",
    colors: "Wood / Finish",
    similarCats: "You may also like",
    searchPopular: "Popular searches",
    gridView: "Grid view",
    listView: "List view",
    showing: "Showing",
    of: "of",
    daysLeft: "",
    remaining: "remaining",
    soldCount: "sold",
    guarantee: "5-year frame warranty",
    fastDelivery: "Ships from Tehran warehouse",
    trackOrder: "Track order",
    orderCode: "Order code",
    orderDate: "Order date",
    orderStatus: "Status",
    processing: "Preparing",
    itemsCount: "items",
    sortLabel: "Sort by",
    catNotFound: "Category not found",
  },
} as const;

export type DictKey = keyof (typeof dict)["fa"];
export type Dict = Record<DictKey, string>;

export interface CartItem {
  productId: string;
  qty: number;
}
export interface Order {
  code: string;
  date: string;
  items: CartItem[];
  total: number;
  name: string;
  city: string;
}
export interface User {
  name: string;
  phone: string;
}

interface AppState {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
  dir: "rtl" | "ltr";
  cart: CartItem[];
  cartDetailed: { product: Product; qty: number }[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (productId: string, qty?: number, silent?: boolean) => void;
  setQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  favorites: string[];
  toggleFav: (productId: string) => void;
  isFav: (productId: string) => boolean;
  user: User | null;
  login: (u: User) => void;
  logout: () => void;
  orders: Order[];
  addOrder: (o: Order) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const Ctx = createContext<AppState | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fa");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // One-time hydration from localStorage after mount (avoids SSR mismatch)
    /* eslint-disable react-hooks/set-state-in-effect */
    const savedLocale = load<Locale>("niva-locale", "fa");
    setLocaleState(savedLocale === "en" ? "en" : "fa");
    setCart(load<CartItem[]>("niva-cart", []));
    setFavorites(load<string[]>("niva-favs", []));
    setUser(load<User | null>("niva-user", null));
    setOrders(load<Order[]>("niva-orders", []));
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
    save("niva-locale", locale);
  }, [locale, hydrated]);

  useEffect(() => { if (hydrated) save("niva-cart", cart); }, [cart, hydrated]);
  useEffect(() => { if (hydrated) save("niva-favs", favorites); }, [favorites, hydrated]);
  useEffect(() => { if (hydrated) save("niva-user", user); }, [user, hydrated]);
  useEffect(() => { if (hydrated) save("niva-orders", orders); }, [orders, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);

  const addToCart = useCallback((productId: string, qty = 1, silent = false) => {
    setCart((prev) => {
      const found = prev.find((i) => i.productId === productId);
      if (found) return prev.map((i) => (i.productId === productId ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { productId, qty }];
    });
    if (!silent) setCartOpen(true);
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => i.productId !== productId)
        : prev.map((i) => (i.productId === productId ? { ...i, qty } : i))
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleFav = useCallback((productId: string) => {
    setFavorites((prev) => {
      const has = prev.includes(productId);
      return has ? prev.filter((f) => f !== productId) : [...prev, productId];
    });
  }, []);

  const isFav = useCallback((productId: string) => favorites.includes(productId), [favorites]);

  const login = useCallback((u: User) => setUser(u), []);
  const logout = useCallback(() => setUser(null), []);
  const addOrder = useCallback((o: Order) => setOrders((prev) => [o, ...prev]), []);

  const cartDetailed = useMemo(
    () =>
      cart
        .map((i) => ({ product: PRODUCTS.find((p) => p.id === i.productId)!, qty: i.qty }))
        .filter((i) => i.product),
    [cart]
  );
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cartDetailed.reduce((s, i) => s + i.product.price * i.qty, 0),
    [cartDetailed]
  );

  const value: AppState = {
    locale,
    setLocale,
    t: dict[locale],
    dir: locale === "fa" ? "rtl" : "ltr",
    cart,
    cartDetailed,
    cartCount,
    cartSubtotal,
    addToCart,
    setQty,
    removeFromCart,
    clearCart,
    cartOpen,
    setCartOpen,
    favorites,
    toggleFav,
    isFav,
    user,
    login,
    logout,
    orders,
    addOrder,
    toast,
    showToast,
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      {toast && (
        <div className="animate-slide-in fixed bottom-5 left-1/2 z-[90] -translate-x-1/2">
          <div className="flex items-center gap-2 rounded-full bg-[#2e2e2e] px-5 py-3 text-sm font-normal text-white shadow-2xl">
            <CheckCircle2 size={18} className="text-[#2e2e2e]" />
            {toast}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
