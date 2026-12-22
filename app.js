/**
 * EV Savings: Charging Log — Interactive Web Calculator & Affiliate Gear Hub
 * Multi-Language Edition: English (en) | Українська (uk) | Deutsch (de)
 * Pure Vanilla JS (Zero Dependencies, 100% Client-Side, <0.3s Load)
 * App Store ID: 6811996427 | Amazon Associates Tag: evsavings-20
 */

const AMAZON_TAG = 'evsavings-20';
const APP_STORE_URL = 'https://apps.apple.com/us/app/ev-savings-charging-log/id6811996427';
const SITE_URL = 'https://ishchenko-yurii.github.io';

/**
 * Configurable Affiliate Hardware Catalog (#gear).
 * Update ASINs or links here to propagate across all 3 languages (EN / UK / DE).
 */
const GEAR_CATALOG = [
  {
    id: 'l2',
    icon: '🔌',
    badgeStyle: 'emerald',
    primaryUrl: `https://www.amazon.com/dp/B0BXP2JB64?tag=${AMAZON_TAG}`,
    secondaryUrl: `https://www.amazon.com/s?k=Lectron+NEMA+14-50+Level+2+EV+Charger+J1772&tag=${AMAZON_TAG}`,
    isAffiliate: true,
    i18n: {
      en: {
        badge: 'Best ROI for Night Tariffs',
        title: 'Level 2 Home EV Chargers (NEMA 14-50, 32A / 40A)',
        model: 'Lectron NEMA 14-50 Level 2 EV Charger (240V, 32A / 40A, J1772)',
        why: '6–8x faster than a standard 120V wall outlet. Fits 100% of your charging into cheap off-peak night windows (11 PM – 7 AM) with high ~91–92% wall-to-battery efficiency.',
        primaryCtaText: 'Check Price on Amazon (Lectron L2) ↗',
        secondaryCtaText: 'Browse All 32A/40A NEMA 14-50 Chargers ↗',
      },
      uk: {
        badge: 'Найкраща окупність для нічного тарифу',
        title: 'Домашні зарядні станції Level 2 (32A / 40A, 7.4–9.6 кВт)',
        model: 'Lectron Level 2 EV Charger (240V, 32A / 40A, J1772 / Type 1)',
        why: 'У 6–8 разів швидше за звичайну розетку. Дозволяє на 100% заряджати авто в межах дешевого нічного вікна (23:00–07:00 за тарифом 2.16 ₴/кВт·год) із високим ККД ~91–92%.',
        primaryCtaText: 'Перевірити ціну на Amazon (Lectron L2) ↗',
        secondaryCtaText: 'Переглянути всі зарядні станції 32A/40A ↗',
      },
      de: {
        badge: 'Bester ROI für Nachttarife',
        title: 'Level 2 Heim-Ladegeräte & Mobile Wallboxen (32A / 40A)',
        model: 'Lectron Level 2 EV Charger (240V, 32A / 40A)',
        why: '6–8x schneller als eine Haushaltssteckdose. Lädt Ihr E-Auto zu 100 % im günstigen Nachtstrom-Zeitfenster (23:00–07:00 Uhr) mit ~91–92 % Ladewirkungsgrad.',
        primaryCtaText: 'Preis auf Amazon prüfen (Lectron L2) ↗',
        secondaryCtaText: 'Alle 32A/40A Heim-Ladegeräte ansehen ↗',
      },
    },
  },
  {
    id: 'obd2',
    icon: '🔋',
    badgeStyle: 'cyan',
    primaryUrl: `https://www.amazon.com/dp/B08NFLL3NT?tag=${AMAZON_TAG}`,
    secondaryUrl: `https://www.amazon.com/dp/B073XKQQQW?tag=${AMAZON_TAG}`,
    isAffiliate: true,
    i18n: {
      en: {
        badge: 'Required for SOH Battery Log',
        title: 'Bluetooth 4.0/5.0 (BLE) OBD2 Scanners for Battery SOH',
        model: 'OBDLink CX (Bluetooth 5.1 BLE) & Veepeak OBDCheck BLE+',
        why: 'Reliable iOS & Android BLE scanners with low-power sleep mode that never drain your 12V battery. Read real State of Health (SOH %), degradation, and cell temperatures for your EV Savings logbook.',
        primaryCtaText: 'View OBDLink CX (BLE 5.1) on Amazon ↗',
        secondaryCtaText: 'View Veepeak OBDCheck BLE+ on Amazon ↗',
      },
      uk: {
        badge: 'Необхідний для журналу SOH батареї',
        title: 'Bluetooth 4.0/5.0 (BLE) OBD2-сканери для перевірки SOH %',
        model: 'OBDLink CX (Bluetooth 5.1 BLE) та Veepeak OBDCheck BLE+',
        why: 'Надійні сканери з підтримкою iOS та Android BLE, які не розряджають 12V акумулятор і дозволяють зчитувати реальний SOH %, деградацію та температуру комірок для PDF-сертифіката в EV Savings.',
        primaryCtaText: 'Відкрити OBDLink CX (BLE 5.1) на Amazon ↗',
        secondaryCtaText: 'Відкрити Veepeak OBDCheck BLE+ на Amazon ↗',
      },
      de: {
        badge: 'Empfohlen für SOH-Batterie-Logbuch',
        title: 'Bluetooth 4.0/5.0 (BLE) OBD2-Scanner für Batterie-SOH',
        model: 'OBDLink CX (Bluetooth 5.1 BLE) & Veepeak OBDCheck BLE+',
        why: 'Zuverlässige iOS- & Android-BLE-Scanner mit Ruhemodus zum Schutz der 12V-Batterie. Lesen Sie den echten State of Health (SOH %), Zelldegradation und Akkutemperatur für Ihr EV Savings PDF-Zertifikat aus.',
        primaryCtaText: 'OBDLink CX (BLE 5.1) auf Amazon ansehen ↗',
        secondaryCtaText: 'Veepeak OBDCheck BLE+ auf Amazon ansehen ↗',
      },
    },
  },
  {
    id: 'nacs',
    icon: '⚡',
    badgeStyle: 'emerald',
    primaryUrl: `https://www.amazon.com/dp/B0FFSKH7BM?tag=${AMAZON_TAG}`,
    secondaryUrl: `https://www.amazon.com/s?k=Lectron+Vortex+Plug+NACS+to+CCS+Adapter&tag=${AMAZON_TAG}`,
    isAffiliate: true,
    i18n: {
      en: {
        badge: 'Road Trip Essential',
        title: 'NACS to CCS1 Fast Charging Adapters (Up to 500A / 1000V)',
        model: 'Lectron Vortex Plug — Tesla Supercharger (NACS) to CCS Adapter',
        why: 'Unlocks 15,000+ high-speed Tesla Supercharger V3/V4 stalls for Ford, Rivian, GM, Hyundai, Kia, Genesis, and Polestar EVs with UL-tested safety interlocks.',
        primaryCtaText: 'Check Lectron Vortex NACS Adapter ↗',
        secondaryCtaText: 'Compare UL-Certified NACS Adapters ↗',
      },
      uk: {
        badge: 'Маст-хев для далеких поїздок',
        title: 'Швидкісні адаптери NACS to CCS1 (до 500A / 1000V)',
        model: 'Lectron Vortex Plug — Tesla Supercharger (NACS) to CCS Adapter',
        why: 'Відкриває доступ до швидкісних станцій Tesla Supercharger V3/V4 для власників електромобілів із портом CCS1 (Ford, Rivian, GM, Hyundai, Kia, Genesis, Polestar).',
        primaryCtaText: 'Переглянути адаптер Lectron Vortex NACS ↗',
        secondaryCtaText: 'Порівняти сертифіковані NACS-адаптери ↗',
      },
      de: {
        badge: 'Unverzichtbar für Langstrecken',
        title: 'NACS-auf-CCS1 Schnelllade-Adapter (bis 500A / 1000V)',
        model: 'Lectron Vortex Plug — Tesla Supercharger (NACS) zu CCS Adapter',
        why: 'Schaltet über 15.000 schnelle Tesla V3/V4 Supercharger für kompatible Ford-, Rivian-, GM-, Hyundai-, Kia-, Genesis- und Polestar-Fahrzeuge frei (UL-geprüfte Sicherheitsverriegelung).',
        primaryCtaText: 'Lectron Vortex NACS Adapter ansehen ↗',
        secondaryCtaText: 'UL-zertifizierte NACS-Adapter vergleichen ↗',
      },
    },
  },
  {
    id: 'anker',
    icon: '🔥',
    badgeStyle: 'emerald',
    primaryUrl: `https://www.amazon.com/dp/B0CZ7BL16W?tag=${AMAZON_TAG}`,
    secondaryUrl: `https://www.amazon.com/s?k=Anker+167.5W+Car+Charger+A2737+USB-C&tag=${AMAZON_TAG}`,
    isAffiliate: true,
    i18n: {
      en: {
        badge: 'Thermal-Safe 12V Laptop Power',
        title: 'Anker 167.5W Max 3-Port USB-C Car Charger (A2737)',
        model: 'Anker Nano / 167.5W Car Charger (100W PD + 45W + 22.5W, ActiveShield 2.0)',
        why: 'Cheap plastic 12V adapters melt drawing 10A+ for a laptop. Delivers 100W USB-C PD for MacBook Pro & laptops with metal heat dissipation and ActiveShield 2.0 thermal throttling.',
        primaryCtaText: 'Check Anker 167.5W on Amazon ↗',
        secondaryCtaText: 'Browse 100W+ Thermal-Safe Car Chargers ↗',
      },
      uk: {
        badge: 'Безпечна зарядка ноутбука від 12V',
        title: 'Автозарядка Anker 167.5W Max 3-Port USB-C (A2737)',
        model: 'Anker 167.5W Car Charger (100W PD + 45W + 22.5W, ActiveShield 2.0)',
        why: 'Дешеві пластикові адаптери плавляться при струмі 10A+ від ноутбука. Видає 100W PD для MacBook Pro із металевим тепловідводом та контролем температури ActiveShield 2.0.',
        primaryCtaText: 'Переглянути Anker 167.5W на Amazon ↗',
        secondaryCtaText: 'Усі 100W+ автозарядки з термозахистом ↗',
      },
      de: {
        badge: 'Hitzeschutz für 12V-Laptop-Laden',
        title: 'Anker 167,5W Max 3-Port USB-C Kfz-Ladegerät (A2737)',
        model: 'Anker 167,5W Car Charger (100W PD + 45W + 22,5W, ActiveShield 2.0)',
        why: 'Billige 12V-Adapter schmelzen bei 10A+ Dauerlast. Bietet 100W USB-C PD für MacBook Pro & Laptops mit Metall-Kühlkörper und aktiver ActiveShield 2.0 Temperaturkontrolle.',
        primaryCtaText: 'Anker 167,5W auf Amazon ansehen ↗',
        secondaryCtaText: 'Alle 100W+ Kfz-Ladegeräte ansehen ↗',
      },
    },
  },
  {
    id: 'noco',
    icon: '🪫',
    badgeStyle: 'cyan',
    primaryUrl: `https://www.amazon.com/dp/B015TKUPIC?tag=${AMAZON_TAG}`,
    secondaryUrl: `https://www.amazon.com/s?k=NOCO+Boost+Plus+GB40+1000A+Jump+Starter&tag=${AMAZON_TAG}`,
    isAffiliate: true,
    i18n: {
      en: {
        badge: 'Winter 12V EV & Gas Rescue',
        title: 'NOCO Boost Plus GB40 1000A UltraSafe Jump Starter',
        model: 'NOCO GB40 12V Lithium Jump Pack (Spark-Proof, up to 6.0L Gas)',
        why: 'Even with 80% in your main EV pack, a dead 12V accessory battery locks doors and contactors in frost. Keep this compact spark-proof booster in the glovebox or frunk.',
        primaryCtaText: 'View NOCO Boost GB40 on Amazon ↗',
        secondaryCtaText: 'Browse Compact 12V Lithium Boosters ↗',
      },
      uk: {
        badge: 'Порятунок 12V АКБ узимку',
        title: 'Пусковий бустер NOCO Boost Plus GB40 1000A UltraSafe',
        model: 'NOCO GB40 12V Lithium Jump Starter (захист від іскри, до 6.0L)',
        why: 'Навіть при 80% заряду основної батареї EV просідання малого 12V акумулятора в мороз повністю блокує авто. Компактний бустер із захистом від іскри рятує за 60 секунд.',
        primaryCtaText: 'Відкрити NOCO Boost GB40 на Amazon ↗',
        secondaryCtaText: 'Переглянути 12V літієві бустери ↗',
      },
      de: {
        badge: 'Winter-Rettung bei 12V-Ausfall',
        title: 'NOCO Boost Plus GB40 1000A UltraSafe Starthilfe',
        model: 'NOCO GB40 12V Lithium Jump Starter (Funkenschutz, bis 6,0L)',
        why: 'Selbst bei 80 % Hochvoltakku legt eine leere 12V-Batterie im Frost das gesamte E-Auto lahm. Diese kompakte, funkengeschützte Starthilfe gehört ins Handschuhfach.',
        primaryCtaText: 'NOCO Boost GB40 auf Amazon ansehen ↗',
        secondaryCtaText: 'Kompakte 12V-Starthilfen vergleichen ↗',
      },
    },
  },
  {
    id: 'viofo',
    icon: '📹',
    badgeStyle: 'emerald',
    primaryUrl: `https://www.amazon.com/dp/B0CKYFSKNN?tag=${AMAZON_TAG}`,
    secondaryUrl: `https://www.amazon.com/dp/B0CHDXPGP1?tag=${AMAZON_TAG}`,
    isAffiliate: true,
    i18n: {
      en: {
        badge: 'Night Plate Clarity (STARVIS 2)',
        title: 'VIOFO A229 Pro 2CH 4K + 2K HDR Dual Dash Cam',
        model: 'VIOFO A229 Pro (Sony STARVIS 2 IMX678 + IMX675, CPL & Voice Control)',
        why: 'Most dashcams blur plates in oncoming headlights. Dual Sony STARVIS 2 HDR sensors, included CPL filter, and "Lock The Video" voice command capture crisp night evidence.',
        primaryCtaText: 'View VIOFO A229 Pro 2CH on Amazon ↗',
        secondaryCtaText: 'Add VIOFO HK4 Parking Hardwire Kit ↗',
      },
      uk: {
        badge: 'Чіткі номери вночі (STARVIS 2)',
        title: 'Відеореєстратор VIOFO A229 Pro 2CH 4K + 2K HDR',
        model: 'VIOFO A229 Pro (Sony STARVIS 2 IMX678 + IMX675, CPL-фільтр, 5GHz Wi-Fi)',
        why: 'Звичайні камери сліпнуть від зустрічних фар. Подвійні сенсори Sony STARVIS 2 з HDR, штатний CPL-фільтр і голосова команда «Lock The Video» зберігають читабельні номери вночі.',
        primaryCtaText: 'Переглянути VIOFO A229 Pro 2CH на Amazon ↗',
        secondaryCtaText: 'Кабель паркування VIOFO HK4 Hardwire ↗',
      },
      de: {
        badge: 'Klare Kennzeichen bei Nacht (STARVIS 2)',
        title: 'VIOFO A229 Pro 2CH 4K + 2K HDR Dual-Dashcam',
        model: 'VIOFO A229 Pro (Sony STARVIS 2 IMX678 + IMX675, CPL-Filter, 5GHz Wi-Fi)',
        why: 'Standard-Dashcams überstrahlen bei Gegenlicht. Dual-Sony-STARVIS-2-HDR-Sensoren, CPL-Polfilter und „Lock The Video“-Sprachsteuerung sichern scharfe Nachtaufnahmen.',
        primaryCtaText: 'VIOFO A229 Pro 2CH auf Amazon ansehen ↗',
        secondaryCtaText: 'VIOFO HK4 Parkmodus-Hardwire-Kit ↗',
      },
    },
  },
  {
    id: 'ios_app',
    icon: '📲',
    iconImg: 'app-icon-v103.png',
    badgeStyle: 'cyan',
    primaryUrl: APP_STORE_URL,
    secondaryUrl: null,
    isAffiliate: false,
    i18n: {
      en: {
        badge: 'Available on the App Store',
        title: 'EV Charging Cost Calculator (iOS — Free Calc & $9.99 Lifetime)',
        model: 'Car & Home Charge Log vs Gas — 100% Offline iOS Utility',
        why: 'All 5 EV calculators + first 3 Charge Logbook entries free with zero sign-up barriers. Unlock unlimited logs, Battery SOH % PDF Certificates & multi-EV garage with $9.99 Lifetime Pro.',
        primaryCtaText: 'Download on the App Store (Free) ',
        secondaryCtaText: null,
      },
      uk: {
        badge: 'Доступно в Apple App Store',
        title: 'EV Charging Cost Calculator для iOS (Безкоштовно + $9.99 Lifetime)',
        model: 'Car & Home Charge Log vs Gas — офлайн-утиліта для iPhone та iPad',
        why: 'Усі 5 EV-калькуляторів та перші 3 записи журналу зарядок безкоштовно без реєстрації. Необмежений журнал, SOH % PDF-сертифікати та мульти-EV гараж — разовий Lifetime Pro ($9.99).',
        primaryCtaText: 'Завантажити в App Store (Безкоштовно) ',
        secondaryCtaText: null,
      },
      de: {
        badge: 'Im Apple App Store erhältlich',
        title: 'EV Charging Cost Calculator für iOS (Kostenlos + $9.99 Lifetime)',
        model: 'E-Auto Ladekosten Rechner — 100% Offline für iPhone & iPad',
        why: 'Alle 5 EV-Rechner + die ersten 3 Ladebuch-Einträge kostenlos ohne Anmeldung. Unbegrenztes Logbuch, SOH-%-PDF-Zertifikate & Multi-EV-Garage dauerhaft per $9.99 Lifetime Pro.',
        primaryCtaText: 'Im App Store laden (Kostenlos) ',
        secondaryCtaText: null,
      },
    },
  },
];

