/* ==========================================================================
   НОГТЕВАЯ СТУДИЯ «БЬЮТИ ОРАНЖЕРЕЯ» — г. Петушки, Советская площадь, 16
   100% проверенные данные бизнеса (без выдумок и без DIKIDI).
   ========================================================================== */

const ORANZHEREYA_CONFIG = {
  id: "beauty-oranzhereya",
  brand: {
    name: "БЬЮТИ ОРАНЖЕРЕЯ · ПЕТУШКИ",
    shortName: "БЬЮТИ ОРАНЖЕРЕЯ",
    city: "Петушки",
    rating: "4.7",
    workingHours: "Ежедневно с 09:00 · по предварительной записи"
  },
  contacts: {
    phone: "+7 (980) 752-11-29",
    phoneHref: "tel:+79807521129",
    address: "г. Петушки, Советская площадь, 16, 1 этаж",
    mapsUrl: "https://yandex.ru/maps/org/byuti_oranzhereya/82676738409/"
  },
  owner: {
    pin: "1234"
  },
  storageKeys: {
    orders: "beauty_oranzhereya_orders_v1",
    menu: "beauty_oranzhereya_menu_v1",
    bot: "beauty_oranzhereya_bot_v1"
  },
  categories: [
    { id: "all", label: "Все услуги" },
    { id: "manicure", label: "Маникюр" },
    { id: "pedicure", label: "Педикюр" },
    { id: "spa", label: "SPA и дизайн" }
  ],
  directions: [
    {
      num: "01",
      categoryId: "manicure",
      kicker: "НОГТЕВОЙ СЕРВИС",
      title: "Маникюр, укрепление и наращивание",
      desc: "Аккуратный комбинированный, женский и мужской маникюр, однотонное укрепление и бережное наращивание в спокойной атмосфере студии.",
      tags: ["Маникюр", "Укрепление", "Наращивание", "Мужской"],
      priceLabel: "от 2 000 ₽",
      image: "./assets/images/manicure.jpg"
    },
    {
      num: "02",
      categoryId: "pedicure",
      kicker: "ПЕДИКЮР",
      title: "SMART-педикюр и экспресс-покрытие",
      desc: "Комфортные мягкие кресла, деликатная обработка стоп, комбинированный и SMART-педикюр, экспресс-покрытие и мужской педикюр.",
      tags: ["SMART-педикюр", "Экспресс", "Комбинированный", "Мягкие кресла"],
      priceLabel: "от 2 500 ₽",
      image: "./assets/images/tools.jpg"
    },
    {
      num: "03",
      categoryId: "spa",
      kicker: "УХОД И ЭСТЕТИКА",
      title: "SPA-уход, парафинотерапия и арт-дизайн",
      desc: "Восстанавливающий уход для кожи рук, парафинотерапия и авторский дизайн ногтей. Для гостей — свежесваренный кофе и pet-friendly формат.",
      tags: ["SPA-уход", "Парафинотерапия", "Арт-дизайн", "Кофе и pet-friendly"],
      priceLabel: "По запросу",
      image: "./assets/images/care.jpg"
    }
  ],
  services: [
    {
      id: "classic-manicure",
      name: "Женский маникюр с покрытием",
      category: "manicure",
      price: 2000,
      priceFrom: true,
      available: true
    },
    {
      id: "short-strengthen",
      name: "Короткий маникюр с однотонным укреплением",
      category: "manicure",
      price: 2200,
      priceFrom: true,
      available: true
    },
    {
      id: "medium-strengthen",
      name: "Маникюр средней длины с однотонным укреплением",
      category: "manicure",
      price: 2500,
      priceFrom: true,
      available: true
    },
    {
      id: "combo-men-manicure",
      name: "Комбинированный и мужской маникюр",
      category: "manicure",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "nail-extension",
      name: "Наращивание ногтей",
      category: "manicure",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "express-pedicure",
      name: "Экспресс-педикюр с покрытием",
      category: "pedicure",
      price: 2500,
      priceFrom: true,
      available: true
    },
    {
      id: "smart-pedicure",
      name: "Комбинированный и SMART-педикюр",
      category: "pedicure",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "men-pedicure",
      name: "Мужской педикюр",
      category: "pedicure",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "spa-paraffin",
      name: "SPA-уход и парафинотерапия",
      category: "spa",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "art-design",
      name: "Арт-дизайн и оформление ногтей",
      category: "spa",
      price: null,
      priceFrom: false,
      available: true
    }
  ]
};

if (typeof window !== "undefined") {
  window.ORANZHEREYA_CONFIG = ORANZHEREYA_CONFIG;
}
