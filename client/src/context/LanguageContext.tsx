import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  tProduct: (id: number, field: 'name' | 'description', fallback: string) => string;
  tCategory: (category: string) => string;
  tColor: (color: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

const LANG_KEY = 'modena-language';

const translations: Record<Language, Record<string, string>> = {
  en: {
    'logo.tagline': 'Handcrafted for You',
    'nav.shop': 'Shop',
    'nav.collections': 'Collections',
    'nav.cart': 'Cart',
    'hero.title': 'Curated Handbags',
    'hero.subtitle': 'Timeless pieces crafted for the modern woman',
    'btn.addToCart': 'Add to Cart',
    'btn.addedToCart': 'Added to Cart!',
    'btn.continueShopping': 'Continue Shopping',
    'btn.proceedToConfirm': 'Proceed to Confirm',
    'btn.confirmOrder': 'Confirm Order',
    'btn.confirming': 'Confirming...',
    'btn.backToShop': '← Back to Shop',
    'cart.title': 'Your Cart',
    'cart.empty': 'Your cart is empty',
    'cart.emptyDesc': 'Add some beautiful handbags from our collection.',
    'cart.orderSummary': 'Order Summary',
    'cart.total': 'Total',
    'cart.each': 'each',
    'cart.remove': 'Remove',
    'cart.note': "No payment required. We'll contact you to confirm.",
    'order.thankYou': 'Thank You!',
    'order.confirmed': "Your order has been confirmed. We'll contact you soon on your mobile to arrange delivery.",
    'checkout.title': 'Confirm Your Order',
    'checkout.intro': "Enter your details below. We'll contact you to confirm delivery. No payment on website.",
    'checkout.fullName': 'Full Name *',
    'checkout.mobile': 'Mobile Number *',
    'checkout.city': 'City *',
    'checkout.namePlaceholder': 'Your name',
    'checkout.phonePlaceholder': 'Phone number',
    'checkout.cityPlaceholder': 'Your city',
    'product.color': 'Color',
    'product.quantity': 'Quantity',
    'product.notFound': 'Product not found.',
    'collections.title': 'Collections',
    'collections.subtitle': 'Explore our curated handbag collections',
    'collections.all': 'All',
    'collections.noProducts': 'No products in this collection yet.',
    'product.1.name': 'Classic Leather Tote',
    'product.1.description': 'Elegant leather tote with gold hardware. Perfect for work or travel. Crafted from premium leather with a spacious interior.',
    'product.2.name': 'Crossbody Saddle Bag',
    'product.2.description': 'Chic small crossbody in soft suede. Adjustable strap for day or evening wear.',
    'product.3.name': 'Structured Top Handle',
    'product.3.description': 'Sophisticated structured bag with top handle. Timeless design for the modern woman.',
    'product.5.name': 'Woven Straw Tote',
    'product.5.description': 'Summer-ready woven straw tote with leather trim. Lightweight and perfect for warm days.',
    'product.6.name': 'Quilted Flap Bag',
    'product.6.description': 'Timeless quilted design. A classic that never goes out of style.',
    'product.8.name': 'Satchel with Shoulder Strap',
    'product.8.description': 'Professional satchel with detachable shoulder strap. Ideal for work or weekend.',
    'category.tote': 'Tote',
    'category.crossbody': 'Crossbody',
    'category.topHandle': 'Top Handle',
    'category.clutch': 'Clutch',
    'category.flap': 'Flap',
    'category.bucket': 'Bucket',
    'category.satchel': 'Satchel',
    'color.tan': 'Tan',
    'color.black': 'Black',
    'color.burgundy': 'Burgundy',
    'color.cream': 'Cream',
    'color.blush': 'Blush',
    'color.camel': 'Camel',
    'color.navy': 'Navy',
    'color.white': 'White',
    'color.natural': 'Natural',
    'color.blackTrim': 'Black trim',
    'color.olive': 'Olive',
    'color.gold': 'Gold',
    'color.silver': 'Silver',
    'color.default': 'Default',
  },
  ar: {
    'logo.tagline': 'مُصنّع يدوياً من أجلك',
    'nav.shop': 'المتجر',
    'nav.collections': 'المجموعات',
    'nav.cart': 'السلة',
    'hero.title': 'حقائب يد مختارة',
    'hero.subtitle': 'قطع خالدة صُنعت للمرأة العصرية',
    'btn.addToCart': 'أضف إلى السلة',
    'btn.addedToCart': 'تمت الإضافة!',
    'btn.continueShopping': 'متابعة التسوق',
    'btn.proceedToConfirm': 'متابعة للتأكيد',
    'btn.confirmOrder': 'تأكيد الطلب',
    'btn.confirming': 'جاري التأكيد...',
    'btn.backToShop': 'العودة للمتجر',
    'cart.title': 'سلتك',
    'cart.empty': 'سلتك فارغة',
    'cart.emptyDesc': 'أضف حقائب يد جميلة من مجموعتنا.',
    'cart.orderSummary': 'ملخص الطلب',
    'cart.total': 'المجموع',
    'cart.each': 'لكل قطعة',
    'cart.remove': 'إزالة',
    'cart.note': 'لا دفع مطلوب. سنتواصل معك للتأكيد.',
    'order.thankYou': 'شكراً لك!',
    'order.confirmed': 'تم تأكيد طلبك. سنتواصل معك قريباً على جوالك لترتيب التوصيل.',
    'checkout.title': 'تأكيد طلبك',
    'checkout.intro': 'أدخل بياناتك أدناه. سنتواصل معك لتأكيد التوصيل. لا دفع على الموقع.',
    'checkout.fullName': 'الاسم الكامل *',
    'checkout.mobile': 'رقم الجوال *',
    'checkout.city': 'المدينة *',
    'checkout.namePlaceholder': 'اسمك',
    'checkout.phonePlaceholder': 'رقم الهاتف',
    'checkout.cityPlaceholder': 'مدينتك',
    'product.color': 'اللون',
    'product.quantity': 'الكمية',
    'product.notFound': 'المنتج غير موجود.',
    'collections.title': 'المجموعات',
    'collections.subtitle': 'تصفح مجموعات حقائبنا المختارة',
    'collections.all': 'الكل',
    'collections.noProducts': 'لا توجد منتجات في هذه المجموعة بعد.',
    'product.1.name': 'حقيبة جلدية كلاسيكية',
    'product.1.description': 'حقيبة أنيقة من الجلد مع إكسسوارات ذهبية. مثالية للعمل أو السفر. مصنوعة من جلد فاخر مع داخل واسع.',
    'product.2.name': 'حقيبة سرج كروس بادي',
    'product.2.description': 'حقيبة صغيرة أنيقة من الزاج المخملي الناعم. حزام قابل للتعديل للنهار أو المساء.',
    'product.3.name': 'حقيبة مقبض علوي منظمة',
    'product.3.description': 'حقيبة منظمة أنيقة مع مقبض علوي. تصميم خالد للمرأة العصرية.',
    'product.5.name': 'حقيبة قش منسوجة',
    'product.5.description': 'حقيبة قش منسوجة جاهزة للصيف مع إطار جلد. خفيفة الوزن ومثالية للأيام الدافئة.',
    'product.6.name': 'حقيبة منقوشة',
    'product.6.description': 'تصميم منقوش خالد. كلاسيكية لا تخرج عن الموضة أبداً.',
    'product.8.name': 'حقيبة جلدية بحزام كتف',
    'product.8.description': 'حقيبة احترافية بحزام كتف قابل للإزالة. مثالية للعمل أو عطلة نهاية الأسبوع.',
    'category.tote': 'حقيبة يد',
    'category.crossbody': 'كروس بادي',
    'category.topHandle': 'مقبض علوي',
    'category.clutch': 'كلاتش',
    'category.flap': 'منقوشة',
    'category.bucket': 'دلو',
    'category.satchel': 'حقيبة جلدية',
    'color.tan': 'بيج',
    'color.black': 'أسود',
    'color.burgundy': 'عنابي',
    'color.cream': 'كريمي',
    'color.blush': 'وردي فاتح',
    'color.camel': 'جمل',
    'color.navy': 'كحلي',
    'color.white': 'أبيض',
    'color.natural': 'طبيعي',
    'color.blackTrim': 'إطار أسود',
    'color.olive': 'زيتوني',
    'color.gold': 'ذهبي',
    'color.silver': 'فضي',
    'color.default': 'افتراضي',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch {}
    return 'en';
  });

  useEffect(() => {
    localStorage.setItem(LANG_KEY, language);
    document.documentElement.lang = language === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const setLanguage = (lang: Language) => setLanguageState(lang);

  const t = (key: string) => translations[language][key] ?? key;

  const tProduct = (id: number, field: 'name' | 'description', fallback: string) => {
    const key = `product.${id}.${field}`;
    const value = translations[language][key];
    return value ?? fallback;
  };

  const categoryKeys: Record<string, string> = {
    Tote: 'category.tote',
    Crossbody: 'category.crossbody',
    'Top Handle': 'category.topHandle',
    Clutch: 'category.clutch',
    Flap: 'category.flap',
    Bucket: 'category.bucket',
    Satchel: 'category.satchel',
  };
  const tCategory = (category: string) => {
    const key = categoryKeys[category];
    return key ? (translations[language][key] ?? category) : category;
  };

  const colorKeys: Record<string, string> = {
    Tan: 'color.tan',
    Black: 'color.black',
    Burgundy: 'color.burgundy',
    Cream: 'color.cream',
    Blush: 'color.blush',
    Camel: 'color.camel',
    Navy: 'color.navy',
    White: 'color.white',
    Natural: 'color.natural',
    'Black trim': 'color.blackTrim',
    Olive: 'color.olive',
    Gold: 'color.gold',
    Silver: 'color.silver',
    Default: 'color.default',
  };
  const tColor = (color: string) => {
    const key = colorKeys[color];
    return key ? (translations[language][key] ?? color) : color;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, tProduct, tCategory, tColor }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