/**
 * 1-Click EV Vehicle Presets (includes both mi/kWh and kWh/100km)
 */
const EV_PRESETS = {
  tesla_my_m3: {
    id: 'tesla_my_m3',
    name: {
      en: 'Tesla Model Y / 3 LR',
      uk: 'Tesla Model Y / 3 LR',
      de: 'Tesla Model Y / 3 LR',
    },
    batteryKwh: 75,
    efficiencyMiPerKwh: 3.5,
    efficiencyKwhPer100Km: 17.8,
  },
  hyundai_kia: {
    id: 'hyundai_kia',
    name: {
      en: 'Ioniq 5 / EV6 / Niro EV',
      uk: 'Ioniq 5 / EV6 / Niro EV',
      de: 'Ioniq 5 / EV6 / Niro EV',
    },
    batteryKwh: 77,
    efficiencyMiPerKwh: 3.4,
    efficiencyKwhPer100Km: 18.3,
  },
  ford_chevy: {
    id: 'ford_chevy',
    name: {
      en: 'Mach-E / Equinox EV',
      uk: 'Mach-E / ID.4 / Equinox',
      de: 'VW ID.4 / Mach-E / Enyaq',
    },
    batteryKwh: 88,
    efficiencyMiPerKwh: 3.1,
    efficiencyKwhPer100Km: 20.0,
  },
  trucks_rivian: {
    id: 'trucks_rivian',
    name: {
      en: 'F-150 Lightning / R1T',
      uk: 'F-150 Lightning / R1T',
      de: 'Kia EV9 / Audi Q8 e-tron / R1T',
    },
    batteryKwh: 131,
    efficiencyMiPerKwh: 2.2,
    efficiencyKwhPer100Km: 28.2,
  },
  custom: {
    id: 'custom',
    name: {
      en: 'Custom EV',
      uk: 'Власне авто (Custom)',
      de: 'Eigenes E-Auto (Custom)',
    },
    batteryKwh: 75,
    efficiencyMiPerKwh: 3.3,
    efficiencyKwhPer100Km: 18.8,
  },
};

/**
 * Charger Power Levels & Real-World Wall-to-Battery Efficiency
 */
const CHARGER_LEVELS = {
  l1: {
    id: 'l1',
    nominalKw: 1.4,
    efficiency: 0.85,
    isDc: false,
    i18n: {
      en: { label: 'Level 1', sub: '120V / 12A (~85% eff)' },
      uk: { label: 'Розетка L1', sub: '1.4 кВт (~85% ККД)' },
      de: { label: 'Schuko / L1', sub: '1.4 kW (~85% Wirk.)' },
    },
  },
  l2_32a: {
    id: 'l2_32a',
    nominalKw: 7.7,
    efficiency: 0.913,
    isDc: false,
    i18n: {
      en: { label: 'Level 2', sub: '240V / 32A (~91% eff)' },
      uk: { label: 'Level 2 (32A)', sub: '230V / 32A (~91% ККД)' },
      de: { label: 'Wallbox 32A', sub: '230V / 32A (~91% Wirk.)' },
    },
  },
  l2_48a: {
    id: 'l2_48a',
    nominalKw: 11.5,
    efficiency: 0.92,
    isDc: false,
    i18n: {
      en: { label: 'Level 2 Fast', sub: '240V / 48A (~92% eff)' },
      uk: { label: '3-Фазна / L2+', sub: '11.5 кВт (~92% ККД)' },
      de: { label: 'Wallbox 11kW+', sub: '400V / 3-ph (~92% Wirk.)' },
    },
  },
  dcfc: {
    id: 'dcfc',
    nominalKw: 150.0,
    efficiency: 0.94,
    isDc: true,
    i18n: {
      en: { label: 'DC Fast', sub: 'Supercharger / CCS' },
      uk: { label: 'DC Швидкісна', sub: 'Supercharger / CCS' },
      de: { label: 'DC-Schnelllader', sub: 'Supercharger / HPC' },
    },
  },
};

/**
 * Regional Profiles, Official National Average Tariffs & Full UI Translations (EN / UK / DE)
 * Sources:
 * - USA (en): US EIA (Residential Electricity 18¢/kWh), AAA & DOE AFDC (DCFC $0.52/kWh, Gas $4.06/gal, Diesel $5.45/gal, LPG $2.80/gal)
 * - Ukraine (uk): КМУ / YASNO (4.32 ₴ day / 2.16 ₴ night), TOKA / ECOFACTOR (AC 14.50 ₴ / DC 18.50 ₴), Мінфін / А-95 (А-95 80.29 ₴, ДП 92.48 ₴, Газ ГБО 43.69 ₴)
 * - Germany / Europe (de): BDEW / Eurostat (DE 0.37 €/kWh, EU-27 0.29 €/kWh, Nacht/Tibber 0.21 €/kWh), ADAC / EnBW / Ionity (AC 0.49 € / DC 0.62 €), ADAC / EU Oil Bulletin (E10 1.85 €, Diesel 1.75 €, LPG 1.15 €)
 */
