import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'uz' | 'ru';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Header
    'nav.home': 'Home',
    'nav.destinations': 'Destinations',
    'nav.tours': 'Tours',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'Discover Your Next Adventure',
    'hero.subtitle': 'Explore the world with us and create unforgettable memories',
    'hero.bookNow': 'Book Now',
    'hero.exploreTours': 'Explore Tours',
    
    // Destinations
    'destinations.title': 'Popular Destinations',
    'destinations.subtitle': 'Discover amazing places around the world',
    'destinations.viewDetails': 'View Details',
    'destinations.from': 'From',
    
    'dest.mountains.name': 'Swiss Alps',
    'dest.mountains.desc': 'Experience breathtaking mountain views and adventure',
    'dest.beach.name': 'Maldives Paradise',
    'dest.beach.desc': 'Crystal clear waters and pristine beaches await',
    'dest.desert.name': 'Sahara Desert',
    'dest.desert.desc': 'Explore the magical dunes under starlit skies',
    'dest.historical.name': 'Ancient Rome',
    'dest.historical.desc': 'Walk through history in the eternal city',
    'dest.city.name': 'Dubai Skyline',
    'dest.city.desc': 'Modern luxury meets traditional Arabian culture',
    'dest.forest.name': 'Amazon Rainforest',
    'dest.forest.desc': 'Discover the lungs of the Earth and exotic wildlife',
    
    // Why Choose Us
    'whyus.title': 'Why Choose Us',
    'whyus.subtitle': 'We provide the best travel experience',
    'whyus.price.title': 'Best Price Guarantee',
    'whyus.price.desc': 'We offer competitive prices and great value for money',
    'whyus.guides.title': 'Professional Guides',
    'whyus.guides.desc': 'Expert local guides to enhance your experience',
    'whyus.support.title': '24/7 Support',
    'whyus.support.desc': 'We are always here to help you anytime',
    'whyus.booking.title': 'Secure Booking',
    'whyus.booking.desc': 'Safe and encrypted payment process',
    
    // Tour Packages
    'tours.title': 'Tour Packages',
    'tours.subtitle': 'Choose your perfect adventure',
    'tours.days': 'days',
    'tours.featured': 'Featured',
    'tours.bookNow': 'Book Now',
    
    'tour.alpine.name': 'Alpine Adventure',
    'tour.alpine.desc': 'Hiking, skiing, and mountain exploration',
    'tour.tropical.name': 'Tropical Paradise',
    'tour.tropical.desc': 'Beach relaxation and water sports',
    'tour.desert.name': 'Desert Safari',
    'tour.desert.desc': 'Camel rides and desert camping',
    'tour.cultural.name': 'Cultural Heritage',
    'tour.cultural.desc': 'Museums, monuments, and local cuisine',
    
    // Reviews
    'reviews.title': 'What Our Clients Say',
    'reviews.subtitle': 'Real experiences from real travelers',
    
    'review1.name': 'Sarah Johnson',
    'review1.country': 'United States',
    'review1.text': 'Amazing experience! The tour was perfectly organized and our guide was incredibly knowledgeable. Would definitely book again!',
    
    'review2.name': 'Michael Chen',
    'review2.country': 'Singapore',
    'review2.text': 'Best vacation ever! Everything was seamless from booking to the actual trip. The destinations were breathtaking.',
    
    'review3.name': 'Elena Petrova',
    'review3.country': 'Russia',
    'review3.text': 'Professional service and attention to detail. They made our dream vacation come true. Highly recommended!',
    
    // About
    'about.title': 'About Our Company',
    'about.subtitle': 'Your trusted travel partner',
    'about.text': 'With over a decade of experience in the travel industry, we have helped thousands of travelers discover the world. Our mission is to create unforgettable experiences that inspire and enrich lives. We pride ourselves on exceptional service, expert local knowledge, and commitment to sustainable tourism.',
    'about.years': 'Years Experience',
    'about.clients': 'Happy Clients',
    'about.destinations': 'Destinations',
    'about.tours': 'Tour Packages',
    
    // Contact
    'contact.title': 'Book Your Adventure',
    'contact.subtitle': 'Get in touch with us',
    'contact.name': 'Full Name',
    'contact.phone': 'Phone Number',
    'contact.email': 'Email Address',
    'contact.destination': 'Preferred Destination',
    'contact.message': 'Your Message',
    'contact.submit': 'Send Inquiry',
    'contact.selectDestination': 'Select a destination',
    
    // Footer
    'footer.about': 'About Us',
    'footer.description': 'Your trusted partner for unforgettable travel experiences around the world.',
    'footer.quickLinks': 'Quick Links',
    'footer.contact': 'Contact Info',
    'footer.phone': 'Phone',
    'footer.email': 'Email',
    'footer.address': 'Address',
    'footer.rights': 'All rights reserved.',
  },
  uz: {
    // Header
    'nav.home': 'Bosh sahifa',
    'nav.destinations': 'Yo\'nalishlar',
    'nav.tours': 'Turlar',
    'nav.about': 'Biz haqimizda',
    'nav.contact': 'Aloqa',
    
    // Hero
    'hero.title': 'Keyingi Sarguzashtingizni Kashf Eting',
    'hero.subtitle': 'Biz bilan dunyoni kashf eting va unutilmas xotiralar yarating',
    'hero.bookNow': 'Buyurtma Berish',
    'hero.exploreTours': 'Turlarni Ko\'rish',
    
    // Destinations
    'destinations.title': 'Mashhur Yo\'nalishlar',
    'destinations.subtitle': 'Dunyo bo\'ylab ajoyib joylarni kashf eting',
    'destinations.viewDetails': 'Batafsil',
    'destinations.from': 'Dan',
    
    'dest.mountains.name': 'Shveytsariya Alplari',
    'dest.mountains.desc': 'Hayratlanarli tog\' manzaralari va sarguzashtlar',
    'dest.beach.name': 'Maldiv Jannatı',
    'dest.beach.desc': 'Tiniq suvlar va toza plyajlar sizni kutmoqda',
    'dest.desert.name': 'Sahro cho\'llari',
    'dest.desert.desc': 'Yulduzli osmon ostida sehrli qumlarni kashf eting',
    'dest.historical.name': 'Qadimiy Rim',
    'dest.historical.desc': 'Abadiy shahar tarixini his eting',
    'dest.city.name': 'Dubay Panoramasi',
    'dest.city.desc': 'Zamonaviy hashamat an\'anaviy madaniyat bilan',
    'dest.forest.name': 'Amazon O\'rmoni',
    'dest.forest.desc': 'Yer sayyorasining o\'pkasini kashf eting',
    
    // Why Choose Us
    'whyus.title': 'Nima Uchun Bizni Tanlaysiz',
    'whyus.subtitle': 'Biz eng yaxshi sayohat tajribasini taqdim etamiz',
    'whyus.price.title': 'Eng Yaxshi Narx Kafolati',
    'whyus.price.desc': 'Raqobatbardosh narxlar va ajoyib qiymat',
    'whyus.guides.title': 'Professional Gidlar',
    'whyus.guides.desc': 'Tajribali mahalliy gidlar sizga yordam beradi',
    'whyus.support.title': '24/7 Qo\'llab-quvvatlash',
    'whyus.support.desc': 'Biz har doim sizga yordam berishga tayyormiz',
    'whyus.booking.title': 'Xavfsiz Bronlash',
    'whyus.booking.desc': 'Xavfsiz va shifrlangan to\'lov jarayoni',
    
    // Tour Packages
    'tours.title': 'Tur Paketlari',
    'tours.subtitle': 'O\'zingizga mos sarguzashtni tanlang',
    'tours.days': 'kun',
    'tours.featured': 'Tavsiya etilgan',
    'tours.bookNow': 'Buyurtma Berish',
    
    'tour.alpine.name': 'Alp Sarguzashti',
    'tour.alpine.desc': 'Piyoda sayohat, chang\'i va tog\' sayohati',
    'tour.tropical.name': 'Tropik Jannat',
    'tour.tropical.desc': 'Plyajda dam olish va suv sportlari',
    'tour.desert.name': 'Sahro Safari',
    'tour.desert.desc': 'Tuya minish va sahroda lager',
    'tour.cultural.name': 'Madaniy Meros',
    'tour.cultural.desc': 'Muzeylar, yodgorliklar va milliy taomlar',
    
    // Reviews
    'reviews.title': 'Mijozlarimiz Fikri',
    'reviews.subtitle': 'Haqiqiy sayohatchilardan haqiqiy tajribalar',
    
    'review1.name': 'Sarah Johnson',
    'review1.country': 'AQSh',
    'review1.text': 'Ajoyib tajriba! Tur mukammal tashkil etilgan va gidimiz juda bilimdon edi. Albatta yana buyurtma beraman!',
    
    'review2.name': 'Michael Chen',
    'review2.country': 'Singapur',
    'review2.text': 'Eng yaxshi ta\'til! Bronlashdan to haqiqiy sayohatgacha hammasi mukammal edi. Joylar hayratlanarli edi.',
    
    'review3.name': 'Elena Petrova',
    'review3.country': 'Rossiya',
    'review3.text': 'Professional xizmat va tafsilotlarga e\'tibor. Ular bizning orzuimizni amalga oshirdilar. Tavsiya qilamiz!',
    
    // About
    'about.title': 'Kompaniyamiz Haqida',
    'about.subtitle': 'Ishonchli sayohat hamkoringiz',
    'about.text': 'Sayohat sohasida o\'n yildan ortiq tajriba bilan, biz minglab sayohatchilarga dunyoni kashf qilishda yordam berdik. Bizning maqsadimiz hayotni boyitadigan unutilmas tajribalar yaratishdir. Biz ajoyib xizmat, mahalliy bilim va barqaror turizmga sodiqligimiz bilan faxrlanamiz.',
    'about.years': 'Yillik Tajriba',
    'about.clients': 'Baxtli Mijozlar',
    'about.destinations': 'Yo\'nalishlar',
    'about.tours': 'Tur Paketlari',
    
    // Contact
    'contact.title': 'Sayohatingizni Buyurtma Qiling',
    'contact.subtitle': 'Biz bilan bog\'laning',
    'contact.name': 'To\'liq Ism',
    'contact.phone': 'Telefon Raqami',
    'contact.email': 'Email Manzil',
    'contact.destination': 'Afzal Yo\'nalish',
    'contact.message': 'Xabaringiz',
    'contact.submit': 'Yuborish',
    'contact.selectDestination': 'Yo\'nalishni tanlang',
    
    // Footer
    'footer.about': 'Biz Haqimizda',
    'footer.description': 'Dunyo bo\'ylab unutilmas sayohat tajribalari uchun ishonchli hamkoringiz.',
    'footer.quickLinks': 'Tezkor Havolalar',
    'footer.contact': 'Aloqa Ma\'lumotlari',
    'footer.phone': 'Telefon',
    'footer.email': 'Email',
    'footer.address': 'Manzil',
    'footer.rights': 'Barcha huquqlar himoyalangan.',
  },
  ru: {
    // Header
    'nav.home': 'Главная',
    'nav.destinations': 'Направления',
    'nav.tours': 'Туры',
    'nav.about': 'О нас',
    'nav.contact': 'Контакты',
    
    // Hero
    'hero.title': 'Откройте Ваше Следующее Приключение',
    'hero.subtitle': 'Исследуйте мир с нами и создавайте незабываемые воспоминания',
    'hero.bookNow': 'Забронировать',
    'hero.exploreTours': 'Смотреть Туры',
    
    // Destinations
    'destinations.title': 'Популярные Направления',
    'destinations.subtitle': 'Откройте для себя удивительные места по всему миру',
    'destinations.viewDetails': 'Подробнее',
    'destinations.from': 'От',
    
    'dest.mountains.name': 'Швейцарские Альпы',
    'dest.mountains.desc': 'Захватывающие горные виды и приключения',
    'dest.beach.name': 'Мальдивский Рай',
    'dest.beach.desc': 'Кристально чистые воды и девственные пляжи',
    'dest.desert.name': 'Пустыня Сахара',
    'dest.desert.desc': 'Исследуйте волшебные дюны под звездным небом',
    'dest.historical.name': 'Древний Рим',
    'dest.historical.desc': 'Прогулка по истории вечного города',
    'dest.city.name': 'Дубайский Горизонт',
    'dest.city.desc': 'Современная роскошь встречает арабскую культуру',
    'dest.forest.name': 'Амазонские Леса',
    'dest.forest.desc': 'Откройте легкие Земли и экзотическую природу',
    
    // Why Choose Us
    'whyus.title': 'Почему Выбирают Нас',
    'whyus.subtitle': 'Мы предоставляем лучший туристический опыт',
    'whyus.price.title': 'Гарантия Лучшей Цены',
    'whyus.price.desc': 'Конкурентные цены и отличное соотношение цены и качества',
    'whyus.guides.title': 'Профессиональные Гиды',
    'whyus.guides.desc': 'Опытные местные гиды для лучшего опыта',
    'whyus.support.title': 'Поддержка 24/7',
    'whyus.support.desc': 'Мы всегда готовы помочь вам',
    'whyus.booking.title': 'Безопасное Бронирование',
    'whyus.booking.desc': 'Защищенный и зашифрованный процесс оплаты',
    
    // Tour Packages
    'tours.title': 'Турпакеты',
    'tours.subtitle': 'Выберите свое идеальное приключение',
    'tours.days': 'дней',
    'tours.featured': 'Рекомендуем',
    'tours.bookNow': 'Забронировать',
    
    'tour.alpine.name': 'Альпийское Приключение',
    'tour.alpine.desc': 'Пеший туризм, лыжи и горные исследования',
    'tour.tropical.name': 'Тропический Рай',
    'tour.tropical.desc': 'Отдых на пляже и водные виды спорта',
    'tour.desert.name': 'Сафари по Пустыне',
    'tour.desert.desc': 'Прогулки на верблюдах и кемпинг в пустыне',
    'tour.cultural.name': 'Культурное Наследие',
    'tour.cultural.desc': 'Музеи, памятники и местная кухня',
    
    // Reviews
    'reviews.title': 'Что Говорят Наши Клиенты',
    'reviews.subtitle': 'Реальные отзывы от настоящих путешественников',
    
    'review1.name': 'Сара Джонсон',
    'review1.country': 'США',
    'review1.text': 'Потрясающий опыт! Тур был идеально организован, а наш гид был невероятно знающим. Обязательно забронирую снова!',
    
    'review2.name': 'Майкл Чен',
    'review2.country': 'Сингапур',
    'review2.text': 'Лучший отпуск! Все было идеально от бронирования до самой поездки. Места были захватывающими.',
    
    'review3.name': 'Елена Петрова',
    'review3.country': 'Россия',
    'review3.text': 'Профессиональный сервис и внимание к деталям. Они воплотили наш отпуск мечты. Очень рекомендую!',
    
    // About
    'about.title': 'О Нашей Компании',
    'about.subtitle': 'Ваш надежный партнер в путешествиях',
    'about.text': 'С более чем десятилетним опытом в туристической индустрии, мы помогли тысячам путешественников открыть для себя мир. Наша миссия - создавать незабываемые впечатления, которые вдохновляют и обогащают жизнь. Мы гордимся исключительным сервисом, экспертными знаниями и приверженностью устойчивому туризму.',
    'about.years': 'Лет Опыта',
    'about.clients': 'Довольных Клиентов',
    'about.destinations': 'Направлений',
    'about.tours': 'Турпакетов',
    
    // Contact
    'contact.title': 'Забронируйте Ваше Приключение',
    'contact.subtitle': 'Свяжитесь с нами',
    'contact.name': 'Полное Имя',
    'contact.phone': 'Номер Телефона',
    'contact.email': 'Email Адрес',
    'contact.destination': 'Предпочитаемое Направление',
    'contact.message': 'Ваше Сообщение',
    'contact.submit': 'Отправить Запрос',
    'contact.selectDestination': 'Выберите направление',
    
    // Footer
    'footer.about': 'О Нас',
    'footer.description': 'Ваш надежный партнер для незабываемых путешествий по всему миру.',
    'footer.quickLinks': 'Быстрые Ссылки',
    'footer.contact': 'Контактная Информация',
    'footer.phone': 'Телефон',
    'footer.email': 'Email',
    'footer.address': 'Адрес',
    'footer.rights': 'Все права защищены.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
