import { createContext, useContext, useState, useEffect } from "react";
import grandLevantImg from "../assets/Screenshot 2026-11-24 161021.png";
import alHareefImg from "../assets/alhareef.webp";

const blackPearlImg =
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80";

const locationCafeImg =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80";

const nightsbridgeCafeImg =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80";

const businessServicesImg =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80";

const rzmContractingImg =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80";

const shippingClearingImg =
  "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80";

const whoovContractingImg =
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80";

const nstGeneralTradingImg =
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80";

const translations = {
  ar: {
    brand: {
      enName: "HAMDAN GROUP",
      arName: "مجموعة حمدان",
    },
    nav: {
      home: "الرئيسية",
      about: "عن المجموعة",
      companies: "شركاتنا",
      contact: "تواصل معنا",
      langBtn: "EN",
      sectors: [
        {
          id: "grand-levant",
          title: "جراند ليفانت جورميه",
          subtitle: "مطعم ومطبخ شامي وأطباق رئيسية ومشويات (24 ساعة)",
          href: "/companies/grand-levant",
        },
        {
          id: "black-pearl-cafe",
          title: "بلاك بيرل كافيه",
          subtitle: "كافيه، مشويات، باستا، بيتزا وحلويات (24 ساعة)",
          href: "/companies/black-pearl-cafe",
        },
        {
          id: "location-cafe",
          title: "كافيه ومطعم لوكيشن",
          subtitle: "مطعم، قهوة مختصة، مشروبات باردة وحلويات (24 ساعة)",
          href: "/companies/location-cafe",
        },
        {
          id: "nightsbridge-cafe",
          title: "نايتسبريدج كافيه",
          subtitle: "NIGHTSBRIDGE CAFE — ضيافة وقهوة مختصة (24 ساعة)",
          href: "/companies/nightsbridge-cafe",
        },
        {
          id: "hamdan-business-services",
          title: "حمدان لخدمات رجال الأعمال",
          subtitle: "تأسيس الشركات وتخليص المعاملات الحكومية",
          href: "/companies/hamdan-business-services",
        },
        {
          id: "rzm-contracting",
          title: "آر زد إم للمقاولات",
          subtitle: "المقاولات العامة وأعمال البناء والتشطيبات",
          href: "/companies/rzm-contracting",
        },
        {
          id: "al-hareef-auto",
          title: "درب الحريف لصيانة السيارات",
          subtitle: "صيانة شاملة وخدمة متنقلة نصل إليك في مكانك",
          href: "/companies/al-hareef-auto",
        },
        {
          id: "hamdan-shipping-clearing",
          title: "حمدان للشحن والتخليص",
          subtitle: "الشحن والتخليص الجمركي ومتابعة الشحنات",
          href: "/companies/hamdan-shipping-clearing",
        },
        {
          id: "whoov-contracting",
          title: "هوف للمقاولات ش.ذ.م.م",
          subtitle: "تنفيذ مشاريع المقاولات والأعمال الإنشائية",
          href: "/companies/whoov-contracting",
        },
        {
          id: "nst-general-trading",
          title: "إن إس تي للتجارة العامة ش.ذ.م.م",
          subtitle: "التجارة العامة وتوريد المنتجات والحلول التجارية",
          href: "/companies/nst-general-trading",
        },
      ],
    },
    hero: {
      badge: "مجموعة حمدان للتجارة والاستثمار",
      title: "نبني المستقبل برؤية استثمارية متكاملة",
      subtitle:
        "مجموعة رائدة تضم تحت مظلتها نخبة من المشاريع في قطاعات الضيافة، المطاعم، المقاولات، صيانة السيارات، الشحن والتخليص، التجارة العامة، وخدمات رجال الأعمال بمعايير عالمية.",
      primaryBtn: "استكشف شركاتنا",
      secondaryBtn: "تواصل معنا",
      stats: [
        { value: "+15", label: "عاماً من الخبرة العملية" },
        { value: "10", label: "كيانات وشركات تابعة" },
        { value: "100%", label: "التزام بالجودة والتميز" },
      ],
    },
    about: {
      eyebrow: "عن مجموعة حمدان",
      title: "خبرة أكثر من 15 عاماً في بناء مشاريع مستدامة",
      description:
        "تعمل مجموعة حمدان للتجارة والاستثمار بخبرة تمتد لأكثر من 15 عاماً ككيان مؤسسي يجمع بين التنوع القطاعي والانضباط التشغيلي. نعمل على تطوير وإدارة مشاريع عالية الكفاءة تلبي احتياجات السوق اليومية وتدعم نمو الأعمال.",
      foundedBadge: "خبرة أكثر من 15 عاماً",
      experienceValue: "+15 عاماً",
      highlights: [
        {
          title: "تشغيل مؤسسي",
          desc: "إدارة واضحة ومعايير جودة موحدة عبر كافة الفروع والقطاعات.",
        },
        {
          title: "تنوع يخدم السوق والمستثمر",
          desc: "تكامل بين الضيافة، المطاعم، المقاولات، صيانة السيارات، الشحن والتخليص، التجارة العامة، وخدمات الأعمال.",
        },
        {
          title: "موثوقية وسرعة إنجاز",
          desc: "التزام كامل بالمواعيد والشفافية في التعامل مع العملاء والشركاء.",
        },
      ],
      vision: {
        title: "رؤيتنا",
        text: "أن نكون مجموعة رائدة وموثوقة للتجارة والاستثمار، تصنع قيمة مستدامة وتضع معايير جديدة للتميز التشغيلي في القطاعات التي نعمل بها.",
      },
      mission: {
        title: "رسالتنا",
        text: "تقديم خدمات ومنتجات عالية الجودة تجمع بين الكفاءة العملية والاهتمام بأدق التفاصيل، مع بناء علاقات طويلة الأمد قائمة على الثقة مع العملاء والشركاء وفرق العمل.",
      },
    },
    companiesSection: {
      eyebrow: "شركاتنا وقطاعاتنا",
      title: "مجموعة متنوعة من المشاريع والخدمات",
      subtitle:
        "نبذة سريعة عن الشركات التابعة لمجموعة حمدان — اضغط على أي اسم لاستعراض صفحته التفصيلية وقائمة خدماته أو وجباته.",
      viewDetails: "عرض التفاصيل الكاملة",
      backToHome: "العودة إلى الرئيسية",
      backToCompanies: "العودة إلى الشركات",
      menuHeading: "أبرز أقسام القائمة والخدمات",
      highlightsHeading: "المميزات وساعات العمل",
      infoHeading: "معلومات التواصل والموقع",
      currencyLabel: "درهم",
      items: [
        {
          slug: "grand-levant",
          category: "مطعم ومطبخ شامي",
          name: "جراند ليفانت جورميه — GRAND LEVANT GOURMET",
          shortDesc:
            "مطعم ومطبخ شامي أصيل يقدم أطباقاً يومية طازجة، مشويات، فطائر، ومقبلات متنوعة على مدار 24 ساعة طوال أيام الأسبوع.",
          fullDesc:
            "يقدم جراند ليفانت جورميه (GRAND LEVANT GOURMET) تجربة مطعم ومطبخ شامي متكاملة على مدار 24 ساعة طوال أيام الأسبوع، تجمع بين الأطباق اليومية الطازجة، الشاميات، المقبلات الساخنة والباردة، المشويات، والبيتزا والمعجنات المحضرة بأعلى معايير الجودة.",
          location: "دبي — المدينة العالمية، الحي الفرنسي، R08",
          phone: "+971 55 870 0401",
          hours: "مفتوح 24 ساعة — جميع أيام الأسبوع",
          image: grandLevantImg,
          highlights: [
            "مفتوح على مدار 24 ساعة طوال أيام الأسبوع",
            "مطعم ومطبخ شامي بأطباق يومية متنوعة محضرة طازجة",
            "تشكيلة واسعة من الشاميات، المقبلات، والمشويات والمعجنات",
          ],
          menuCategories: [
            {
              title: "الأطباق اليومية والشاميات والمقبلات",
              items: [
                {
                  name: "أطباق يومية متنوعة (Daily Dish)",
                  price: "متاح يومياً",
                },
                { name: "شاميات وأطباق تقليدية أصيلة", price: "متنوع" },
                { name: "شوربات ومقبلات باردة وساخنة", price: "متنوع" },
              ],
            },
            {
              title: "المشويات، المعجنات والأطباق الرئيسية",
              items: [
                {
                  name: "مشويات مشكلة وأطباق رئيسية ولحوم ومأكولات بحرية",
                  price: "متنوع",
                },
                {
                  name: "مناقيش، فطائر من الفرن، باستا وبيتزا",
                  price: "متنوع",
                },
                { name: "سلطات وساندويتشات", price: "متنوع" },
              ],
            },
          ],
        },
        {
          slug: "black-pearl-cafe",
          category: "الكافيهات والضيافة والمأكولات",
          name: "بلاك بيرل كافيه — BLACK PEARL CAFE",
          shortDesc:
            "قائمة متكاملة تجمع بين المناقيش، البيتزا، المشويات، الطواجن، الباستا، الساندويتشات، والحلويات على مدار 24 ساعة.",
          fullDesc:
            "يجمع بلاك بيرل كافيه بين أجواء الكافيه المريحة وتنوع المطبخ الغني من السلطات والمناقيش والبيتزا إلى المشويات والطواجن والباستا والحلويات الشرقية والغربية مثل الكنافة والتشيز كيك، ويعمل على مدار 24 ساعة طوال أيام الأسبوع.",
          location: "دبي — المدينة العالمية، الحي الفرنسي، R08",
          phone: "متاح عبر إدارة المجموعة",
          hours: "مفتوح 24 ساعة — جميع أيام الأسبوع",
          image: blackPearlImg,
          highlights: [
            "يعمل على مدار 24 ساعة طوال أيام الأسبوع",
            "تنوع كبير بين المشويات، الطواجن، الباستا، والبيتزا",
            "ركن حلويات مميز يشمل الكنافة والتشيز كيك وأرز بالحليب",
          ],
          menuCategories: [
            {
              title: "السلطات، الشوربة، المناقيش والبيتزا",
              items: [
                { name: "سلطات (تبولة، فتوش، حمص، سيزر دجاج)" },
                {
                  name: "شوربات (دجاج كريمة، مشروم، خضار، لسان عصفور، سي فود)",
                },
                { name: "مناقيش وبيتزا متنوعة" },
              ],
            },
            {
              title: "المشويات، الطواجن، الباستا والحلويات",
              items: [
                { name: "مشويات، أطباق دجاج ولحوم، وطواجن" },
                { name: "باستا وساندويتشات متنوعة" },
                { name: "حلويات (كنافة وتشيز كيك بنكهات متعددة)" },
              ],
            },
          ],
        },
        {
          slug: "location-cafe",
          category: "الكافيهات والمطاعم والضيافة",
          name: "كافيه ومطعم لوكيشن — LOCATION CAFE & RESTAURANT",
          shortDesc:
            "كافيه ومطعم متكامل يقدم أطباقاً رئيسية ووجبات متنوعة إلى جانب القهوة المختصة والمشروبات والحلويات على مدار 24 ساعة.",
          fullDesc:
            "يقدم كافيه ومطعم لوكيشن (LOCATION CAFE & RESTAURANT) تجربة ضيافة وطعام متكاملة على مدار 24 ساعة طوال أيام الأسبوع، تجمع بين وجبات المطعم المتنوعة من الفطور والأطباق الرئيسية والباستا والساندويتشات، وبين أجود أنواع القهوة المختصة والمشروبات والحلويات الطازجة.",
          location: "دبي — المدينة العالمية، الحي الفرنسي، R08",
          phone: "متاح عبر إدارة المجموعة",
          hours: "مفتوح 24 ساعة — جميع أيام الأسبوع",
          image: locationCafeImg,
          highlights: [
            "مفتوح 24 ساعة طوال أيام الأسبوع لخدمة الزوار في أي وقت",
            "قائمة مطعم متكاملة تشمل الفطور، الأطباق الرئيسية، الباستا، والساندويتشات",
            "قهوة مختصة ومشروبات باردة وساخنة وحلويات طازجة",
          ],
          menuCategories: [
            {
              title: "قائمة المطعم والأطباق الرئيسية",
              items: [
                {
                  name: "وجبات فطور متنوعة وأطباق رئيسية طازجة",
                  price: "متنوع",
                },
                {
                  name: "أطباق باستا، برجر، وساندويتشات ساخنة",
                  price: "متنوع",
                },
                { name: "مقبلات وسلطات طازجة", price: "متنوع" },
              ],
            },
            {
              title: "القهوة المختصة والمشروبات والحلويات",
              items: [
                {
                  name: "إسبريسو، لاتيه، كابتشينو، وسبانيش لاتيه",
                  price: "متنوع",
                },
                {
                  name: "مشروبات باردة، ماتشا، موهيتو، وعصائر طازجة",
                  price: "متنوع",
                },
                { name: "كرواسون طازج وحلويات يومية مختارة", price: "متنوع" },
              ],
            },
          ],
        },
        {
          slug: "nightsbridge-cafe",
          category: "الكافيهات والضيافة",
          name: "نايتسبريدج كافيه — NIGHTSBRIDGE CAFE",
          shortDesc:
            "تجربة ضيافة وقهوة مختصة ومشروبات مبتكرة وحلويات راقية بأجواء دافئة وعصرية على مدار 24 ساعة.",
          fullDesc:
            "يجمع نايتسبريدج كافيه (NIGHTSBRIDGE CAFE) بين جودة القهوة المختصة والمشروبات المحضّرة بعناية والمخبوزات والحلويات الطازجة في أجواء راقية على مدار 24 ساعة طوال أيام الأسبوع.",
          location: "دبي — المدينة العالمية، الحي الفرنسي، R08",
          phone: "متاح عبر إدارة المجموعة",
          hours: "مفتوح 24 ساعة — جميع أيام الأسبوع",
          image: nightsbridgeCafeImg,
          highlights: [
            "مفتوح على مدار 24 ساعة طوال أيام الأسبوع",
            "تحضير دقيق للقهوة المختصة والمشروبات الساخنة والباردة",
            "تشكيلة مختارة من المخبوزات والحلويات الطازجة",
          ],
          menuCategories: [
            {
              title: "القهوة والمشروبات المميزة",
              items: [
                { name: "إسبريسو، لاتيه، كابتشينو، وكورتادو", price: "متنوع" },
                { name: "مشروبات باردة ومبتكرة وعصائر طازجة", price: "متنوع" },
                { name: "شاي ومشروبات دافئة مختارة", price: "متنوع" },
              ],
            },
            {
              title: "المخبوزات والحلويات",
              items: [
                { name: "مخبوزات ومعجنات طازجة يومياً", price: "متنوع" },
                { name: "حلويات وكيكات متنوعة", price: "متنوع" },
              ],
            },
          ],
        },
        {
          slug: "hamdan-business-services",
          category: "خدمات رجال الأعمال وتخليص المعاملات",
          name: "حمدان لخدمات رجال الأعمال — HAMDAN BUSINESS SERVICES",
          shortDesc:
            "حلول متكاملة لتأسيس الشركات، إصدار وتجديد الرخص التجارية، وتخليص كافة المعاملات الحكومية في الإمارات.",
          fullDesc:
            "توفر حمدان لخدمات رجال الأعمال دعماً شاملاً للمستثمرين ورواد الأعمال والشركات في دولة الإمارات، بدءاً من تأسيس الشركات واستخراج الرخص التجارية، مروراً بمعاملات الإقامة والعمل والعمال، وحتى تصديق المستندات والمتابعة الحكومية السريعة.",
          location: "دبي — المدينة العالمية، الحي الفرنسي، R08",
          phone: "+971 55 870 0401",
          image: businessServicesImg,
          highlights: [
            "تأسيس الشركات في البر الرئيسي والمناطق الحرة وإصدار الرخص التجارية",
            "إنجاز معاملات الإقامة، الهوية الإماراتية، ووزارة الموارد البشرية والتوطين",
            "سرعة في التنفيذ ومتابعة دقيقة لجميع الإجراءات الحكومية",
          ],
          menuCategories: [
            {
              title: "تأسيس الشركات والرخص التجارية",
              items: [
                {
                  name: "تأسيس الشركات وإصدار الرخص التجارية",
                  price: "حسب الخدمة",
                },
                {
                  name: "تجديد وتعديل الرخص والأنشطة التجارية",
                  price: "حسب الخدمة",
                },
                {
                  name: "حجز الأسماء التجارية والموافقات المبدئية",
                  price: "حسب الخدمة",
                },
              ],
            },
            {
              title: "خدمات الإقامة والمعاملات الحكومية (PRO)",
              items: [
                {
                  name: "إصدار وتجديد إقامات المستثمرين والموظفين",
                  price: "حسب الخدمة",
                },
                {
                  name: "معاملات العمل والعمال والفحص الطبي والهوية",
                  price: "حسب الخدمة",
                },
                {
                  name: "خدمات الطباعة وتصديق العقود والمستندات",
                  price: "حسب الخدمة",
                },
              ],
            },
          ],
        },
        {
          slug: "rzm-contracting",
          category: "المقاولات العامة والبناء",
          name: "آر زد إم للمقاولات — R Z M CONTRACTING",
          shortDesc:
            "تنفيذ مشاريع البناء والمقاولات العامة، التجهيزات الداخلية، وأعمال الصيانة الهندسية بأعلى معايير الجودة.",
          fullDesc:
            "تعمل آر زد إم للمقاولات (R Z M CONTRACTING) على تقديم حلول متكاملة في قطاع الإنشاءات والمقاولات العامة، تشمل تنفيذ المباني السكنية والتجارية، أعمال التشطيبات والديكور الداخلي، والترميم والصيانة وفق أدق المواصفات الهندسية والجداول الزمنية.",
          location: "دبي — المدينة العالمية، الحي الفرنسي، R08",
          phone: "متاح عبر إدارة المجموعة",
          image: rzmContractingImg,
          highlights: [
            "التزام صارم بمعايير الجودة والسلامة المهنية في جميع المواقع",
            "إدارة هندسية متكاملة وتسليم المشاريع وفق الجداول الزمنية المحددة",
            "خبرة في المشاريع السكنية والتجارية وأعمال التشطيبات المتكاملة",
          ],
          menuCategories: [
            {
              title: "المقاولات العامة والإنشاءات",
              items: [
                {
                  name: "تنفيذ المباني السكنية والتجارية والصناعية",
                  price: "حسب المشروع",
                },
                {
                  name: "الأعمال الإنشائية والهيكلية المتكاملة",
                  price: "حسب المشروع",
                },
                {
                  name: "إدارة المشاريع والإشراف الهندسي",
                  price: "حسب المشروع",
                },
              ],
            },
            {
              title: "التشطيبات، التجهيزات والصيانة",
              items: [
                {
                  name: "أعمال التشطيبات الداخلية والخارجية والديكور",
                  price: "حسب المشروع",
                },
                {
                  name: "تجهيز المحلات التجارية والمطاعم والمكاتب (Fit-Out)",
                  price: "حسب المشروع",
                },
                {
                  name: "أعمال الترميم والصيانة الشاملة للمباني",
                  price: "حسب المشروع",
                },
              ],
            },
          ],
        },
        {
          slug: "al-hareef-auto",
          category: "صيانة السيارات والورشة المتنقلة",
          name: "درب الحريف لصيانة السيارات — DRB AL HAREEF AUTO MAINTENANCE",
          shortDesc:
            "صيانة شاملة وخدمة متنقلة مجهزة بالكامل نصل إليك في مكانك — في المنزل أو العمل أو على الطريق.",
          fullDesc:
            "تقدم درب الحريف لصيانة السيارات (DRB AL HAREEF AUTO MAINTENANCE) خدمات صيانة وإصلاح متكاملة عبر مركز الصيانة وأسطول مركبات الصيانة المتنقلة المجهزة، لنصل إلى سيارتك في موقعك أينما كنت وتوفر عليك عناء التنقل والانتظار.",
          location:
            "دبي — المدينة العالمية، الحي الفرنسي، R08 (وخدمة متنقلة لموقعك)",
          phone: "+971 55 870 0401",
          image: alHareefImg,
          highlights: [
            "خدمة صيانة متنقلة (Mobile Service) نصل إليك في مكانك أينما كنت",
            "فريق فني متخصص وأسطول مركبات مجهزة بأحدث معدات الفحص والصيانة",
            "صيانة دورية سريعة، فحص أعطال، وخدمات طوارئ وموقع العميل",
          ],
          menuCategories: [
            {
              title: "خدمات الصيانة المتنقلة (نصل إليك في مكانك)",
              items: [
                {
                  name: "تغيير الزيوت والفلاتر في موقع العميل",
                  price: "حسب الخدمة",
                },
                {
                  name: "الفحص الشامل وتشخيص الأعطال بالكمبيوتر في مكانك",
                  price: "حسب الخدمة",
                },
                {
                  name: "خدمات البطاريات، الفرامل، والصيانة السريعة في الموقع",
                  price: "حسب الخدمة",
                },
              ],
            },
            {
              title: "الصيانة الميكانيكية والكهربائية الشاملة",
              items: [
                {
                  name: "الصيانة الدورية والوقائية لجميع أنواع السيارات",
                  price: "حسب الحالة",
                },
                {
                  name: "إصلاح الأعطال الميكانيكية والكهربائية والتكييف",
                  price: "حسب الحالة",
                },
                {
                  name: "تجهيز وصيانة سيارات الأفراد والأساطيل والشركات",
                  price: "حسب الاتفاق",
                },
              ],
            },
          ],
        },
        {
          slug: "hamdan-shipping-clearing",
          category: "الشحن والتخليص الجمركي",
          name: "حمدان للشحن والتخليص — HAMDAN SHIPPING & CLEARING",
          shortDesc:
            "حلول متكاملة للشحن الدولي والمحلي، التخليص الجمركي، ومتابعة الشحنات بدقة وكفاءة.",
          fullDesc:
            "تقدم حمدان للشحن والتخليص (HAMDAN SHIPPING & CLEARING) خدمات الشحن والتخليص الجمركي وتنسيق حركة البضائع والوثائق بكفاءة وموثوقية لخدمة الأفراد والشركات.",
          location: "دبي — المدينة العالمية، الحي الفرنسي، R08",
          phone: "+971 55 870 0401",
          image: shippingClearingImg,
          highlights: [
            "تنسيق عمليات الشحن ومتابعة التخليص الجمركي بسرعة وانضباط",
            "مناسبة للشحنات التجارية والأفراد مع وضوح في الإجراءات",
            "تكامل مباشر مع خدمات المجموعة في دبي",
          ],
          menuCategories: [
            {
              title: "خدمات الشحن والتخليص",
              items: [
                {
                  name: "التخليص الجمركي ومتابعة المستندات",
                  price: "حسب الخدمة",
                },
                {
                  name: "تنسيق الشحن والمتابعة اللوجستية",
                  price: "حسب الشحنة",
                },
                {
                  name: "استشارات الشحن وحلول الأعمال",
                  price: "حسب الطلب",
                },
              ],
            },
          ],
        },
        {
          slug: "whoov-contracting",
          category: "المقاولات والأعمال الإنشائية",
          name: "هوف للمقاولات ش.ذ.م.م — WHOOV CONTRACTING L.L.C",
          shortDesc:
            "تنفيذ أعمال المقاولات والإنشاءات والتجهيزات وفق معايير الجودة والالتزام بالجدول الزمني.",
          fullDesc:
            "تقدم هوف للمقاولات ش.ذ.م.م (WHOOV CONTRACTING L.L.C) خدمات المقاولات والأعمال الإنشائية والتشطيبات بدقة وانضباط عملي لدعم المشاريع السكنية والتجارية ضمن منظومة مجموعة حمدان.",
          location: "دبي — المدينة العالمية، الحي الفرنسي، R08",
          phone: "+971 55 870 0401",
          image: whoovContractingImg,
          highlights: [
            "تنفيذ منظم وفق المواصفات الفنية ومعايير السلامة",
            "متابعة هندسية وتنفيذية دقيقة من البداية حتى التسليم",
            "مرونة في خدمة المشاريع التجارية والإنشائية المتنوعة",
          ],
          menuCategories: [
            {
              title: "أعمال المقاولات والتنفيذ",
              items: [
                {
                  name: "أعمال البناء والمقاولات العامة",
                  price: "حسب المشروع",
                },
                {
                  name: "التشطيبات والأعمال الإنشائية والخدمية",
                  price: "حسب المشروع",
                },
                {
                  name: "الصيانة والتطوير الإنشائي للمواقع",
                  price: "حسب الطلب",
                },
              ],
            },
          ],
        },
        {
          slug: "nst-general-trading",
          category: "التجارة العامة والتوريد",
          name: "إن إس تي للتجارة العامة ش.ذ.م.م — N S T GENERAL TRADING L.L.C",
          shortDesc:
            "خدمات التجارة العامة وتوريد البضائع والمنتجات والحلول التجارية بكفاءة وموثوقية.",
          fullDesc:
            "تعمل إن إس تي للتجارة العامة ش.ذ.م.م (N S T GENERAL TRADING L.L.C) في مجال التجارة العامة وتوريد المنتجات والسلع التجارية لتلبية احتياجات الشركات والسوق وفق معايير احترافية.",
          location: "دبي — المدينة العالمية، الحي الفرنسي، R08",
          phone: "+971 55 870 0401",
          image: nstGeneralTradingImg,
          highlights: [
            "توريد منتظم وموثوق يلبي متطلبات السوق والشركات",
            "إدارة فعالة لعمليات التوريد والتنسيق التجاري",
            "مرونة عالية في التعامل مع مختلف الطلبات التجارية",
          ],
          menuCategories: [
            {
              title: "خدمات التجارة العامة والتوريد",
              items: [
                {
                  name: "التجارة العامة وتوريد المنتجات والسلع",
                  price: "حسب الطلب",
                },
                {
                  name: "توفير احتياجات الشركات والمنشآت التجارية",
                  price: "حسب الاتفاق",
                },
                {
                  name: "التنسيق التجاري وطلبات التوريد الخاصة",
                  price: "حسب الطلب",
                },
              ],
            },
          ],
        },
      ],
    },
    contact: {
      eyebrow: "تواصل معنا",
      title: "نسعد بتواصلكم واستفساراتكم",
      subtitle:
        "تواصل مع فريق مجموعة حمدان للاستفسار عن الشركات والقطاعات، الشراكات، أو طلبات الأعمال.",
      infoTitle: "بيانات التواصل المباشر",
      infoSubtitle:
        "يمكنكم التواصل معنا عبر القنوات التالية أو إرسال رسالة مباشرة عبر النموذج.",
      cards: [
        {
          id: "location",
          label: "الموقع والعنوان",
          value: "دبي — المدينة العالمية، الحي الفرنسي، R08",
          note: "الإمارات العربية المتحدة",
        },
        {
          id: "phone",
          label: "الهاتف المباشر",
          value: "+971 55 870 0401",
          note: "متاح للاستفسارات والطلبات",
          href: "tel:+971558700401",
        },
        {
          id: "email",
          label: "البريد الإلكتروني",
          value: "hamdanco74@gmail.com",
          note: "للاستفسارات المؤسسية والأعمال",
          href: "mailto:hamdanco74@gmail.com",
        },
        {
          id: "hours",
          label: "ساعات العمل",
          value: "من الاثنين إلى السبت",
          note: "المطاعم والكافيهات: 24 ساعة طوال أيام الأسبوع",
        },
      ],
      form: {
        title: "أرسل رسالتك",
        nameLabel: "الاسم الكامل",
        namePlaceholder: "اكتب اسمك هنا",
        emailLabel: "البريد الإلكتروني",
        emailPlaceholder: "name@example.com",
        phoneLabel: "رقم الهاتف",
        phonePlaceholder: "+971 50 000 0000",
        sectorLabel: "الجهة أو القطاع المعني",
        sectorOptions: [
          { value: "general", label: "إدارة المجموعة — استفسار عام" },
          {
            value: "grand-levant",
            label: "جراند ليفانت جورميه (GRAND LEVANT GOURMET)",
          },
          { value: "black-pearl-cafe", label: "بلاك بيرل كافيه" },
          {
            value: "location-cafe",
            label: "كافيه ومطعم لوكيشن (LOCATION CAFE & RESTAURANT)",
          },
          {
            value: "nightsbridge-cafe",
            label: "نايتسبريدج كافيه (NIGHTSBRIDGE CAFE)",
          },
          {
            value: "hamdan-business-services",
            label: "حمدان لخدمات رجال الأعمال",
          },
          { value: "rzm-contracting", label: "آر زد إم للمقاولات" },
          {
            value: "al-hareef-auto",
            label: "درب الحريف لصيانة السيارات (DRB AL HAREEF)",
          },
          {
            value: "hamdan-shipping-clearing",
            label: "حمدان للشحن والتخليص (HAMDAN SHIPPING & CLEARING)",
          },
          {
            value: "whoov-contracting",
            label: "هوف للمقاولات ش.ذ.م.م (WHOOV CONTRACTING L.L.C)",
          },
          {
            value: "nst-general-trading",
            label:
              "إن إس تي للتجارة العامة ش.ذ.م.م (N S T GENERAL TRADING L.L.C)",
          },
        ],
        messageLabel: "تفاصيل الرسالة",
        messagePlaceholder: "اكتب استفسارك أو طلبك بالتفصيل...",
        submitBtn: "إرسال الرسالة",
        successMessage:
          "تم استلام رسالتك بنجاح! سنقوم بمراجعتها والتواصل معك في أقرب وقت.",
        sendAnother: "إرسال رسالة أخرى",
      },
    },
    footer: {
      description:
        "مجموعة حمدان للتجارة والاستثمار — خبرة أكثر من 15 عاماً في تقديم حلول وخدمات متكاملة في المطاعم، الكافيهات، المقاولات، صيانة السيارات، الشحن والتخليص، التجارة العامة، وخدمات رجال الأعمال.",
      quickLinksTitle: "روابط سريعة",
      sectorsTitle: "شركاتنا وقطاعاتنا",
      contactTitle: "تواصل معنا",
      workingHoursLabel: "ساعات العمل:",
      workingHoursValue:
        "المطاعم والكافيهات 24/7 • المكاتب من الاثنين إلى السبت",
      copyright: "جميع الحقوق محفوظة © مجموعة حمدان للتجارة والاستثمار",
      foundedNote: "خبرة أكثر من 15 عاماً • دبي، الإمارات العربية المتحدة",
    },
  },
  en: {
    brand: {
      enName: "HAMDAN GROUP",
      arName: "مجموعة حمدان",
    },
    nav: {
      home: "Home",
      about: "About Group",
      companies: "Our Companies",
      contact: "Contact Us",
      langBtn: "عربي",
      sectors: [
        {
          id: "grand-levant",
          title: "GRAND LEVANT GOURMET",
          subtitle:
            "Levantine restaurant & kitchen, daily dishes & grills (24/7)",
          href: "/companies/grand-levant",
        },
        {
          id: "black-pearl-cafe",
          title: "Black Pearl Cafe",
          subtitle: "Cafe, grills, pasta, pizza & desserts (24/7)",
          href: "/companies/black-pearl-cafe",
        },
        {
          id: "location-cafe",
          title: "Location Cafe & Restaurant",
          subtitle: "Restaurant, specialty coffee, drinks & desserts (24/7)",
          href: "/companies/location-cafe",
        },
        {
          id: "nightsbridge-cafe",
          title: "NIGHTSBRIDGE CAFE",
          subtitle: "Specialty coffee, beverages & hospitality (24/7)",
          href: "/companies/nightsbridge-cafe",
        },
        {
          id: "hamdan-business-services",
          title: "Hamdan Business Services",
          subtitle: "Company formation & government PRO",
          href: "/companies/hamdan-business-services",
        },
        {
          id: "rzm-contracting",
          title: "R Z M Contracting",
          subtitle: "General contracting, construction & fit-out",
          href: "/companies/rzm-contracting",
        },
        {
          id: "al-hareef-auto",
          title: "DRB AL HAREEF Auto Maintenance",
          subtitle:
            "Comprehensive Auto Repair & Mobile Service at Your Location",
          href: "/companies/al-hareef-auto",
        },
        {
          id: "hamdan-shipping-clearing",
          title: "Hamdan Shipping & Clearing",
          subtitle: "Shipping, customs clearing & cargo coordination",
          href: "/companies/hamdan-shipping-clearing",
        },
        {
          id: "whoov-contracting",
          title: "WHOOV Contracting L.L.C",
          subtitle: "Contracting, construction & execution services",
          href: "/companies/whoov-contracting",
        },
        {
          id: "nst-general-trading",
          title: "N S T General Trading L.L.C",
          subtitle: "General trading, supply & commercial solutions",
          href: "/companies/nst-general-trading",
        },
      ],
    },
    hero: {
      badge: "HAMDAN GROUP — TRADE & INVESTMENT",
      title: "Building the Future with an Integrated Investment Vision",
      subtitle:
        "A leading conglomerate uniting premier ventures across hospitality, dining, contracting, automotive repair, shipping & clearing, general trading, and corporate PRO services to global standards.",
      primaryBtn: "Explore Our Companies",
      secondaryBtn: "Contact Us",
      stats: [
        { value: "15+", label: "Years of Experience" },
        { value: "10", label: "Subsidiaries & Ventures" },
        { value: "100%", label: "Commitment to Excellence" },
      ],
    },
    about: {
      eyebrow: "ABOUT HAMDAN GROUP",
      title: "Over 15 Years of Experience Building Sustainable Ventures",
      description:
        "Backed by over 15 years of experience, Hamdan Group for Trade & Investment operates as an institutional conglomerate combining sectoral diversity with operational discipline—developing and managing high-efficiency ventures that serve everyday market needs and support business growth.",
      foundedBadge: "Over 15 Years of Experience",
      experienceValue: "15+ Years",
      highlights: [
        {
          title: "Institutional Governance",
          desc: "Clear management and unified quality standards across all branches and sectors.",
        },
        {
          title: "Balanced Market Portfolio",
          desc: "Synergy across hospitality, dining, contracting, automotive repair, shipping & clearing, general trading, and business services.",
        },
        {
          title: "Reliability & Execution Speed",
          desc: "Full commitment to timelines and transparency with clients and partners.",
        },
      ],
      vision: {
        title: "Our Vision",
        text: "To be a leading, trusted trade and investment group that creates sustainable value and sets new benchmarks for operational excellence across our sectors.",
      },
      mission: {
        title: "Our Mission",
        text: "To deliver high-quality services and experiences that combine practical efficiency with attention to detail, while building long-term relationships grounded in trust.",
      },
    },
    companiesSection: {
      eyebrow: "OUR COMPANIES & SECTORS",
      title: "A Diversified Portfolio of Ventures & Services",
      subtitle:
        "Brief overview of Hamdan Group subsidiaries—click any name to view its dedicated page, full details, and offerings.",
      viewDetails: "View Full Details",
      backToHome: "Back to Home",
      backToCompanies: "Back to Companies",
      menuHeading: "Featured Menu & Service Categories",
      highlightsHeading: "Key Highlights & Hours",
      infoHeading: "Location & Contact Info",
      currencyLabel: "AED",
      items: [
        {
          slug: "grand-levant",
          category: "Restaurant & Levantine Kitchen",
          name: "GRAND LEVANT GOURMET",
          shortDesc:
            "Authentic Levantine restaurant and kitchen offering fresh daily dishes, grills, oven specialties, and appetizers 24/7.",
          fullDesc:
            "GRAND LEVANT GOURMET delivers a complete Levantine restaurant and kitchen experience open 24 hours a day, 7 days a week—featuring fresh daily dishes, Levantine Specialties, hot and cold appetizers, grills, pasta, and oven-baked specialties prepared to high quality standards.",
          location: "Dubai — International City, France Cluster, R08",
          phone: "+971 55 870 0401",
          hours: "Open 24 Hours — 7 Days a Week",
          image: grandLevantImg,
          highlights: [
            "Open 24 hours a day, 7 days a week",
            "Levantine restaurant & kitchen with freshly prepared daily dishes",
            "Wide selection of Levantine Specialties, appetizers, charcoal grills & oven pies",
          ],
          menuCategories: [
            {
              title: "Daily Dishes, Levantine Specialties & Appetizers",
              items: [
                { name: "Daily Dish Selection", price: "Daily" },
                {
                  name: "Authentic Levantine Specialties & Traditional Dishes",
                  price: "Varied",
                },
                { name: "Soups, Cold & Hot Appetizers", price: "Varied" },
              ],
            },
            {
              title: "Grills, Oven Specialties & Main Courses",
              items: [
                {
                  name: "Grills, Main Courses, Meat & Seafood",
                  price: "Varied",
                },
                { name: "Manaish, Oven Pies, Pasta & Pizza", price: "Varied" },
                { name: "Salads & Sandwiches", price: "Varied" },
              ],
            },
          ],
        },
        {
          slug: "black-pearl-cafe",
          category: "Cafe, Dining & Hospitality",
          name: "BLACK PEARL CAFE",
          shortDesc:
            "A rich menu spanning manaish, pizza, grills, tajines, pasta, sandwiches, and signature desserts—open 24/7.",
          fullDesc:
            "Black Pearl Cafe blends a welcoming cafe atmosphere with a diverse kitchen offering salads, manaish, pizza, grills, tajines, pasta, sandwiches, and desserts, operating 24 hours a day, 7 days a week.",
          location: "Dubai — International City, France Cluster, R08",
          phone: "Available via Group Management",
          hours: "Open 24 Hours — 7 Days a Week",
          image: blackPearlImg,
          highlights: [
            "Open 24 hours a day, 7 days a week",
            "Wide variety across grills, tajines, pasta, and pizza",
            "Distinctive dessert selection with warm and chilled treats",
          ],
          menuCategories: [
            {
              title: "Salads, Soups, Manaish & Pizza",
              items: [
                { name: "Salads & Appetizers", price: "Varied" },
                { name: "Daily Soups", price: "Varied" },
                { name: "Assorted Manaish & Pizza", price: "Varied" },
              ],
            },
            {
              title: "Grills, Tajines, Pasta & Desserts",
              items: [
                {
                  name: "Grills, Meat & Chicken Dishes, Tajines",
                  price: "Varied",
                },
                { name: "Pasta & Sandwiches", price: "Varied" },
                { name: "Signature Desserts", price: "Varied" },
              ],
            },
          ],
        },
        {
          slug: "location-cafe",
          category: "Cafe, Restaurant & Hospitality",
          name: "LOCATION CAFE & RESTAURANT",
          shortDesc:
            "A full-service cafe and restaurant offering main courses, pasta, sandwiches, specialty coffee, drinks, and desserts 24/7.",
          fullDesc:
            "Location Cafe & Restaurant delivers an all-day dining and hospitality experience open 24 hours a day, 7 days a week—combining hearty breakfast plates, main courses, pasta, and hot sandwiches with specialty coffee, refreshing drinks, and fresh desserts.",
          location: "Dubai — International City, France Cluster, R08",
          phone: "Available via Group Management",
          hours: "Open 24 Hours — 7 Days a Week",
          image: locationCafeImg,
          highlights: [
            "Open 24 hours a day, 7 days a week",
            "Full restaurant menu including breakfast, main courses, pasta & sandwiches",
            "Specialty coffee, hot and iced drinks, and freshly baked desserts",
          ],
          menuCategories: [
            {
              title: "Restaurant Menu & Main Courses",
              items: [
                {
                  name: "All-Day Breakfast & Fresh Main Courses",
                  price: "Varied",
                },
                {
                  name: "Pasta Dishes, Burgers & Hot Sandwiches",
                  price: "Varied",
                },
                { name: "Appetizers & Fresh Salads", price: "Varied" },
              ],
            },
            {
              title: "Specialty Coffee, Drinks & Desserts",
              items: [
                {
                  name: "Espresso, Latte, Cappuccino & Spanish Latte",
                  price: "Varied",
                },
                {
                  name: "Iced Drinks, Matcha, Mojitos & Fresh Juices",
                  price: "Varied",
                },
                { name: "Fresh Croissants & Daily Desserts", price: "Varied" },
              ],
            },
          ],
        },
        {
          slug: "nightsbridge-cafe",
          category: "Cafe & Hospitality",
          name: "NIGHTSBRIDGE CAFE",
          shortDesc:
            "Refined specialty coffee, handcrafted drinks, and fresh treats in a warm, inviting setting—open 24/7.",
          fullDesc:
            "NIGHTSBRIDGE CAFE brings together carefully prepared specialty coffee, signature beverages, and freshly baked treats in a calm, upscale atmosphere open 24 hours a day, 7 days a week.",
          location: "Dubai — International City, France Cluster, R08",
          phone: "Available via Group Management",
          hours: "Open 24 Hours — 7 Days a Week",
          image: nightsbridgeCafeImg,
          highlights: [
            "Open 24 hours a day, 7 days a week",
            "Carefully brewed specialty coffee and hot or cold drinks",
            "Freshly prepared pastries and sweet selections",
          ],
          menuCategories: [
            {
              title: "Coffee & Signature Beverages",
              items: [
                {
                  name: "Espresso, Latte, Cappuccino & Cortado",
                  price: "Varied",
                },
                {
                  name: "Iced Drinks, Specialty Beverages & Fresh Juices",
                  price: "Varied",
                },
                { name: "Tea & Warm Infusions", price: "Varied" },
              ],
            },
            {
              title: "Bakery & Desserts",
              items: [
                { name: "Freshly Baked Pastries", price: "Varied" },
                { name: "Cakes & Sweet Treats", price: "Varied" },
              ],
            },
          ],
        },
        {
          slug: "hamdan-business-services",
          category: "Business Setup & Government PRO",
          name: "HAMDAN BUSINESS SERVICES",
          shortDesc:
            "End-to-end support for company formation, trade licenses, and government PRO services in the UAE.",
          fullDesc:
            "Hamdan Business Services supports investors, entrepreneurs, and companies across the UAE with business setup, licensing, residency and labor processing, document attestation, and timely government coordination.",
          location: "Dubai — International City, France Cluster, R08",
          phone: "+971 55 870 0401",
          image: businessServicesImg,
          highlights: [
            "Mainland and free zone company setup and trade licensing",
            "Residency visas, Emirates ID, and labor & ministry procedures",
            "Prompt execution and clear follow-up on official transactions",
          ],
          menuCategories: [
            {
              title: "Company Formation & Licensing",
              items: [
                {
                  name: "Business Setup & Trade License Issuance",
                  price: "By Service",
                },
                {
                  name: "License Renewal, Amendments & Activity Updates",
                  price: "By Service",
                },
                {
                  name: "Trade Name Reservation & Initial Approvals",
                  price: "By Service",
                },
              ],
            },
            {
              title: "Residency & PRO Services",
              items: [
                {
                  name: "Investor & Employee Visa Issuance and Renewal",
                  price: "By Service",
                },
                {
                  name: "Labor, Medical & Emirates ID Processing",
                  price: "By Service",
                },
                {
                  name: "Legal Typing & Document Attestation",
                  price: "By Service",
                },
              ],
            },
          ],
        },
        {
          slug: "rzm-contracting",
          category: "General Contracting & Construction",
          name: "R Z M CONTRACTING",
          shortDesc:
            "Building construction, general contracting, interior fit-out, and engineering maintenance to high standards.",
          fullDesc:
            "R Z M Contracting delivers integrated construction and contracting solutions covering residential and commercial builds, interior and exterior finishing, fit-out works, and ongoing building maintenance.",
          location: "Dubai — International City, France Cluster, R08",
          phone: "Available via Group Management",
          image: rzmContractingImg,
          highlights: [
            "Strict adherence to quality and site safety standards",
            "Structured engineering supervision and on-schedule delivery",
            "Experience across residential, commercial, and fit-out projects",
          ],
          menuCategories: [
            {
              title: "General Contracting & Construction",
              items: [
                {
                  name: "Residential, Commercial & Industrial Builds",
                  price: "By Project",
                },
                {
                  name: "Structural & Civil Construction Works",
                  price: "By Project",
                },
                {
                  name: "Project Management & Site Supervision",
                  price: "By Project",
                },
              ],
            },
            {
              title: "Fit-Out, Finishing & Maintenance",
              items: [
                {
                  name: "Interior & Exterior Finishing and Decor",
                  price: "By Project",
                },
                {
                  name: "Retail, Restaurant & Office Fit-Out",
                  price: "By Project",
                },
                {
                  name: "Building Renovation & Comprehensive Maintenance",
                  price: "By Project",
                },
              ],
            },
          ],
        },
        {
          slug: "al-hareef-auto",
          category: "Auto Maintenance & Mobile Workshop",
          name: "DRB AL HAREEF AUTO MAINTENANCE",
          shortDesc:
            "Comprehensive auto care and a fully equipped mobile service that comes to your home, office, or roadside.",
          fullDesc:
            "DRB AL HAREEF Auto Maintenance provides reliable mechanical, electrical, and routine car care through its workshop and equipped mobile units that reach you wherever your vehicle is located.",
          location:
            "Dubai — International City, France Cluster, R08 (Mobile Service Available)",
          phone: "+971 55 870 0401",
          image: alHareefImg,
          highlights: [
            "Mobile auto service that comes to your location",
            "Skilled technicians with diagnostics and maintenance equipment",
            "Routine servicing, fault checks, and on-site assistance",
          ],
          menuCategories: [
            {
              title: "Mobile Auto Services (At Your Location)",
              items: [
                { name: "On-Site Oil & Filter Changes", price: "By Service" },
                {
                  name: "Computer Diagnostics & Inspection at Your Location",
                  price: "By Service",
                },
                {
                  name: "Battery, Brake & Quick On-Site Care",
                  price: "By Service",
                },
              ],
            },
            {
              title: "Mechanical, Electrical & Full Care",
              items: [
                {
                  name: "Routine & Preventive Maintenance",
                  price: "Depending on the Vehicle's Condition",
                },
                {
                  name: "Mechanical, Electrical & A/C Repairs",
                  price: "Depending on the Vehicle's Condition",
                },
                {
                  name: "Individual & Fleet Vehicle Servicing",
                  price: "By Agreement",
                },
              ],
            },
          ],
        },
        {
          slug: "hamdan-shipping-clearing",
          category: "Shipping & Customs Clearing",
          name: "HAMDAN SHIPPING & CLEARING",
          shortDesc:
            "Reliable freight coordination, customs clearing, and shipment follow-up for individuals and businesses.",
          fullDesc:
            "Hamdan Shipping & Clearing handles freight coordination, customs clearance documentation, and cargo follow-up with accuracy and dependable service in Dubai.",
          location: "Dubai — International City, France Cluster, R08",
          phone: "+971 55 870 0401",
          image: shippingClearingImg,
          highlights: [
            "Organized freight coordination and customs clearing follow-up",
            "Clear procedures for commercial cargo and personal shipments",
            "Direct alignment with Hamdan Group operations in Dubai",
          ],
          menuCategories: [
            {
              title: "Shipping & Clearing Services",
              items: [
                {
                  name: "Customs Clearance & Documentation Follow-Up",
                  price: "By Service",
                },
                {
                  name: "Freight Coordination & Logistics Tracking",
                  price: "By Shipment",
                },
                { name: "Shipping & Trade Support", price: "By Request" },
              ],
            },
          ],
        },
        {
          slug: "whoov-contracting",
          category: "Contracting & Construction Works",
          name: "WHOOV CONTRACTING L.L.C",
          shortDesc:
            "Contracting, construction, and finishing execution delivered with quality and schedule discipline.",
          fullDesc:
            "WHOOV Contracting L.L.C provides contracting, construction, and finishing services with practical discipline to support residential and commercial projects across Hamdan Group.",
          location: "Dubai — International City, France Cluster, R08",
          phone: "+971 55 870 0401",
          image: whoovContractingImg,
          highlights: [
            "Structured execution aligned with technical and safety standards",
            "Consistent site follow-up from start to handover",
            "Adaptable support across varied construction needs",
          ],
          menuCategories: [
            {
              title: "Contracting & Execution",
              items: [
                { name: "Building & General Contracting", price: "By Project" },
                {
                  name: "Finishing, Structural & Site Works",
                  price: "By Project",
                },
                {
                  name: "Site Maintenance & Structural Upgrades",
                  price: "By Request",
                },
              ],
            },
          ],
        },
        {
          slug: "nst-general-trading",
          category: "General Trading & Supply",
          name: "N S T GENERAL TRADING L.L.C",
          shortDesc:
            "General trading, product sourcing, and commercial supply solutions built on reliability.",
          fullDesc:
            "N S T General Trading L.L.C operates in general trading and commercial product supply, serving businesses and market requirements with dependable execution.",
          location: "Dubai — International City, France Cluster, R08",
          phone: "+971 55 870 0401",
          image: nstGeneralTradingImg,
          highlights: [
            "Dependable sourcing for commercial and market needs",
            "Streamlined supply and trade coordination",
            "Flexible handling of varied commercial orders",
          ],
          menuCategories: [
            {
              title: "General Trading & Supply",
              items: [
                {
                  name: "General Trading & Commercial Goods Supply",
                  price: "By Request",
                },
                {
                  name: "Corporate & Business Supply Solutions",
                  price: "By Agreement",
                },
                {
                  name: "Trade Coordination & Special Orders",
                  price: "By Request",
                },
              ],
            },
          ],
        },
      ],
    },
    contact: {
      eyebrow: "CONTACT US",
      title: "We Welcome Your Inquiries & Partnerships",
      subtitle:
        "Reach out to the Hamdan Group team regarding our entities, sectors, partnerships, or business requests.",
      infoTitle: "Direct Contact Details",
      infoSubtitle:
        "Connect with us through the channels below or send a message directly via the form.",
      cards: [
        {
          id: "location",
          label: "Location & Address",
          value: "Dubai — International City, France Cluster, R08",
          note: "United Arab Emirates",
        },
        {
          id: "phone",
          label: "Direct Phone",
          value: "+971 55 870 0401",
          note: "Available for inquiries & requests",
          href: "tel:+971558700401",
        },
        {
          id: "email",
          label: "Email Address",
          value: "hamdanco74@gmail.com",
          note: "For corporate & business inquiries",
          href: "mailto:hamdanco74@gmail.com",
        },
        {
          id: "hours",
          label: "Working Hours",
          value: "Monday to Saturday",
          note: "Restaurants & Cafes: Open 24/7 All Week",
        },
      ],
      form: {
        title: "Send Your Message",
        nameLabel: "Full Name",
        namePlaceholder: "Enter your name",
        emailLabel: "Email Address",
        emailPlaceholder: "name@example.com",
        phoneLabel: "Phone Number",
        phonePlaceholder: "+971 50 000 0000",
        sectorLabel: "Relevant Entity or Sector",
        sectorOptions: [
          { value: "general", label: "Group Management — General Inquiry" },
          { value: "grand-levant", label: "GRAND LEVANT GOURMET" },
          { value: "black-pearl-cafe", label: "Black Pearl Cafe" },
          { value: "location-cafe", label: "Location Cafe & Restaurant" },
          { value: "nightsbridge-cafe", label: "NIGHTSBRIDGE CAFE" },
          {
            value: "hamdan-business-services",
            label: "Hamdan Business Services",
          },
          { value: "rzm-contracting", label: "R Z M Contracting" },
          {
            value: "al-hareef-auto",
            label: "DRB AL HAREEF Auto Maintenance (Mobile)",
          },
          {
            value: "hamdan-shipping-clearing",
            label: "Hamdan Shipping & Clearing",
          },
          {
            value: "whoov-contracting",
            label: "WHOOV Contracting L.L.C",
          },
          {
            value: "nst-general-trading",
            label: "N S T General Trading L.L.C",
          },
        ],
        messageLabel: "Message Details",
        messagePlaceholder: "Write your inquiry or request in detail...",
        submitBtn: "Send Message",
        successMessage:
          "Your message has been received! Our team will review it and get back to you shortly.",
        sendAnother: "Send Another Message",
      },
    },
    footer: {
      description:
        "Hamdan Group for Trade & Investment — over 15 years of experience delivering integrated solutions across restaurants, cafes, contracting, auto maintenance, shipping & clearing, general trading, and corporate services.",
      quickLinksTitle: "Quick Links",
      sectorsTitle: "Our Companies & Sectors",
      contactTitle: "Contact Us",
      workingHoursLabel: "Working Hours:",
      workingHoursValue:
        "Restaurants & Cafes 24/7 • Offices Monday to Saturday",
      copyright: "All Rights Reserved © Hamdan Group for Trade & Investment",
      foundedNote: "15+ Years of Experience • Dubai, United Arab Emirates",
    },
  },
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("hamdan-lang") || "ar";
  });

  const isAr = lang === "ar";
  const t = translations[lang] || translations.ar;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    localStorage.setItem("hamdan-lang", lang);
  }, [lang, isAr]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, isAr, t, toggleLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => useContext(LanguageContext);