const LOCALES = {
  en: {
    code: 'en',
    isMetric: false,
    currencySymbol: '$',
    currencyPrefix: true,
    distUnit: 'mi',
    effUnit: 'mi/kWh',
    rateSlider: { min: 0.04, max: 0.60, step: 0.01, defaultHome: 0.18 },
    dcSlider: { min: 0.20, max: 0.85, step: 0.01, defaultDc: 0.52 },
    distSlider: { min: 200, max: 3500, step: 50, defaultDist: 1000 },
    effSlider: { min: 1.5, max: 5.5, step: 0.1 },
    quickRates: [
      { rate: 0.10, label: '🌙 Night TOU $0.10/kWh' },
      { rate: 0.18, label: '🇺🇸 US EIA Avg $0.18/kWh' },
      { rate: 0.28, label: '🔌 Public AC Avg $0.28/kWh' },
      { rate: 0.34, label: '☀️ CA/NE Peak $0.34/kWh' },
    ],
    dcQuickRates: [
      { rate: 0.42, label: '⚡ Member $0.42' },
      { rate: 0.52, label: '🇺🇸 US DC Avg $0.52' },
      { rate: 0.64, label: '🚀 Peak $0.64' },
    ],
    fuels: {
      gasoline: {
        id: 'gasoline',
        title: '⛽ Gasoline',
        sub: '$4.06/gal • 28 MPG',
        price: 4.06,
        consumption: 28,
        cardLabel: '⛽ Gasoline',
        vsLabel: 'gasoline',
      },
      diesel: {
        id: 'diesel',
        title: '🛢️ Diesel',
        sub: '$5.45/gal • 36 MPG',
        price: 5.45,
        consumption: 36,
        cardLabel: '🛢️ Diesel',
        vsLabel: 'diesel',
      },
      lpg: {
        id: 'lpg',
        title: '🔥 Autogas (LPG)',
        sub: '$2.80/gal • 22 MPG',
        price: 2.80,
        consumption: 22,
        cardLabel: '🔥 Autogas (LPG)',
        vsLabel: 'autogas (LPG)',
      },
    },
    ui: {
      navCalc: 'Calculator',
      navGear: 'Recommended Gear',
      navFaq: 'FAQ',
      navApp: ' iOS App',
      promoLifetimePill: '💎 Lifetime $9.99 — No Subscription',
      promoLifetimeText: 'All 5 iOS EV calculators + 3 Logbook entries FREE • Optional one-time Pro',
      promoLifetimeCta: ' Free iOS App ↗',
      btnWinterPreset: '❄️ 20°F Winter Preset',
      btnWinterPresetActive: '❄️ 20°F Winter Active',
      badgeLifetime: '💎 Lifetime $9.99 — No Subscription',
      winterEyebrow: '❄️ Cold-Snap Mode Active • 20°F (-7°C)',
      winterTitle: 'Winter EV Efficiency (2.6 mi/kWh) & 15% → 85% Charging Session',
      winterReset: '↺ Reset to Default',
      winterDesc: 'Sub-freezing temps cut EV range ~25–30% (HVAC heat + cold battery resistance) and trigger unexpected 12V accessory battery lockouts. Two tested fixes matter most in winter:',
      winterNocoTitle: '🪫 NOCO Boost Plus GB40 (1000A)',
      winterNocoSub: 'Spark-proof 12V rescue when frost kills your auxiliary battery — even at 80% main pack.',
      winterNocoCta: 'View NOCO Boost GB40 on Amazon ↗',
      winterL2Title: '🔌 Lectron Level 2 (240V, 32A/40A)',
      winterL2Sub: '6–8x faster overnight charging & cabin preheating from the wall without draining battery range.',
      winterL2Cta: 'Check Lectron L2 on Amazon ↗',
      winterScrollGear: 'Compare both in Tested EV Gear Hub ↓',
      winterDisclosure: 'Affiliate Disclosure: As an Amazon Associate I earn from qualifying purchases.',
      winterTriggerTitle: '❄️ Winter 20°F (-7°C) Cold-Snap Readiness Check',
      winterTriggerDesc: 'Cold slows charging and kills 12V accessory batteries overnight. Keep a NOCO Boost GB40 in the frunk and precondition on a 240V Lectron Level 2 charger.',
      winterTriggerCta: 'Highlight NOCO GB40 & Lectron L2 ↓',
      winterTriggerDirect: 'View NOCO Boost GB40 on Amazon ↗',
      topEyebrow: ' Official Companion iOS Utility',
      calloutTitle: 'EV Charging Cost Calculator for iOS',
      calloutSub: 'Car & Home Charge Log vs Gas: All 5 EV calculators + 3 Charge Logbook entries free with zero sign-up barriers, plus $9.99 Lifetime Pro for SOH PDF Certificates & multi-EV garage.',
      badgeOffline: '🔒 100% Offline-First',
      badgeNoAcc: '🚫 No Account Required',
      badgeDrivers: '⚡ Built for US & EU EV Drivers',
      btnDownloadTop: ' Download on the App Store',
      heroTitleHtml: 'EV Charging <span class="text-cyan">Time &amp; Cost</span> Calculator vs. <span class="text-emerald">Gas, Diesel &amp; DC Fast</span>',
      heroSub: '100% client-side math with official national electricity & fuel averages (US, EU/DE, Ukraine), wall-to-battery efficiency losses, and 80% DC fast-charge taper curves.',
      step1Title: '1. Select Vehicle Preset',
      step1Pill: '1-Click Setup',
      customPresetSub: 'Manual kWh & eff',
      lblBattery: 'Battery Capacity',
      lblEfficiency: 'EV Efficiency',
      lblCurrentSoc: 'Current SoC %',
      lblTargetSoc: 'Target SoC %',
      lblChargerLevel: 'Charger Level / Power Source',
      lblWallLossNote: 'Includes wall loss',
      lblHomeRate: 'Home Electricity Rate ($/kWh)',
      lblDcRate: 'Public DC Fast Rate',
      lblMonthlyDist: 'Monthly Driving',
      lblFuelSection: 'Comparable Fuel & Official National Avg',
      lblFuelSource: 'AAA / US EIA Avg',
      lblGasCons: '⛽ Fuel Economy (MPG)',
      lblGasPrice: '⛽ Fuel Price ($/gal)',
      step2Title: '2. Live Results Dashboard',
      step2Pill: 'Real-Time Math',
      lblEnergyAdded: 'Energy Added',
      lblChargeTime: 'Estimated Charge Time',
      lblSessionComparison: 'Single Session Cost Comparison',
      lblHomeCharge: '🏠 Home Charge',
      lblPublicDc: '⚡ Public DC Fast',
      lblEqGas: '⛽ Gasoline',
      savingsEyebrow: '💰 Annual & Monthly Home Charging ROI',
      btnCopy: '📋 Copy My EV Savings Summary (for Reddit / Threads)',
      btnCopied: '✅ Copied! Ready to paste on Reddit / Threads',
      bottomEyebrow: '📲 Want Real-Time Live Tracking & SOH Battery Logs?',
      btnDownloadBottom: ' Get EV Cost Calc on iOS',
      gearHeaderTitle: '⚡ Tested EV & Driver Gear Hub',
      gearHeaderSub: 'Hardware tested for home Level 2 charging, SOH OBD2 telemetry, NACS Supercharging, 100W+ 12V laptop power, winter 12V jump-starting, and 4K STARVIS 2 dashcams.',
      gearHighlightBanner: '🎯 Recommended for Your Setup',
      disclosurePrefix: 'Affiliate Disclosure:',
      disclosureText: 'As an Amazon Associate I earn from qualifying purchases. Product recommendations are independently selected based on real-world EV charging efficiency and compatibility.',
      faqHeaderTitle: 'Frequently Asked EV Charging Questions',
      faqHeaderSub: 'Key engineering benchmarks for home charging efficiency, DC fast taper curves, and battery health.',
      faqs: [
        {
          q: 'How much does it cost to charge an EV at home vs. gas, diesel, or LPG?',
          a: 'Adding 45 kWh (20% to 80% on a 75 kWh battery) draws ~49.3 kWh from the wall at 91.3% Level 2 efficiency—costing <strong>$8.87</strong> at the $0.18/kWh US EIA national residential average (or <strong>$4.93</strong> on a $0.10/kWh night TOU tariff), compared to ~$22.84 in gasoline ($4.06/gal AAA avg), $23.84 in diesel ($5.45/gal), or $23.40 at a $0.52/kWh public DC Fast charger.',
        },
        {
          q: 'How long does Level 1 vs. Level 2 charging take?',
          a: 'A 120V / 12A Level 1 outlet delivers only ~1.19 kW net to the pack (~85% efficiency), requiring <strong>32–38 hours</strong> for a 20%→80% session. A 240V / 32A–40A Level 2 charger (NEMA 14-50) cuts that to <strong>4.7–5.8 hours</strong>, easily finishing inside overnight off-peak windows.',
        },
        {
          q: 'Why does DC Fast charging slow down above 80%?',
          a: 'Above 80% SoC, your EV\'s Battery Management System (BMS) enters the Constant Voltage (CV) taper phase to prevent lithium plating. Charging speed drops to ~40–50 kW average, making 80%→100% take nearly as long as 20%→80%.',
        },
        {
          q: 'How to check EV battery State of Health (SOH)?',
          a: 'Pair a low-power Bluetooth 5.0 BLE OBD2 scanner (such as the <strong>OBDLink CX</strong> or <strong>Veepeak OBDCheck BLE+</strong>) with your phone, and log your pack\'s SOH % and full-charge range in the <strong>EV Charging Cost Calculator</strong> iOS app to export a PDF Battery Health Certificate.',
        },
      ],
    },
  },
  uk: {
    code: 'uk',
    isMetric: true,
    currencySymbol: '₴',
    currencyPrefix: false,
    distUnit: 'км',
    effUnit: 'кВт·год/100 км',
    rateSlider: { min: 1.00, max: 18.00, step: 0.02, defaultHome: 4.32 },
    dcSlider: { min: 10.00, max: 26.00, step: 0.50, defaultDc: 18.50 },
    distSlider: { min: 300, max: 5000, step: 100, defaultDist: 1500 },
    effSlider: { min: 11.0, max: 35.0, step: 0.5 },
    quickRates: [
      { rate: 2.16, label: '🌙 Нічний тариф 2.16 ₴' },
      { rate: 4.32, label: '🇺🇦 Тариф КМУ 4.32 ₴' },
      { rate: 14.50, label: '🔌 Публічна AC 14.50 ₴' },
    ],
    dcQuickRates: [
      { rate: 14.50, label: '🔌 AC 22кВт 14.50 ₴' },
      { rate: 18.50, label: '🇺🇦 Середня DC 18.50 ₴' },
      { rate: 21.00, label: '🚀 HPC 150кВт+ 21.00 ₴' },
    ],
    fuels: {
      gasoline: {
        id: 'gasoline',
        title: '⛽ Бензин А-95',
        sub: '80.29 ₴/л • 8.5 л/100км',
        price: 80.29,
        consumption: 8.5,
        cardLabel: '⛽ Бензин А-95',
        vsLabel: 'бензину А-95',
      },
      diesel: {
        id: 'diesel',
        title: '🛢️ Дизель (ДП)',
        sub: '92.48 ₴/л • 6.5 л/100км',
        price: 92.48,
        consumption: 6.5,
        cardLabel: '🛢️ Дизель (ДП)',
        vsLabel: 'дизелю',
      },
      lpg: {
        id: 'lpg',
        title: '🔥 Газ (ГБО)',
        sub: '43.69 ₴/л • 10.5 л/100км',
        price: 43.69,
        consumption: 10.5,
        cardLabel: '🔥 Газ (ГБО)',
        vsLabel: 'газу (ГБО)',
      },
    },
    ui: {
      navCalc: 'Калькулятор',
      navGear: 'Обладнання',
      navFaq: 'Часті питання',
      navApp: ' iOS Додаток',
      promoLifetimePill: '💎 Lifetime $9.99 — Без підписки',
      promoLifetimeText: 'Усі 5 EV-калькуляторів + 3 записи журналу БЕЗКОШТОВНО • Разовий Pro',
      promoLifetimeCta: ' Безкоштовний iOS ↗',
      btnWinterPreset: '❄️ Зимовий пресет (-7°C)',
      btnWinterPresetActive: '❄️ Зимовий -7°C активний',
      badgeLifetime: '💎 Lifetime $9.99 — Без підписки',
      winterEyebrow: '❄️ Активовано зимовий режим • 20°F (-7°C)',
      winterTitle: 'Зимова витрата EV (24.0 кВт·год/100 км) та сесія 15% → 85%',
      winterReset: '↺ Скинути пресет',
      winterDesc: 'Мороз -7°C знижує запас ходу EV на ~25–30% (обігрів салону + внутрішній опір батареї) і може розрядити малу 12V АКБ. Два найважливіші фікси на зиму:',
      winterNocoTitle: '🪫 NOCO Boost Plus GB40 (1000A)',
      winterNocoSub: 'Компактний 12V бустер із захистом від іскри, коли мороз блокує авто навіть при 80% основної батареї.',
      winterNocoCta: 'Відкрити NOCO Boost GB40 на Amazon ↗',
      winterL2Title: '🔌 Lectron Level 2 (240V, 32A/40A)',
      winterL2Sub: 'У 6–8 разів швидша нічна зарядка та передстартовий прогрів від розетки без втрати запасу ходу.',
      winterL2Cta: 'Перевірити Lectron L2 на Amazon ↗',
      winterScrollGear: 'Порівняти обидва товари у Gear Hub ↓',
      winterDisclosure: 'Affiliate Disclosure: As an Amazon Associate I earn from qualifying purchases.',
      winterTriggerTitle: '❄️ Перевірка готовності EV до морозу -7°C (20°F)',
      winterTriggerDesc: 'Холод збільшує витрати та саджає 12V АКБ уночі. Тримайте NOCO Boost GB40 у багажнику та заряджайте й прогрівайте авто від Lectron Level 2.',
      winterTriggerCta: 'Показати NOCO GB40 та Lectron L2 ↓',
      winterTriggerDirect: 'NOCO Boost GB40 на Amazon ↗',
      topEyebrow: ' Офіційний iOS-додаток екосистеми',
      calloutTitle: 'EV Charging Cost Calculator для iOS',
      calloutSub: 'Car & Home Charge Log vs Gas: усі 5 EV-калькуляторів та перші 3 записи журналу безкоштовно без бар’єрів, плюс разовий $9.99 Lifetime Pro для SOH PDF-сертифікатів і мульти-EV гаража.',
      badgeOffline: '🔒 100% Офлайн-архітектура',
      badgeNoAcc: '🚫 Без реєстрації та акаунтів',
      badgeDrivers: '⚡ Створено для водіїв США, ЄС та України',
      btnDownloadTop: ' Завантажити в App Store',
      heroTitleHtml: 'Калькулятор <span class="text-cyan">часу та вартості</span> зарядки EV проти <span class="text-emerald">бензину, дизелю, газу і DC</span>',
      heroSub: 'Миттєвий розрахунок за офіційними середніми тарифами (Україна, ЄС, США) з урахуванням втрат ККД розетки та кривої сповільнення DC після 80%.',
      step1Title: '1. Оберіть модель електромобіля',
      step1Pill: 'Пресети в 1 клік',
      customPresetSub: 'Власні кВт·год та витрата',
      lblBattery: 'Ємність батареї',
      lblEfficiency: 'Витрата енергії',
      lblCurrentSoc: 'Поточний заряд %',
      lblTargetSoc: 'Цільовий заряд %',
      lblChargerLevel: 'Потужність зарядки / Джерело',
      lblWallLossNote: 'Враховано ККД мережі',
      lblHomeRate: 'Домашній / AC тариф (₴/кВт·год)',
      lblDcRate: 'Публічна швидка DC зарядка',
      lblMonthlyDist: 'Місячний пробіг',
      lblFuelSection: 'Тип пального ДВЗ та середня ціна по Україні',
      lblFuelSource: 'Мінфін / А-95 Офіційні середні',
      lblGasCons: '⛽ Витрата ДВЗ (л/100 км)',
      lblGasPrice: '⛽ Ціна пального (₴/л)',
      step2Title: '2. Табло результатів наживо',
      step2Pill: 'Розрахунок миттєво',
      lblEnergyAdded: 'Додано енергії',
      lblChargeTime: 'Орієнтовний час зарядки',
      lblSessionComparison: 'Вартість однієї сесії зарядки',
      lblHomeCharge: '🏠 Вдома з розетки',
      lblPublicDc: '⚡ Публічна DC Fast',
      lblEqGas: '⛽ Бензин А-95',
      savingsEyebrow: '💰 Річна та місячна вигода домашньої зарядки',
      btnCopy: '📋 Скопіювати мій розрахунок економії (для соцмереж / чатів)',
      btnCopied: '✅ Скопійовано! Готово до вставки у Threads / Telegram / Reddit',
      bottomEyebrow: '📲 Потрібен Live-трекер зарядки та журнал деградації SOH?',
      btnDownloadBottom: ' Завантажити EV Cost Calc на iOS',
      gearHeaderTitle: '⚡ Перевірене обладнання для EV та водіїв (Gear Hub)',
      gearHeaderSub: 'Зарядні станції Level 2, OBD2-сканери SOH %, NACS-адаптери, 100W+ автозарядки для ноутбука, зимові бустери 12V та 4K STARVIS 2 відеореєстратори.',
      gearHighlightBanner: '🎯 Рекомендовано для вашої конфігурації',
      disclosurePrefix: 'Партнерський дисклеймер (Affiliate Disclosure):',
      disclosureText: 'As an Amazon Associate I earn from qualifying purchases. Product recommendations are independently selected based on real-world EV charging efficiency and compatibility.',
      faqHeaderTitle: 'Часті запитання про зарядку електромобіля',
      faqHeaderSub: 'Інженерні розрахунки ККД домашньої зарядки, кривої падіння потужності після 80% та діагностики здоров’я акумулятора.',
      faqs: [
        {
          q: 'Скільки коштує зарядити електромобіль вдома порівняно з бензином, дизелем та газом (ГБО)?',
          a: 'Додавання 45 кВт·год (з 20% до 80% на батареї 75 кВт·год) споживає ~49.3 кВт·год з розетки (ККД 91.3%). За офіційним тарифом КМУ/YASNO (4.32 ₴) це коштує <strong>213 ₴</strong>, а за нічним двозонним тарифом (2.16 ₴) — лише <strong>106 ₴</strong> за +253 км пробігу проти ~1 726 ₴ на бензині А-95 (80.29 ₴/л), ~1 520 ₴ на дизелі (92.48 ₴/л), ~1 160 ₴ на газі ГБО (43.69 ₴/л) або ~833 ₴ на публічній DC-станції (18.50 ₴/кВт·год).',
        },
        {
          q: 'Скільки часу займає зарядка від звичайної розетки проти станції Level 2 (32A)?',
          a: 'Штатна однофазна розетка на малих струмах (1.4–2.3 кВт, ККД ~85%) заряджає 45 кВт·год понад <strong>24–37 годин</strong>. Силова станція Level 2 на 32A (7.4–7.7 кВт) скорочує цей час до <strong>~5.8 годин</strong>, дозволяючи повністю зарядити авто за ніч у межах пільгового вікна (23:00–07:00).',
        },
        {
          q: 'Чому швидкісна зарядка DC Fast різко сповільнюється після 80%?',
          a: 'Після досягнення 80% SoC система керування батареєю (BMS) переходить у режим постійної напруги (CV), щоб захистити літієві комірки від перегріву. Середня потужність падає до ~40–50 кВт, тому останні 20% (80%→100%) займають майже стільки ж часу, як і зарядка з 20% до 80%.',
        },
        {
          q: 'Як перевірити реальний стан здоров’я батареї (SOH %)?',
          a: 'Підключіть Bluetooth 5.0 BLE OBD2-сканер (наприклад, <strong>OBDLink CX</strong> або <strong>Veepeak OBDCheck BLE+</strong>) та ведіть журнал запасу ходу і SOH % у iOS-додатку <strong>EV Charging Cost Calculator</strong> із можливістю генерації офіційного PDF-сертифіката батареї для купівлі чи продажу авто.',
        },
      ],
    },
  },
  de: {
    code: 'de',
    isMetric: true,
    currencySymbol: '€',
    currencyPrefix: false,
    distUnit: 'km',
    effUnit: 'kWh/100 km',
    rateSlider: { min: 0.10, max: 0.65, step: 0.01, defaultHome: 0.37 },
    dcSlider: { min: 0.35, max: 0.89, step: 0.01, defaultDc: 0.62 },
    distSlider: { min: 300, max: 5000, step: 100, defaultDist: 1500 },
    effSlider: { min: 11.0, max: 35.0, step: 0.5 },
    quickRates: [
      { rate: 0.21, label: '🌙 Nacht / Tibber 0.21 €' },
      { rate: 0.29, label: '🇪🇺 EU-Schnitt 0.29 €' },
      { rate: 0.37, label: '🇩🇪 DE BDEW 0.37 €' },
      { rate: 0.49, label: '🔌 Public AC 0.49 €' },
    ],
    dcQuickRates: [
      { rate: 0.49, label: '⚡ Abo / Tesla 0.49 €' },
      { rate: 0.62, label: '🇩🇪 DE/EU DC-Schnitt 0.62 €' },
      { rate: 0.79, label: '🚀 Ad-hoc HPC 0.79 €' },
    ],
    fuels: {
      gasoline: {
        id: 'gasoline',
        title: '⛽ Super E10',
        sub: '1.85 €/L • 7.5 L/100km',
        price: 1.85,
        consumption: 7.5,
        cardLabel: '⛽ Super E10',
        vsLabel: 'Super E10 (Benzin)',
      },
      diesel: {
        id: 'diesel',
        title: '🛢️ Diesel',
        sub: '1.75 €/L • 6.0 L/100km',
        price: 1.75,
        consumption: 6.0,
        cardLabel: '🛢️ Diesel',
        vsLabel: 'Diesel',
      },
      lpg: {
        id: 'lpg',
        title: '🔥 Autogas (LPG)',
        sub: '1.15 €/L • 9.8 L/100km',
        price: 1.15,
        consumption: 9.8,
        cardLabel: '🔥 Autogas (LPG)',
        vsLabel: 'Autogas (LPG)',
      },
    },
    ui: {
      navCalc: 'Lade-Rechner',
      navGear: 'EV-Zubehör',
      navFaq: 'FAQ',
      navApp: ' iOS App',
      promoLifetimePill: '💎 Lifetime $9.99 — Kein Abo',
      promoLifetimeText: 'Alle 5 iOS EV-Rechner + 3 Ladebuch-Einträge KOSTENLOS • Einmal-Pro',
      promoLifetimeCta: ' Kostenlose iOS App ↗',
      btnWinterPreset: '❄️ Winter-Preset (-7°C)',
      btnWinterPresetActive: '❄️ Winter -7°C aktiv',
      badgeLifetime: '💎 Lifetime $9.99 — Kein Abo',
      winterEyebrow: '❄️ Kälte-Modus aktiv • 20°F (-7°C)',
      winterTitle: 'Winter-Verbrauch EV (24,0 kWh/100 km) & Ladevorgang 15% → 85%',
      winterReset: '↺ Zurücksetzen',
      winterDesc: 'Frost (-7°C) senkt die Reichweite um ~25–30 % (Heizung + Zellwiderstand) und belastet die 12V-Batterie stark. Zwei bewährte Winter-Lösungen:',
      winterNocoTitle: '🪫 NOCO Boost Plus GB40 (1000A)',
      winterNocoSub: 'Funkengeschützte 12V-Starthilfe bei Frost — selbst wenn der Hauptakku noch 80 % hat.',
      winterNocoCta: 'NOCO Boost GB40 auf Amazon ansehen ↗',
      winterL2Title: '🔌 Lectron Level 2 (240V, 32A/40A)',
      winterL2Sub: '6–8x schnelleres Nachtladen & Vorklimatisierung an der Wallbox ohne Reichweitenverlust.',
      winterL2Cta: 'Lectron L2 auf Amazon prüfen ↗',
      winterScrollGear: 'Beide im EV Gear Hub vergleichen ↓',
      winterDisclosure: 'Affiliate Disclosure: As an Amazon Associate I earn from qualifying purchases.',
      winterTriggerTitle: '❄️ Winter-Check bei -7°C (20°F)',
      winterTriggerDesc: 'Kälte verlangsamt das Laden und entlädt die 12V-Batterie. NOCO Boost GB40 für den Notfall einpacken und per Lectron Level 2 über Nacht laden.',
      winterTriggerCta: 'NOCO GB40 & Lectron L2 anzeigen ↓',
      winterTriggerDirect: 'NOCO Boost GB40 auf Amazon ↗',
      topEyebrow: ' Offizielle iOS Companion-App',
      calloutTitle: 'EV Charging Cost Calculator für iOS',
      calloutSub: 'E-Auto Ladekosten Rechner: Alle 5 EV-Rechner + 3 Ladebuch-Einträge kostenlos ohne Anmeldung sowie $9.99 Lifetime Pro für SOH-PDF-Zertifikate & Multi-EV-Garage.',
      badgeOffline: '🔒 100% Offline-First',
      badgeNoAcc: '🚫 Kein Konto erforderlich',
      badgeDrivers: '⚡ Für E-Auto-Fahrer in DE, AT, CH & US',
      btnDownloadTop: ' Im App Store laden',
      heroTitleHtml: 'E-Auto <span class="text-cyan">Ladezeit- &amp; Kostenrechner</span> vs. <span class="text-emerald">Benzin, Diesel, LPG &amp; DC</span>',
      heroSub: '100% lokale Berechnung mit offiziellen Durchschnittstarifen für Deutschland, Europa (EU-27), USA und Ukraine inkl. realer Ladeverluste und 80%-DC-Ladekurve.',
      step1Title: '1. Fahrzeug-Preset wählen',
      step1Pill: '1-Klick-Auswahl',
      customPresetSub: 'Manuelle kWh & Verbrauch',
      lblBattery: 'Batteriekapazität',
      lblEfficiency: 'Stromverbrauch',
      lblCurrentSoc: 'Aktueller Ladestand (SoC %)',
      lblTargetSoc: 'Ziel-Ladestand (SoC %)',
      lblChargerLevel: 'Ladeleistung / Stromquelle',
      lblWallLossNote: 'Inkl. Ladeverlusten',
      lblHomeRate: 'Hausstrom / AC-Tarif (€/kWh)',
      lblDcRate: 'Öffentlicher DC-Schnellladetarif',
      lblMonthlyDist: 'Monatliche Fahrleistung',
      lblFuelSection: 'Kraftstoff-Vergleich & Offizieller Schnitt',
      lblFuelSource: 'ADAC / BDEW / Eurostat Schnitt',
      lblGasCons: '⛽ Verbrauch (L/100 km)',
      lblGasPrice: '⛽ Kraftstoffpreis (€/L)',
      step2Title: '2. Live-Ergebnisse & Ersparnis',
      step2Pill: 'Echtzeit-Rechnung',
      lblEnergyAdded: 'Geladene Energie',
      lblChargeTime: 'Geschätzte Ladezeit',
      lblSessionComparison: 'Kostenvergleich für diesen Ladevorgang',
      lblHomeCharge: '🏠 Zuhause laden',
      lblPublicDc: '⚡ DC-Schnelllader',
      lblEqGas: '⛽ Super E10',
      savingsEyebrow: '💰 Jährliche & Monatliche Ersparnis beim Heimladen',
      btnCopy: '📋 Meine EV-Ersparnis kopieren (für Reddit / Threads / Foren)',
      btnCopied: '✅ Kopiert! Bereit zum Einfügen auf Reddit / Threads',
      bottomEyebrow: '📲 Echtzeit-Lade-Tracker & SOH-Batterie-Logbuch gesucht?',
      btnDownloadBottom: ' EV Cost Calc für iOS laden',
      gearHeaderTitle: '⚡ Geprüftes EV- & Fahrer-Zubehör (Gear Hub)',
      gearHeaderSub: 'Geprüfte Hardware für Level-2-Heimladen, SOH-OBD2-Diagnose, NACS-Adapter, 100W+ Kfz-Ladegeräte für Laptops, Winter-12V-Starthilfen & 4K-STARVIS-2-Dashcams.',
      gearHighlightBanner: '🎯 Empfohlen für Ihr Setup',
      disclosurePrefix: 'Affiliate-Hinweis (Affiliate Disclosure):',
      disclosureText: 'As an Amazon Associate I earn from qualifying purchases. Product recommendations are independently selected based on real-world EV charging efficiency and compatibility.',
      faqHeaderTitle: 'Häufig gestellte Fragen zum E-Auto-Laden (FAQ)',
      faqHeaderSub: 'Wichtige Richtwerte zu Ladeverlusten, DC-Ladekurven ab 80 % und Batterie-Gesundheit (SOH).',
      faqs: [
        {
          q: 'Was kostet das Laden eines E-Autos zu Hause im Vergleich zu Benzin, Diesel und Autogas?',
          a: 'Das Nachladen von 45 kWh (20 % auf 80 % bei einem 75-kWh-Akku) zieht bei 91,3 % Wallbox-Wirkungsgrad ca. 49,3 kWh aus dem Netz. Beim deutschen BDEW-Haushaltsschnitt (0,37 €/kWh) kostet das <strong>18,24 €</strong>, im EU-Schnitt (0,29 €/kWh) <strong>14,29 €</strong> und mit Nacht-/Tibber-Tarif (0,21 €/kWh) nur <strong>10,35 €</strong> für +253 km — gegenüber ~35,08 € für Super E10 (1,85 €/L), ~26,55 € für Diesel (1,75 €/L) oder 27,90 € am DC-Schnelllader (0,62 €/kWh).',
        },
        {
          q: 'Wie lange dauert Schuko/Level-1-Laden im Vergleich zu einer Wallbox?',
          a: 'Eine Standard-Steckdose (ca. 85 % Wirkungsgrad wegen dauerhaft aktiver Bordelektronik) benötigt über <strong>24 bis 37 Stunden</strong> für 45 kWh. Eine 230V/400V Wallbox (7,4–11 kW) verkürzt denselben Ladevorgang auf <strong>4 bis 5,8 Stunden</strong> — perfekt für günstige Nachtstrom-Zeitfenster.',
        },
        {
          q: 'Warum wird DC-Schnellladen über 80 % SoC deutlich langsamer?',
          a: 'Ab 80 % Ladestand wechselt das Batteriemanagementsystem (BMS) in die Konstantspannungsphase (CV), um die Lithium-Zellen zu schonen. Die durchschnittliche Ladeleistung fällt auf ca. 40–50 kW, sodass die letzten 20 % (80 %→100 %) fast genauso lange dauern wie 20 %→80 %.',
        },
        {
          q: 'Wie prüfe ich den Batterie-Gesundheitszustand (State of Health / SOH %)?',
          a: 'Verbinden Sie einen stromsparenden Bluetooth-5.0-BLE-OBD2-Scanner (z. B. <strong>OBDLink CX</strong> oder <strong>Veepeak OBDCheck BLE+</strong>) mit Ihrem iPhone und protokollieren Sie SOH % sowie Reichweite in der iOS-App <strong>EV Charging Cost Calculator</strong> inkl. Export eines offiziellen Batterie-PDF-Zertifikats.',
        },
      ],
    },
  },
};

/**
 * Reactive Calculator State
 */
const state = {
  lang: 'en',
  presetId: 'tesla_my_m3',
  batteryKwh: 75,
  efficiencyMiPerKwh: 3.5,
  efficiencyKwhPer100Km: 17.8,
  currentSoc: 20,
  targetSoc: 80,
  chargerId: 'l2_32a',
  homeRate: 0.18,
  dcRate: 0.52,
  monthlyDistance: 1000,
  fuelType: 'gasoline',
  gasConsumption: 28,
  gasPrice: 4.06,
  winterMode: false,
  lastSummaryText: '',
};

/**
 * Formats a currency amount according to current locale rules.
 */
function formatMoney(amount, decimals = 2) {
  const loc = LOCALES[state.lang] || LOCALES.en;
  const fixed = Number(amount).toFixed(decimals);
  if (loc.currencyPrefix) {
    return `${loc.currencySymbol}${fixed}`;
  }
  return `${fixed} ${loc.currencySymbol}`;
}

/**
 * Formats integer currency amounts (e.g. annual/monthly savings).
 */
function formatMoneyInt(amount) {
  const loc = LOCALES[state.lang] || LOCALES.en;
  const rounded = Math.round(amount).toLocaleString(
    state.lang === 'de' ? 'de-DE' : state.lang === 'uk' ? 'uk-UA' : 'en-US'
  );
  if (loc.currencyPrefix) {
    return `${loc.currencySymbol}${rounded}`;
  }
  return `${rounded} ${loc.currencySymbol}`;
}

/**
 * Calculates charging duration (in hours) accounting for AC efficiency
 * and the 80%–100% DC Fast Charging CC/CV taper cliff.
 */
function calculateChargingHours(batteryKwh, startSoc, targetSoc, charger) {
  const deltaSoc = Math.max(0, targetSoc - startSoc);
  if (deltaSoc <= 0) return 0;

  if (!charger.isDc) {
    const packEnergyKwh = batteryKwh * (deltaSoc / 100);
    const effectivePackKw = charger.id === 'l1'
      ? charger.nominalKw * charger.efficiency
      : charger.nominalKw;
    return packEnergyKwh / Math.max(0.1, effectivePackKw);
  }

  // DC Fast 2-Stage Taper Curve:
  // 0% -> 80%: average ~120 kW on a 150 kW stall
  // 80% -> 100%: tapers sharply to ~45 kW average to protect lithium cells
  const pre80Start = Math.min(startSoc, 80);
  const pre80End = Math.min(targetSoc, 80);
  const post80Start = Math.max(startSoc, 80);
  const post80End = Math.max(targetSoc, 80);

  const kwhBelow80 = batteryKwh * (Math.max(0, pre80End - pre80Start) / 100);
  const kwhAbove80 = batteryKwh * (Math.max(0, post80End - post80Start) / 100);

  const hoursBelow80 = kwhBelow80 / 120.0;
  const hoursAbove80 = kwhAbove80 / 45.0;
  return hoursBelow80 + hoursAbove80;
}

/**
 * Formats decimal hours into localized "Xh Ym" / "X год Y хв" / "Xh Ym"
 */
function formatDuration(hours) {
  const totalMinutes = Math.max(1, Math.round(hours * 60));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const mPadded = m < 10 ? '0' + m : String(m);

  if (state.lang === 'uk') {
    if (h === 0) return `${m} хв`;
    return `${h} год ${mPadded} хв`;
  }
  if (h === 0) return `${m}m`;
  return `${h}h ${mPadded}m`;
}

/**
 * Selects a fuel type ('gasoline', 'diesel', 'lpg') and applies its official national average
 * consumption and price for the active locale.
 */
function selectFuelType(fuelKey, shouldRecalculate = true) {
  const loc = LOCALES[state.lang] || LOCALES.en;
  const fuelObj = loc.fuels[fuelKey] || loc.fuels.gasoline;
  state.fuelType = fuelObj.id;
  state.gasConsumption = fuelObj.consumption;
  state.gasPrice = fuelObj.price;

  const gasMpgInput = document.getElementById('input-gas-mpg');
  if (gasMpgInput) {
    gasMpgInput.step = loc.isMetric ? '0.5' : '1';
    gasMpgInput.value = state.gasConsumption;
  }

  const gasPriceInput = document.getElementById('input-gas-price');
  if (gasPriceInput) {
    gasPriceInput.step = state.lang === 'uk' ? '0.50' : '0.05';
    gasPriceInput.value = state.gasPrice.toFixed(2);
  }

  const fuelTabs = document.querySelectorAll('.fuel-tab');
  fuelTabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.fuel === state.fuelType);
  });

  if (shouldRecalculate) {
    recalculateAll();
  }
}

/**
 * Switches the active language ('en', 'uk', 'de'), updates regional sliders,
 * re-renders static UI labels, Gear Hub, FAQ, and recalculates all values.
 */
function setLanguage(langCode, updateUrl = true) {
  const normalized = ['en', 'uk', 'de'].includes(langCode) ? langCode : 'en';
  const prevLang = state.lang;
  state.lang = normalized;

  const loc = LOCALES[normalized];
  document.documentElement.lang = normalized;

  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('evsavings_lang', normalized);
    }
  } catch (_) {}

  if (updateUrl && typeof window !== 'undefined' && window.history && window.history.replaceState) {
    try {
      const url = new URL(window.location.href);
      if (normalized === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', normalized);
      }
      window.history.replaceState({}, '', url.toString());
    } catch (_) {}
  }

  // Toggle active language button
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === normalized);
  });

  // Update regional defaults when switching language (or on initial load)
  const activeFuelObj = loc.fuels[state.fuelType] || loc.fuels.gasoline;
  if (prevLang !== normalized) {
    state.homeRate = loc.rateSlider.defaultHome;
    state.dcRate = loc.dcSlider.defaultDc;
    state.monthlyDistance = loc.distSlider.defaultDist;
    state.gasConsumption = activeFuelObj.consumption;
    state.gasPrice = activeFuelObj.price;
  }

  // Update slider min/max/step/value in DOM
  const effInput = document.getElementById('input-efficiency');
  if (effInput) {
    effInput.min = loc.effSlider.min;
    effInput.max = loc.effSlider.max;
    effInput.step = loc.effSlider.step;
    effInput.value = loc.isMetric ? state.efficiencyKwhPer100Km : state.efficiencyMiPerKwh;
  }
  setText('limit-eff-min', `${loc.effSlider.min} ${loc.effUnit}`);
  setText('limit-eff-max', `${loc.effSlider.max} ${loc.effUnit}`);

  const homeRateInput = document.getElementById('input-home-rate');
  if (homeRateInput) {
    homeRateInput.min = loc.rateSlider.min;
    homeRateInput.max = loc.rateSlider.max;
    homeRateInput.step = loc.rateSlider.step;
    homeRateInput.value = state.homeRate;
  }

  const dcRateInput = document.getElementById('input-dc-rate');
  if (dcRateInput) {
    dcRateInput.min = loc.dcSlider.min;
    dcRateInput.max = loc.dcSlider.max;
    dcRateInput.step = loc.dcSlider.step;
    dcRateInput.value = state.dcRate;
  }

  const distInput = document.getElementById('input-monthly-miles');
  if (distInput) {
    distInput.min = loc.distSlider.min;
    distInput.max = loc.distSlider.max;
    distInput.step = loc.distSlider.step;
    distInput.value = state.monthlyDistance;
  }

  // Update Fuel Tabs text & active state
  ['gasoline', 'diesel', 'lpg'].forEach((fKey) => {
    const fInfo = loc.fuels[fKey];
    if (fInfo) {
      setText(`fuel-tab-title-${fKey}`, fInfo.title);
      setText(`fuel-tab-sub-${fKey}`, fInfo.sub);
    }
  });
  selectFuelType(state.fuelType, false);

  // Render Quick Home Electricity Rate Buttons
  const quickRateBar = document.getElementById('quick-rate-bar');
  if (quickRateBar) {
    quickRateBar.innerHTML = loc.quickRates
      .map((qr) => {
        const isActive = Math.abs(qr.rate - state.homeRate) < 0.005;
        return `<button type="button" class="quick-rate-btn ${isActive ? 'active' : ''}" data-rate="${qr.rate}">${qr.label}</button>`;
      })
      .join('');
    attachQuickRateListeners();
  }

  // Render Quick DC Rate Buttons
  const quickDcBar = document.getElementById('quick-dc-bar');
  if (quickDcBar && loc.dcQuickRates) {
    quickDcBar.innerHTML = loc.dcQuickRates
      .map((dr) => {
        const isActive = Math.abs(dr.rate - state.dcRate) < 0.005;
        return `<button type="button" class="quick-dc-btn ${isActive ? 'active' : ''}" data-dc-rate="${dr.rate}">${dr.label}</button>`;
      })
      .join('');
    attachQuickDcListeners();
  }

  // Update Vehicle Preset Chip texts
  const presetChips = document.querySelectorAll('.preset-chip');
  presetChips.forEach((chip) => {
    const key = chip.dataset.preset;
    const preset = EV_PRESETS[key];
    if (!preset) return;
    const nameSpan = chip.querySelector('.preset-chip-name');
    const specSpan = chip.querySelector('.preset-chip-specs');
    if (nameSpan) nameSpan.textContent = preset.name[normalized] || preset.name.en;
    if (specSpan) {
      if (key === 'custom') {
        specSpan.textContent = loc.ui.customPresetSub;
      } else if (loc.isMetric) {
        specSpan.textContent = `${preset.batteryKwh} kWh • ${preset.efficiencyKwhPer100Km} ${loc.effUnit}`;
      } else {
        specSpan.textContent = `${preset.batteryKwh} kWh • ${preset.efficiencyMiPerKwh} ${loc.effUnit}`;
      }
    }
  });

  // Update Charger Tabs
  const chargerTabs = document.querySelectorAll('.charger-tab');
  chargerTabs.forEach((tab) => {
    const cid = tab.dataset.charger;
    const cObj = CHARGER_LEVELS[cid];
    if (!cObj) return;
    const cLoc = cObj.i18n[normalized] || cObj.i18n.en;
    const titleEl = tab.querySelector('.charger-tab-title');
    const subEl = tab.querySelector('.charger-tab-sub');
    if (titleEl) titleEl.textContent = cLoc.label;
    if (subEl) subEl.textContent = cLoc.sub;
  });

  // Update Static UI Labels
  const u = loc.ui;
  setText('nav-calc', u.navCalc);
  setText('nav-gear', u.navGear);
  setText('nav-faq', u.navFaq);
  setText('nav-app', u.navApp);

  setText('promo-lifetime-pill', u.promoLifetimePill);
  setText('promo-lifetime-text', u.promoLifetimeText);
  setText('promo-lifetime-cta', u.promoLifetimeCta);
  setText('top-badge-lifetime', u.badgeLifetime);
  setText('bottom-badge-lifetime', u.badgeLifetime);
  setText('btn-winter-preset', state.winterMode ? u.btnWinterPresetActive : u.btnWinterPreset);

  setText('winter-eyebrow', u.winterEyebrow);
  setText('winter-title', u.winterTitle);
  setText('btn-winter-reset', u.winterReset);
  setText('winter-desc', u.winterDesc);
  setText('winter-noco-title', u.winterNocoTitle);
  setText('winter-noco-sub', u.winterNocoSub);
  setText('winter-noco-cta', u.winterNocoCta);
  setText('winter-l2-title', u.winterL2Title);
  setText('winter-l2-sub', u.winterL2Sub);
  setText('winter-l2-cta', u.winterL2Cta);
  setText('winter-scroll-gear', u.winterScrollGear);
  setText('winter-disclosure-note', u.winterDisclosure);

  setText('top-eyebrow', u.topEyebrow);
  setText('top-callout-title', u.calloutTitle);
  setHtml('top-callout-sub', `<em>${u.calloutSub}</em>`);
  setText('top-badge-1', u.badgeOffline);
  setText('top-badge-2', u.badgeNoAcc);
  setText('top-badge-3', u.badgeDrivers);
  setText('top-download-btn', u.btnDownloadTop);

  setHtml('hero-title', u.heroTitleHtml);
  setText('hero-sub', u.heroSub);

  setText('step-1-title', u.step1Title);
  setText('step-1-pill', u.step1Pill);
  setText('lbl-battery', u.lblBattery);
  setText('lbl-efficiency', u.lblEfficiency);
  setText('lbl-current-soc', u.lblCurrentSoc);
  setText('lbl-target-soc', u.lblTargetSoc);
  setText('lbl-charger-level', u.lblChargerLevel);
  setText('lbl-wall-loss-note', u.lblWallLossNote);
  setText('lbl-home-rate', u.lblHomeRate);
  setText('lbl-dc-rate', u.lblDcRate);
  setText('lbl-monthly-dist', u.lblMonthlyDist);
  setText('lbl-fuel-section', u.lblFuelSection);
  setText('lbl-fuel-source', u.lblFuelSource);
  setText('lbl-gas-cons', u.lblGasCons);
  setText('lbl-gas-price', u.lblGasPrice);

  setText('step-2-title', u.step2Title);
  setText('step-2-pill', u.step2Pill);
  setText('lbl-energy-added', u.lblEnergyAdded);
  setText('lbl-charge-time', u.lblChargeTime);
  setText('lbl-home-charge', u.lblHomeCharge);
  setText('lbl-public-dc', u.lblPublicDc);
  setText('savings-eyebrow', u.savingsEyebrow);
  setText('btn-copy-summary', u.btnCopy);

  setText('bottom-eyebrow', u.bottomEyebrow);
  setText('bottom-callout-title', u.calloutTitle);
  setHtml('bottom-callout-sub', `<em>${u.calloutSub}</em>`);
  setText('bottom-badge-1', u.badgeOffline);
  setText('bottom-badge-2', u.badgeNoAcc);
  setText('bottom-badge-3', u.badgeDrivers);
  setText('bottom-download-btn', u.btnDownloadBottom);

  setText('gear-header-title', u.gearHeaderTitle);
  setText('gear-header-sub', u.gearHeaderSub);

  const disclosureHtml = `<strong>${u.disclosurePrefix}</strong> <em>${u.disclosureText}</em>`;
  setHtml('disclosure-top', disclosureHtml);
  setHtml('disclosure-bottom', disclosureHtml);
  setHtml('disclosure-footer', disclosureHtml);

  setText('faq-header-title', u.faqHeaderTitle);
  setText('faq-header-sub', u.faqHeaderSub);
  renderFaqCards();
  renderGearCatalog();
  if (state.winterMode) {
    highlightGearCards(['noco', 'l2'], false);
  }
  recalculateAll();
}

/**
 * Renders the FAQ section in the active language.
 */
function renderFaqCards() {
  const faqContainer = document.getElementById('faq-grid-container');
  if (!faqContainer) return;
  const loc = LOCALES[state.lang] || LOCALES.en;
  faqContainer.innerHTML = loc.ui.faqs
    .map(
      (f) => `
      <article class="faq-card">
        <h3>${f.q}</h3>
        <p>${f.a}</p>
      </article>
    `
    )
    .join('');
}

/**
 * Core calculation routine invoked on every slider/tab/preset/language/fuel input.
 */
function recalculateAll() {
  const loc = LOCALES[state.lang] || LOCALES.en;
  const activeFuel = loc.fuels[state.fuelType] || loc.fuels.gasoline;

  // Ensure Target SoC is always at least Current SoC + 5%
  if (state.currentSoc > 95) state.currentSoc = 95;
  if (state.targetSoc < 10) state.targetSoc = 10;
  if (state.targetSoc <= state.currentSoc) {
    state.targetSoc = Math.min(100, state.currentSoc + 5);
    if (state.targetSoc <= state.currentSoc) {
      state.currentSoc = Math.max(0, state.targetSoc - 5);
    }
  }

  const charger = CHARGER_LEVELS[state.chargerId] || CHARGER_LEVELS.l2_32a;
  const homeBaselineEfficiency = CHARGER_LEVELS.l2_32a.efficiency; // 0.913

  const socDelta = state.targetSoc - state.currentSoc;
  const packEnergyKwh = state.batteryKwh * (socDelta / 100);
  const wallEnergyKwh = packEnergyKwh / charger.efficiency;

  // Calculate Added Range & Monthly Energy based on Imperial (EN) or Metric (UK / DE)
  let addedDistance = 0;
  let sessionGasCost = 0;
  let monthlyPackKwh = 0;
  let monthlyGasCost = 0;

  if (loc.isMetric) {
    const kwhPer100 = Math.max(5.0, state.efficiencyKwhPer100Km);
    addedDistance = (packEnergyKwh / kwhPer100) * 100.0;
    sessionGasCost = (addedDistance / 100.0) * state.gasConsumption * state.gasPrice;
    monthlyPackKwh = (state.monthlyDistance / 100.0) * kwhPer100;
    monthlyGasCost = (state.monthlyDistance / 100.0) * state.gasConsumption * state.gasPrice;
  } else {
    const miPerKwh = Math.max(0.5, state.efficiencyMiPerKwh);
    addedDistance = packEnergyKwh * miPerKwh;
    sessionGasCost = (addedDistance / Math.max(1, state.gasConsumption)) * state.gasPrice;
    monthlyPackKwh = state.monthlyDistance / miPerKwh;
    monthlyGasCost = (state.monthlyDistance / Math.max(1, state.gasConsumption)) * state.gasPrice;
  }

  // Charging time for current selection & comparison time on L2 32A
  const chargingHours = calculateChargingHours(
    state.batteryKwh,
    state.currentSoc,
    state.targetSoc,
    charger
  );
  const l2ComparisonHours = calculateChargingHours(
    state.batteryKwh,
    state.currentSoc,
    state.targetSoc,
    CHARGER_LEVELS.l2_32a
  );

  // Single Session Cost Comparison
  const homeSessionEfficiency = charger.isDc ? homeBaselineEfficiency : charger.efficiency;
  const homeWallKwhForSession = packEnergyKwh / homeSessionEfficiency;
  const sessionHomeCost = homeWallKwhForSession * state.homeRate;
  const sessionDcCost = packEnergyKwh * state.dcRate;

  // Monthly & Annual Costs
  const monthlyHomeWallKwh = monthlyPackKwh / homeBaselineEfficiency;
  const monthlyHomeCost = monthlyHomeWallKwh * state.homeRate;
  const monthlyDcCost = monthlyPackKwh * state.dcRate;

  const monthlySavingsVsGas = Math.max(0, monthlyGasCost - monthlyHomeCost);
  const annualSavingsVsGas = Math.round(monthlySavingsVsGas * 12);
  const annualSavingsVsDc = Math.round(Math.max(0, (monthlyDcCost - monthlyHomeCost) * 12));

  // Update DOM Readouts for Controls
  const kwhLabel = state.lang === 'uk' ? 'кВт·год' : 'kWh';
  const kwLabel = state.lang === 'uk' ? 'кВт' : 'kW';
  const perMonthLabel = state.lang === 'uk' ? 'міс' : state.lang === 'de' ? 'Monat' : 'mo';

  setText('val-battery', `${state.batteryKwh} ${kwhLabel}`);
  if (loc.isMetric) {
    setText('val-efficiency', `${state.efficiencyKwhPer100Km.toFixed(1)} ${loc.effUnit}`);
  } else {
    setText('val-efficiency', `${state.efficiencyMiPerKwh.toFixed(1)} ${loc.effUnit}`);
  }
  setText('val-current-soc', `${state.currentSoc}%`);
  setText('val-target-soc', `${state.targetSoc}%`);
  setText('val-home-rate', `${formatMoney(state.homeRate)}/${kwhLabel}`);
  setText('val-dc-rate', `${formatMoney(state.dcRate)}/${kwhLabel}`);
  setText(
    'val-monthly-miles',
    `${state.monthlyDistance.toLocaleString('en-US')} ${loc.distUnit}/${perMonthLabel}`
  );

  const sliderCurrentSoc = document.getElementById('input-current-soc');
  const sliderTargetSoc = document.getElementById('input-target-soc');
  if (sliderCurrentSoc && Number(sliderCurrentSoc.value) !== state.currentSoc) {
    sliderCurrentSoc.value = state.currentSoc;
  }
  if (sliderTargetSoc && Number(sliderTargetSoc.value) !== state.targetSoc) {
    sliderTargetSoc.value = state.targetSoc;
  }

  // Update Live Results Dashboard
  const chargerLoc = charger.i18n[state.lang] || charger.i18n.en;
  const effPct = Math.round(charger.efficiency * 100);

  setText('res-energy-pack', `${packEnergyKwh.toFixed(1)} ${kwhLabel}`);
  if (state.lang === 'uk') {
    setText(
      'res-energy-sub',
      `${wallEnergyKwh.toFixed(1)} кВт·год з розетки (${effPct}% ККД) • +${Math.round(addedDistance)} км запасу ходу`
    );
  } else if (state.lang === 'de') {
    setText(
      'res-energy-sub',
      `${wallEnergyKwh.toFixed(1)} kWh ab Steckdose (${effPct}% Wirk.) • +${Math.round(addedDistance)} km Reichweite`
    );
  } else {
    setText(
      'res-energy-sub',
      `${wallEnergyKwh.toFixed(1)} kWh from wall (${effPct}% eff) • +${Math.round(addedDistance)} mi range`
    );
  }

  setText('res-time', formatDuration(chargingHours));
  setText(
    'res-time-sub',
    `${chargerLoc.label} (${charger.nominalKw} ${kwLabel}) • ${state.currentSoc}% → ${state.targetSoc}%`
  );

  // Warning states on Time Tile & Alert Pill
  const timeTile = document.getElementById('tile-charging-time');
  const alertL1 = document.getElementById('alert-l1-slow');
  const alertDcTaper = document.getElementById('alert-dc-taper');

  const isSlowL1 = state.chargerId === 'l1' || chargingHours > 12;
  if (timeTile) {
    timeTile.classList.toggle('warning-amber', isSlowL1);
  }
  if (alertL1) {
    alertL1.classList.toggle('visible', isSlowL1);
    const l1Dur = formatDuration(chargingHours);
    const l2Dur = formatDuration(l2ComparisonHours);
    if (state.lang === 'uk') {
      setHtml(
        'alert-l1-text',
        `<strong>Вузьке місце розетки 1.4 кВт (${l1Dur}):</strong> ККД падає до ~85%, оскільки бортова електроніка авто не спить добами. Зарядна станція Level 2 (32A) завершить цю сесію за <strong>${l2Dur}</strong>.`
      );
    } else if (state.lang === 'de') {
      setHtml(
        'alert-l1-text',
        `<strong>Schuko-/Level-1-Engpass (${l1Dur}):</strong> Der Wirkungsgrad sinkt auf ~85 %, da die Bordelektronik tagelang aktiv bleibt. Eine Level-2-Wallbox (32A) schafft diese Ladung in <strong>${l2Dur}</strong>.`
      );
    } else {
      setHtml(
        'alert-l1-text',
        `<strong>120V Level 1 Bottleneck (<span id="alert-l1-hours">${l1Dur}</span>):</strong> Wall-to-pack efficiency drops to ~85% because onboard electronics stay awake for days. A 240V Level 2 EVSE finishes this session in <strong><span id="alert-l2-hours">${l2Dur}</span></strong>.`
      );
    }
  }

  if (alertDcTaper) {
    alertDcTaper.classList.toggle('visible', charger.isDc && state.targetSoc > 80);
    if (state.lang === 'uk') {
      setHtml(
        'alert-dc-text',
        `<strong>Активне сповільнення DC після 80%:</strong> Вище 80% SoC потужність швидкісної зарядки падає зі ~120+ кВт до ~45 кВт для захисту батареї. Відключення на 80% економить час та гроші.`
      );
    } else if (state.lang === 'de') {
      setHtml(
        'alert-dc-text',
        `<strong>80% DC-Ladekurve (Taper Cliff) aktiv:</strong> Über 80 % SoC drosselt das BMS die Schnellladeleistung von ~120+ kW auf durchschnittlich ~45 kW zum Zellschutz. Ein Ladestopp bei 80 % spart Zeit und Geld.`
      );
    } else {
      setHtml(
        'alert-dc-text',
        `<strong>80% DC Taper Cliff Active:</strong> Above 80% SoC, DC fast-charging power drops from ~120+ kW down to ~45 kW average to protect cell longevity. Unplugging at 80% saves time and money.`
      );
    }
  }

  // Single Session Cost Section Title & Readouts
  setText(
    'lbl-session-comparison',
    `${loc.ui.lblSessionComparison} (${state.currentSoc}% → ${state.targetSoc}%)`
  );
  setText('lbl-eq-gas', activeFuel.cardLabel);
  setText('res-cost-home', formatMoney(sessionHomeCost));
  setText('res-cost-home-note', `@ ${formatMoney(state.homeRate)}/${kwhLabel}`);
  setText('res-cost-dc', formatMoney(sessionDcCost));
  setText('res-cost-dc-note', `@ ${formatMoney(state.dcRate)}/${kwhLabel}`);
  setText('res-cost-gas', formatMoney(sessionGasCost));

  if (state.lang === 'uk') {
    setText('res-cost-gas-note', `${state.gasConsumption} л/100км @ ${formatMoney(state.gasPrice)}/л`);
  } else if (state.lang === 'de') {
    setText('res-cost-gas-note', `${state.gasConsumption} L/100km @ ${formatMoney(state.gasPrice)}/L`);
  } else {
    setText('res-cost-gas-note', `${state.gasConsumption} MPG @ ${formatMoney(state.gasPrice)}/gal`);
  }

  // Viral Savings Headline & Subline
  const annualStr = formatMoneyInt(annualSavingsVsGas);
  const monthlyStr = formatMoneyInt(monthlySavingsVsGas);
  const dcSavStr = formatMoneyInt(annualSavingsVsDc);
  const moHomeStr = formatMoneyInt(monthlyHomeCost);
  const moGasStr = formatMoneyInt(monthlyGasCost);

  const shareParams = [];
  if (state.lang !== 'en') shareParams.push(`lang=${state.lang}`);
  if (state.winterMode) shareParams.push('preset=winter20F');
  const shareUrl = shareParams.length > 0 ? `${SITE_URL}/?${shareParams.join('&')}` : SITE_URL;
  const winterPrefix = state.winterMode ? '❄️ 20°F (-7°C) • ' : '';

  if (state.lang === 'uk') {
    setHtml(
      'savings-headline',
      `Ви економите <span class="mono-emerald" id="res-annual-savings">${annualStr}</span> / рік (<span id="res-monthly-savings">${monthlyStr}</span> / міс), заряджаючись вдома замість ${activeFuel.vsLabel}`
    );
    setText(
      'res-dc-savings-sub',
      `Та ще ${dcSavStr}/рік економії порівняно з публічними DC-станціями (${moHomeStr}/міс вдома проти ${moGasStr}/міс на пальне)`
    );
    state.lastSummaryText =
      `⚡ ${winterPrefix}Моя математика зарядки EV: Додавання ${Math.round(packEnergyKwh)} кВт·год (${state.currentSoc}%→${state.targetSoc}%) коштує лише ${formatMoney(sessionHomeCost)} вдома (${formatMoney(state.homeRate)}/кВт·год) проти ${formatMoney(sessionDcCost)} на DC Fast та ${formatMoney(sessionGasCost)} (${activeFuel.cardLabel}). Річна економія вдома: ${annualStr}/рік! Розраховано в EV Charging Cost Calculator: ${shareUrl}`;
  } else if (state.lang === 'de') {
    setHtml(
      'savings-headline',
      `Sie sparen <span class="mono-emerald" id="res-annual-savings">${annualStr}</span> / Jahr (<span id="res-monthly-savings">${monthlyStr}</span> / Monat) beim Heimladen vs. ${activeFuel.vsLabel}`
    );
    setText(
      'res-dc-savings-sub',
      `Plus ${dcSavStr}/Jahr Ersparnis zu Hause gegenüber öffentlichen DC-Schnellladern (${moHomeStr}/Monat Strom vs. ${moGasStr}/Monat ${activeFuel.vsLabel})`
    );
    state.lastSummaryText =
      `⚡ ${winterPrefix}Meine E-Auto-Laderechnung: ${Math.round(packEnergyKwh)} kWh nachladen (${state.currentSoc}%→${state.targetSoc}%) kostet zu Hause nur ${formatMoney(sessionHomeCost)} (${formatMoney(state.homeRate)}/kWh) vs. ${formatMoney(sessionDcCost)} am DC-Schnelllader vs. ${formatMoney(sessionGasCost)} (${activeFuel.vsLabel}). Jährliche Ersparnis: ${annualStr}/Jahr! Berechnet mit EV Charging Cost Calculator: ${shareUrl}`;
  } else {
    setHtml(
      'savings-headline',
      `You save <span class="mono-emerald" id="res-annual-savings">${annualStr}</span> / year (<span id="res-monthly-savings">${monthlyStr}</span> / mo) charging at home vs. ${activeFuel.vsLabel}`
    );
    setText(
      'res-dc-savings-sub',
      `Plus you save ${dcSavStr}/yr charging at home vs. public DC Fast stations (${moHomeStr}/mo home vs. ${moGasStr}/mo ${activeFuel.vsLabel})`
    );
    state.lastSummaryText =
      `⚡ ${winterPrefix}My EV Charging Math: Adding ${Math.round(packEnergyKwh)} kWh (${state.currentSoc}%→${state.targetSoc}%) costs just ${formatMoney(sessionHomeCost)} at home (${formatMoney(state.homeRate)}/kWh) vs ${formatMoney(sessionDcCost)} at DC Fast vs ${formatMoney(sessionGasCost)} on ${activeFuel.vsLabel}. Annual home charging savings: ${annualStr}/yr! Calculated via EV Charging Cost Calculator: ${shareUrl}`;
  }

  // Update Dynamic Contextual Affiliate Trigger
  updateContextualTrigger(chargingHours, l2ComparisonHours);
}

/**
 * Updates the Pain-Point Hardware Trigger banner directly below calculator results.
 */
function updateContextualTrigger(chargingHours, l2ComparisonHours) {
  const card = document.getElementById('pain-trigger-card');
  const titleEl = document.getElementById('pain-trigger-title');
  const descEl = document.getElementById('pain-trigger-desc');
  const ctaEl = document.getElementById('pain-trigger-cta');
  const directAmazonEl = document.getElementById('pain-trigger-amazon-direct');

  if (!card || !titleEl || !descEl || !ctaEl) return;

  card.classList.remove('mode-l1', 'mode-dcfc', 'mode-l2', 'mode-winter');
  const lang = state.lang;
  const loc = LOCALES[lang] || LOCALES.en;

  if (state.winterMode && state.chargerId !== 'dcfc') {
    card.classList.add('mode-winter');
    ctaEl.setAttribute('href', '#gear');
    ctaEl.dataset.highlightTarget = 'noco,l2';
    titleEl.textContent = loc.ui.winterTriggerTitle;
    descEl.textContent = loc.ui.winterTriggerDesc;
    ctaEl.textContent = loc.ui.winterTriggerCta;
    if (directAmazonEl) {
      const nocoItem = GEAR_CATALOG.find((item) => item.id === 'noco') || GEAR_CATALOG[4];
      directAmazonEl.href = nocoItem.primaryUrl;
      directAmazonEl.textContent = loc.ui.winterTriggerDirect;
    }
    return;
  }

  if (state.chargerId === 'l1' || chargingHours > 10) {
    const roundedHours = Math.max(10, Math.round(chargingHours));
    card.classList.add('mode-l1');
    ctaEl.setAttribute('href', '#gear');
    ctaEl.dataset.highlightTarget = 'l2';

    if (lang === 'uk') {
      titleEl.textContent = `⚠️ Чекаєте ${roundedHours}+ годин від звичайної розетки?`;
      descEl.textContent = `Портативна станція Level 2 на 32A/40A скорочує цю саму сесію до ~${l2ComparisonHours.toFixed(1)} год і дозволяє повністю вкластися в дешевий нічний тариф (23:00–07:00).`;
      ctaEl.textContent = 'Переглянути станції Level 2 ↓';
      if (directAmazonEl) {
        directAmazonEl.href = GEAR_CATALOG[0].primaryUrl;
        directAmazonEl.textContent = 'Lectron 40A Level 2 на Amazon ↗';
      }
    } else if (lang === 'de') {
      titleEl.textContent = `⚠️ Über ${roundedHours}+ Stunden an der normalen Steckdose warten?`;
      descEl.textContent = `Eine 32A/40A Level-2-Wallbox verkürzt genau diesen Ladevorgang auf ~${l2ComparisonHours.toFixed(1)} Stunden — ideal für günstige Nachtstrom-Zeitfenster.`;
      ctaEl.textContent = 'Geprüfte Level-2-Ladegeräte ansehen ↓';
      if (directAmazonEl) {
        directAmazonEl.href = GEAR_CATALOG[0].primaryUrl;
        directAmazonEl.textContent = 'Lectron 40A Level 2 auf Amazon ↗';
      }
    } else {
      titleEl.textContent = `⚠️ Waiting ${roundedHours}+ hours on a 120V outlet?`;
      descEl.textContent = `A portable 32A/40A Level 2 charger (NEMA 14-50) cuts this exact session down to ~${l2ComparisonHours.toFixed(1)} hours and lets you fit 100% of your charging into cheap off-peak night hours.`;
      ctaEl.textContent = 'See Tested Level 2 Home Chargers ↓';
      if (directAmazonEl) {
        directAmazonEl.href = GEAR_CATALOG[0].primaryUrl;
        directAmazonEl.textContent = 'View Lectron 40A Level 2 on Amazon ↗';
      }
    }
  } else if (state.chargerId === 'dcfc') {
    card.classList.add('mode-dcfc');
    ctaEl.setAttribute('href', '#gear');
    ctaEl.dataset.highlightTarget = 'nacs';

    if (lang === 'uk') {
      titleEl.textContent = `⚡ Платите ${formatMoney(state.dcRate)}+/кВт·год або шукаєте вільні CCS-конектори?`;
      descEl.textContent = 'Заряджайтеся вдома втричі дешевше зі станцією Level 2 або відкрийте доступ до 15 000+ надійних Tesla Supercharger у подорожах із сертифікованим адаптером NACS-to-CCS1.';
      ctaEl.textContent = 'Переглянути адаптери NACS Supercharger ↓';
      if (directAmazonEl) {
        directAmazonEl.href = GEAR_CATALOG[2].primaryUrl;
        directAmazonEl.textContent = 'Lectron Vortex NACS на Amazon ↗';
      }
    } else if (lang === 'de') {
      titleEl.textContent = `⚡ Zahlen Sie ${formatMoney(state.dcRate)}+/kWh an öffentlichen Schnellladern?`;
      descEl.textContent = 'Laden Sie zu Hause 3x günstiger mit einer eigenen Wallbox oder nutzen Sie unterwegs über 15.000 zuverlässige Tesla Supercharger mit einem UL-geprüften NACS-zu-CCS-Adapter.';
      ctaEl.textContent = 'NACS Supercharger-Adapter ansehen ↓';
      if (directAmazonEl) {
        directAmazonEl.href = GEAR_CATALOG[2].primaryUrl;
        directAmazonEl.textContent = 'Lectron Vortex NACS auf Amazon ↗';
      }
    } else {
      titleEl.textContent = `⚡ Paying ${formatMoney(state.dcRate)}+/kWh or hunting for working CCS plugs?`;
      descEl.textContent = 'Charge at home for 3x less with a Level 2 EVSE, or unlock 15,000+ reliable Tesla Superchargers on road trips with a UL-tested NACS-to-CCS1 adapter.';
      ctaEl.textContent = 'View NACS Supercharger Adapters ↓';
      if (directAmazonEl) {
        directAmazonEl.href = GEAR_CATALOG[2].primaryUrl;
        directAmazonEl.textContent = 'View Lectron Vortex NACS on Amazon ↗';
      }
    }
  } else {
    card.classList.add('mode-l2');
    ctaEl.setAttribute('href', '#gear');
    ctaEl.dataset.highlightTarget = 'obd2';

    if (lang === 'uk') {
      titleEl.textContent = '🔋 Скільки реальної ємності вже втратила ваша батарея?';
      descEl.textContent = 'Підключіть Bluetooth BLE OBD2-сканер до iOS-додатка EV Charging Cost Calculator, щоб вести журнал реального стану здоров’я батареї (SOH %) та експортувати верифікований PDF-сертифікат.';
      ctaEl.textContent = 'Переглянути сумісні OBD2-сканери ↓';
      if (directAmazonEl) {
        directAmazonEl.href = GEAR_CATALOG[1].primaryUrl;
        directAmazonEl.textContent = 'OBDLink CX BLE на Amazon ↗';
      }
    } else if (lang === 'de') {
      titleEl.textContent = '🔋 Wie viel Kapazität hat Ihre Batterie wirklich verloren?';
      descEl.textContent = 'Koppeln Sie einen Bluetooth-BLE-OBD2-Scanner mit der EV Charging Cost Calculator iOS-App, um Ihren echten State of Health (SOH %) zu protokollieren und ein offizielles Batterie-PDF-Zertifikat zu exportieren.';
      ctaEl.textContent = 'Kompatible OBD2-Scanner ansehen ↓';
      if (directAmazonEl) {
        directAmazonEl.href = GEAR_CATALOG[1].primaryUrl;
        directAmazonEl.textContent = 'OBDLink CX BLE auf Amazon ↗';
      }
    } else {
      titleEl.textContent = '🔋 How much capacity has your battery actually lost?';
      descEl.textContent = 'Pair a Bluetooth BLE OBD2 scanner with the EV Charging Cost Calculator iOS app to log your real State of Health (SOH %) and export a verified Battery Health PDF Certificate.';
      ctaEl.textContent = 'See Compatible OBD2 Scanners ↓';
      if (directAmazonEl) {
        directAmazonEl.href = GEAR_CATALOG[1].primaryUrl;
        directAmazonEl.textContent = 'View OBDLink CX BLE on Amazon ↗';
      }
    }
  }
}

/**
 * Renders the #gear Recommended EV Gear Hub cards from GEAR_CATALOG in the active language.
 */
function renderGearCatalog() {
  const container = document.getElementById('gear-grid-container');
  if (!container) return;

  const loc = LOCALES[state.lang] || LOCALES.en;
  const highlightBannerText = loc.ui.gearHighlightBanner;

  container.innerHTML = GEAR_CATALOG.map((item) => {
    const t = item.i18n[state.lang] || item.i18n.en;
    const relAttr = item.isAffiliate
      ? 'noopener noreferrer sponsored'
      : 'noopener noreferrer';

    const secondaryBtnHtml =
      item.secondaryUrl && t.secondaryCtaText
        ? `<a href="${item.secondaryUrl}" target="_blank" rel="${relAttr}" class="gear-btn secondary">${t.secondaryCtaText}</a>`
        : '';

    const primaryBtnClass = item.isAffiliate ? 'gear-btn' : 'gear-btn appstore';
    const iconHtml = item.iconImg
      ? `<img src="${item.iconImg}" alt="${t.title}" width="36" height="36" style="border-radius: 9px; border: 1px solid rgba(0, 216, 246, 0.35); flex-shrink: 0;">`
      : `<span class="gear-category-icon" aria-hidden="true">${item.icon}</span>`;

    return `
      <article class="gear-card" id="gear-card-${item.id}" data-gear-id="${item.id}">
        <div>
          <div class="gear-highlight-banner">${highlightBannerText}</div>
          <div class="gear-badge-row">
            ${iconHtml}
            <span class="gear-badge ${item.badgeStyle === 'cyan' ? 'cyan' : ''}">${t.badge}</span>
          </div>
          <h3 class="gear-title">${t.title}</h3>
          <div class="gear-model">${t.model}</div>
          <p class="gear-why">${t.why}</p>
        </div>
        <div class="gear-cta-group">
          <a href="${item.primaryUrl}" target="_blank" rel="${relAttr}" class="${primaryBtnClass}">
            ${t.primaryCtaText}
          </a>
          ${secondaryBtnHtml}
        </div>
      </article>
    `;
  }).join('');
}

/**
 * Highlights one or multiple gear cards (l2, obd2, nacs, anker, noco, viofo, ios_app) and optionally scrolls to the first match.
 */
function highlightGearCards(gearIds, shouldScroll = true) {
  const normalizedIds = (Array.isArray(gearIds) ? gearIds : [gearIds])
    .map((id) => (id || '').toLowerCase().trim())
    .filter(Boolean);
  if (normalizedIds.length === 0) return;

  const allCards = document.querySelectorAll('.gear-card');
  allCards.forEach((card) => card.classList.remove('highlighted'));

  let firstTarget = null;
  normalizedIds.forEach((id) => {
    const targetCard = document.getElementById(`gear-card-${id}`);
    if (targetCard) {
      targetCard.classList.add('highlighted');
      if (!firstTarget) firstTarget = targetCard;
    }
  });

  if (firstTarget && shouldScroll) {
    setTimeout(() => {
      firstTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  }
}

/**
 * Backwards-compatible helper supporting single IDs or comma-separated lists (e.g., "noco,l2").
 */
function highlightGearCard(gearId, shouldScroll = true) {
  const parts = String(gearId || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  highlightGearCards(parts, shouldScroll);
}

/**
 * Enables or disables the 20°F (-7°C) winter preset (?preset=winter20F) with NOCO GB40 + Lectron L2 focus.
 */
function applyWinterPreset(enable, updateUrl = true, resetToDefaultPreset = true) {
  const loc = LOCALES[state.lang] || LOCALES.en;
  const winterBanner = document.getElementById('winter-preset-banner');
  const winterToggleBtn = document.getElementById('btn-winter-preset');
  const batInput = document.getElementById('input-battery');
  const effInput = document.getElementById('input-efficiency');
  const currentSocInput = document.getElementById('input-current-soc');
  const targetSocInput = document.getElementById('input-target-soc');

  if (enable) {
    state.winterMode = true;
    state.presetId = 'custom';
    state.batteryKwh = 75;
    state.efficiencyMiPerKwh = 2.6;
    state.efficiencyKwhPer100Km = 24.0;
    state.currentSoc = 15;
    state.targetSoc = 85;
    activateCustomPresetChip();

    if (batInput) batInput.value = state.batteryKwh;
    if (effInput) effInput.value = loc.isMetric ? state.efficiencyKwhPer100Km : state.efficiencyMiPerKwh;
    if (currentSocInput) currentSocInput.value = state.currentSoc;
    if (targetSocInput) targetSocInput.value = state.targetSoc;

    if (winterBanner) winterBanner.classList.add('visible');
    if (winterToggleBtn) {
      winterToggleBtn.classList.add('active');
      winterToggleBtn.setAttribute('aria-pressed', 'true');
      winterToggleBtn.textContent = loc.ui.btnWinterPresetActive;
    }

    highlightGearCards(['noco', 'l2'], false);

    if (updateUrl && typeof window !== 'undefined' && window.history && window.history.replaceState) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('preset', 'winter20F');
        window.history.replaceState({}, '', url.toString());
      } catch (_) {}
    }
  } else {
    state.winterMode = false;
    if (winterBanner) winterBanner.classList.remove('visible');
    if (winterToggleBtn) {
      winterToggleBtn.classList.remove('active');
      winterToggleBtn.setAttribute('aria-pressed', 'false');
      winterToggleBtn.textContent = loc.ui.btnWinterPreset;
    }

    document.querySelectorAll('.gear-card').forEach((card) => card.classList.remove('highlighted'));

    if (resetToDefaultPreset) {
      const defPreset = EV_PRESETS.tesla_my_m3;
      state.presetId = 'tesla_my_m3';
      state.batteryKwh = defPreset.batteryKwh;
      state.efficiencyMiPerKwh = defPreset.efficiencyMiPerKwh;
      state.efficiencyKwhPer100Km = defPreset.efficiencyKwhPer100Km;
      state.currentSoc = 20;
      state.targetSoc = 80;

      document.querySelectorAll('.preset-chip').forEach((b) =>
        b.classList.toggle('active', b.dataset.preset === 'tesla_my_m3')
      );
      if (batInput) batInput.value = state.batteryKwh;
      if (effInput) effInput.value = loc.isMetric ? state.efficiencyKwhPer100Km : state.efficiencyMiPerKwh;
      if (currentSocInput) currentSocInput.value = state.currentSoc;
      if (targetSocInput) targetSocInput.value = state.targetSoc;
    }

    if (updateUrl && typeof window !== 'undefined' && window.history && window.history.replaceState) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.delete('preset');
        window.history.replaceState({}, '', url.toString());
      } catch (_) {}
    }
  }

  recalculateAll();
}

/**
 * Displays a top comparison teaser banner when opened via shared viral receipt (?ev100=&ice100=&cur=&lang=).
 */
function renderSharedTeaserBanner(ev100, ice100, cur, lang) {
  const container = document.querySelector('.hero-section .container');
  if (!container) return;

  let existing = document.getElementById('shared-teaser-banner');
  if (!existing) {
    existing = document.createElement('div');
    existing.id = 'shared-teaser-banner';
    existing.className = 'shared-teaser-banner';
    container.insertBefore(existing, container.firstChild);
  }

  const currencyStr = cur || (lang === 'uk' ? '₴' : '$');
  let titleText = '';
  let subText = '';
  let ctaText = '';

  if (lang === 'uk') {
    titleText = `⚡ Порівняння від друга: Електромобіль витрачає ${ev100} ${currencyStr} / 100 км проти ${ice100} ${currencyStr} на пальному!`;
    subText = 'Розрахуйте своє авто нижче або відкрийте 3-річну окупність, нічний таймер та журнал SOH у безкоштовному додатку EV Charging Cost Calculator.';
    ctaText = ' Завантажити в App Store';
  } else if (lang === 'de') {
    titleText = `⚡ E-Auto-Vergleich von Freunden: ${ev100} ${currencyStr} / 100 km vs. ${ice100} ${currencyStr} für Kraftstoff!`;
    subText = 'Berechnen Sie Ihr Fahrzeug unten oder nutzen Sie den 3-Jahres-ROI, Nachttarif-Timer & SOH-Log in der kostenlosen EV Charging Cost Calculator App.';
    ctaText = ' Im App Store laden';
  } else {
    titleText = `⚡ Friend's comparison: EV costs ${ev100} ${currencyStr} / 100 km vs ${ice100} ${currencyStr} on fuel!`;
    subText = 'Calculate your car below, or unlock 3-Year ROI, Night Tariff Timer & SOH Log in the free EV Charging Cost Calculator app.';
    ctaText = ' Download on App Store';
  }

  existing.style.display = 'flex';
  existing.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.18), rgba(15, 23, 42, 0.95))';
  existing.style.border = '1px solid rgba(16, 185, 129, 0.45)';
  existing.style.borderRadius = '14px';
  existing.style.padding = '16px 20px';
  existing.style.marginBottom = '20px';
  existing.style.alignItems = 'center';
  existing.style.justifyContent = 'space-between';
  existing.style.gap = '16px';
  existing.style.flexWrap = 'wrap';

  existing.innerHTML = `
    <div style="flex: 1; min-width: 260px;">
      <div style="font-size: 11px; font-weight: 800; color: #10b981; letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 4px;">
        ⚡ Friend's Shared Cost Teaser
      </div>
      <div style="font-size: 15px; font-weight: 700; color: #ffffff; margin-bottom: 4px;">
        ${titleText}
      </div>
      <div style="font-size: 12.5px; color: rgba(255, 255, 255, 0.75); line-height: 1.4;">
        ${subText}
      </div>
    </div>
    <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
      <a href="${APP_STORE_URL}" target="_blank" rel="noopener noreferrer" class="appstore-btn" style="white-space: nowrap; padding: 10px 16px; font-size: 13px; font-weight: 700;">
        ${ctaText}
      </a>
    </div>
  `;
}

/**
 * Parses URL query parameters (?lang=en|uk|de & ?highlight=l2|obd2|nacs|anker|noco|viofo & ?ev100=&ice100=&cur=) and hashes (#gear, #calculator).
 */
function handleDeepLinksOnLoad() {
  const params = new URLSearchParams(window.location.search);
  const langParam = (params.get('lang') || '').toLowerCase().trim();
  const presetParam = (params.get('preset') || '').toLowerCase().trim();
  const highlightParam = params.get('highlight');
  const ev100Param = params.get('ev100');
  const ice100Param = params.get('ice100');
  const curParam = (params.get('cur') || '').toUpperCase().trim();
  const hash = window.location.hash;

  let initialLang = 'en';
  if (['en', 'uk', 'de'].includes(langParam)) {
    initialLang = langParam;
  } else if (langParam === 'ua') {
    initialLang = 'uk';
  } else {
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('evsavings_lang') : null;
      if (saved && ['en', 'uk', 'de'].includes(saved)) {
        initialLang = saved;
      }
    } catch (_) {}
  }

  setLanguage(initialLang, false);

  if (presetParam === 'winter20f' || presetParam === 'winter') {
    applyWinterPreset(true, false);
  }

  if (ev100Param && ice100Param) {
    renderSharedTeaserBanner(ev100Param, ice100Param, curParam, initialLang);
  }

  if (highlightParam) {
    highlightGearCard(highlightParam, true);
  } else if (hash === '#gear') {
    if (state.winterMode) {
      highlightGearCards(['noco', 'l2'], true);
    } else {
      const gearSection = document.getElementById('gear');
      if (gearSection) {
        setTimeout(() => {
          gearSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    }
  }
}

/**
 * Copies the formatted EV savings summary to the clipboard with fallback.
 */
async function copySavingsSummary() {
  const btn = document.getElementById('btn-copy-summary');
  if (!state.lastSummaryText) return;

  let copiedOk = false;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(state.lastSummaryText);
      copiedOk = true;
    } catch (_) {
      copiedOk = false;
    }
  }

  if (!copiedOk) {
    const textarea = document.createElement('textarea');
    textarea.value = state.lastSummaryText;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      copiedOk = true;
    } catch (_) {
      copiedOk = false;
    }
    document.body.removeChild(textarea);
  }

  if (btn && copiedOk) {
    const loc = LOCALES[state.lang] || LOCALES.en;
    btn.classList.add('copied');
    btn.textContent = loc.ui.btnCopied;
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.textContent = loc.ui.btnCopy;
    }, 2600);
  }
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function setHtml(id, html) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
}

function attachQuickRateListeners() {
  const homeRateInput = document.getElementById('input-home-rate');
  const quickRateBtns = document.querySelectorAll('.quick-rate-btn');
  quickRateBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const rateVal = Number(btn.dataset.rate);
      state.homeRate = rateVal;
      if (homeRateInput) homeRateInput.value = rateVal;
      quickRateBtns.forEach((b) => b.classList.toggle('active', b === btn));
      recalculateAll();
    });
  });
}

function attachQuickDcListeners() {
  const dcRateInput = document.getElementById('input-dc-rate');
  const quickDcBtns = document.querySelectorAll('.quick-dc-btn');
  quickDcBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const dcVal = Number(btn.dataset.dcRate);
      state.dcRate = dcVal;
      if (dcRateInput) dcRateInput.value = dcVal;
      quickDcBtns.forEach((b) => b.classList.toggle('active', b === btn));
      recalculateAll();
    });
  });
}

/**
 * Attaches all DOM event listeners for instant oninput responsiveness.
 */
function initCalculatorEvents() {
  // 0. Language Switcher Buttons
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.lang;
      if (targetLang) {
        setLanguage(targetLang, true);
      }
    });
  });

  // 1. Vehicle Preset Chips
  const presetButtons = document.querySelectorAll('.preset-chip');
  presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const presetKey = btn.dataset.preset;
      const preset = EV_PRESETS[presetKey];
      if (!preset) return;

      state.presetId = presetKey;
      presetButtons.forEach((b) => b.classList.toggle('active', b === btn));

      if (presetKey !== 'custom') {
        if (state.winterMode) {
          applyWinterPreset(false, true, false);
        }
        state.batteryKwh = preset.batteryKwh;
        state.efficiencyMiPerKwh = preset.efficiencyMiPerKwh;
        state.efficiencyKwhPer100Km = preset.efficiencyKwhPer100Km;
        const batInput = document.getElementById('input-battery');
        const effInput = document.getElementById('input-efficiency');
        const loc = LOCALES[state.lang] || LOCALES.en;
        if (batInput) batInput.value = state.batteryKwh;
        if (effInput) {
          effInput.value = loc.isMetric ? state.efficiencyKwhPer100Km : state.efficiencyMiPerKwh;
        }
      }
      recalculateAll();
    });
  });

  // 2. Battery Capacity & Efficiency Sliders
  const batInput = document.getElementById('input-battery');
  if (batInput) {
    batInput.addEventListener('input', (e) => {
      state.batteryKwh = Number(e.target.value) || 75;
      activateCustomPresetChip();
      recalculateAll();
    });
  }

  const effInput = document.getElementById('input-efficiency');
  if (effInput) {
    effInput.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      const loc = LOCALES[state.lang] || LOCALES.en;
      if (loc.isMetric) {
        state.efficiencyKwhPer100Km = val || 18.0;
        state.efficiencyMiPerKwh = Number((62.1371 / state.efficiencyKwhPer100Km).toFixed(1));
      } else {
        state.efficiencyMiPerKwh = val || 3.5;
        state.efficiencyKwhPer100Km = Number((62.1371 / state.efficiencyMiPerKwh).toFixed(1));
      }
      activateCustomPresetChip();
      recalculateAll();
    });
  }

  // 3. Current SoC & Target SoC Sliders
  const currentSocInput = document.getElementById('input-current-soc');
  if (currentSocInput) {
    currentSocInput.addEventListener('input', (e) => {
      state.currentSoc = Number(e.target.value);
      if (state.currentSoc >= state.targetSoc) {
        state.targetSoc = Math.min(100, state.currentSoc + 5);
      }
      recalculateAll();
    });
  }

  const targetSocInput = document.getElementById('input-target-soc');
  if (targetSocInput) {
    targetSocInput.addEventListener('input', (e) => {
      state.targetSoc = Number(e.target.value);
      if (state.targetSoc <= state.currentSoc) {
        state.currentSoc = Math.max(0, state.targetSoc - 5);
      }
      recalculateAll();
    });
  }

  // 4. Charger Level Tabs
  const chargerTabs = document.querySelectorAll('.charger-tab');
  chargerTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const levelId = tab.dataset.charger;
      if (!CHARGER_LEVELS[levelId]) return;
      state.chargerId = levelId;
      chargerTabs.forEach((t) => t.classList.toggle('active', t === tab));
      recalculateAll();
    });
  });

  // 5. Electricity & Gas Rate Inputs
  const homeRateInput = document.getElementById('input-home-rate');
  if (homeRateInput) {
    homeRateInput.addEventListener('input', (e) => {
      state.homeRate = Number(e.target.value);
      const quickRateBtns = document.querySelectorAll('.quick-rate-btn');
      quickRateBtns.forEach((b) =>
        b.classList.toggle('active', Math.abs(Number(b.dataset.rate) - state.homeRate) < 0.005)
      );
      recalculateAll();
    });
  }

  attachQuickRateListeners();

  const dcRateInput = document.getElementById('input-dc-rate');
  if (dcRateInput) {
    dcRateInput.addEventListener('input', (e) => {
      state.dcRate = Number(e.target.value);
      const quickDcBtns = document.querySelectorAll('.quick-dc-btn');
      quickDcBtns.forEach((b) =>
        b.classList.toggle('active', Math.abs(Number(b.dataset.dcRate) - state.dcRate) < 0.005)
      );
      recalculateAll();
    });
  }

  attachQuickDcListeners();

  const monthlyMilesInput = document.getElementById('input-monthly-miles');
  if (monthlyMilesInput) {
    monthlyMilesInput.addEventListener('input', (e) => {
      state.monthlyDistance = Number(e.target.value);
      recalculateAll();
    });
  }

  // 5b. Fuel Type Selector Tabs (Gasoline / Diesel / Autogas LPG)
  const fuelTabs = document.querySelectorAll('.fuel-tab');
  fuelTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const fType = tab.dataset.fuel;
      if (fType) {
        selectFuelType(fType, true);
      }
    });
  });

  const gasMpgInput = document.getElementById('input-gas-mpg');
  if (gasMpgInput) {
    gasMpgInput.addEventListener('input', (e) => {
      state.gasConsumption = Math.max(2, Math.min(100, Number(e.target.value) || 28));
      recalculateAll();
    });
  }

  const gasPriceInput = document.getElementById('input-gas-price');
  if (gasPriceInput) {
    gasPriceInput.addEventListener('input', (e) => {
      state.gasPrice = Math.max(0.5, Math.min(200, Number(e.target.value) || 3.5));
      recalculateAll();
    });
  }

  // 6. Copy Summary Button
  const copyBtn = document.getElementById('btn-copy-summary');
  if (copyBtn) {
    copyBtn.addEventListener('click', copySavingsSummary);
  }

  // 7. Contextual Trigger CTA Button -> Highlight Gear Card(s)
  const triggerCta = document.getElementById('pain-trigger-cta');
  if (triggerCta) {
    triggerCta.addEventListener('click', (e) => {
      const targetId = triggerCta.dataset.highlightTarget;
      if (targetId) {
        e.preventDefault();
        highlightGearCard(targetId, true);
      }
    });
  }

  // 8. Winter 20°F Preset Toggle, Reset & Gear Comparison Scroll
  const winterToggleBtn = document.getElementById('btn-winter-preset');
  if (winterToggleBtn) {
    winterToggleBtn.addEventListener('click', () => {
      applyWinterPreset(!state.winterMode, true);
    });
  }

  const winterResetBtn = document.getElementById('btn-winter-reset');
  if (winterResetBtn) {
    winterResetBtn.addEventListener('click', () => {
      applyWinterPreset(false, true);
    });
  }

  const winterScrollGear = document.getElementById('winter-scroll-gear');
  if (winterScrollGear) {
    winterScrollGear.addEventListener('click', (e) => {
      e.preventDefault();
      highlightGearCards(['noco', 'l2'], true);
    });
  }
}

function activateCustomPresetChip() {
  state.presetId = 'custom';
  const presetButtons = document.querySelectorAll('.preset-chip');
  presetButtons.forEach((b) =>
    b.classList.toggle('active', b.dataset.preset === 'custom')
  );
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  renderGearCatalog();
  renderFaqCards();
  initCalculatorEvents();
  handleDeepLinksOnLoad();
});
