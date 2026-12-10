// ============================================================
//  🌾 产品数据管理文件 - 多语言版本
//  支持6种语言: en, es, fr, ar, ru, pt
// ============================================================

// ============================================================
//  一级分类定义（5个大类）
// ============================================================
const Categories = {
    // 🚜 拖拉机
    tractors: {
        en: "Tractors",
        es: "Tractores",
        fr: "Tracteurs",
        ar: "جرارات",
        ru: "Тракторы",
        pt: "Tratores"
    },
    // 🌾 农机具（一级分类）
    "farm-machinery": {
        en: "Farm Machinery",
        es: "Maquinaria Agrícola",
        fr: "Machines Agricoles",
        ar: "آلات زراعية",
        ru: "Сельхозтехника",
        pt: "Máquinas Agrícolas"
    },
    // 🏗️ 工程机械
    "construction-machinery": {
        en: "Construction Machinery",
        es: "Maquinaria de Construcción",
        fr: "Engins de Construction",
        ar: "معدات بناء",
        ru: "Строительная техника",
        pt: "Máquinas de Construção"
    },
    // 💧 灌溉设备
    irrigation: {
        en: "Irrigation Equipment",
        es: "Equipo de Riego",
        fr: "Équipement d'Irrigation",
        ar: "معدات الري",
        ru: "Поливное оборудование",
        pt: "Equipamento de Irrigação"
    },
    // 🔧 配件
    parts: {
        en: "Spare Parts",
        es: "Repuestos",
        fr: "Pièces Détachées",
        ar: "قطع الغيار",
        ru: "Запасные части",
        pt: "Peças de Reposição"
    },
};

// ============================================================
//  二级分类定义（农机具下的细分）
//  用于产品详情页显示子分类标签
// ============================================================
const SubCategories = {
    // 耕整地机械
    tillage: {
        en: "Tillage Equipment",
        es: "Equipo de Labranza",
        fr: "Matériel de Travail du Sol",
        ar: "معدات الحراثة",
        ru: "Почвообрабатывающее оборудование",
        pt: "Equipamento de Preparo do Solo"
    },
    // 播种机械
    planting: {
        en: "Planting Equipment",
        es: "Equipo de Siembra",
        fr: "Matériel de Plantation",
        ar: "معدات الزراعة",
        ru: "Посевное оборудование",
        pt: "Equipamento de Plantio"
    },
    // 中耕管理机械
    cultivation: {
        en: "Cultivation Equipment",
        es: "Equipo de Cultivo",
        fr: "Matériel de Culture",
        ar: "معدات العناية بالمحاصيل",
        ru: "Оборудование для обработки",
        pt: "Equipamento de Cultivo"
    },
    // 收获机械
    harvesting: {
        en: "Harvesting Equipment",
        es: "Equipo de Cosecha",
        fr: "Matériel de Récolte",
        ar: "معدات الحصاد",
        ru: "Уборочное оборудование",
        pt: "Equipamento de Colheita"
    },
    // 割草机械
    mowing: {
        en: "Mowing Equipment",
        es: "Equipo de Corte",
        fr: "Matériel de Fauche",
        ar: "معدات القص",
        ru: "Косилки",
        pt: "Equipamento de Corte"
    },
    // 施肥机械
    fertilizing: {
        en: "Fertilizing Equipment",
        es: "Equipo de Fertilización",
        fr: "Matériel de Fertilisation",
        ar: "معدات التسميد",
        ru: "Удобрительное оборудование",
        pt: "Equipamento de Fertilização"
    },
    // 其他农机具
    "other-farm": {
        en: "Other Farm Equipment",
        es: "Otros Equipos Agrícolas",
        fr: "Autres Équipements Agricoles",
        ar: "معدات زراعية أخرى",
        ru: "Прочее сельхозоборудование",
        pt: "Outros Equipamentos Agrícolas"
    },
};

// ============================================================
//  分类图标映射
// ============================================================
const CategoryIcons = {
    tractors: "🚜",
    "farm-machinery": "🌾",
    "construction-machinery": "🏗️",
    irrigation: "💧",
    parts: "🔧"
};

const SubCategoryIcons = {
    tillage: "🌾",
    planting: "🌱",
    cultivation: "🌿",
    harvesting: "🌽",
    mowing: "✂️",
    fertilizing: "🧪",
    "other-farm": "🔩"
};

// ============================================================
//  ⭐ 产品数据 - 完整示例
//  每个产品包含: id, category(一级), subCategory(二级), image, name, desc, features, specs, inquiry
// ============================================================
const Products = [
    // ============================================================
    //  🚜 拖拉机 (Tractors)
    // ============================================================
    {
        id: "TR-001",
        category: "tractors",           // 一级分类
        subCategory: null,               // 拖拉机无二级分类
        image: "/image/tractor-banner.jpg",
        name: {
            en: "TTS Series Tractor (35-40HP)",
            es: "Tractor Serie TTS (35-40HP)",
            fr: "Tracteur Série TTS (35-40HP)",
            ar: "جرار سلسلة TTS (35-40 حصان)",
            ru: "Трактор серии TTS (35-40 л.с.)",
            pt: "Trator Série TTS (35-40HP)"
        },
        desc: {
            en: "Compact tractor for small farms with power steering and high ground clearance. Perfect for orchards and greenhouse work.",
            es: "Tractor compacto para pequeñas granjas con dirección asistida y alta distancia al suelo.",
            fr: "Tracteur compact pour petites exploitations avec direction assistée et garde au sol élevée.",
            ar: "جرار مدمج للمزارع الصغيرة مع توجيه هيدروليكي وخلوص أرضي عالٍ.",
            ru: "Компактный трактор для небольших ферм с гидроусилителем руля.",
            pt: "Trator compacto para pequenas fazendas com direção hidráulica."
        },
        features: {
            en: ["8+2 or 10+2 transmission", "Dual speed PTO input", "Hydraulic steering system", "High ground clearance", "Optional 960mm narrow wheel track"],
            es: ["Transmisión 8+2 o 10+2", "Entrada PTO de doble velocidad", "Dirección hidráulica", "Alta distancia al suelo", "Vía estrecha opcional de 960mm"],
            fr: ["Transmission 8+2 ou 10+2", "Entrée PTO à double vitesse", "Direction hydraulique", "Garde au sol élevée", "Voie étroite optionnelle 960mm"],
            ar: ["ناقل حركة 8+2 أو 10+2", "مدخل PTO مزدوج السرعة", "توجيه هيدروليكي", "خلوص أرضي عالٍ", "مسار ضيق اختياري 960 مم"],
            ru: ["Трансмиссия 8+2 или 10+2", "Двухскоростной PTO", "Гидравлическое рулевое", "Высокий клиренс", "Опция узкой колеи 960 мм"],
            pt: ["Transmissão 8+2 ou 10+2", "Entrada PTO dupla velocidade", "Direção hidráulica", "Alta distância do solo", "Via estreita opcional 960mm"]
        },
        specs: {
            en: {"Engine Power": "25.8kW", "PTO Speed": "540/750 rpm", "Weight": "578kg", "Transmission": "8+2 or 10+2", "Traction Force": "75-103kN"},
            es: {"Potencia": "25.8kW", "Velocidad PTO": "540/750 rpm", "Peso": "578kg", "Transmisión": "8+2 o 10+2", "Tracción": "75-103kN"},
            fr: {"Puissance": "25.8kW", "Vitesse PTO": "540/750 rpm", "Poids": "578kg", "Transmission": "8+2 ou 10+2", "Traction": "75-103kN"},
            ar: {"القوة": "25.8 كيلوواط", "سرعة PTO": "540/750 دورة", "الوزن": "578 كجم", "ناقل الحركة": "8+2 أو 10+2", "الجر": "75-103 كيلو نيوتن"},
            ru: {"Мощность": "25.8 кВт", "Скорость PTO": "540/750 об/мин", "Вес": "578 кг", "Трансмиссия": "8+2 или 10+2", "Тяга": "75-103 кН"},
            pt: {"Potência": "25.8kW", "Velocidade PTO": "540/750 rpm", "Peso": "578kg", "Transmissão": "8+2 ou 10+2", "Tração": "75-103kN"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },
    {
        id: "TR-002",
        category: "tractors",
        subCategory: null,
        image: "/image/tractor-tte.jpg",
        name: {
            en: "TTE Series Tractor (50-80HP)",
            es: "Tractor Serie TTE (50-80HP)",
            fr: "Tracteur Série TTE (50-80HP)",
            ar: "جرار سلسلة TTE (50-80 حصان)",
            ru: "Трактор серии TTE (50-80 л.с.)",
            pt: "Trator Série TTE (50-80HP)"
        },
        desc: {
            en: "Heavy-duty tractor with streamline hood design and side-shifting transmission. Ideal for large scale farming.",
            es: "Tractor pesado con diseño aerodinámico y transmisión lateral. Ideal para agricultura a gran escala.",
            fr: "Tracteur lourd avec capot profilé et transmission latérale. Idéal pour l'agriculture à grande échelle.",
            ar: "جرار ثقيل مع تصميم انسيابي وناقل حركة جانبي. مثالي للزراعة واسعة النطاق.",
            ru: "Тяжелый трактор с обтекаемым капотом и боковой коробкой передач.",
            pt: "Trator pesado com design aerodinâmico e transmissão lateral. Ideal para agricultura em grande escala."
        },
        features: {
            en: ["Streamline hood design", "Side-shifting transmission", "Strong hydraulic lifting", "Wide adjustable rear wheel", "Dual stage clutch optional"],
            es: ["Diseño aerodinámico", "Transmisión lateral", "Fuerte elevación hidráulica", "Rueda trasera ajustable", "Embrague de doble etapa"],
            fr: ["Capot profilé", "Transmission latérale", "Forte levage hydraulique", "Roue arrière réglable", "Embrayage double étage"],
            ar: ["تصميم انسيابي", "ناقل حركة جانبي", "رفع هيدروليكي قوي", "عجلة خلفية قابلة للتعديل", "قابض مزدوج"],
            ru: ["Обтекаемый капот", "Боковая КПП", "Мощная гидравлика", "Регулируемые задние колеса", "Двухдисковое сцепление"],
            pt: ["Design aerodinâmico", "Transmissão lateral", "Elevação hidráulica forte", "Roda traseira ajustável", "Embreagem dupla"]
        },
        specs: {
            en: {"Engine Power": "36.8-58.8kW", "PTO Speed": "540/720 rpm", "Lift Force": "14.11kN", "Transmission": "8+2", "Fuel Tank": "70L"},
            es: {"Potencia": "36.8-58.8kW", "Velocidad PTO": "540/720 rpm", "Elevación": "14.11kN", "Transmisión": "8+2", "Tanque": "70L"},
            fr: {"Puissance": "36.8-58.8kW", "Vitesse PTO": "540/720 rpm", "Levage": "14.11kN", "Transmission": "8+2", "Réservoir": "70L"},
            ar: {"القوة": "36.8-58.8 كيلوواط", "سرعة PTO": "540/720 دورة", "الرفع": "14.11 كيلو نيوتن", "ناقل الحركة": "8+2", "الخزان": "70 لتر"},
            ru: {"Мощность": "36.8-58.8 кВт", "Скорость PTO": "540/720 об/мин", "Подъем": "14.11 кН", "Трансмиссия": "8+2", "Бак": "70 л"},
            pt: {"Potência": "36.8-58.8kW", "Velocidade PTO": "540/720 rpm", "Elevação": "14.11kN", "Transmissão": "8+2", "Tanque": "70L"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },

    // ============================================================
    //  🌾 农机具 → 耕整地机械 (Tillage Equipment)
    // ============================================================
    {
        id: "TL-001",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/disc-plough.jpg",
        name: {
            en: "1LY Series Disc Plough",
            es: "Arado de Discos Serie 1LY",
            fr: "Charrue à Disques Série 1LY",
            ar: "محراث قرصي سلسلة 1LY",
            ru: "Дисковый плуг серии 1LY",
            pt: "Arado de Discos Série 1LY"
        },
        desc: {
            en: "One-way disc plough for cultivated land. Features excellent soil penetration and low working resistance.",
            es: "Arado de discos unidireccional para tierras cultivadas. Excelente penetración y baja resistencia.",
            fr: "Charrue à disques unidirectionnelle pour terres cultivées. Excellente pénétration et faible résistance.",
            ar: "محراث قرصي أحادي الاتجاه للأراضي المزروعة. اختراق ممتاز ومقاومة منخفضة.",
            ru: "Односторонний дисковый плуг для пахотных земель. Отличное проникновение и низкое сопротивление.",
            pt: "Arado de discos unidirecional para terras cultivadas. Excelente penetração e baixa resistência."
        },
        features: {
            en: ["Good in stubble fields", "Cuts grass and stalks", "Hydraulic adjustment", "Durable construction", "Easy maintenance"],
            es: ["Bueno en rastrojos", "Corta pasto y tallos", "Ajuste hidráulico", "Construcción duradera", "Fácil mantenimiento"],
            fr: ["Bon dans les chaumes", "Coupe herbe et tiges", "Réglage hydraulique", "Construction durable", "Entretien facile"],
            ar: ["جيد في الحقول المزروعة", "يقطع الأعشاب", "تعديل هيدروليكي", "بناء متين", "صيانة سهلة"],
            ru: ["Хорош на стерне", "Режет траву", "Гидрорегулировка", "Прочная конструкция", "Легкое обслуживание"],
            pt: ["Bom em restolho", "Corta grama", "Ajuste hidráulico", "Construção durável", "Manutenção fácil"]
        },
        specs: {
            en: {"Working Width": "500-1750mm", "Depth": "250-350mm", "Disc Dia": "660mm", "Power": "80-220HP", "Discs": "2-7"},
            es: {"Ancho": "500-1750mm", "Profundidad": "250-350mm", "Disco": "660mm", "Potencia": "80-220HP", "Discos": "2-7"},
            fr: {"Largeur": "500-1750mm", "Profondeur": "250-350mm", "Disque": "660mm", "Puissance": "80-220HP", "Disques": "2-7"},
            ar: {"العرض": "500-1750 ملم", "العمق": "250-350 ملم", "القرص": "660 ملم", "القوة": "80-220 حصان", "الأقراص": "2-7"},
            ru: {"Ширина": "500-1750 мм", "Глубина": "250-350 мм", "Диск": "660 мм", "Мощность": "80-220 л.с.", "Диски": "2-7"},
            pt: {"Largura": "500-1750mm", "Profundidade": "250-350mm", "Disco": "660mm", "Potência": "80-220HP", "Discos": "2-7"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },
    {
        id: "TL-002",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/disc-harrow.jpg",
        name: {
            en: "1BZ Hydraulic Disc Harrow",
            es: "Grada de Discos Hidráulica 1BZ",
            fr: "Herse à Disques Hydraulique 1BZ",
            ar: "مشط قرصي هيدروليكي 1BZ",
            ru: "Гидравлическая дисковая борона 1BZ",
            pt: "Grade de Discos Hidráulica 1BZ"
        },
        desc: {
            en: "Hydraulic offset heavy disc harrow with high efficiency and strong soil penetration for heavy clay soil.",
            es: "Grada pesada hidráulica con alta eficiencia y fuerte penetración para suelos arcillosos.",
            fr: "Herse lourde hydraulique à haute efficacité pour sols argileux.",
            ar: "مشط قرصي هيدروليكي ثقيل للتربة الطينية الثقيلة.",
            ru: "Тяжелая гидравлическая борона для глинистых почв.",
            pt: "Grade pesada hidráulica para solo argiloso."
        },
        features: {
            en: ["Hydraulic lifting", "Square tube frame", "Strong penetration", "Small turning radius", "Easy transport"],
            es: ["Elevación hidráulica", "Marco tubular", "Fuerte penetración", "Pequeño radio de giro", "Transporte fácil"],
            fr: ["Levage hydraulique", "Cadre tubulaire", "Forte pénétration", "Petit rayon de braquage", "Transport facile"],
            ar: ["رفع هيدروليكي", "إطار مربع", "اختراق قوي", "نصف قطر صغير", "نقل سهل"],
            ru: ["Гидроподъем", "Квадратная рама", "Сильное проникновение", "Малый радиус", "Легкая транспортировка"],
            pt: ["Elevação hidráulica", "Quadro tubular", "Forte penetração", "Pequeno raio", "Transporte fácil"]
        },
        specs: {
            en: {"Working Width": "1600-4400mm", "Depth": "140-360mm", "Disc Dia": "660mm", "Weight": "1000-2150kg", "Power": "65-160HP"},
            es: {"Ancho": "1600-4400mm", "Profundidad": "140-360mm", "Disco": "660mm", "Peso": "1000-2150kg", "Potencia": "65-160HP"},
            fr: {"Largeur": "1600-4400mm", "Profondeur": "140-360mm", "Disque": "660mm", "Poids": "1000-2150kg", "Puissance": "65-160HP"},
            ar: {"العرض": "1600-4400 ملم", "العمق": "140-360 ملم", "القرص": "660 ملم", "الوزن": "1000-2150 كجم", "القوة": "65-160 حصان"},
            ru: {"Ширина": "1600-4400 мм", "Глубина": "140-360 мм", "Диск": "660 мм", "Вес": "1000-2150 кг", "Мощность": "65-160 л.с."},
            pt: {"Largura": "1600-4400mm", "Profundidade": "140-360mm", "Disco": "660mm", "Peso": "1000-2150kg", "Potência": "65-160HP"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },
    {
        id: "TL-003",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/subsoiler.jpg",
        name: {
            en: "3S Series Subsoiler",
            es: "Subsolador Serie 3S",
            fr: "Sous-soleuse Série 3S",
            ar: "محراث عميق سلسلة 3S",
            ru: "Глубокорыхлитель серии 3S",
            pt: "Subsolador Série 3S"
        },
        desc: {
            en: "Deep tillage subsoiler for breaking hardpan layers, improving soil drainage and root development.",
            es: "Subsolador de labranza profunda para romper capas duras, mejorar el drenaje y el desarrollo de raíces.",
            fr: "Sous-soleuse de travail profond pour briser les couches dures, améliorer le drainage et le développement des racines.",
            ar: "محراث عميق لكسر الطبقات الصلبة، وتحسين الصرف وتطوير الجذور.",
            ru: "Глубокорыхлитель для разрушения твердых слоев, улучшения дренажа и развития корней.",
            pt: "Subsolador de preparo profundo para quebrar camadas duras, melhorar a drenagem e o desenvolvimento das raízes."
        },
        features: {
            en: ["Adjustable working depth", "Heavy-duty construction", "Breaks hardpan effectively", "Improves water infiltration", "Enhances root growth"],
            es: ["Profundidad de trabajo ajustable", "Construcción pesada", "Rompe capas duras efectivamente", "Mejora la infiltración de agua", "Mejora el crecimiento de raíces"],
            fr: ["Profondeur de travail réglable", "Construction lourde", "Brise efficacement les couches dures", "Améliore l'infiltration d'eau", "Améliore la croissance des racines"],
            ar: ["عمق عمل قابل للتعديل", "بناء ثقيل", "يكسر الطبقات الصلبة بفعالية", "يحسن تسرب المياه", "يعزز نمو الجذور"],
            ru: ["Регулируемая глубина", "Тяжелая конструкция", "Эффективно разрушает твердый слой", "Улучшает инфильтрацию воды", "Улучшает рост корней"],
            pt: ["Profundidade ajustável", "Construção pesada", "Quebra camadas duras efetivamente", "Melhora a infiltração de água", "Melhora o crescimento das raízes"]
        },
        specs: {
            en: {"Working Width": "1000-1800mm", "Depth": "300-500mm", "Weight": "350-850kg", "Power": "80-150HP", "Shanks": "3-7"},
            es: {"Ancho": "1000-1800mm", "Profundidad": "300-500mm", "Peso": "350-850kg", "Potencia": "80-150HP", "Varillas": "3-7"},
            fr: {"Largeur": "1000-1800mm", "Profondeur": "300-500mm", "Poids": "350-850kg", "Puissance": "80-150HP", "Dents": "3-7"},
            ar: {"العرض": "1000-1800 ملم", "العمق": "300-500 ملم", "الوزن": "350-850 كجم", "القوة": "80-150 حصان", "الأسنان": "3-7"},
            ru: {"Ширина": "1000-1800 мм", "Глубина": "300-500 мм", "Вес": "350-850 кг", "Мощность": "80-150 л.с.", "Стойки": "3-7"},
            pt: {"Largura": "1000-1800mm", "Profundidade": "300-500mm", "Peso": "350-850kg", "Potência": "80-150HP", "Hastes": "3-7"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },

    // ============================================================
    //  🌱 农机具 → 播种机械 (Planting Equipment)
    // ============================================================
    {
        id: "PL-001",
        category: "farm-machinery",
        subCategory: "planting",
        image: "/image/cornseeder.jpg",
        name: {
            en: "Precision Corn Seeder",
            es: "Sembradora de Precisión para Maíz",
            fr: "Semoir de Précision pour Maïs",
            ar: "آلة زراعة ذرة دقيقة",
            ru: "Прецизионная сеялка для кукурузы",
            pt: "Semeadeira de Precisão para Milho"
        },
        desc: {
            en: "High-precision corn seeder with zero-speed seed delivery, ensuring uniform seed spacing and depth.",
            es: "Sembradora de maíz de alta precisión con entrega de semillas a velocidad cero, garantizando un espaciado y profundidad uniformes.",
            fr: "Semoir de maïs de haute précision avec distribution à vitesse zéro, garantissant un espacement et une profondeur uniformes.",
            ar: "آلة زراعة ذرة عالية الدقة مع توصيل البذور بسرعة صفر، مما يضمن تباعد وعمق موحدين.",
            ru: "Высокоточная сеялка для кукурузы с подачей семян на нулевой скорости, обеспечивающая равномерное расстояние и глубину.",
            pt: "Semeadeira de milho de alta precisão com entrega de sementes a velocidade zero, garantindo espaçamento e profundidade uniformes."
        },
        features: {
            en: ["Zero-speed seed delivery", "No seed damage", "Uniform planting depth", "Fertilizer application simultaneously", "Easy row spacing adjustment"],
            es: ["Entrega de semillas a velocidad cero", "Sin daño a las semillas", "Profundidad de siembra uniforme", "Aplicación de fertilizante simultánea", "Ajuste fácil del espaciado entre filas"],
            fr: ["Distribution à vitesse zéro", "Pas de dommage aux semences", "Profondeur de semis uniforme", "Application d'engrais simultanée", "Réglage facile de l'espacement des rangs"],
            ar: ["توصيل البذور بسرعة صفر", "بدون تلف البذور", "عمق زراعة موحد", "تطبيق الأسمدة في وقت واحد", "تعديل سهل لتباعد الصفوف"],
            ru: ["Подача семян на нулевой скорости", "Без повреждения семян", "Равномерная глубина посева", "Одновременное внесение удобрений", "Легкая регулировка расстояния между рядами"],
            pt: ["Entrega de sementes a velocidade zero", "Sem danos às sementes", "Profundidade de plantio uniforme", "Aplicação de fertilizante simultânea", "Ajuste fácil do espaçamento entre linhas"]
        },
        specs: {
            en: {"Rows": "2-6 rows", "Row Spacing": "450-700mm", "Seed Capacity": "20L/row", "Fertilizer Capacity": "100L", "Power": "25-50HP"},
            es: {"Filas": "2-6 filas", "Espaciado": "450-700mm", "Capacidad de semillas": "20L/fila", "Capacidad de fertilizante": "100L", "Potencia": "25-50HP"},
            fr: {"Rangs": "2-6 rangs", "Espacement": "450-700mm", "Capacité semences": "20L/rang", "Capacité engrais": "100L", "Puissance": "25-50HP"},
            ar: {"الصفوف": "2-6 صفوف", "تباعد الصفوف": "450-700 ملم", "سعة البذور": "20 لتر/صف", "سعة الأسمدة": "100 لتر", "القوة": "25-50 حصان"},
            ru: {"Ряды": "2-6 рядов", "Расстояние": "450-700 мм", "Емкость семян": "20 л/ряд", "Емкость удобрений": "100 л", "Мощность": "25-50 л.с."},
            pt: {"Linhas": "2-6 linhas", "Espaçamento": "450-700mm", "Capacidade de sementes": "20L/linha", "Capacidade de fertilizante": "100L", "Potência": "25-50HP"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },
    {
        id: "PL-002",
        category: "farm-machinery",
        subCategory: "planting",
        image: "/image/CRDspreader.jpg",
        name: {
            en: "CRD Fertilizer Spreader",
            es: "Esparcidor de Fertilizante CRD",
            fr: "Épandeur d'Engrais CRD",
            ar: "ناشر الأسمدة CRD",
            ru: "Разбрасыватель удобрений CRD",
            pt: "Espalhador de Fertilizante CRD"
        },
        desc: {
            en: "Broadcast fertilizer spreader for pre-planting and pasture seeding applications. Simple and durable design.",
            es: "Esparcidor de fertilizante para aplicaciones de siembra previa y pasturas. Diseño simple y duradero.",
            fr: "Épandeur d'engrais pour applications de semis et pâturages. Conception simple et durable.",
            ar: "ناشر أسمدة للتطبيقات الزراعية والمراعي. تصميم بسيط ومتين.",
            ru: "Разбрасыватель удобрений для посевных и пастбищных работ. Простая и долговечная конструкция.",
            pt: "Espalhador de fertilizante para aplicações de plantio e pastagem. Design simples e durável."
        },
        features: {
            en: ["Simple design", "Easy to operate", "Adjustable spreading width", "Durable construction", "Suitable for various materials"],
            es: ["Diseño simple", "Fácil de operar", "Ancho de esparcimiento ajustable", "Construcción duradera", "Adecuado para diversos materiales"],
            fr: ["Conception simple", "Facile à utiliser", "Largeur d'épandage réglable", "Construction durable", "Convient à divers matériaux"],
            ar: ["تصميم بسيط", "سهل التشغيل", "عرض نثر قابل للتعديل", "بناء متين", "مناسب لمختلف المواد"],
            ru: ["Простая конструкция", "Легкий в эксплуатации", "Регулируемая ширина разбрасывания", "Прочная конструкция", "Подходит для различных материалов"],
            pt: ["Design simples", "Fácil de operar", "Largura de espalhamento ajustável", "Construção durável", "Adequado para vários materiais"]
        },
        specs: {
            en: {"Working Width": "8-16m", "Capacity": "400-800L", "Weight": "70-120kg", "Power": "18-35HP"},
            es: {"Ancho": "8-16m", "Capacidad": "400-800L", "Peso": "70-120kg", "Potencia": "18-35HP"},
            fr: {"Largeur": "8-16m", "Capacité": "400-800L", "Poids": "70-120kg", "Puissance": "18-35HP"},
            ar: {"العرض": "8-16 م", "السعة": "400-800 لتر", "الوزن": "70-120 كجم", "القوة": "18-35 حصان"},
            ru: {"Ширина": "8-16 м", "Емкость": "400-800 л", "Вес": "70-120 кг", "Мощность": "18-35 л.с."},
            pt: {"Largura": "8-16m", "Capacidade": "400-800L", "Peso": "70-120kg", "Potência": "18-35HP"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },

    // ============================================================
    //  🌿 农机具 → 中耕管理机械 (Cultivation Equipment)
    // ============================================================
    {
        id: "CU-001",
        category: "farm-machinery",
        subCategory: "cultivation",
        image: "/image/cultivator1.jpg",
        name: {
            en: "3ZT Series Cultivator",
            es: "Cultivador Serie 3ZT",
            fr: "Cultivateur Série 3ZT",
            ar: "آلة تعشيب سلسلة 3ZT",
            ru: "Культиватор серии 3ZT",
            pt: "Cultivador Série 3ZT"
        },
        desc: {
            en: "Multi-purpose cultivator for inter-row tillage, ridging, and weeding in corn, cotton, and potato fields.",
            es: "Cultivador multiusos para labranza entre hileras, aporque y deshierbe en campos de maíz, algodón y papa.",
            fr: "Cultivateur polyvalent pour le travail entre rangs, le buttage et le désherbage dans les champs de maïs, coton et pommes de terre.",
            ar: "آلة تعشيب متعددة الأغراض للحراثة بين الصفوف والتكديس وإزالة الأعشاب في حقول الذرة والقطن والبطاطس.",
            ru: "Многоцелевой культиватор для междурядной обработки, окучивания и прополки в полях кукурузы, хлопка и картофеля.",
            pt: "Cultivador multiuso para cultivo entre linhas, amontoa e capina em campos de milho, algodão e batata."
        },
        features: {
            en: ["Adjustable row spacing", "Multiple working widths", "Versatile applications", "Easy depth adjustment", "Durable construction"],
            es: ["Espaciado ajustable entre hileras", "Múltiples anchos de trabajo", "Aplicaciones versátiles", "Ajuste fácil de profundidad", "Construcción duradera"],
            fr: ["Espacement réglable des rangs", "Plusieurs largeurs de travail", "Applications polyvalentes", "Réglage facile de la profondeur", "Construction durable"],
            ar: ["تباعد صفوف قابل للتعديل", "عروض عمل متعددة", "تطبيقات متنوعة", "تعديل عمق سهل", "بناء متين"],
            ru: ["Регулируемое расстояние между рядами", "Несколько рабочих ширин", "Универсальные применения", "Легкая регулировка глубины", "Прочная конструкция"],
            pt: ["Espaçamento ajustável entre linhas", "Várias larguras de trabalho", "Aplicações versáteis", "Ajuste fácil de profundidade", "Construção durável"]
        },
        specs: {
            en: {"Working Width": "1000-1800mm", "Depth": "100-240mm", "Power": "35-80HP", "Shanks": "5-11"},
            es: {"Ancho": "1000-1800mm", "Profundidad": "100-240mm", "Potencia": "35-80HP", "Brazos": "5-11"},
            fr: {"Largeur": "1000-1800mm", "Profondeur": "100-240mm", "Puissance": "35-80HP", "Dents": "5-11"},
            ar: {"العرض": "1000-1800 ملم", "العمق": "100-240 ملم", "القوة": "35-80 حصان", "الأسنان": "5-11"},
            ru: {"Ширина": "1000-1800 мм", "Глубина": "100-240 мм", "Мощность": "35-80 л.с.", "Стойки": "5-11"},
            pt: {"Largura": "1000-1800mm", "Profundidade": "100-240mm", "Potência": "35-80HP", "Hastes": "5-11"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },


    // ============================================================
    //  ✂️ 农机具 → 割草机械 (Mowing Equipment)
    // ============================================================
    {
        id: "MW-001",
        category: "farm-machinery",
        subCategory: "mowing",
        image: "/image/mower2.jpg",
        name: {
            en: "Disc Mower",
            es: "Segadora de Discos",
            fr: "Faucheuse à Disques",
            ar: "آلة قص قرصية",
            ru: "Дисковая косилка",
            pt: "Ceifeira de Discos"
        },
        desc: {
            en: "High-performance disc mower for clean, even cutting of grass and forage crops. Suitable for hay and silage production.",
            es: "Segadora de discos de alto rendimiento para corte limpio y uniforme de pasto y cultivos forrajeros. Adecuada para producción de heno y ensilaje.",
            fr: "Faucheuse à disques haute performance pour une coupe nette et régulière de l'herbe et des cultures fourragères.",
            ar: "آلة قص قرصية عالية الأداء للقص النظيف والمتساوي للأعشاب ومحاصيل العلف.",
            ru: "Высокопроизводительная дисковая косилка для чистой и ровной резки травы и кормовых культур.",
            pt: "Ceifeira de discos de alto desempenho para corte limpo e uniforme de grama e culturas forrageiras."
        },
        features: {
            en: ["Clean cutting action", "Adjustable cutting height", "Durable disc system", "Easy maintenance", "High working speed"],
            es: ["Corte limpio", "Altura de corte ajustable", "Sistema de discos duradero", "Fácil mantenimiento", "Alta velocidad de trabajo"],
            fr: ["Coupe nette", "Hauteur de coupe réglable", "Système de disques durable", "Entretien facile", "Haute vitesse de travail"],
            ar: ["قص نظيف", "ارتفاع قص قابل للتعديل", "نظام قرصي متين", "صيانة سهلة", "سرعة عمل عالية"],
            ru: ["Чистый срез", "Регулируемая высота среза", "Прочная дисковая система", "Легкое обслуживание", "Высокая рабочая скорость"],
            pt: ["Corte limpo", "Altura de corte ajustável", "Sistema de discos durável", "Manutenção fácil", "Alta velocidade de trabalho"]
        },
        specs: {
            en: {"Working Width": "1.5-3.0m", "Cutting Height": "30-80mm", "Discs": "3-7", "Power": "30-80HP"},
            es: {"Ancho": "1.5-3.0m", "Altura": "30-80mm", "Discos": "3-7", "Potencia": "30-80HP"},
            fr: {"Largeur": "1.5-3.0m", "Hauteur": "30-80mm", "Disques": "3-7", "Puissance": "30-80HP"},
            ar: {"العرض": "1.5-3.0 م", "الارتفاع": "30-80 ملم", "الأقراص": "3-7", "القوة": "30-80 حصان"},
            ru: {"Ширина": "1.5-3.0 м", "Высота": "30-80 мм", "Диски": "3-7", "Мощность": "30-80 л.с."},
            pt: {"Largura": "1.5-3.0m", "Altura": "30-80mm", "Discos": "3-7", "Potência": "30-80HP"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },

    // ============================================================
    //  🧪 农机具 → 施肥机械 (Fertilizing Equipment)
    // ============================================================
    {
        id: "FT-001",
        category: "farm-machinery",
        subCategory: "fertilizing",
        image: "/image/spreader.jpg",
        name: {
            en: "Tractor Mounted Fertilizer Spreader",
            es: "Esparcidor de Fertilizante Montado",
            fr: "Épandeur d'Engrais Porté",
            ar: "ناشر أسمدة مثبت على الجرار",
            ru: "Навесной разбрасыватель удобрений",
            pt: "Espalhador de Fertilizante Montado"
        },
        desc: {
            en: "Heavy-duty fertilizer spreader for accurate and uniform application of granular fertilizers. Suitable for all farm types.",
            es: "Esparcidor de fertilizante pesado para aplicación precisa y uniforme de fertilizantes granulares. Adecuado para todo tipo de granjas.",
            fr: "Épandeur d'engrais lourd pour une application précise et uniforme des engrais granulaires. Convient à tous les types d'exploitations.",
            ar: "ناشر أسمدة ثقيل للتطبيق الدقيق والموحد للأسمدة الحبيبية. مناسب لجميع أنواع المزارع.",
            ru: "Тяжелый разбрасыватель удобрений для точного и равномерного внесения гранулированных удобрений. Подходит для всех типов ферм.",
            pt: "Espalhador de fertilizante pesado para aplicação precisa e uniforme de fertilizantes granulares. Adequado para todos os tipos de fazendas."
        },
        features: {
            en: ["Precise application rate", "Uniform spread pattern", "Large capacity", "Adjustable spread width", "Durable build"],
            es: ["Tasa de aplicación precisa", "Patrón de esparcimiento uniforme", "Gran capacidad", "Ancho de esparcimiento ajustable", "Construcción duradera"],
            fr: ["Taux d'application précis", "Motif d'épandage uniforme", "Grande capacité", "Largeur d'épandage réglable", "Construction durable"],
            ar: ["معدل تطبيق دقيق", "نمط نشر موحد", "سعة كبيرة", "عرض نثر قابل للتعديل", "بناء متين"],
            ru: ["Точная норма внесения", "Равномерный рисунок разбрасывания", "Большая емкость", "Регулируемая ширина разбрасывания", "Прочная конструкция"],
            pt: ["Taxa de aplicação precisa", "Padrão de espalhamento uniforme", "Grande capacidade", "Largura de espalhamento ajustável", "Construção durável"]
        },
        specs: {
            en: {"Capacity": "600-1200L", "Spread Width": "10-20m", "Weight": "200-400kg", "Power": "30-80HP"},
            es: {"Capacidad": "600-1200L", "Ancho": "10-20m", "Peso": "200-400kg", "Potencia": "30-80HP"},
            fr: {"Capacité": "600-1200L", "Largeur": "10-20m", "Poids": "200-400kg", "Puissance": "30-80HP"},
            ar: {"السعة": "600-1200 لتر", "العرض": "10-20 م", "الوزن": "200-400 كجم", "القوة": "30-80 حصان"},
            ru: {"Емкость": "600-1200 л", "Ширина": "10-20 м", "Вес": "200-400 кг", "Мощность": "30-80 л.с."},
            pt: {"Capacidade": "600-1200L", "Largura": "10-20m", "Peso": "200-400kg", "Potência": "30-80HP"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },

    // ============================================================
    //  🔩 农机具 → 其他农机具 (Other Farm Equipment)
    // ============================================================
    {
        id: "OT-001",
        category: "farm-machinery",
        subCategory: "other-farm",
        image: "/image/trailer.jpg",
        name: {
            en: "7C Series Farm Trailer",
            es: "Remolque Agrícola Serie 7C",
            fr: "Remorque Agricole Série 7C",
            ar: "مقطورة زراعية سلسلة 7C",
            ru: "Сельскохозяйственный прицеп серии 7C",
            pt: "Reboque Agrícola Série 7C"
        },
        desc: {
            en: "Heavy-duty farm trailer with hydraulic tipping. Available in multiple capacities from 0.5 to 15 tons.",
            es: "Remolque agrícola pesado con volquete hidráulico. Disponible en múltiples capacidades de 0.5 a 15 toneladas.",
            fr: "Remorque agricole lourde avec basculement hydraulique. Disponible en plusieurs capacités de 0.5 à 15 tonnes.",
            ar: "مقطورة زراعية ثقيلة مع قلب هيدروليكي. متوفرة بسعات متعددة من 0.5 إلى 15 طنًا.",
            ru: "Тяжелый сельскохозяйственный прицеп с гидравлической разгрузкой. Доступен в нескольких вариантах от 0.5 до 15 тонн.",
            pt: "Reboque agrícola pesado com tombamento hidráulico. Disponível em várias capacidades de 0.5 a 15 toneladas."
        },
        features: {
            en: ["Hydraulic tipping", "Multiple capacity options", "Durable steel construction", "Easy towing", "Versatile applications"],
            es: ["Volquete hidráulico", "Múltiples opciones de capacidad", "Construcción de acero duradero", "Fácil remolque", "Aplicaciones versátiles"],
            fr: ["Basculement hydraulique", "Plusieurs options de capacité", "Construction en acier durable", "Remorquage facile", "Applications polyvalentes"],
            ar: ["قلب هيدروليكي", "خيارات سعة متعددة", "بناء صلب متين", "سحب سهل", "تطبيقات متنوعة"],
            ru: ["Гидравлическая разгрузка", "Несколько вариантов емкости", "Прочная стальная конструкция", "Легкая буксировка", "Универсальные применения"],
            pt: ["Tombamento hidráulico", "Múltiplas opções de capacidade", "Construção em aço durável", "Reboque fácil", "Aplicações versáteis"]
        },
        specs: {
            en: {"Capacity": "0.5-15 tons", "Tipping Type": "Hydraulic", "Tractor Power": "8-120HP", "Body": "Steel"},
            es: {"Capacidad": "0.5-15 toneladas", "Tipo de volquete": "Hidráulico", "Potencia del tractor": "8-120HP", "Cuerpo": "Acero"},
            fr: {"Capacité": "0.5-15 tonnes", "Type de basculement": "Hydraulique", "Puissance tracteur": "8-120HP", "Corps": "Acier"},
            ar: {"السعة": "0.5-15 طن", "نوع القلب": "هيدروليكي", "قوة الجرار": "8-120 حصان", "الهيكل": "صلب"},
            ru: {"Грузоподъемность": "0.5-15 т", "Тип разгрузки": "Гидравлический", "Мощность трактора": "8-120 л.с.", "Кузов": "Сталь"},
            pt: {"Capacidade": "0.5-15 toneladas", "Tipo de tombamento": "Hidráulico", "Potência do trator": "8-120HP", "Corpo": "Aço"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },
    {
        id: "OT-002",
        category: "farm-machinery",
        subCategory: "other-farm",
        image: "/image/1gln.jpg",
        name: {
            en: "1GN Series Rotary Tiller",
            es: "Cultivador Rotativo Serie 1GN",
            fr: "Motoculteur Série 1GN",
            ar: "آلة حراثة دوارة سلسلة 1GN",
            ru: "Ротационная фреза серии 1GN",
            pt: "Cultivador Rotativo Série 1GN"
        },
        desc: {
            en: "Rotary tiller for seedbed preparation. Suitable for both dry land and paddy field operations. Wide working width.",
            es: "Cultivador rotativo para preparación de lechos de siembra. Adecuado para operaciones en tierra seca y arrozales.",
            fr: "Motoculteur pour la préparation du lit de semences. Convient aux opérations en terre sèche et en rizière.",
            ar: "آلة حراثة دوارة لإعداد أحواض البذور. مناسبة للعمليات في الأراضي الجافة والأراضي المروية.",
            ru: "Ротационная фреза для подготовки грядок. Подходит для сухих и заливных полей.",
            pt: "Cultivador rotativo para preparação de canteiros. Adequado para operações em terra seca e arrozais."
        },
        features: {
            en: ["Wide working width", "Suitable for dry and wet fields", "Good soil pulverization", "Stable operation", "Easy mounting"],
            es: ["Ancho de trabajo amplio", "Adecuado para campos secos y húmedos", "Buena pulverización del suelo", "Operación estable", "Montaje fácil"],
            fr: ["Large largeur de travail", "Convient aux champs secs et humides", "Bonne pulvérisation du sol", "Fonctionnement stable", "Montage facile"],
            ar: ["عرض عمل واسع", "مناسب للحقول الجافة والرطبة", "تفكيك جيد للتربة", "تشغيل مستقر", "تركيب سهل"],
            ru: ["Большая рабочая ширина", "Подходит для сухих и влажных полей", "Хорошее измельчение почвы", "Стабильная работа", "Легкий монтаж"],
            pt: ["Grande largura de trabalho", "Adequado para campos secos e úmidos", "Boa pulverização do solo", "Operação estável", "Montagem fácil"]
        },
        specs: {
            en: {"Working Width": "1000-2000mm", "Depth": "120-180mm", "Power": "12-120HP", "Blades": "24-52"},
            es: {"Ancho": "1000-2000mm", "Profundidad": "120-180mm", "Potencia": "12-120HP", "Cuchillas": "24-52"},
            fr: {"Largeur": "1000-2000mm", "Profondeur": "120-180mm", "Puissance": "12-120HP", "Lames": "24-52"},
            ar: {"العرض": "1000-2000 ملم", "العمق": "120-180 ملم", "القوة": "12-120 حصان", "الشفرات": "24-52"},
            ru: {"Ширина": "1000-2000 мм", "Глубина": "120-180 мм", "Мощность": "12-120 л.с.", "Ножи": "24-52"},
            pt: {"Largura": "1000-2000mm", "Profundidade": "120-180mm", "Potência": "12-120HP", "Lâminas": "24-52"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },

    // ============================================================
    //  🏗️ 工程机械 (Construction Machinery)
    // ============================================================
    {
        id: "CM-001",
        category: "construction-machinery",
        subCategory: null,
        image: "/image/ht85w.png",
        name: {
            en: "HT85W Wheel Excavator",
            es: "Excavadora de Ruedas HT85W",
            fr: "Excavatrice sur Roues HT85W",
            ar: "حفارة بعجلات HT85W",
            ru: "Колёсный экскаватор HT85W",
            pt: "Escavadora sobre Rodas HT85W"
        },
        desc: {
            en: "Compact wheel excavator with zero tail swing and telescopic chassis. Perfect for urban construction and landscaping.",
            es: "Excavadora de ruedas compacta con giro cero y chasis telescópico. Perfecta para construcción urbana y paisajismo.",
            fr: "Excavatrice compacte sur roues avec balayage zéro et châssis télescopique.",
            ar: "حفارة بعجلات مدمجة مع دوران خلفي صفري وهيكل تلسكوبي.",
            ru: "Компактный колёсный экскаватор с нулевым вылетом хвостовой части и телескопическим шасси.",
            pt: "Escavadora sobre rodas compacta com giro zero e chassi telescópico."
        },
        features: {
            en: ["Zero tail swing", "Telescopic chassis", "Hydraulic pilot control", "Fuel efficient engine", "Easy transport"],
            es: ["Giro cero", "Chasis telescópico", "Control piloto hidráulico", "Motor eficiente", "Transporte fácil"],
            fr: ["Balayage zéro", "Châssis télescopique", "Commande hydraulique", "Moteur économique", "Transport facile"],
            ar: ["دوران خلفي صفري", "هيكل تلسكوبي", "تحكم هيدروليكي", "محرك موفر للوقود", "نقل سهل"],
            ru: ["Нулевой вылет хвостовой части", "Телескопическое шасси", "Гидравлическое управление", "Экономичный двигатель", "Легкая транспортировка"],
            pt: ["Giro zero", "Chassi telescópico", "Controle piloto hidráulico", "Motor eficiente", "Transporte fácil"]
        },
        specs: {
            en: {"Engine": "Yanmar 14.1kW", "Weight": "1940kg", "Bucket": "0.06m³", "Dig Depth": "3105mm"},
            es: {"Motor": "Yanmar 14.1kW", "Peso": "1940kg", "Cucharón": "0.06m³", "Profundidad": "3105mm"},
            fr: {"Moteur": "Yanmar 14.1kW", "Poids": "1940kg", "Godet": "0.06m³", "Profondeur": "3105mm"},
            ar: {"المحرك": "Yanmar 14.1 كيلوواط", "الوزن": "1940 كجم", "الدلو": "0.06 م³", "عمق الحفر": "3105 ملم"},
            ru: {"Двигатель": "Yanmar 14.1 кВт", "Вес": "1940 кг", "Ковш": "0.06 м³", "Глубина": "3105 мм"},
            pt: {"Motor": "Yanmar 14.1kW", "Peso": "1940kg", "Caçamba": "0.06m³", "Profundidade": "3105mm"}
        },
        inquiry: { minOrder: "1 unit", leadTime: "15-30 days", warranty: "12 months", moq: "1 unit" }
    },

    {
        id: "IR-002",
        category: "irrigation",
        subCategory: null,
        image: "/image/sprayer2.jpg",
        name: {
            en: "Lithium Battery Sprayer",
            es: "Pulverizador a Batería de Litio",
            fr: "Pulvérisateur à Batterie Lithium",
            ar: "رشاش ببطارية ليثيوم",
            ru: "Литий-ионный опрыскиватель",
            pt: "Pulverizador com Bateria de Lítio"
        },
        desc: {
            en: "High-pressure sprayer with long-lasting lithium battery. Save chemicals and time with precision application.",
            es: "Pulverizador de alta presión con batería de litio de larga duración. Ahorra químicos y tiempo con aplicación precisa.",
            fr: "Pulvérisateur haute pression avec batterie lithium longue durée. Économise les produits chimiques et le temps.",
            ar: "رشاش عالي الضغط مع بطارية ليثيوم طويلة الأمد. يوفر المواد الكيميائية والوقت.",
            ru: "Высоконапорный опрыскиватель с литий-ионной батареей. Экономит химикаты и время.",
            pt: "Pulverizador de alta pressão com bateria de lítio de longa duração. Economiza produtos químicos e tempo."
        },
        features: {
            en: ["Lithium battery", "Extended runtime", "Adjustable spray pattern", "Lightweight design", "Precision delivery"],
            es: ["Batería de litio", "Larga duración", "Patrón de pulverización ajustable", "Diseño ligero", "Aplicación precisa"],
            fr: ["Batterie lithium", "Longue autonomie", "Motif de pulvérisation réglable", "Design léger", "Distribution précise"],
            ar: ["بطارية ليثيوم", "مدة تشغيل طويلة", "نمط رش قابل للتعديل", "تصميم خفيف", "توصيل دقيق"],
            ru: ["Литий-ионный аккумулятор", "Длительное время работы", "Регулируемый рисунок распыла", "Легкая конструкция", "Точная подача"],
            pt: ["Bateria de lítio", "Longa duração", "Padrão de pulverização ajustável", "Design leve", "Entrega precisa"]
        },
        specs: {
            en: {"Battery": "Lithium", "Pressure": "15-25 bar", "Tank": "15-20L", "Coverage": "Up to 8 hours"},
            es: {"Batería": "Litio", "Presión": "15-25 bar", "Tanque": "15-20L", "Cobertura": "Hasta 8 horas"},
            fr: {"Batterie": "Lithium", "Pression": "15-25 bar", "Réservoir": "15-20L", "Autonomie": "Jusqu'à 8 heures"},
            ar: {"البطارية": "ليثيوم", "الضغط": "15-25 بار", "الخزان": "15-20 لتر", "التغطية": "حتى 8 ساعات"},
            ru: {"Аккумулятор": "Литий", "Давление": "15-25 бар", "Бак": "15-20 л", "Время работы": "До 8 часов"},
            pt: {"Bateria": "Lítio", "Pressão": "15-25 bar", "Tanque": "15-20L", "Autonomia": "Até 8 horas"}
        },
        inquiry: { minOrder: "10 units", leadTime: "15-30 days", warranty: "12 months", moq: "10 units" }
    },
        // ============================================================
    //  💧 灌溉设备 → 卷盘式喷灌机
    // ============================================================
    {
        id: "IR-001",
        category: "irrigation",
        subCategory: null,
        image: "/image/irrigation-reel.jpg",
        name: {
            en: "Traveling Hose Reel Irrigation System - Large Area Sprinkler",
            es: "Sistema de Riego por Carrete Enrollable - Aspersor de Gran Superficie",
            fr: "Système d'Irrigation à Enrouleur Automatique - Asperseur Grande Surface",
            ar: "نظام ري بخرطوم ملفوف - رشاش مساحات واسعة",
            ru: "Дождевальная машина с наматывающимся шлангом - Орошение больших площадей",
            pt: "Sistema de Irrigação com Carretel Enrolável - Aspersor de Grande Área"
        },
        desc: {
            en: "The traveling hose reel irrigation system is a high-efficiency sprinkler designed for large-scale agricultural irrigation. Powered by water turbine or electric motor, it automatically rewinds the PE pipe while irrigating. Features uniform water distribution, low working pressure, excellent atomization, and significant water & energy savings. Ideal for grain crops, vegetables, orchards, and pasture irrigation.",
            es: "El sistema de riego por carrete enrollable es un aspersor de alta eficiencia para riego agrícola a gran escala. Accionado por turbina hidráulica o motor eléctrico, enrolla automáticamente la tubería PE mientras riega. Ideal para cereales, hortalizas, frutales y pastos.",
            fr: "Le système d'irrigation à enrouleur automatique est un asperseur haute efficacité pour l'irrigation agricole à grande échelle. Entraîné par turbine à eau ou moteur électrique, il enroule automatiquement le tuyau PE. Idéal pour les céréales, légumes, vergers et pâturages.",
            ar: "نظام الري بخرطوم ملفوف هو رشاش عالي الكفاءة للري الزراعي واسع النطاق. يعمل بالتوربين المائي أو المحرك الكهربائي، ويلف الأنبوب تلقائياً. مثالي للحبوب والخضروات والبساتين والمراعي.",
            ru: "Дождевальная машина с наматывающимся шлангом - высокоэффективная система для орошения больших площадей. Приводится в действие водяной турбиной или электродвигателем. Идеальна для зерновых, овощей, садов и пастбищ.",
            pt: "O sistema de irrigação com carretel enrolável é um aspersor de alta eficiência para irrigação agrícola em grande escala. Acionado por turbina de água ou motor elétrico, enrola automaticamente o tubo PE. Ideal para grãos, vegetais, pomares e pastagens."
        },
        features: {
            en: [
                "Electric motor or water turbine drive options for flexible power source",
                "Automatic PE pipe rewind during operation — labor saving",
                "360° rotation for full coverage irrigation",
                "High-quality PE pipe — wear-resistant and anti-aging for long service life",
                "Original Italian Sime gun with excellent atomization and long lifespan",
                "Left-right swing arm drive for uniform water distribution",
                "Excellent performance even at medium pressure",
                "Auxiliary hydraulic support and wide anti-sink tires for stability in muddy fields"
            ],
            es: [
                "Opciones de motor eléctrico o turbina hidráulica",
                "Enrollado automático del tubo PE — ahorro de mano de obra",
                "Rotación 360° para cobertura total",
                "Tubo PE de alta calidad — resistente al desgaste",
                "Pistola italiana Sime con excelente atomización",
                "Brazo oscilante para distribución uniforme",
                "Buen rendimiento incluso a presión media",
                "Soporte hidráulico y neumáticos anchos"
            ],
            fr: [
                "Options moteur électrique ou turbine à eau",
                "Enroulement automatique du tuyau PE",
                "Rotation 360° pour couverture totale",
                "Tuyau PE de haute qualité",
                "Pistolet italien Sime - excellente atomisation",
                "Bras oscillant pour distribution uniforme",
                "Bonnes performances à pression moyenne",
                "Support hydraulique et pneus larges"
            ],
            ar: [
                "خيارات محرك كهربائي أو توربين مائي",
                "لف تلقائي لأنبوب PE",
                "دوران 360 درجة لتغطية كاملة",
                "أنبوب PE عالي الجودة",
                "بندقية Sime إيطالية برذاذ ممتاز",
                "ذراع متأرجح للتوزيع المتساوي",
                "أداء جيد حتى في الضغط المتوسط",
                "دعامة هيدروليكية وإطارات عريضة"
            ],
            ru: [
                "Варианты электродвигателя или водяной турбины",
                "Автоматическая намотка шланга",
                "Поворот на 360° для полного покрытия",
                "Высококачественный шланг PE",
                "Итальянская пушка Sime",
                "Качающийся механизм для равномерного распределения",
                "Хорошая производительность при среднем давлении",
                "Гидравлическая опора и широкие шины"
            ],
            pt: [
                "Opções de motor elétrico ou turbina de água",
                "Enrolamento automático do tubo PE",
                "Rotação 360° para cobertura total",
                "Tubo PE de alta qualidade",
                "Pistola italiana Sime com excelente atomização",
                "Braço oscilante para distribuição uniforme",
                "Bom desempenho mesmo em pressão média",
                "Suporte hidráulico e pneus largos"
            ]
        },
        specs: {
            en: {
                "Model": "75-300 / 75-400 (Electric / Water Turbine)",
                "Machine Weight": "1570kg / 1690kg",
                "PE Pipe Length": "300m / 400m",
                "Nozzle Diameter": "14-20mm",
                "Machine Size (L×W×H)": "5400×2340×2600mm",
                "Tire Type": "10.0/80-12",
                "Drive Type": "Electric Motor / Water Turbine",
                "Rotation": "360°",
                "Suitable For": "Grain crops, vegetables, orchards, pastures",
                "Key Feature": "Automatic rewind, Italian gun, uniform distribution"
            },
            es: {
                "Modelo": "75-300 / 75-400 (Eléctrico / Turbina)",
                "Peso": "1570kg / 1690kg",
                "Longitud tubo PE": "300m / 400m",
                "Diámetro boquilla": "14-20mm",
                "Tamaño (L×A×H)": "5400×2340×2600mm",
                "Neumáticos": "10.0/80-12",
                "Tipo de accionamiento": "Motor eléctrico / Turbina",
                "Rotación": "360°",
                "Adecuado para": "Cereales, verduras, frutales, pastos",
                "Característica": "Enrollado automático, pistola italiana"
            },
            fr: {
                "Modèle": "75-300 / 75-400 (Électrique / Turbine)",
                "Poids": "1570kg / 1690kg",
                "Longueur tuyau PE": "300m / 400m",
                "Diamètre buse": "14-20mm",
                "Taille (L×l×H)": "5400×2340×2600mm",
                "Pneus": "10.0/80-12",
                "Entraînement": "Moteur électrique / Turbine",
                "Rotation": "360°",
                "Convient": "Céréales, légumes, vergers, pâturages"
            },
            ar: {
                "الموديل": "75-300 / 75-400 (كهربائي / توربين)",
                "الوزن": "1570 كجم / 1690 كجم",
                "طول أنبوب PE": "300 م / 400 م",
                "قطر الفوهة": "14-20 ملم",
                "الحجم (طول×عرض×ارتفاع)": "5400×2340×2600 ملم",
                "الإطارات": "10.0/80-12",
                "نوع التشغيل": "محرك كهربائي / توربين مائي",
                "الدوران": "360°",
                "مناسب لـ": "الحبوب والخضروات والبساتين والمراعي"
            },
            ru: {
                "Модель": "75-300 / 75-400 (Электрический / Турбина)",
                "Вес": "1570кг / 1690кг",
                "Длина шланга": "300м / 400м",
                "Диаметр сопла": "14-20мм",
                "Размеры": "5400×2340×2600мм",
                "Шины": "10.0/80-12",
                "Привод": "Электродвигатель / Турбина",
                "Поворот": "360°",
                "Подходит для": "Зерновых, овощей, садов, пастбищ"
            },
            pt: {
                "Modelo": "75-300 / 75-400 (Elétrico / Turbina)",
                "Peso": "1570kg / 1690kg",
                "Comprimento tubo PE": "300m / 400m",
                "Diâmetro bocal": "14-20mm",
                "Tamanho": "5400×2340×2600mm",
                "Pneus": "10.0/80-12",
                "Acionamento": "Motor elétrico / Turbina",
                "Rotação": "360°",
                "Adequado para": "Grãos, vegetais, pomares, pastagens"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Large-scale agricultural irrigation, grain crops, vegetables, orchards, pastures",
            customization: "Electric motor or water turbine option available, pipe length 300m or 400m"
        }
    },

    
    // ============================================================
    //  🏗️ 工程机械 → 挖掘机
    // ============================================================
    
    // ============================================================
    //  HT20 微型挖掘机
    // ============================================================
    {
        id: "CM-003",
        category: "construction-machinery",
        subCategory: null,
        image: "/image/20.png",
        name: {
            en: "HT20 Mini Excavator",
            es: "Miniexcavadora HT20",
            fr: "Mini Excavatrice HT20",
            ar: "حفارة صغيرة HT20",
            ru: "Мини-экскаватор HT20",
            pt: "Mini Escavadora HT20"
        },
        desc: {
            en: "Compact mini excavator with telescopic chassis and zero tail swing. Powered by Yanmar engine, perfect for urban construction and landscaping.",
            es: "Miniexcavadora compacta con chasis telescópico y giro cero. Motor Yanmar, perfecta para construcción urbana y paisajismo.",
            fr: "Mini excavatrice compacte avec châssis télescopique et balayage zéro. Moteur Yanmar, parfaite pour la construction urbaine et l'aménagement paysager.",
            ar: "حفارة صغيرة مدمجة مع هيكل تلسكوبي ودوران خلفي صفري. محرك Yanmar، مثالية للبناء الحضري وتنسيق الحدائق.",
            ru: "Компактный мини-экскаватор с телескопическим шасси и нулевым вылетом хвостовой части. Двигатель Yanmar, идеален для городского строительства и ландшафтного дизайна.",
            pt: "Mini escavadora compacta com chassi telescópico e giro zero. Motor Yanmar, perfeita para construção urbana e paisagismo."
        },
        features: {
            en: [
                "Telescopic chassis (990-1300mm adjustable)",
                "Zero tail swing for narrow spaces",
                "Yanmar engine for reliable performance",
                "Compact design for easy transport",
                "Hydraulic pilot control system"
            ],
            es: [
                "Chasis telescópico (990-1300mm ajustable)",
                "Giro cero para espacios reducidos",
                "Motor Yanmar para rendimiento confiable",
                "Diseño compacto para transporte fácil",
                "Sistema de control piloto hidráulico"
            ],
            fr: [
                "Châssis télescopique (990-1300mm réglable)",
                "Balayage zéro pour espaces restreints",
                "Moteur Yanmar pour une performance fiable",
                "Conception compacte pour transport facile",
                "Système de commande hydraulique"
            ],
            ar: [
                "هيكل تلسكوبي (990-1300 ملم قابل للتعديل)",
                "دوران خلفي صفري للمساحات الضيقة",
                "محرك Yanmar لأداء موثوق",
                "تصميم مدمج لسهولة النقل",
                "نظام تحكم هيدروليكي"
            ],
            ru: [
                "Телескопическое шасси (990-1300 мм регулировка)",
                "Нулевой вылет хвостовой части для узких пространств",
                "Двигатель Yanmar для надежной работы",
                "Компактный дизайн для легкой транспортировки",
                "Гидравлическая система управления"
            ],
            pt: [
                "Chassi telescópico (990-1300mm ajustável)",
                "Giro zero para espaços estreitos",
                "Motor Yanmar para desempenho confiável",
                "Design compacto para transporte fácil",
                "Sistema de controle hidráulico"
            ]
        },
        specs: {
            en: {
                "Engine": "Yanmar 3TNV76-PCT",
                "Power": "14.1kW/2200rpm",
                "Weight": "1940kg",
                "Bucket Capacity": "0.06m³",
                "Digging Depth": "2300mm",
                "Digging Radius": "4120mm",
                "Hydraulic Pressure": "18.6MPa",
                "Travel Speed": "2-3km/h"
            },
            es: {
                "Motor": "Yanmar 3TNV76-PCT",
                "Potencia": "14.1kW/2200rpm",
                "Peso": "1940kg",
                "Capacidad del cucharón": "0.06m³",
                "Profundidad de excavación": "2300mm",
                "Radio de excavación": "4120mm",
                "Presión hidráulica": "18.6MPa",
                "Velocidad de desplazamiento": "2-3km/h"
            },
            fr: {
                "Moteur": "Yanmar 3TNV76-PCT",
                "Puissance": "14.1kW/2200rpm",
                "Poids": "1940kg",
                "Capacité du godet": "0.06m³",
                "Profondeur d'excavation": "2300mm",
                "Rayon d'excavation": "4120mm",
                "Pression hydraulique": "18.6MPa",
                "Vitesse de déplacement": "2-3km/h"
            },
            ar: {
                "المحرك": "Yanmar 3TNV76-PCT",
                "القوة": "14.1 كيلوواط/2200 دورة",
                "الوزن": "1940 كجم",
                "سعة الدلو": "0.06 م³",
                "عمق الحفر": "2300 ملم",
                "نصف قطر الحفر": "4120 ملم",
                "الضغط الهيدروليكي": "18.6 ميجا باسكال",
                "سرعة السير": "2-3 كم/ساعة"
            },
            ru: {
                "Двигатель": "Yanmar 3TNV76-PCT",
                "Мощность": "14.1 кВт/2200 об/мин",
                "Вес": "1940 кг",
                "Емкость ковша": "0.06 м³",
                "Глубина копания": "2300 мм",
                "Радиус копания": "4120 мм",
                "Гидравлическое давление": "18.6 МПа",
                "Скорость передвижения": "2-3 км/ч"
            },
            pt: {
                "Motor": "Yanmar 3TNV76-PCT",
                "Potência": "14.1kW/2200rpm",
                "Peso": "1940kg",
                "Capacidade da caçamba": "0.06m³",
                "Profundidade de escavação": "2300mm",
                "Raio de escavação": "4120mm",
                "Pressão hidráulica": "18.6MPa",
                "Velocidade de deslocamento": "2-3km/h"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months / 2000 hours",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available"
        }
    },

    // ============================================================
    //  HT35G 微型挖掘机
    // ============================================================
    {
        id: "CM-004",
        category: "construction-machinery",
        subCategory: null,
        image: "/image/ht35g.png",
        name: {
            en: "HT35G Mini Excavator",
            es: "Miniexcavadora HT35G",
            fr: "Mini Excavatrice HT35G",
            ar: "حفارة صغيرة HT35G",
            ru: "Мини-экскаватор HT35G",
            pt: "Mini Escavadora HT35G"
        },
        desc: {
            en: "Powerful mini excavator with Yanmar engine and hydraulic pilot control. Offers excellent digging performance with 3105mm digging depth. Ideal for construction and agricultural applications.",
            es: "Potente miniexcavadora con motor Yanmar y control piloto hidráulico. Excelente rendimiento de excavación con 3105mm de profundidad. Ideal para construcción y agricultura.",
            fr: "Mini excavatrice puissante avec moteur Yanmar et commande hydraulique. Excellentes performances d'excavation avec 3105mm de profondeur. Idéale pour la construction et l'agriculture.",
            ar: "حفارة صغيرة قوية مع محرك Yanmar وتحكم هيدروليكي. أداء حفر ممتاز بعمق 3105 ملم. مثالية للبناء والزراعة.",
            ru: "Мощный мини-экскаватор с двигателем Yanmar и гидравлическим управлением. Отличные показатели копания с глубиной 3105 мм. Идеален для строительства и сельского хозяйства.",
            pt: "Mini escavadora potente com motor Yanmar e controle hidráulico. Excelente desempenho de escavação com 3105mm de profundidade. Ideal para construção e agricultura."
        },
        features: {
            en: [
                "Yanmar 3TNV88F-ESSY engine (18.2kW)",
                "Hydraulic pilot control system",
                "Excellent digging performance",
                "Strong bucket digging force (30.5kN)",
                "Reliable and durable construction"
            ],
            es: [
                "Motor Yanmar 3TNV88F-ESSY (18.2kW)",
                "Sistema de control piloto hidráulico",
                "Excelente rendimiento de excavación",
                "Fuerza de excavación del cucharón (30.5kN)",
                "Construcción confiable y duradera"
            ],
            fr: [
                "Moteur Yanmar 3TNV88F-ESSY (18.2kW)",
                "Système de commande hydraulique",
                "Excellentes performances d'excavation",
                "Force d'excavation du godet (30.5kN)",
                "Construction fiable et durable"
            ],
            ar: [
                "محرك Yanmar 3TNV88F-ESSY (18.2 كيلوواط)",
                "نظام تحكم هيدروليكي",
                "أداء حفر ممتاز",
                "قوة حفر الدلو (30.5 كيلو نيوتن)",
                "بناء موثوق ومتين"
            ],
            ru: [
                "Двигатель Yanmar 3TNV88F-ESSY (18.2 кВт)",
                "Гидравлическая система управления",
                "Отличные показатели копания",
                "Сила копания ковша (30.5 кН)",
                "Надежная и долговечная конструкция"
            ],
            pt: [
                "Motor Yanmar 3TNV88F-ESSY (18.2kW)",
                "Sistema de controle hidráulico",
                "Excelente desempenho de escavação",
                "Força de escavação da caçamba (30.5kN)",
                "Construção confiável e durável"
            ]
        },
        specs: {
            en: {
                "Engine": "Yanmar 3TNV88F-ESSY",
                "Power": "18.2kW/2200rpm",
                "Weight": "3600kg",
                "Bucket Capacity": "0.12m³",
                "Digging Depth": "3105mm",
                "Digging Radius": "5465mm",
                "Digging Height": "4855mm",
                "Unloading Height": "3460mm",
                "Hydraulic Pressure": "24.5MPa",
                "Hydraulic Flow": "88L/min",
                "Bucket Digging Force": "30.5kN",
                "Stick Digging Force": "18.5kN",
                "Travel Speed": "2.2-4.4km/h"
            },
            es: {
                "Motor": "Yanmar 3TNV88F-ESSY",
                "Potencia": "18.2kW/2200rpm",
                "Peso": "3600kg",
                "Capacidad del cucharón": "0.12m³",
                "Profundidad de excavación": "3105mm",
                "Radio de excavación": "5465mm",
                "Altura de excavación": "4855mm",
                "Altura de descarga": "3460mm",
                "Presión hidráulica": "24.5MPa",
                "Caudal hidráulico": "88L/min",
                "Fuerza de excavación del cucharón": "30.5kN",
                "Fuerza de excavación del brazo": "18.5kN",
                "Velocidad de desplazamiento": "2.2-4.4km/h"
            },
            fr: {
                "Moteur": "Yanmar 3TNV88F-ESSY",
                "Puissance": "18.2kW/2200rpm",
                "Poids": "3600kg",
                "Capacité du godet": "0.12m³",
                "Profondeur d'excavation": "3105mm",
                "Rayon d'excavation": "5465mm",
                "Hauteur d'excavation": "4855mm",
                "Hauteur de déchargement": "3460mm",
                "Pression hydraulique": "24.5MPa",
                "Débit hydraulique": "88L/min",
                "Force d'excavation du godet": "30.5kN",
                "Force d'excavation du bras": "18.5kN",
                "Vitesse de déplacement": "2.2-4.4km/h"
            },
            ar: {
                "المحرك": "Yanmar 3TNV88F-ESSY",
                "القوة": "18.2 كيلوواط/2200 دورة",
                "الوزن": "3600 كجم",
                "سعة الدلو": "0.12 م³",
                "عمق الحفر": "3105 ملم",
                "نصف قطر الحفر": "5465 ملم",
                "ارتفاع الحفر": "4855 ملم",
                "ارتفاع التفريغ": "3460 ملم",
                "الضغط الهيدروليكي": "24.5 ميجا باسكال",
                "التدفق الهيدروليكي": "88 لتر/دقيقة",
                "قوة حفر الدلو": "30.5 كيلو نيوتن",
                "قوة حفر الذراع": "18.5 كيلو نيوتن",
                "سرعة السير": "2.2-4.4 كم/ساعة"
            },
            ru: {
                "Двигатель": "Yanmar 3TNV88F-ESSY",
                "Мощность": "18.2 кВт/2200 об/мин",
                "Вес": "3600 кг",
                "Емкость ковша": "0.12 м³",
                "Глубина копания": "3105 мм",
                "Радиус копания": "5465 мм",
                "Высота копания": "4855 мм",
                "Высота выгрузки": "3460 мм",
                "Гидравлическое давление": "24.5 МПа",
                "Гидравлический поток": "88 л/мин",
                "Сила копания ковша": "30.5 кН",
                "Сила копания рукояти": "18.5 кН",
                "Скорость передвижения": "2.2-4.4 км/ч"
            },
            pt: {
                "Motor": "Yanmar 3TNV88F-ESSY",
                "Potência": "18.2kW/2200rpm",
                "Peso": "3600kg",
                "Capacidade da caçamba": "0.12m³",
                "Profundidade de escavação": "3105mm",
                "Raio de escavação": "5465mm",
                "Altura de escavação": "4855mm",
                "Altura de descarga": "3460mm",
                "Pressão hidráulica": "24.5MPa",
                "Fluxo hidráulico": "88L/min",
                "Força de escavação da caçamba": "30.5kN",
                "Força de escavação do braço": "18.5kN",
                "Velocidade de deslocamento": "2.2-4.4km/h"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months / 2000 hours",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available"
        }
    },
        // ============================================================
    //  🏗️ 工程机械 → 挖掘装载机
    // ============================================================
    {
        id: "CM-005",
        category: "construction-machinery",
        subCategory: null,
        image: "/image/backhoe loader.png",
        name: {
            en: "HT4CX-WZ Backhoe Loader - Multi-Purpose Construction Machine",
            es: "Cargadora Retroexcavadora HT4CX-WZ - Máquina de Construcción Multiusos",
            fr: "Chargeuse Rétrocaveuse HT4CX-WZ - Machine de Construction Polyvalente",
            ar: "حفارة-محمل HT4CX-WZ - آلة بناء متعددة الأغراض",
            ru: "Погрузчик-экскаватор HT4CX-WZ - Многоцелевая строительная машина",
            pt: "Carregadeira Retroescavadeira HT4CX-WZ - Máquina de Construção Multiuso"
        },
        desc: {
            en: "The HT4CX-WZ Backhoe Loader combines excavation and loading capabilities in one versatile machine. Powered by YUCHAI engine with 75kW power, this 10-ton machine delivers exceptional performance for construction, road maintenance, and agricultural projects. Features 0.3m³ backhoe capacity and 1.2m³ loader bucket.",
            es: "La HT4CX-WZ combina capacidades de excavación y carga en una máquina versátil. Motor YUCHAI de 75kW, 10 toneladas de peso, excelente rendimiento para construcción y agricultura.",
            fr: "La HT4CX-WZ combine excavation et chargement dans une machine polyvalente. Moteur YUCHAI 75kW, 10 tonnes, excellente performance pour la construction et l'agriculture.",
            ar: "تجمع HT4CX-WZ بين الحفر والتحميل في آلة واحدة متعددة الاستخدامات. محرك YUCHAI بقوة 75 كيلوواط، وزن 10 طن، أداء استثنائي للبناء والزراعة.",
            ru: "HT4CX-WZ сочетает возможности экскавации и погрузки в одной машине. Двигатель YUCHAI 75 кВт, вес 10 тонн, отличная производительность.",
            pt: "A HT4CX-WZ combina escavação e carregamento em uma máquina versátil. Motor YUCHAI 75kW, 10 toneladas, excelente desempenho para construção e agricultura."
        },
        features: {
            en: [
                "YUCHAI YC4A105Z-T20 engine (75kW) - fuel efficient and reliable",
                "1.2m³ loader bucket capacity for high productivity",
                "0.3m³ backhoe bucket for precise excavation work",
                "Maximum digging depth of 5070mm",
                "Hydraulic pilot control system for smooth operation",
                "36km/h travel speed for quick site-to-site movement",
                "180° swing angle for enhanced flexibility",
                "Stable 10050kg operating weight for heavy-duty work"
            ],
            es: [
                "Motor YUCHAI YC4A105Z-T20 (75kW) - eficiente y confiable",
                "Capacidad de cucharón cargador de 1.2m³ para alta productividad",
                "Cucharón retroexcavador de 0.3m³ para trabajo preciso",
                "Profundidad máxima de excavación de 5070mm",
                "Sistema de control piloto hidráulico para operación suave",
                "Velocidad de desplazamiento de 36km/h para movilidad",
                "Ángulo de giro de 180° para flexibilidad",
                "Peso operativo estable de 10050kg"
            ],
            fr: [
                "Moteur YUCHAI YC4A105Z-T20 (75kW) - efficace et fiable",
                "Capacité du godet chargeur 1.2m³ pour productivité élevée",
                "Godet rétrocaveuse 0.3m³ pour travail précis",
                "Profondeur d'excavation maximale 5070mm",
                "Commande hydraulique pour opération douce",
                "Vitesse de déplacement 36km/h",
                "Angle de pivotement 180° pour flexibilité",
                "Poids opérationnel stable 10050kg"
            ],
            ar: [
                "محرك YUCHAI YC4A105Z-T20 (75 كيلوواط) - موفر للوقود وموثوق",
                "سعة دلو المحمل 1.2 م³ لإنتاجية عالية",
                "دلو الحفار الخلفي 0.3 م³ للعمل الدقيق",
                "عمق حفر أقصى 5070 ملم",
                "نظام تحكم هيدروليكي للتشغيل السلس",
                "سرعة سير 36 كم/ساعة للتنقل السريع",
                "زاوية دوران 180 درجة للمرونة",
                "وزن تشغيلي ثابت 10050 كجم"
            ],
            ru: [
                "Двигатель YUCHAI YC4A105Z-T20 (75 кВт) - экономичный и надежный",
                "Емкость ковша погрузчика 1.2 м³ для высокой производительности",
                "Ковш экскаватора 0.3 м³ для точной работы",
                "Максимальная глубина копания 5070 мм",
                "Гидравлическая система управления",
                "Скорость передвижения 36 км/ч",
                "Угол поворота 180° для гибкости",
                "Стабильный вес 10050 кг"
            ],
            pt: [
                "Motor YUCHAI YC4A105Z-T20 (75kW) - eficiente e confiável",
                "Capacidade da caçamba carregadeira 1.2m³",
                "Caçamba retroescavadeira 0.3m³",
                "Profundidade máxima de escavação 5070mm",
                "Sistema de controle hidráulico",
                "Velocidade de deslocamento 36km/h",
                "Ângulo de giro 180° para flexibilidade",
                "Peso operacional estável 10050kg"
            ]
        },
        specs: {
            en: {
                "Engine": "YUCHAI YC4A105Z-T20",
                "Power": "75kW / 2200rpm",
                "Operating Weight": "10050kg",
                "Loader Bucket Capacity": "1.2m³",
                "Backhoe Capacity": "0.3m³",
                "Max Digging Depth": "5070mm",
                "Max Digging Radius": "8140mm",
                "Loading Lifting Capacity": "2500kg",
                "Breakout Force": "54kN",
                "Hydraulic Pressure": "25MPa",
                "Travel Speed": "36km/h",
                "Fuel Tank": "130L"
            },
            es: {
                "Motor": "YUCHAI YC4A105Z-T20",
                "Potencia": "75kW / 2200rpm",
                "Peso operativo": "10050kg",
                "Capacidad cucharón cargador": "1.2m³",
                "Capacidad retroexcavadora": "0.3m³",
                "Profundidad máxima": "5070mm",
                "Radio máximo": "8140mm",
                "Capacidad de elevación": "2500kg",
                "Fuerza de arranque": "54kN",
                "Presión hidráulica": "25MPa",
                "Velocidad": "36km/h",
                "Tanque combustible": "130L"
            },
            fr: {
                "Moteur": "YUCHAI YC4A105Z-T20",
                "Puissance": "75kW / 2200rpm",
                "Poids opérationnel": "10050kg",
                "Capacité chargeuse": "1.2m³",
                "Capacité rétrocaveuse": "0.3m³",
                "Profondeur max": "5070mm",
                "Rayon max": "8140mm",
                "Capacité de levage": "2500kg",
                "Force d'arrachement": "54kN",
                "Pression hydraulique": "25MPa",
                "Vitesse": "36km/h",
                "Réservoir": "130L"
            },
            ar: {
                "المحرك": "YUCHAI YC4A105Z-T20",
                "القوة": "75 كيلوواط / 2200 دورة",
                "الوزن التشغيلي": "10050 كجم",
                "سعة دلو المحمل": "1.2 م³",
                "سعة الحفار الخلفي": "0.3 م³",
                "أقصى عمق حفر": "5070 ملم",
                "أقصى نصف قطر حفر": "8140 ملم",
                "قدرة الرفع": "2500 كجم",
                "قوة الاقتلاع": "54 كيلو نيوتن",
                "الضغط الهيدروليكي": "25 ميجا باسكال",
                "السرعة": "36 كم/ساعة",
                "خزان الوقود": "130 لتر"
            },
            ru: {
                "Двигатель": "YUCHAI YC4A105Z-T20",
                "Мощность": "75 кВт / 2200 об/мин",
                "Вес": "10050 кг",
                "Емкость ковша погрузчика": "1.2 м³",
                "Емкость экскаватора": "0.3 м³",
                "Глубина": "5070 мм",
                "Радиус": "8140 мм",
                "Грузоподъемность": "2500 кг",
                "Сила": "54 кН",
                "Давление": "25 МПа",
                "Скорость": "36 км/ч",
                "Бак": "130 л"
            },
            pt: {
                "Motor": "YUCHAI YC4A105Z-T20",
                "Potência": "75kW / 2200rpm",
                "Peso operacional": "10050kg",
                "Capacidade carregadeira": "1.2m³",
                "Capacidade retroescavadeira": "0.3m³",
                "Profundidade max": "5070mm",
                "Raio max": "8140mm",
                "Capacidade de elevação": "2500kg",
                "Força de arranque": "54kN",
                "Pressão hidráulica": "25MPa",
                "Velocidade": "36km/h",
                "Tanque": "130L"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months / 2000 hours",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Construction, road maintenance, agricultural projects, landscaping"
        }
    },

    // ============================================================
    //  🏗️ 工程机械 → 伸缩臂高空叉车
    // ============================================================
    {
        id: "CM-006",
        category: "construction-machinery",
        subCategory: null,
        image: "/image/teelescopic handler.png",
        name: {
            en: "HTG Telescopic Handler - High Reach Multi-Purpose Machine",
            es: "Manipulador Telescópico HTG - Máquina Multipropósito de Alto Alcance",
            fr: "Manipulateur Télescopique HTG - Machine Polyvalente Haute Portée",
            ar: "مناول تلسكوبي HTG - آلة متعددة الأغراض عالية الوصول",
            ru: "Телескопический погрузчик HTG - Многоцелевая машина",
            pt: "Manipulador Telescópico HTG - Máquina Multiuso de Alto Alcance"
        },
        desc: {
            en: "The HTG Series Telescopic Handler is a versatile off-road lift truck with exceptional reach and lifting capacity. Available in 3.5T and 4.0T configurations with working heights up to 17.6m. Features 4WD and 4-wheel steering for superior maneuverability on rough terrain. Ideal for construction, agricultural, and industrial applications.",
            es: "El manipulador telescópico HTG es una carretilla elevadora todoterreno versátil con excepcional alcance. Disponible en configuraciones de 3.5T y 4.0T con alturas de trabajo hasta 17.6m.",
            fr: "Le manipulateur télescopique HTG est un chariot élévateur tout-terrain polyvalent. Disponible en 3.5T et 4.0T avec hauteurs de travail jusqu'à 17.6m.",
            ar: "المناول التلسكوبي HTG هو رافعة شوكية متعددة الاستخدامات بارتفاع وصول استثنائي. متوفر بتكوينات 3.5 طن و 4.0 طن مع ارتفاعات عمل تصل إلى 17.6 متر.",
            ru: "Телескопический погрузчик HTG - универсальный внедорожный подъемник. Доступен в конфигурациях 3.5T и 4.0T с высотой подъема до 17.6м.",
            pt: "O manipulador telescópico HTG é uma empilhadeira off-road versátil. Disponível em 3.5T e 4.0T com alturas de trabalho até 17.6m."
        },
        features: {
            en: [
                "Choice of 3.5T (HTG735) or 4.0T (HTG1840) capacity models",
                "Maximum working height up to 17.6m (HTG1840)",
                "4WD and 4-wheel steering for all-terrain performance",
                "Fork carriage leveling for safe load handling",
                "Compact turning radius (4.2m) for confined spaces",
                "Hydraulic frame tilt (±9°) for rough ground stability",
                "Quick attachment change system for versatility",
                "Cab with full visibility and ergonomic controls"
            ],
            es: [
                "Modelos de 3.5T (HTG735) o 4.0T (HTG1840)",
                "Altura máxima de trabajo hasta 17.6m",
                "Tracción 4x4 y dirección 4 ruedas",
                "Nivelación de horquillas para carga segura",
                "Radio de giro compacto 4.2m",
                "Inclinación de chasis ±9°",
                "Cambio rápido de accesorios",
                "Cabina con visibilidad total"
            ],
            fr: [
                "Modèles 3.5T (HTG735) ou 4.0T (HTG1840)",
                "Hauteur de travail jusqu'à 17.6m",
                "4 roues motrices et direction 4 roues",
                "Nivellement des fourches",
                "Rayon de braquage compact 4.2m",
                "Inclinaison du châssis ±9°",
                "Changement rapide d'accessoires",
                "Cabine avec visibilité totale"
            ],
            ar: [
                "نماذج بسعة 3.5 طن أو 4.0 طن",
                "ارتفاع عمل أقصى يصل إلى 17.6 متر",
                "دفع رباعي وتوجيه بأربع عجلات",
                "تسوية الشوكة لتحميل آمن",
                "نصف قطر دوران مدمج 4.2 متر",
                "إمالة هيكل هيدروليكي ±9°",
                "نظام تغيير سريع للملحقات",
                "كابينة مع رؤية كاملة"
            ],
            ru: [
                "Модели 3.5T (HTG735) или 4.0T (HTG1840)",
                "Высота подъема до 17.6м",
                "Полный привод и 4-колесное рулевое",
                "Выравнивание вил",
                "Радиус поворота 4.2м",
                "Наклон рамы ±9°",
                "Быстрая смена навесок",
                "Кабина с полным обзором"
            ],
            pt: [
                "Modelos 3.5T (HTG735) ou 4.0T (HTG1840)",
                "Altura máxima de trabalho até 17.6m",
                "Tração 4x4 e direção 4 rodas",
                "Nivelamento de garfos",
                "Raio de viragem compacto 4.2m",
                "Inclinação do chassi ±9°",
                "Troca rápida de acessórios",
                "Cabine com visibilidade total"
            ]
        },
        specs: {
            en: {
                "Models": "HTG735 (3.5T) / HTG1840 (4.0T)",
                "Working Height": "7.0m / 17.6m",
                "Horizontal Reach": "3.9m / 13.1m",
                "Engine Power": "140kW / 2200rpm",
                "Operating Weight": "7000kg / 12350kg",
                "Drive Type": "4WD, 4WS",
                "Turning Radius": "4.2m",
                "Frame Tilt": "±5° / ±9°",
                "Tires": "400/80R24 / 440/80R24",
                "Fuel Tank": "100L / 150L"
            },
            es: {
                "Modelos": "HTG735 (3.5T) / HTG1840 (4.0T)",
                "Altura de trabajo": "7.0m / 17.6m",
                "Alcance horizontal": "3.9m / 13.1m",
                "Potencia": "140kW / 2200rpm",
                "Peso": "7000kg / 12350kg",
                "Tracción": "4x4, 4WS",
                "Radio de giro": "4.2m",
                "Inclinación": "±5° / ±9°",
                "Neumáticos": "400/80R24 / 440/80R24",
                "Tanque": "100L / 150L"
            },
            fr: {
                "Modèles": "HTG735 (3.5T) / HTG1840 (4.0T)",
                "Hauteur": "7.0m / 17.6m",
                "Portée": "3.9m / 13.1m",
                "Puissance": "140kW / 2200rpm",
                "Poids": "7000kg / 12350kg",
                "Transmission": "4x4, 4WS",
                "Rayon": "4.2m",
                "Inclinaison": "±5° / ±9°",
                "Pneus": "400/80R24 / 440/80R24",
                "Réservoir": "100L / 150L"
            },
            ar: {
                "الموديلات": "HTG735 (3.5 طن) / HTG1840 (4.0 طن)",
                "ارتفاع العمل": "7.0 م / 17.6 م",
                "الوصول الأفقي": "3.9 م / 13.1 م",
                "قوة المحرك": "140 كيلوواط / 2200 دورة",
                "الوزن": "7000 كجم / 12350 كجم",
                "نظام الدفع": "دفع رباعي، توجيه رباعي",
                "نصف قطر الدوران": "4.2 م",
                "إمالة الهيكل": "±5° / ±9°",
                "الإطارات": "400/80R24 / 440/80R24",
                "خزان الوقود": "100 لتر / 150 لتر"
            },
            ru: {
                "Модели": "HTG735 (3.5T) / HTG1840 (4.0T)",
                "Высота": "7.0м / 17.6м",
                "Вылет": "3.9м / 13.1м",
                "Мощность": "140 кВт / 2200 об/мин",
                "Вес": "7000кг / 12350кг",
                "Привод": "4WD, 4WS",
                "Радиус": "4.2м",
                "Наклон": "±5° / ±9°",
                "Шины": "400/80R24 / 440/80R24",
                "Бак": "100л / 150л"
            },
            pt: {
                "Modelos": "HTG735 (3.5T) / HTG1840 (4.0T)",
                "Altura": "7.0m / 17.6m",
                "Alcance": "3.9m / 13.1m",
                "Potência": "140kW / 2200rpm",
                "Peso": "7000kg / 12350kg",
                "Tração": "4x4, 4WS",
                "Raio": "4.2m",
                "Inclinação": "±5° / ±9°",
                "Pneus": "400/80R24 / 440/80R24",
                "Tanque": "100L / 150L"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months / 2000 hours",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Construction sites, agricultural operations, warehouse logistics, industrial maintenance"
        }
    },

    // ============================================================
    //  🏗️ 工程机械 → 加长臂轮式挖掘机
    // ============================================================
    {
        id: "CM-007",
        category: "construction-machinery",
        subCategory: null,
        image: "/image/215h.jpg",
        name: {
            en: "HT215H Extended Arm Wheel Excavator - Extra Long Reach Specialist",
            es: "Excavadora de Ruedas HT215H - Especialista en Alcance Extra Largo",
            fr: "Excavatrice sur Roues HT215H - Spécialiste de la Portée Extra Longue",
            ar: "حفارة بعجلات HT215H - متخصصة في الوصول الطويل",
            ru: "Колёсный экскаватор HT215H - Специалист по сверхдлинному вылету",
            pt: "Escavadora sobre Rodas HT215H - Especialista em Alcance Extra Longo"
        },
        desc: {
            en: "The HT215H Extended Arm Wheel Excavator delivers exceptional reach for deep excavation and high-reach applications. Featuring a 10,000mm boom and 8,000mm arm, it achieves a maximum digging depth of 15.8m and radius of 19.2m. Powered by a 140kW B5.9 engine, this 23-ton machine is designed for large-scale construction, mining, and infrastructure projects.",
            es: "La excavadora HT215H ofrece alcance excepcional para excavación profunda. Con pluma de 10,000mm y brazo de 8,000mm, profundidad de excavación de 15.8m y radio de 19.2m. Motor 140kW, 23 toneladas.",
            fr: "L'excavatrice HT215H offre une portée exceptionnelle. Avec flèche de 10,000mm et bras de 8,000mm, profondeur de 15.8m. Moteur 140kW, 23 tonnes.",
            ar: "توفر حفارة HT215H وصولاً استثنائياً للحفر العميق. مع بوم 10000 ملم وذراع 8000 ملم، عمق حفر 15.8 متر. محرك 140 كيلوواط، 23 طن.",
            ru: "Экскаватор HT215H обеспечивает исключительный вылет. Стрела 10000 мм, рукоять 8000 мм, глубина 15.8 м. Двигатель 140 кВт, 23 тонны.",
            pt: "A escavadora HT215H oferece alcance excecional. Lança 10000mm, braço 8000mm, profundidade 15.8m. Motor 140kW, 23 toneladas."
        },
        features: {
            en: [
                "Extended 10,000mm boom and 8,000mm arm for maximum reach",
                "Maximum digging depth of 15.8m for deep excavation",
                "Maximum digging radius of 19.2m for wide working area",
                "Powerful 140kW B5.9 engine for demanding conditions",
                "0.4m³ bucket capacity for efficient material handling",
                "Hydraulic system with 2×239L/min flow for fast cycles",
                "30km/h travel speed for excellent mobility",
                "23,000kg operating weight for stability on challenging terrain"
            ],
            es: [
                "Pluma extendida de 10,000mm y brazo de 8,000mm",
                "Profundidad de excavación de 15.8m",
                "Radio de excavación de 19.2m",
                "Motor B5.9 de 140kW",
                "Cucharón de 0.4m³",
                "Sistema hidráulico 2×239L/min",
                "Velocidad 30km/h",
                "Peso 23,000kg"
            ],
            fr: [
                "Flèche 10,000mm et bras 8,000mm",
                "Profondeur d'excavation 15.8m",
                "Rayon d'excavation 19.2m",
                "Moteur B5.9 140kW",
                "Godet 0.4m³",
                "Hydraulique 2×239L/min",
                "Vitesse 30km/h",
                "Poids 23,000kg"
            ],
            ar: [
                "بوم ممتد 10000 ملم وذراع 8000 ملم",
                "عمق حفر 15.8 متر",
                "نصف قطر حفر 19.2 متر",
                "محرك B5.9 بقوة 140 كيلوواط",
                "سعة دلو 0.4 م³",
                "نظام هيدروليكي 2×239 لتر/دقيقة",
                "سرعة 30 كم/ساعة",
                "وزن 23,000 كجم"
            ],
            ru: [
                "Удлиненная стрела 10000 мм и рукоять 8000 мм",
                "Глубина копания 15.8 м",
                "Радиус копания 19.2 м",
                "Двигатель B5.9 140 кВт",
                "Ковш 0.4 м³",
                "Гидравлика 2×239 л/мин",
                "Скорость 30 км/ч",
                "Вес 23,000 кг"
            ],
            pt: [
                "Lança 10000mm e braço 8000mm",
                "Profundidade de escavação 15.8m",
                "Raio de escavação 19.2m",
                "Motor B5.9 140kW",
                "Caçamba 0.4m³",
                "Hidráulico 2×239L/min",
                "Velocidade 30km/h",
                "Peso 23,000kg"
            ]
        },
        specs: {
            en: {
                "Engine": "B5.9CS4 190C / 6BTA5.9-C180-II",
                "Power": "140kW / 2200rpm (132kW export)",
                "Operating Weight": "23000kg",
                "Boom Length": "10000mm",
                "Arm Length": "8000mm",
                "Bucket Capacity": "0.4m³",
                "Max Digging Depth": "15829mm",
                "Max Digging Radius": "19237mm",
                "Max Digging Height": "15534mm",
                "Max Unloading Height": "12596mm",
                "Bucket Digging Force": "152.1kN",
                "Stick Digging Force": "119.5kN",
                "Hydraulic Flow": "2×239L/min",
                "Travel Speed": "30km/h",
                "Gradeability": "≥60%"
            },
            es: {
                "Motor": "B5.9CS4 190C / 6BTA5.9-C180-II",
                "Potencia": "140kW / 2200rpm (132kW export)",
                "Peso": "23000kg",
                "Pluma": "10000mm",
                "Brazo": "8000mm",
                "Cucharón": "0.4m³",
                "Profundidad max": "15829mm",
                "Radio max": "19237mm",
                "Altura max": "15534mm",
                "Descarga max": "12596mm",
                "Fuerza excavación": "152.1kN",
                "Fuerza brazo": "119.5kN",
                "Flujo hidráulico": "2×239L/min",
                "Velocidad": "30km/h",
                "Pendiente": "≥60%"
            },
            fr: {
                "Moteur": "B5.9CS4 190C / 6BTA5.9-C180-II",
                "Puissance": "140kW / 2200rpm (132kW export)",
                "Poids": "23000kg",
                "Flèche": "10000mm",
                "Bras": "8000mm",
                "Godet": "0.4m³",
                "Profondeur max": "15829mm",
                "Rayon max": "19237mm",
                "Hauteur max": "15534mm",
                "Déchargement max": "12596mm",
                "Force excavation": "152.1kN",
                "Force bras": "119.5kN",
                "Débit hydraulique": "2×239L/min",
                "Vitesse": "30km/h",
                "Pente": "≥60%"
            },
            ar: {
                "المحرك": "B5.9CS4 190C / 6BTA5.9-C180-II",
                "القوة": "140 كيلوواط / 2200 دورة",
                "الوزن": "23000 كجم",
                "طول البوم": "10000 ملم",
                "طول الذراع": "8000 ملم",
                "سعة الدلو": "0.4 م³",
                "أقصى عمق حفر": "15829 ملم",
                "أقصى نصف قطر حفر": "19237 ملم",
                "أقصى ارتفاع حفر": "15534 ملم",
                "أقصى ارتفاع تفريغ": "12596 ملم",
                "قوة حفر الدلو": "152.1 كيلو نيوتن",
                "قوة حفر الذراع": "119.5 كيلو نيوتن",
                "التدفق الهيدروليكي": "2×239 لتر/دقيقة",
                "السرعة": "30 كم/ساعة",
                "تسلق التلال": "≥60%"
            },
            ru: {
                "Двигатель": "B5.9CS4 190C / 6BTA5.9-C180-II",
                "Мощность": "140 кВт / 2200 об/мин",
                "Вес": "23000 кг",
                "Стрела": "10000 мм",
                "Рукоять": "8000 мм",
                "Ковш": "0.4 м³",
                "Глубина": "15829 мм",
                "Радиус": "19237 мм",
                "Высота": "15534 мм",
                "Выгрузка": "12596 мм",
                "Сила копания": "152.1 кН",
                "Сила рукояти": "119.5 кН",
                "Поток": "2×239 л/мин",
                "Скорость": "30 км/ч",
                "Уклон": "≥60%"
            },
            pt: {
                "Motor": "B5.9CS4 190C / 6BTA5.9-C180-II",
                "Potência": "140kW / 2200rpm",
                "Peso": "23000kg",
                "Lança": "10000mm",
                "Braço": "8000mm",
                "Caçamba": "0.4m³",
                "Profundidade": "15829mm",
                "Raio": "19237mm",
                "Altura": "15534mm",
                "Descarga": "12596mm",
                "Força escavação": "152.1kN",
                "Força braço": "119.5kN",
                "Fluxo": "2×239L/min",
                "Velocidade": "30km/h",
                "Inclinação": "≥60%"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-35 days",
            warranty: "12 months / 2000 hours",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Large-scale construction, mining, infrastructure projects, deep excavation"
        }
    },

    // ============================================================
    //  🏗️ 工程机械 → 自上料混凝土搅拌车
    // ============================================================
    {
        id: "CM-008",
        category: "construction-machinery",
        subCategory: null,
        image: "/image/self-loading.png",
        name: {
            en: "HT Self-Loading Concrete Mixer - All-in-One Concrete Solution",
            es: "Hormigonera Autocargable HT - Solución Integral de Concreto",
            fr: "Bétonnière Auto-chargeuse HT - Solution Béton Tout-en-Un",
            ar: "خلاطة خرسانة ذاتية التحميل HT - حل خرساني متكامل",
            ru: "Самоходный бетоносмеситель HT - Комплексное решение для бетона",
            pt: "Betoneira Auto-Carregável HT - Solução Completa de Concreto"
        },
        desc: {
            en: "The HT Self-Loading Concrete Mixer is a mobile batching plant that loads, mixes, and transports concrete in one machine. Available in 3.5m³ and 6.5m³ capacities with YUCHAI engines. Features full hydraulic drive, 4WD and 4-wheel steering. Perfect for remote construction sites, road building, and infrastructure projects where ready-mix concrete is unavailable.",
            es: "La hormigonera autocargable HT es una planta móvil que carga, mezcla y transporta concreto. Disponible en 3.5m³ y 6.5m³ con motores YUCHAI. Tracción 4x4 y dirección 4 ruedas.",
            fr: "La bétonnière auto-chargeuse HT est une centrale mobile. Disponible en 3.5m³ et 6.5m³ avec moteurs YUCHAI. 4x4 et direction 4 roues.",
            ar: "خلاطة الخرسانة ذاتية التحميل HT هي محطة متنقلة. متوفرة بسعات 3.5 م³ و 6.5 م³ مع محركات YUCHAI. دفع رباعي وتوجيه رباعي.",
            ru: "Самоходный бетоносмеситель HT - мобильный завод. Доступен в 3.5м³ и 6.5м³ с двигателями YUCHAI. Полный привод.",
            pt: "A betoneira auto-carregável HT é uma central móvel. Disponível em 3.5m³ e 6.5m³ com motores YUCHAI. Tração 4x4."
        },
        features: {
            en: [
                "3.5m³ (HT3500) or 6.5m³ (HT6500) concrete output per batch",
                "YUCHAI YC4A125Z or YUCHAI 6105 turbo diesel engine (92kW)",
                "Full hydraulic drive system with variable pumps and motors",
                "4WD and 4-wheel steering for excellent off-road capability",
                "Hydraulic self-loading bucket with 650cm³ capacity",
                "Electronic weighing system for precise batching",
                "Hydraulic water pump (40m³/h) and high-pressure cleaning gun",
                "Tiltable discharge chute for flexible pour positioning",
                "Up to 4 batches per hour for high productivity"
            ],
            es: [
                "Producción de 3.5m³ o 6.5m³ por carga",
                "Motor diésel YUCHAI de 92kW",
                "Sistema hidráulico completo",
                "Tracción 4x4 y dirección 4 ruedas",
                "Cucharón autocargable de 650cm³",
                "Sistema de pesaje electrónico",
                "Bomba hidráulica 40m³/h",
                "Canaleta inclinable",
                "4 cargas por hora"
            ],
            fr: [
                "Production de 3.5m³ ou 6.5m³ par charge",
                "Moteur diesel YUCHAI 92kW",
                "Système hydraulique complet",
                "4x4 et direction 4 roues",
                "Godet auto-chargeur 650cm³",
                "Système de pesage électronique",
                "Pompe hydraulique 40m³/h",
                "Goulotte inclinable",
                "4 chargements/heure"
            ],
            ar: [
                "إنتاج 3.5 م³ أو 6.5 م³ لكل دفعة",
                "محرك ديزل YUCHAI 92 كيلوواط",
                "نظام هيدروليكي كامل",
                "دفع رباعي وتوجيه رباعي",
                "دلو تحميل ذاتي 650 سم³",
                "نظام وزن إلكتروني",
                "مضخة هيدروليكية 40 م³/ساعة",
                "ميزاب تفريغ مائل",
                "4 دفعات في الساعة"
            ],
            ru: [
                "3.5м³ или 6.5м³ за загрузку",
                "Дизельный двигатель YUCHAI 92 кВт",
                "Полная гидравлическая система",
                "Полный привод",
                "Ковш 650 см³",
                "Электронная система взвешивания",
                "Гидронасос 40 м³/ч",
                "Наклонный желоб",
                "4 загрузки в час"
            ],
            pt: [
                "Produção de 3.5m³ ou 6.5m³ por carga",
                "Motor diesel YUCHAI 92kW",
                "Sistema hidráulico completo",
                "Tração 4x4 e direção 4 rodas",
                "Caçamba auto-carregável 650cm³",
                "Sistema de pesagem eletrónico",
                "Bomba hidráulica 40m³/h",
                "Calha inclinável",
                "4 cargas por hora"
            ]
        },
        specs: {
            en: {
                "Model": "HT3500 (3.5m³) / HT6500 (6.5m³)",
                "Drum Capacity": "5.3m³ / 9m³",
                "Concrete Output": "3.5m³ / 6.5m³ per batch",
                "Engine": "YUCHAI YC4A125Z / YUCHAI 6105 Turbo",
                "Power": "92kW / 2200rpm",
                "Drive Type": "Full hydraulic, 4WD & 4WS",
                "Travel Speed": "0-10km/h (low) / 0-20km/h (high)",
                "Dimensions (L×W×H)": "7200×2500×3300mm / 8450×3050×4830mm",
                "Operating Weight": "8600kg / 12520kg",
                "Water Tank": "2×350L / 1465L",
                "Fuel Tank": "170L / 342L",
                "Tires": "16/70-20"
            },
            es: {
                "Modelo": "HT3500 (3.5m³) / HT6500 (6.5m³)",
                "Tambor": "5.3m³ / 9m³",
                "Producción": "3.5m³ / 6.5m³ por carga",
                "Motor": "YUCHAI YC4A125Z / YUCHAI 6105 Turbo",
                "Potencia": "92kW / 2200rpm",
                "Tracción": "Hidráulica, 4x4 & 4WS",
                "Velocidad": "0-10km/h / 0-20km/h",
                "Dimensiones": "7200×2500×3300mm / 8450×3050×4830mm",
                "Peso": "8600kg / 12520kg",
                "Agua": "2×350L / 1465L",
                "Combustible": "170L / 342L",
                "Neumáticos": "16/70-20"
            },
            fr: {
                "Modèle": "HT3500 (3.5m³) / HT6500 (6.5m³)",
                "Tambour": "5.3m³ / 9m³",
                "Production": "3.5m³ / 6.5m³ par charge",
                "Moteur": "YUCHAI YC4A125Z / YUCHAI 6105 Turbo",
                "Puissance": "92kW / 2200rpm",
                "Transmission": "Hydraulique, 4x4 & 4WS",
                "Vitesse": "0-10km/h / 0-20km/h",
                "Dimensions": "7200×2500×3300mm / 8450×3050×4830mm",
                "Poids": "8600kg / 12520kg",
                "Eau": "2×350L / 1465L",
                "Carburant": "170L / 342L",
                "Pneus": "16/70-20"
            },
            ar: {
                "الموديل": "HT3500 (3.5 م³) / HT6500 (6.5 م³)",
                "سعة الأسطوانة": "5.3 م³ / 9 م³",
                "إنتاج الخرسانة": "3.5 م³ / 6.5 م³ لكل دفعة",
                "المحرك": "YUCHAI YC4A125Z / YUCHAI 6105 توربو",
                "القوة": "92 كيلوواط / 2200 دورة",
                "نظام الدفع": "هيدروليكي بالكامل، دفع رباعي وتوجيه رباعي",
                "السرعة": "0-10 كم/ساعة / 0-20 كم/ساعة",
                "الأبعاد": "7200×2500×3300 ملم / 8450×3050×4830 ملم",
                "الوزن": "8600 كجم / 12520 كجم",
                "خزان الماء": "2×350 لتر / 1465 لتر",
                "خزان الوقود": "170 لتر / 342 لتر",
                "الإطارات": "16/70-20"
            },
            ru: {
                "Модель": "HT3500 (3.5м³) / HT6500 (6.5м³)",
                "Барабан": "5.3м³ / 9м³",
                "Производство": "3.5м³ / 6.5м³",
                "Двигатель": "YUCHAI YC4A125Z / YUCHAI 6105 Turbo",
                "Мощность": "92 кВт / 2200 об/мин",
                "Привод": "Гидравлика, 4WD & 4WS",
                "Скорость": "0-10км/ч / 0-20км/ч",
                "Размеры": "7200×2500×3300мм / 8450×3050×4830мм",
                "Вес": "8600кг / 12520кг",
                "Вода": "2×350л / 1465л",
                "Топливо": "170л / 342л",
                "Шины": "16/70-20"
            },
            pt: {
                "Modelo": "HT3500 (3.5m³) / HT6500 (6.5m³)",
                "Tambor": "5.3m³ / 9m³",
                "Produção": "3.5m³ / 6.5m³ por carga",
                "Motor": "YUCHAI YC4A125Z / YUCHAI 6105 Turbo",
                "Potência": "92kW / 2200rpm",
                "Tração": "Hidráulica, 4x4 & 4WS",
                "Velocidade": "0-10km/h / 0-20km/h",
                "Dimensões": "7200×2500×3300mm / 8450×3050×4830mm",
                "Peso": "8600kg / 12520kg",
                "Água": "2×350L / 1465L",
                "Combustível": "170L / 342L",
                "Pneus": "16/70-20"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-35 days",
            warranty: "12 months / 2000 hours",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Remote construction sites, road building, dam construction, infrastructure projects"
        }
    },

    // ============================================================
    //  🌾 农机具 → 耕整地机械 → 圆盘犁系列
    //  根据 product catalog_05.png 生成
    // ============================================================
    
    // ============================================================
    //  1LYT系列 单向圆盘犁 (2-7铧)
    // ============================================================
    {
        id: "TL-004",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/1lyt.jpg",
        name: {
            en: "1LYT Series One-Way Disc Plough - Heavy-Duty Tillage Equipment",
            es: "Arado de Discos Unidireccional Serie 1LYT - Equipo de Labranza Pesada",
            fr: "Charrue à Disques Unidirectionnelle Série 1LYT - Matériel de Travail du Sol Lourd",
            ar: "محراث قرصي أحادي الاتجاه سلسلة 1LYT - معدات حراثة ثقيلة",
            ru: "Односторонний дисковый плуг серии 1LYT - Тяжелое почвообрабатывающее оборудование",
            pt: "Arado de Discos Unidirecional Série 1LYT - Equipamento de Preparo do Solo Pesado"
        },
        desc: {
            en: "The 1LYT Series One-Way Disc Plough is designed for ploughing cultivated land and virgin land, especially suitable for green manure fields with rice or wheat stubble. Features excellent soil penetration, good covering quality, and low working resistance. Available in 2 to 7 disc configurations with working widths from 500-1750mm. Ideal for large-scale farming operations requiring efficient primary tillage.",
            es: "El arado de discos 1LYT está diseñado para tierras cultivadas y vírgenes. Excelente penetración y calidad de cobertura. Disponible en configuraciones de 2 a 7 discos.",
            fr: "La charrue à disques 1LYT est conçue pour les terres cultivées et vierges. Excellente pénétration et qualité de couverture. Disponible en configurations de 2 à 7 disques.",
            ar: "محراث الأقراص 1LYT مصمم للأراضي المزروعة والبكر. اختراق ممتاز وجودة تغطية. متوفر بتكوينات من 2 إلى 7 أقراص.",
            ru: "Плуг 1LYT предназначен для пахотных и целинных земель. Отличное проникновение и качество укрытия. Доступен в конфигурациях от 2 до 7 дисков.",
            pt: "O arado de discos 1LYT é projetado para terras cultivadas e virgens. Excelente penetração e qualidade de cobertura. Disponível em configurações de 2 a 7 discos."
        },
        features: {
            en: [
                "2 to 7 disc configurations for flexible working width selection",
                "Working width from 500-1750mm to suit different tractor sizes",
                "Working depth 250-350mm for deep tillage",
                "Disc diameter 660/710mm for excellent soil penetration",
                "Category II three-point linkage for easy mounting",
                "Low working resistance for fuel efficiency",
                "Durable construction for long service life",
                "Suitable for stubble fields and virgin land"
            ],
            es: [
                "Configuraciones de 2 a 7 discos",
                "Ancho de trabajo 500-1750mm",
                "Profundidad 250-350mm",
                "Diámetro del disco 660/710mm",
                "Enganche de tres puntos Categoría II",
                "Baja resistencia al trabajo",
                "Construcción duradera",
                "Adecuado para rastrojos y tierras vírgenes"
            ],
            fr: [
                "Configurations de 2 à 7 disques",
                "Largeur de travail 500-1750mm",
                "Profondeur 250-350mm",
                "Diamètre du disque 660/710mm",
                "Attelage trois points Catégorie II",
                "Faible résistance au travail",
                "Construction durable",
                "Convient aux chaumes et terres vierges"
            ],
            ar: [
                "تكوينات من 2 إلى 7 أقراص",
                "عرض العمل 500-1750 ملم",
                "عمق العمل 250-350 ملم",
                "قطر القرص 660/710 ملم",
                "توصيل ثلاث نقاط الفئة II",
                "مقاومة عمل منخفضة",
                "بناء متين",
                "مناسب للحقول المزروعة والأراضي البكر"
            ],
            ru: [
                "Конфигурации от 2 до 7 дисков",
                "Рабочая ширина 500-1750 мм",
                "Глубина 250-350 мм",
                "Диаметр диска 660/710 мм",
                "Трехточечная навеска категории II",
                "Низкое сопротивление работе",
                "Прочная конструкция",
                "Подходит для стерни и целины"
            ],
            pt: [
                "Configurações de 2 a 7 discos",
                "Largura de trabalho 500-1750mm",
                "Profundidade 250-350mm",
                "Diâmetro do disco 660/710mm",
                "Engate de três pontos Categoria II",
                "Baixa resistência ao trabalho",
                "Construção durável",
                "Adequado para restolho e terras virgens"
            ]
        },
        specs: {
            en: {
                "Models": "1LYT-225J to 1LYTJ-725J",
                "Discs": "2 / 3 / 4 / 5 / 6 / 7",
                "Working Width": "500mm / 750mm / 1000mm / 1250mm / 1500mm / 1750mm",
                "Working Depth": "250-350mm (all models)",
                "Disc Diameter": "660/710mm",
                "Weight": "350kg / 500kg / 600kg / 700kg / 800kg / 1150kg",
                "Linkage": "Category II Three-Point Mounted"
            },
            es: {
                "Modelos": "1LYT-225J a 1LYTJ-725J",
                "Discos": "2 / 3 / 4 / 5 / 6 / 7",
                "Ancho": "500mm / 750mm / 1000mm / 1250mm / 1500mm / 1750mm",
                "Profundidad": "250-350mm",
                "Diámetro": "660/710mm",
                "Peso": "350kg / 500kg / 600kg / 700kg / 800kg / 1150kg",
                "Enganche": "Tres Puntos Categoría II"
            },
            fr: {
                "Modèles": "1LYT-225J à 1LYTJ-725J",
                "Disques": "2 / 3 / 4 / 5 / 6 / 7",
                "Largeur": "500mm / 750mm / 1000mm / 1250mm / 1500mm / 1750mm",
                "Profondeur": "250-350mm",
                "Diamètre": "660/710mm",
                "Poids": "350kg / 500kg / 600kg / 700kg / 800kg / 1150kg",
                "Attelage": "Trois Points Catégorie II"
            },
            ar: {
                "الموديلات": "1LYT-225J إلى 1LYTJ-725J",
                "الأقراص": "2 / 3 / 4 / 5 / 6 / 7",
                "العرض": "500 ملم / 750 ملم / 1000 ملم / 1250 ملم / 1500 ملم / 1750 ملم",
                "العمق": "250-350 ملم",
                "القطر": "660/710 ملم",
                "الوزن": "350 كجم / 500 كجم / 600 كجم / 700 كجم / 800 كجم / 1150 كجم",
                "التوصيل": "ثلاث نقاط الفئة II"
            },
            ru: {
                "Модели": "1LYT-225J до 1LYTJ-725J",
                "Диски": "2 / 3 / 4 / 5 / 6 / 7",
                "Ширина": "500мм / 750мм / 1000мм / 1250мм / 1500мм / 1750мм",
                "Глубина": "250-350мм",
                "Диаметр": "660/710мм",
                "Вес": "350кг / 500кг / 600кг / 700кг / 800кг / 1150кг",
                "Навеска": "Трехточечная категории II"
            },
            pt: {
                "Modelos": "1LYT-225J a 1LYTJ-725J",
                "Discos": "2 / 3 / 4 / 5 / 6 / 7",
                "Largura": "500mm / 750mm / 1000mm / 1250mm / 1500mm / 1750mm",
                "Profundidade": "250-350mm",
                "Diâmetro": "660/710mm",
                "Peso": "350kg / 500kg / 600kg / 700kg / 800kg / 1150kg",
                "Engate": "Três Pontos Categoria II"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Primary tillage, stubble management, virgin land development, large-scale farming"
        }
    },

    // ============================================================
    //  1LYQ系列 单向圆盘犁 (轻量型)
    // ============================================================
    {
        id: "TL-005",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/1lyq.jpg",
        name: {
            en: "1LYQ Series Light-Duty Disc Plough - Versatile Primary Tillage Tool",
            es: "Arado de Discos Ligero Serie 1LYQ - Herramienta Versátil de Labranza",
            fr: "Charrue à Disques Légère Série 1LYQ - Outil de Travail du Sol Polyvalent",
            ar: "محراث قرصي خفيف سلسلة 1LYQ - أداة حراثة متعددة الاستخدامات",
            ru: "Легкий дисковый плуг серии 1LYQ - Универсальное орудие для основной обработки",
            pt: "Arado de Discos Leve Série 1LYQ - Ferramenta Versátil de Preparo do Solo"
        },
        desc: {
            en: "The 1LYQ Series Light-Duty Disc Plough is a versatile primary tillage tool suitable for various soil conditions. Features 3-4 disc configurations with working widths from 460-800mm. Lightweight design reduces tractor power requirements while maintaining excellent soil penetration and covering quality. Ideal for small to medium farms and operations with lower horsepower tractors.",
            es: "El arado 1LYQ es una herramienta versátil para diversas condiciones de suelo. Diseño ligero que reduce los requisitos de potencia. Ideal para granjas pequeñas y medianas.",
            fr: "La charrue 1LYQ est un outil polyvalent pour diverses conditions de sol. Conception légère réduisant les besoins en puissance. Idéal pour les petites et moyennes exploitations.",
            ar: "محراث 1LYQ هو أداة متعددة الاستخدامات لمختلف ظروف التربة. تصميم خفيف يقلل من متطلبات الطاقة. مثالي للمزارع الصغيرة والمتوسطة.",
            ru: "Плуг 1LYQ - универсальное орудие для различных почвенных условий. Легкая конструкция снижает требования к мощности. Идеален для малых и средних ферм.",
            pt: "O arado 1LYQ é uma ferramenta versátil para várias condições de solo. Design leve reduz os requisitos de potência. Ideal para pequenas e médias fazendas."
        },
        features: {
            en: [
                "3-4 disc configurations for flexible operation",
                "Working width 460-800mm for versatile applications",
                "Lightweight design (170-250kg) for easy handling",
                "Disc diameter 450-510mm for good penetration",
                "Category II three-point linkage",
                "Low power requirement for smaller tractors",
                "Easy operation and adjustment",
                "Suitable for various soil conditions"
            ],
            es: [
                "Configuraciones de 3-4 discos",
                "Ancho 460-800mm",
                "Diseño ligero 170-250kg",
                "Diámetro 450-510mm",
                "Enganche tres puntos Categoría II",
                "Bajo requerimiento de potencia",
                "Fácil operación y ajuste",
                "Adecuado para varias condiciones de suelo"
            ],
            fr: [
                "Configurations de 3-4 disques",
                "Largeur 460-800mm",
                "Conception légère 170-250kg",
                "Diamètre 450-510mm",
                "Attelage trois points Catégorie II",
                "Faible besoin en puissance",
                "Facile à utiliser et ajuster",
                "Convient à diverses conditions de sol"
            ],
            ar: [
                "تكوينات 3-4 أقراص",
                "عرض 460-800 ملم",
                "تصميم خفيف 170-250 كجم",
                "قطر 450-510 ملم",
                "توصيل ثلاث نقاط الفئة II",
                "متطلبات طاقة منخفضة",
                "تشغيل وتعديل سهل",
                "مناسب لمختلف ظروف التربة"
            ],
            ru: [
                "Конфигурации 3-4 дисков",
                "Ширина 460-800 мм",
                "Легкая конструкция 170-250 кг",
                "Диаметр 450-510 мм",
                "Трехточечная навеска категории II",
                "Низкие требования к мощности",
                "Легкая эксплуатация и регулировка",
                "Подходит для различных почв"
            ],
            pt: [
                "Configurações de 3-4 discos",
                "Largura 460-800mm",
                "Design leve 170-250kg",
                "Diâmetro 450-510mm",
                "Engate três pontos Categoria II",
                "Baixo requisito de potência",
                "Operação e ajuste fáceis",
                "Adequado para várias condições de solo"
            ]
        },
        specs: {
            en: {
                "Models": "1LYQ-315 / 1LYQ-320 / 1LYQ-420",
                "Discs": "3 / 3 / 4",
                "Working Width": "460mm / 600mm / 800mm",
                "Working Depth": "180mm / 200mm / 200mm",
                "Disc Diameter": "450mm / 500mm / 510mm",
                "Weight": "170kg / 190kg / 250kg",
                "Linkage": "Category II Three-Point Mounted"
            },
            es: {
                "Modelos": "1LYQ-315 / 1LYQ-320 / 1LYQ-420",
                "Discos": "3 / 3 / 4",
                "Ancho": "460mm / 600mm / 800mm",
                "Profundidad": "180mm / 200mm / 200mm",
                "Diámetro": "450mm / 500mm / 510mm",
                "Peso": "170kg / 190kg / 250kg",
                "Enganche": "Tres Puntos Categoría II"
            },
            fr: {
                "Modèles": "1LYQ-315 / 1LYQ-320 / 1LYQ-420",
                "Disques": "3 / 3 / 4",
                "Largeur": "460mm / 600mm / 800mm",
                "Profondeur": "180mm / 200mm / 200mm",
                "Diamètre": "450mm / 500mm / 510mm",
                "Poids": "170kg / 190kg / 250kg",
                "Attelage": "Trois Points Catégorie II"
            },
            ar: {
                "الموديلات": "1LYQ-315 / 1LYQ-320 / 1LYQ-420",
                "الأقراص": "3 / 3 / 4",
                "العرض": "460 ملم / 600 ملم / 800 ملم",
                "العمق": "180 ملم / 200 ملم / 200 ملم",
                "القطر": "450 ملم / 500 ملم / 510 ملم",
                "الوزن": "170 كجم / 190 كجم / 250 كجم",
                "التوصيل": "ثلاث نقاط الفئة II"
            },
            ru: {
                "Модели": "1LYQ-315 / 1LYQ-320 / 1LYQ-420",
                "Диски": "3 / 3 / 4",
                "Ширина": "460мм / 600мм / 800мм",
                "Глубина": "180мм / 200мм / 200мм",
                "Диаметр": "450мм / 500мм / 510мм",
                "Вес": "170кг / 190кг / 250кг",
                "Навеска": "Трехточечная категории II"
            },
            pt: {
                "Modelos": "1LYQ-315 / 1LYQ-320 / 1LYQ-420",
                "Discos": "3 / 3 / 4",
                "Largura": "460mm / 600mm / 800mm",
                "Profundidade": "180mm / 200mm / 200mm",
                "Diâmetro": "450mm / 500mm / 510mm",
                "Peso": "170kg / 190kg / 250kg",
                "Engate": "Três Pontos Categoria II"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Small to medium farms, green manure fields, stubble management, light to medium soil conditions"
        }
    },

    // ============================================================
    //  1LYX系列 重型圆盘犁 (复杂地形)
    // ============================================================
    {
        id: "TL-006",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/1lyx-main.jpg",
        name: {
            en: "1LYX Series Heavy-Duty Disc Plough - Extreme Soil Condition Specialist",
            es: "Arado de Discos Pesado Serie 1LYX - Especialista en Condiciones Extremas",
            fr: "Charrue à Disques Lourde Série 1LYX - Spécialiste des Conditions Extrêmes",
            ar: "محراث قرصي ثقيل سلسلة 1LYX - متخصص في ظروف التربة القاسية",
            ru: "Тяжелый дисковый плуг серии 1LYX - Специалист по экстремальным почвам",
            pt: "Arado de Discos Pesado Série 1LYX - Especialista em Condições Extremas"
        },
        desc: {
            en: "The 1LYX Series Heavy-Duty Disc Plough is designed for challenging conditions including weedy fields, heavy soil resistance, and fields with stones and debris. Features rotating disc action that cuts through grass and stalks without clogging or blocking. Available in 2-6 disc configurations with working widths from 600-1800mm. Ideal for rough terrain and difficult ploughing conditions where standard ploughs fail.",
            es: "El arado 1LYX está diseñado para condiciones difíciles: campos con maleza, resistencia pesada y piedras. Acción rotativa que corta sin obstrucciones. Ideal para terrenos difíciles.",
            fr: "La charrue 1LYX est conçue pour les conditions difficiles. Action rotative qui coupe sans obstruction. Idéale pour les terrains difficiles.",
            ar: "محراث 1LYX مصمم للظروف الصعبة. حركة دوارة تقطع دون انسداد. مثالي للأراضي الوعرة.",
            ru: "Плуг 1LYX предназначен для сложных условий. Вращающееся действие режет без забивания. Идеален для пересеченной местности.",
            pt: "O arado 1LYX é projetado para condições difíceis. Ação rotativa que corta sem obstrução. Ideal para terrenos acidentados."
        },
        features: {
            en: [
                "2-6 disc configurations for flexible operation",
                "Working width 600-1800mm for various field sizes",
                "Working depth 250-350mm for deep tillage",
                "Rotating disc action prevents clogging and blocking",
                "Cuts through grass, stalks, and crop residues easily",
                "Overcomes stones and debris in the field",
                "High working efficiency with good quality",
                "Easy to adjust and durable construction"
            ],
            es: [
                "Configuraciones 2-6 discos",
                "Ancho 600-1800mm",
                "Profundidad 250-350mm",
                "Acción rotativa sin obstrucciones",
                "Corta pasto y tallos fácilmente",
                "Supera piedras y escombros",
                "Alta eficiencia y calidad",
                "Fácil ajuste y construcción duradera"
            ],
            fr: [
                "Configurations 2-6 disques",
                "Largeur 600-1800mm",
                "Profondeur 250-350mm",
                "Action rotative sans obstruction",
                "Coupe herbe et tiges facilement",
                "Surmonte pierres et débris",
                "Haute efficacité et qualité",
                "Réglage facile et construction durable"
            ],
            ar: [
                "تكوينات 2-6 أقراص",
                "عرض 600-1800 ملم",
                "عمق 250-350 ملم",
                "حركة دوارة تمنع الانسداد",
                "يقطع الأعشاب والسيقان بسهولة",
                "يتغلب على الحجارة والحطام",
                "كفاءة عالية وجودة جيدة",
                "تعديل سهل وبناء متين"
            ],
            ru: [
                "Конфигурации 2-6 дисков",
                "Ширина 600-1800 мм",
                "Глубина 250-350 мм",
                "Вращательное действие без забивания",
                "Легко режет траву и стебли",
                "Преодолевает камни и мусор",
                "Высокая эффективность и качество",
                "Легкая регулировка и прочная конструкция"
            ],
            pt: [
                "Configurações 2-6 discos",
                "Largura 600-1800mm",
                "Profundidade 250-350mm",
                "Ação rotativa sem obstrução",
                "Corta grama e caules facilmente",
                "Supera pedras e detritos",
                "Alta eficiência e qualidade",
                "Ajuste fácil e construção durável"
            ]
        },
        specs: {
            en: {
                "Models": "1LYX-230 / 1LYX-330 / 1LYX-430 / 1LYX-530 / 1LYX-630",
                "Discs": "2 / 3 / 4 / 5 / 6",
                "Working Width": "600mm / 900mm / 1200mm / 1500mm / 1800mm",
                "Working Depth": "250-350mm (all models)",
                "Weight": "280kg / 350kg / 430kg / 500kg / 580kg",
                "Linkage": "Category II Three-Point Mounted"
            },
            es: {
                "Modelos": "1LYX-230 / 1LYX-330 / 1LYX-430 / 1LYX-530 / 1LYX-630",
                "Discos": "2 / 3 / 4 / 5 / 6",
                "Ancho": "600mm / 900mm / 1200mm / 1500mm / 1800mm",
                "Profundidad": "250-350mm",
                "Peso": "280kg / 350kg / 430kg / 500kg / 580kg",
                "Enganche": "Tres Puntos Categoría II"
            },
            fr: {
                "Modèles": "1LYX-230 / 1LYX-330 / 1LYX-430 / 1LYX-530 / 1LYX-630",
                "Disques": "2 / 3 / 4 / 5 / 6",
                "Largeur": "600mm / 900mm / 1200mm / 1500mm / 1800mm",
                "Profondeur": "250-350mm",
                "Poids": "280kg / 350kg / 430kg / 500kg / 580kg",
                "Attelage": "Trois Points Catégorie II"
            },
            ar: {
                "الموديلات": "1LYX-230 / 1LYX-330 / 1LYX-430 / 1LYX-530 / 1LYX-630",
                "الأقراص": "2 / 3 / 4 / 5 / 6",
                "العرض": "600 ملم / 900 ملم / 1200 ملم / 1500 ملم / 1800 ملم",
                "العمق": "250-350 ملم",
                "الوزن": "280 كجم / 350 كجم / 430 كجم / 500 كجم / 580 كجم",
                "التوصيل": "ثلاث نقاط الفئة II"
            },
            ru: {
                "Модели": "1LYX-230 / 1LYX-330 / 1LYX-430 / 1LYX-530 / 1LYX-630",
                "Диски": "2 / 3 / 4 / 5 / 6",
                "Ширина": "600мм / 900мм / 1200мм / 1500мм / 1800мм",
                "Глубина": "250-350мм",
                "Вес": "280кг / 350кг / 430кг / 500кг / 580кг",
                "Навеска": "Трехточечная категории II"
            },
            pt: {
                "Modelos": "1LYX-230 / 1LYX-330 / 1LYX-430 / 1LYX-530 / 1LYX-630",
                "Discos": "2 / 3 / 4 / 5 / 6",
                "Largura": "600mm / 900mm / 1200mm / 1500mm / 1800mm",
                "Profundidade": "250-350mm",
                "Peso": "280kg / 350kg / 430kg / 500kg / 580kg",
                "Engate": "Três Pontos Categoria II"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Weedy fields, stony terrain, heavy soil, rough farmland, challenging ploughing conditions"
        }
    },
        // ============================================================
    //  🌾 农机具 → 耕整地机械 → 悬挂式轻型圆盘耙
    // ============================================================
    {
        id: "TL-007",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/1bqx.jpg",
        name: {
            en: "1BQX Series Mounted Light-Duty Disc Harrow - Seedbed Preparation",
            es: "Grada de Discos Ligera Montada Serie 1BQX - Preparación de Lecho de Siembra",
            fr: "Herse à Disques Légère Portée Série 1BQX - Préparation du Lit de Semences",
            ar: "مشط قرصي خفيف مثبت سلسلة 1BQX - تجهيز أحواض البذور",
            ru: "Навесная легкая дисковая борона серии 1BQX - Подготовка грядок",
            pt: "Grade de Discos Leve Montada Série 1BQX - Preparação de Canteiros"
        },
        desc: {
            en: "The 1BQX Series Mounted Light-Duty Disc Harrow is designed for crushing clods after tillage, preparing soil before seeding, mixing soil and fertilizer, and stubble cleaning in light soil fields. Features a durable structure with strong raking ability. Available in working widths from 600-5000mm with disc counts from 8 to 60. Compatible with 10-100 HP tractors. Ideal for small to medium farms requiring efficient seedbed preparation.",
            es: "La grada de discos ligera 1BQX está diseñada para desmenuzar terrones, preparar el suelo antes de la siembra y mezclar fertilizante. Disponible en anchos de 600-5000mm. Compatible con tractores de 10-100 HP. Ideal para granjas pequeñas y medianas.",
            fr: "La herse à disques légère 1BQX est conçue pour briser les mottes, préparer le sol avant le semis et mélanger l'engrais. Disponible en largeurs de 600-5000mm. Compatible avec tracteurs de 10-100 HP.",
            ar: "مشط الأقراص الخفيف 1BQX مصمم لتفتيت الكتل بعد الحراثة وتحضير التربة للزراعة. متوفر بعروض عمل من 600-5000 ملم. متوافق مع جرارات 10-100 حصان.",
            ru: "Легкая дисковая борона 1BQX предназначена для рыхления комьев после вспашки и подготовки почвы к посеву. Ширина от 600 до 5000 мм. Совместима с тракторами 10-100 л.с.",
            pt: "A grade de discos leve 1BQX é projetada para quebrar torrões e preparar o solo para o plantio. Disponível em larguras de 600-5000mm. Compatível com tratores de 10-100 HP."
        },
        features: {
            en: [
                "Wide range of working widths: 600mm to 5000mm for flexible field operations",
                "Disc count from 8 to 60 discs for different soil conditions",
                "460mm disc diameter for effective soil penetration and clod crushing",
                "Strong raking ability with good soil pulverization",
                "Durable construction for long service life",
                "Easy to use and maintain with simple linkage",
                "Suitable for light soil fields and stubble cleaning",
                "Working depth 100-140mm for optimal seedbed preparation"
            ],
            es: [
                "Amplia gama de anchos: 600mm a 5000mm",
                "De 8 a 60 discos para diferentes condiciones de suelo",
                "Diámetro de disco de 460mm",
                "Fuerte capacidad de desmenuzado",
                "Construcción duradera",
                "Fácil de usar y mantener",
                "Adecuado para suelos ligeros",
                "Profundidad de trabajo 100-140mm"
            ],
            fr: [
                "Large gamme de largeurs: 600mm à 5000mm",
                "De 8 à 60 disques",
                "Diamètre de disque 460mm",
                "Bonne capacité de pulvérisation",
                "Construction durable",
                "Facile à utiliser et entretenir",
                "Convient aux sols légers",
                "Profondeur de travail 100-140mm"
            ],
            ar: [
                "مجموعة واسعة من عروض العمل: 600 إلى 5000 ملم",
                "من 8 إلى 60 قرصاً",
                "قطر القرص 460 ملم",
                "قوة تمشيط عالية",
                "بناء متين",
                "سهل الاستخدام والصيانة",
                "مناسب للتربة الخفيفة",
                "عمق العمل 100-140 ملم"
            ],
            ru: [
                "Широкий диапазон ширины: от 600 до 5000 мм",
                "От 8 до 60 дисков",
                "Диаметр диска 460 мм",
                "Высокая способность к рыхлению",
                "Прочная конструкция",
                "Легкость в использовании и обслуживании",
                "Подходит для легких почв",
                "Глубина обработки 100-140 мм"
            ],
            pt: [
                "Ampla gama de larguras: 600mm a 5000mm",
                "De 8 a 60 discos",
                "Diâmetro do disco 460mm",
                "Alta capacidade de pulverização",
                "Construção durável",
                "Fácil de usar e manter",
                "Adequado para solos leves",
                "Profundidade de trabalho 100-140mm"
            ]
        },
        specs: {
            en: {
                "Models": "1BQS-0.6 to 1BQX-5.0 (14 models)",
                "Working Width": "600-5000mm",
                "Working Depth": "100-140mm",
                "Disc Diameter": "460mm",
                "Disc Count": "8-60 discs",
                "Weight": "80-1550kg",
                "Linkage": "Mounted / Trailed",
                "Matched Power": "10-100 HP"
            },
            es: {
                "Modelos": "1BQS-0.6 a 1BQX-5.0 (14 modelos)",
                "Ancho": "600-5000mm",
                "Profundidad": "100-140mm",
                "Diámetro": "460mm",
                "Discos": "8-60 discos",
                "Peso": "80-1550kg",
                "Enganche": "Montado / Remolcado",
                "Potencia": "10-100 HP"
            },
            fr: {
                "Modèles": "1BQS-0.6 à 1BQX-5.0 (14 modèles)",
                "Largeur": "600-5000mm",
                "Profondeur": "100-140mm",
                "Diamètre": "460mm",
                "Disques": "8-60 disques",
                "Poids": "80-1550kg",
                "Attelage": "Porté / Remorqué",
                "Puissance": "10-100 HP"
            },
            ar: {
                "الموديلات": "1BQS-0.6 إلى 1BQX-5.0 (14 موديل)",
                "عرض العمل": "600-5000 ملم",
                "عمق العمل": "100-140 ملم",
                "قطر القرص": "460 ملم",
                "عدد الأقراص": "8-60 قرصاً",
                "الوزن": "80-1550 كجم",
                "التوصيل": "مثبت / مقطور",
                "القوة الملائمة": "10-100 حصان"
            },
            ru: {
                "Модели": "1BQS-0.6 до 1BQX-5.0 (14 моделей)",
                "Ширина": "600-5000 мм",
                "Глубина": "100-140 мм",
                "Диаметр": "460 мм",
                "Диски": "8-60 дисков",
                "Вес": "80-1550 кг",
                "Навеска": "Навесная / Прицепная",
                "Мощность": "10-100 л.с."
            },
            pt: {
                "Modelos": "1BQS-0.6 a 1BQX-5.0 (14 modelos)",
                "Largura": "600-5000mm",
                "Profundidade": "100-140mm",
                "Diâmetro": "460mm",
                "Discos": "8-60 discos",
                "Peso": "80-1550kg",
                "Engate": "Montado / Rebocado",
                "Potência": "10-100 HP"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Seedbed preparation, stubble cleaning, light soil fields, small to medium farms"
        }
    },

    // ============================================================
    //  🌾 农机具 → 耕整地机械 → 对置式轻型圆盘耙
    // ============================================================
    {
        id: "TL-008",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/harrow-main.jpg",
        name: {
            en: "1BQDX Series Opposed Light-Duty Disc Harrow - Fine Soil Preparation",
            es: "Grada de Discos Ligera Oponente Serie 1BQDX - Preparación Fina del Suelo",
            fr: "Herse à Disques Légère Opposée Série 1BQDX - Préparation Fine du Sol",
            ar: "مشط قرصي خفيف متقابل سلسلة 1BQDX - تحضير دقيق للتربة",
            ru: "Легкая противоходная дисковая борона серии 1BQDX - Тонкая подготовка почвы",
            pt: "Grade de Discos Leve Oposta Série 1BQDX - Preparação Fina do Solo"
        },
        desc: {
            en: "The 1BQDX Series Opposed Light-Duty Disc Harrow is designed for crushing clods after tillage, preparing soil before seeding, mixing soil and fertilizer, and stubble cleaning in light to medium soil fields. Features opposed disc arrangement for balanced soil penetration and smooth operation. Available in working widths from 1300-3000mm with disc counts from 16 to 36. Compatible with 30-100 HP tractors. Ideal for farms requiring fine seedbed preparation.",
            es: "La grada de discos opuesta 1BQDX está diseñada para desmenuzar terrones y preparar el suelo. Disposición de discos opuesta para operación suave. Disponible en anchos de 1300-3000mm. Compatible con tractores de 30-100 HP.",
            fr: "La herse à disques opposée 1BQDX est conçue pour briser les mottes et préparer le sol. Disposition opposée des disques pour un fonctionnement en douceur. Disponible en largeurs de 1300-3000mm.",
            ar: "مشط الأقراص المتقابل 1BQDX مصمم لتفتيت الكتل وتحضير التربة. ترتيب أقراص متقابل للتشغيل السلس. متوفر بعروض عمل 1300-3000 ملم.",
            ru: "Противоходная борона 1BQDX предназначена для рыхления почвы. Противоходное расположение дисков обеспечивает плавную работу. Ширина 1300-3000 мм.",
            pt: "A grade de discos oposta 1BQDX é projetada para quebrar torrões e preparar o solo. Disposição oposta de discos para operação suave. Largura de 1300-3000mm."
        },
        features: {
            en: [
                "Opposed disc arrangement for balanced soil penetration",
                "Working widths from 1300-3000mm for medium to large fields",
                "Disc count from 16 to 36 discs for effective soil preparation",
                "460mm disc diameter for good soil pulverization",
                "Working depth 100-140mm for optimal seedbed preparation",
                "Strong raking ability with smooth operation",
                "Durable and easy to maintain",
                "Suitable for light to medium soil fields"
            ],
            es: [
                "Disposición opuesta de discos para penetración equilibrada",
                "Anchos de 1300-3000mm",
                "De 16 a 36 discos",
                "Diámetro de disco 460mm",
                "Profundidad 100-140mm",
                "Operación suave",
                "Durable y fácil de mantener",
                "Adecuado para suelos ligeros a medios"
            ],
            fr: [
                "Disposition opposée des disques",
                "Largeurs de 1300-3000mm",
                "De 16 à 36 disques",
                "Diamètre 460mm",
                "Profondeur 100-140mm",
                "Fonctionnement en douceur",
                "Durable et facile à entretenir",
                "Convient aux sols légers à moyens"
            ],
            ar: [
                "ترتيب أقراص متقابل للاختراق المتوازن",
                "عروض عمل 1300-3000 ملم",
                "من 16 إلى 36 قرصاً",
                "قطر القرص 460 ملم",
                "عمق العمل 100-140 ملم",
                "تشغيل سلس",
                "متين وسهل الصيانة",
                "مناسب للتربة الخفيفة إلى المتوسطة"
            ],
            ru: [
                "Противоходное расположение дисков",
                "Ширина 1300-3000 мм",
                "От 16 до 36 дисков",
                "Диаметр 460 мм",
                "Глубина 100-140 мм",
                "Плавная работа",
                "Долговечная и простая в обслуживании",
                "Подходит для легких и средних почв"
            ],
            pt: [
                "Disposição oposta de discos",
                "Larguras de 1300-3000mm",
                "De 16 a 36 discos",
                "Diâmetro 460mm",
                "Profundidade 100-140mm",
                "Operação suave",
                "Durável e fácil de manter",
                "Adequado para solos leves a médios"
            ]
        },
        specs: {
            en: {
                "Models": "1BQDX-1.3 to 1BQDX-3.0 (6 models)",
                "Working Width": "1300-3000mm",
                "Working Depth": "100-140mm",
                "Disc Diameter": "460mm",
                "Disc Count": "16-36 discs",
                "Weight": "300-650kg",
                "Linkage": "Mounted",
                "Matched Power": "30-100 HP"
            },
            es: {
                "Modelos": "1BQDX-1.3 a 1BQDX-3.0 (6 modelos)",
                "Ancho": "1300-3000mm",
                "Profundidad": "100-140mm",
                "Diámetro": "460mm",
                "Discos": "16-36 discos",
                "Peso": "300-650kg",
                "Enganche": "Montado",
                "Potencia": "30-100 HP"
            },
            fr: {
                "Modèles": "1BQDX-1.3 à 1BQDX-3.0 (6 modèles)",
                "Largeur": "1300-3000mm",
                "Profondeur": "100-140mm",
                "Diamètre": "460mm",
                "Disques": "16-36 disques",
                "Poids": "300-650kg",
                "Attelage": "Porté",
                "Puissance": "30-100 HP"
            },
            ar: {
                "الموديلات": "1BQDX-1.3 إلى 1BQDX-3.0 (6 موديلات)",
                "عرض العمل": "1300-3000 ملم",
                "عمق العمل": "100-140 ملم",
                "قطر القرص": "460 ملم",
                "عدد الأقراص": "16-36 قرصاً",
                "الوزن": "300-650 كجم",
                "التوصيل": "مثبت",
                "القوة الملائمة": "30-100 حصان"
            },
            ru: {
                "Модели": "1BQDX-1.3 до 1BQDX-3.0 (6 моделей)",
                "Ширина": "1300-3000 мм",
                "Глубина": "100-140 мм",
                "Диаметр": "460 мм",
                "Диски": "16-36 дисков",
                "Вес": "300-650 кг",
                "Навеска": "Навесная",
                "Мощность": "30-100 л.с."
            },
            pt: {
                "Modelos": "1BQDX-1.3 a 1BQDX-3.0 (6 modelos)",
                "Largura": "1300-3000mm",
                "Profundidade": "100-140mm",
                "Diâmetro": "460mm",
                "Discos": "16-36 discos",
                "Peso": "300-650kg",
                "Engate": "Montado",
                "Potência": "30-100 HP"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Seedbed preparation, fine soil preparation, light to medium soil fields, stubble cleaning"
        }
    },

    // ============================================================
    //  🌾 农机具 → 耕整地机械 → 悬挂式中型圆盘耙
    // ============================================================
    {
        id: "TL-009",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/1bjx-main.jpg",
        name: {
            en: "1BJX Series Mounted Middle-Duty Disc Harrow - Heavy-Duty Seedbed Preparation",
            es: "Grada de Discos Mediana Montada Serie 1BJX - Preparación Pesada de Lecho de Siembra",
            fr: "Herse à Disques Moyenne Portée Série 1BJX - Préparation Lourde du Lit de Semences",
            ar: "مشط قرصي متوسط مثبت سلسلة 1BJX - تجهيز ثقيل لأحواض البذور",
            ru: "Навесная средняя дисковая борона серии 1BJX - Тяжелая подготовка грядок",
            pt: "Grade de Discos Média Montada Série 1BJX - Preparação Pesada de Canteiros"
        },
        desc: {
            en: "The 1BJX Series Mounted Middle-Duty Disc Harrow is designed for crushing clods after tillage, preparing soil before seeding, mixing soil and fertilizer, and stubble cleaning in light to medium soil fields. Features a rugged construction with 560mm discs for deeper soil penetration and better pulverization. Available in working widths from 1100-6000mm with disc counts from 10 to 56. Compatible with 25-140 HP tractors. Ideal for medium to large farms requiring heavy-duty seedbed preparation.",
            es: "La grada de discos mediana 1BJX está diseñada para desmenuzar terrones y preparar el suelo. Construcción robusta con discos de 560mm. Disponible en anchos de 1100-6000mm. Compatible con tractores de 25-140 HP.",
            fr: "La herse à disques moyenne 1BJX est conçue pour briser les mottes et préparer le sol. Construction robuste avec disques de 560mm. Disponible en largeurs de 1100-6000mm.",
            ar: "مشط الأقراص المتوسط 1BJX مصمم لتفتيت الكتل وتحضير التربة. بناء قوي مع أقراص 560 ملم. متوفر بعروض عمل 1100-6000 ملم.",
            ru: "Средняя борона 1BJX предназначена для рыхления почвы. Прочная конструкция с дисками 560 мм. Ширина от 1100 до 6000 мм.",
            pt: "A grade de discos média 1BJX é projetada para quebrar torrões e preparar o solo. Construção robusta com discos de 560mm. Largura de 1100-6000mm."
        },
        features: {
            en: [
                "560mm disc diameter for deeper soil penetration",
                "Working widths from 1100-6000mm for large fields",
                "Disc count from 10 to 56 discs for heavy-duty operation",
                "Working depth up to 140mm for thorough soil preparation",
                "Strong raking ability with good soil pulverization",
                "Rugged construction for long service life",
                "Easy to use and maintain",
                "Suitable for light to medium soil fields"
            ],
            es: [
                "Diámetro de disco de 560mm para penetración más profunda",
                "Anchos de 1100-6000mm",
                "De 10 a 56 discos",
                "Profundidad hasta 140mm",
                "Fuerte capacidad de desmenuzado",
                "Construcción robusta",
                "Fácil de usar y mantener",
                "Adecuado para suelos ligeros a medios"
            ],
            fr: [
                "Diamètre de disque 560mm",
                "Largeurs de 1100-6000mm",
                "De 10 à 56 disques",
                "Profondeur jusqu'à 140mm",
                "Bonne capacité de pulvérisation",
                "Construction robuste",
                "Facile à utiliser et entretenir",
                "Convient aux sols légers à moyens"
            ],
            ar: [
                "قطر القرص 560 ملم لاختراق أعمق",
                "عروض عمل 1100-6000 ملم",
                "من 10 إلى 56 قرصاً",
                "عمق يصل إلى 140 ملم",
                "قوة تمشيط عالية",
                "بناء قوي",
                "سهل الاستخدام والصيانة",
                "مناسب للتربة الخفيفة إلى المتوسطة"
            ],
            ru: [
                "Диаметр диска 560 мм",
                "Ширина 1100-6000 мм",
                "От 10 до 56 дисков",
                "Глубина до 140 мм",
                "Высокая способность к рыхлению",
                "Прочная конструкция",
                "Легкость в использовании",
                "Подходит для легких и средних почв"
            ],
            pt: [
                "Diâmetro do disco 560mm",
                "Larguras de 1100-6000mm",
                "De 10 a 56 discos",
                "Profundidade até 140mm",
                "Alta capacidade de pulverização",
                "Construção robusta",
                "Fácil de usar e manter",
                "Adequado para solos leves a médios"
            ]
        },
        specs: {
            en: {
                "Models": "1BJX-1.1 to 1BJX-5.0 (13 models)",
                "Working Width": "1100-6000mm",
                "Working Depth": "Up to 140mm",
                "Disc Diameter": "560mm",
                "Disc Count": "10-56 discs",
                "Weight": "320-2600kg",
                "Linkage": "Mounted / Trailed",
                "Matched Power": "25-140 HP"
            },
            es: {
                "Modelos": "1BJX-1.1 a 1BJX-5.0 (13 modelos)",
                "Ancho": "1100-6000mm",
                "Profundidad": "Hasta 140mm",
                "Diámetro": "560mm",
                "Discos": "10-56 discos",
                "Peso": "320-2600kg",
                "Enganche": "Montado / Remolcado",
                "Potencia": "25-140 HP"
            },
            fr: {
                "Modèles": "1BJX-1.1 à 1BJX-5.0 (13 modèles)",
                "Largeur": "1100-6000mm",
                "Profondeur": "Jusqu'à 140mm",
                "Diamètre": "560mm",
                "Disques": "10-56 disques",
                "Poids": "320-2600kg",
                "Attelage": "Porté / Remorqué",
                "Puissance": "25-140 HP"
            },
            ar: {
                "الموديلات": "1BJX-1.1 إلى 1BJX-5.0 (13 موديلاً)",
                "عرض العمل": "1100-6000 ملم",
                "عمق العمل": "حتى 140 ملم",
                "قطر القرص": "560 ملم",
                "عدد الأقراص": "10-56 قرصاً",
                "الوزن": "320-2600 كجم",
                "التوصيل": "مثبت / مقطور",
                "القوة الملائمة": "25-140 حصان"
            },
            ru: {
                "Модели": "1BJX-1.1 до 1BJX-5.0 (13 моделей)",
                "Ширина": "1100-6000 мм",
                "Глубина": "До 140 мм",
                "Диаметр": "560 мм",
                "Диски": "10-56 дисков",
                "Вес": "320-2600 кг",
                "Навеска": "Навесная / Прицепная",
                "Мощность": "25-140 л.с."
            },
            pt: {
                "Modelos": "1BJX-1.1 a 1BJX-5.0 (13 modelos)",
                "Largura": "1100-6000mm",
                "Profundidade": "Até 140mm",
                "Diâmetro": "560mm",
                "Discos": "10-56 discos",
                "Peso": "320-2600kg",
                "Engate": "Montado / Rebocado",
                "Potência": "25-140 HP"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Heavy-duty seedbed preparation, large fields, medium soil fields, stubble cleaning"
        }
    },
     // ============================================================
//  🔧 配件 → 农机圆盘犁片 / 耙片 (Disc Blades)
// ============================================================
{
    id: "PT-002",
    category: "parts",
    subCategory: null,
    image: "/image/disc-blade.jpg",
    name: {
        en: "Agricultural Disc Harrow & Plough Blades - Premium Tractor Spare Parts",
        es: "Discos de Grada y Arado Agrícola - Repuestos Premium para Tractor",
        fr: "Lames de Herse et Charrue Agricole - Pièces Détachées Premium pour Tracteur",
        ar: "شفرات الأقراص للمشط والمحراث الزراعي - قطع غيار ممتازة للجرار",
        ru: "Диски для борон и плугов - Премиальные запасные части для тракторов",
        pt: "Discos de Grade e Arado Agrícola - Peças de Reposição Premium para Trator"
    },
    desc: {
        en: "High-quality agricultural disc blades for disc harrows and disc ploughs. Available in plain and notched designs, with diameters from 10 to 36 inches and thicknesses from 2mm to 12mm. Manufactured from wear-resistant steel for long service life. Suitable for various tillage implements and compatible with major tractor brands. Ideal for farm maintenance, spare parts replacement, and OEM applications.",
        es: "Discos agrícolas de alta calidad para gradas y arados de discos. Disponibles en diseños lisos y dentados, con diámetros de 10 a 36 pulgadas y espesores de 2mm a 12mm. Fabricados en acero resistente al desgaste. Ideales para mantenimiento de granjas y reposición de piezas.",
        fr: "Lames de disques agricoles de haute qualité pour herses et charrues à disques. Disponibles en versions lisses et crantées, avec des diamètres de 10 à 36 pouces et des épaisseurs de 2mm à 12mm. Idéales pour l'entretien des fermes et le remplacement de pièces.",
        ar: "شفرات أقراص زراعية عالية الجودة للمشاط والمحاريث القرصية. متوفرة بتصاميم عادية ومسننة، بأقطار من 10 إلى 36 بوصة وسماكات من 2 ملم إلى 12 ملم. مثالية لصيانة المزارع واستبدال قطع الغيار.",
        ru: "Высококачественные диски для дисковых борон и плугов. Доступны в гладком и зубчатом исполнении, диаметром от 10 до 36 дюймов и толщиной от 2 до 12 мм. Идеальны для обслуживания ферм и замены запчастей.",
        pt: "Discos agrícolas de alta qualidade para grades e arados de discos. Disponíveis em designs lisos e dentados, com diâmetros de 10 a 36 polegadas e espessuras de 2mm a 12mm. Ideais para manutenção de fazendas e reposição de peças."
    },
    features: {
        en: [
            "Wide size range: 10\" to 36\" diameter, 2mm to 12mm thickness",
            "Plain and notched edge designs for different soil conditions",
            "Wear-resistant steel for extended service life",
            "Standard package quantities: 100 pcs, 50 pcs, or 25 pcs per carton",
            "Compatible with most disc harrow and disc plough brands",
            "Available in various hole configurations (center hole and bolt holes)",
            "Suitable for light, medium, and heavy-duty tillage",
            "Cost-effective OEM quality replacement parts",
            // 👇 修复了此处漏掉的逗号，并简化了 HTML 标签
            "<a href='news.html?id=12' target='_blank' class='text-[#2E7D32] font-bold underline hover:text-green-800'>👉 Not sure how to choose? Read our Disc Blade Buying Guide</a>"
        ],
        es: [
            "Amplia gama de tamaños: 10\" a 36\" de diámetro, 2mm a 12mm de espesor",
            "Bordes lisos y dentados para diferentes condiciones de suelo",
            "Acero resistente al desgaste",
            "Paquetes estándar: 100, 50 o 25 piezas por cajón",
            "Compatibles con la mayoría de las marcas de gradas y arados",
            "Configuraciones de orificios variadas",
            "Adecuados para labranza ligera, media y pesada",
            "Repuestos de calidad OEM a precio competitivo",
            // 👇 修复逗号
            "<a href='news.html?id=12' target='_blank' class='text-[#2E7D32] font-bold underline hover:text-green-800'>👉 ¿No está seguro de cómo elegir? Lea nuestra Guía de Compra de Discos</a>"
        ],
        fr: [
            "Large gamme de tailles: 10\" à 36\" de diamètre, 2mm à 12mm d'épaisseur",
            "Bords lisses et crantés pour différentes conditions de sol",
            "Acier résistant à l'usure",
            "Conditionnement standard: 100, 50 ou 25 pièces par carton",
            "Compatibles avec la plupart des marques de herses et charrues",
            "Configurations de trous variées",
            "Adaptés au travail du sol léger, moyen et lourd",
            "Pièces de rechange qualité OEM à prix compétitif",
            // 👇 修复逗号
            "<a href='news.html?id=12' target='_blank' class='text-[#2E7D32] font-bold underline hover:text-green-800'>👉 Vous ne savez pas comment choisir ? Lisez notre Guide d'Achat de Disques</a>"
        ],
        ar: [
            "مجموعة واسعة من الأحجام: قطر 10 إلى 36 بوصة، سمك 2 إلى 12 ملم",
            "حواف عادية ومسننة لظروف التربة المختلفة",
            "صلب مقاوم للتآكل",
            "تغليف قياسي: 100 أو 50 أو 25 قطعة لكل كرتون",
            "متوافقة مع معظم ماركات المشاط والمحاريث",
            "تكوينات ثقوب متنوعة",
            "مناسبة للحراثة الخفيفة والمتوسطة والثقيلة",
            "قطع غيار بجودة OEM وبأسعار تنافسية",
            // 👇 修复逗号
            "<a href='news.html?id=12' target='_blank' class='text-[#2E7D32] font-bold underline hover:text-green-800'>👉 لست متأكداً من كيفية الاختيار؟ اقرأ دليل شراء أقراص المحراث الخاص بنا</a>"
        ],
        ru: [
            "Широкий размерный ряд: диаметр 10-36 дюймов, толщина 2-12 мм",
            "Гладкие и зубчатые края для разных почв",
            "Износостойкая сталь",
            "Стандартная упаковка: 100, 50 или 25 шт. в коробке",
            "Совместимость с большинством марок борон и плугов",
            "Различные конфигурации отверстий",
            "Подходит для легкой, средней и тяжелой обработки",
            "Качество OEM по конкурентоспособной цене",
            // 👇 修复逗号
            "<a href='news.html?id=12' target='_blank' class='text-[#2E7D32] font-bold underline hover:text-green-800'>👉 Не уверены, как выбрать? Читайте наше Руководство по покупке дисков</a>"
        ],
        pt: [
            "Ampla gama de tamanhos: diâmetro de 10\" a 36\", espessura de 2mm a 12mm",
            "Bordas lisas e dentadas para diferentes condições de solo",
            "Aço resistente ao desgaste",
            "Embalagem padrão: 100, 50 ou 25 peças por caixa",
            "Compatível com a maioria das marcas de grades e arados",
            "Configurações de furos variadas",
            "Adequado para preparo do solo leve, médio e pesado",
            "Peças de reposição com qualidade OEM a preço competitivo",
            // 👇 修复逗号
            "<a href='news.html?id=12' target='_blank' class='text-[#2E7D32] font-bold underline hover:text-green-800'>👉 Não tem certeza de como escolher? Leia nosso Guia de Compra de Discos</a>"
        ]
    },
    specs: {
        en: {
            "Material": "Wear-resistant steel (Boron steel / 65Mn)",
            "Type": "Plain / Notched",
            "Diameter Range": "10\" - 36\" (254mm - 914mm)",
            "Thickness Range": "2mm - 12mm",
            "Weight Range": "0.86kg - 67.61kg",
            "Package": "25 / 50 / 100 pcs per carton",
            "Compatibility": "Disc harrows, disc ploughs, tillage equipment",
            "Application": "Agricultural tillage, seedbed preparation, stubble cleaning"
        },
        es: {
            "Material": "Acero resistente al desgaste (Boro / 65Mn)",
            "Tipo": "Liso / Dentado",
            "Diámetro": "10\" - 36\" (254mm - 914mm)",
            "Espesor": "2mm - 12mm",
            "Peso": "0.86kg - 67.61kg",
            "Embalaje": "25 / 50 / 100 piezas por cajón",
            "Compatibilidad": "Gradas y arados de discos",
            "Aplicación": "Labranza agrícola, preparación de lecho de siembra"
        },
        fr: {
            "Matériau": "Acier résistant à l'usure (Bore / 65Mn)",
            "Type": "Lisse / Cranté",
            "Diamètre": "10\" - 36\" (254mm - 914mm)",
            "Épaisseur": "2mm - 12mm",
            "Poids": "0.86kg - 67.61kg",
            "Emballage": "25 / 50 / 100 pièces par carton",
            "Compatibilité": "Herses et charrues à disques",
            "Application": "Travail du sol agricole, préparation du lit de semences"
        },
        ar: {
            "المادة": "صلب مقاوم للتآكل (صلب البورون / 65Mn)",
            "النوع": "عادي / مسنن",
            "القطر": "10 - 36 بوصة (254 - 914 ملم)",
            "السماكة": "2 - 12 ملم",
            "الوزن": "0.86 - 67.61 كجم",
            "التغليف": "25 / 50 / 100 قطعة لكل كرتون",
            "التوافق": "المشاط والمحاريث القرصية",
            "التطبيق": "الحراثة الزراعية، تجهيز أحواض البذور"
        },
        ru: {
            "Материал": "Износостойкая сталь (борсодержащая / 65Mn)",
            "Тип": "Гладкий / Зубчатый",
            "Диаметр": "10-36 дюймов (254-914 мм)",
            "Толщина": "2-12 мм",
            "Вес": "0.86-67.61 кг",
            "Упаковка": "25 / 50 / 100 шт. в коробке",
            "Совместимость": "Дисковые бороны и плуги",
            "Применение": "Обработка почвы, подготовка грядок"
        },
        pt: {
            "Material": "Aço resistente ao desgaste (Boro / 65Mn)",
            "Tipo": "Liso / Dentado",
            "Diâmetro": "10\" - 36\" (254mm - 914mm)",
            "Espessura": "2mm - 12mm",
            "Peso": "0.86kg - 67.61kg",
            "Embalagem": "25 / 50 / 100 peças por caixa",
            "Compatibilidade": "Grades e arados de discos",
            "Aplicação": "Preparo do solo agrícola, preparação de canteiros"
        }
    },
    inquiry: {
        minOrder: "100 pcs (small sizes) / 25 pcs (large sizes)",
        leadTime: "15-30 days",
        warranty: "6-12 months",
        moq: "25 pcs",
        shipping: "FOB Qingdao / CIF available",
        application: "Disc harrow and disc plough replacement parts, agricultural tillage equipment maintenance",
        customization: "Plain or notched design, size and thickness customization available"
    }
},
        // ============================================================
    //  🚜 拖拉机 → TTB系列 (90-120HP 重型拖拉机)
    // ============================================================
    {
        id: "TR-003",
        category: "tractors",
        subCategory: null,
        image: "/image/ttb90.jpg",
        name: {
            en: "TTB Series Heavy-Duty Tractor (90-120HP) - Large Scale Farming Power",
            es: "Tractor Pesado Serie TTB (90-120HP) - Potencia para Agricultura a Gran Escala",
            fr: "Tracteur Lourd Série TTB (90-120HP) - Puissance pour l'Agriculture à Grande Échelle",
            ar: "جرار ثقيل سلسلة TTB (90-120 حصان) - قوة للزراعة واسعة النطاق",
            ru: "Тяжелый трактор серии TTB (90-120 л.с.) - Мощность для крупномасштабного сельского хозяйства",
            pt: "Trator Pesado Série TTB (90-120HP) - Potência para Agricultura em Grande Escala"
        },
        desc: {
            en: "The TTB Series heavy-duty tractor delivers 90-120HP of reliable power for large-scale farming operations. Features a 12×12 transmission with shuttle shift for wide speed range, strong hydraulic lifting capacity, and double-speed PTO. The streamline hood design offers excellent visibility while the side-shifting transmission ensures easy operation. Ideal for heavy tillage, transport, and demanding agricultural applications.",
            es: "El tractor pesado TTB ofrece 90-120HP de potencia confiable para operaciones agrícolas a gran escala. Transmisión 12×12 con cambio de lanzadera, fuerte capacidad de elevación hidráulica y TDF de doble velocidad. Ideal para labranza pesada y transporte.",
            fr: "Le tracteur lourd TTB offre 90-120HP de puissance fiable pour les opérations agricoles à grande échelle. Transmission 12×12 avec navette, forte capacité de levage hydraulique et prise de force à double vitesse.",
            ar: "يوفر الجرار الثقيل TTB قوة 90-120 حصاناً للعمليات الزراعية واسعة النطاق. ناقل حركة 12×12 مع مكوك، قدرة رفع هيدروليكية قوية، و PTO مزدوج السرعة.",
            ru: "Тяжелый трактор TTB обеспечивает 90-120 л.с. надежной мощности для крупномасштабных сельскохозяйственных работ. Трансмиссия 12×12, мощная гидравлика и двойной ВОМ.",
            pt: "O trator pesado TTB oferece 90-120HP de potência confiável para operações agrícolas em grande escala. Transmissão 12×12 com shuttle, forte capacidade de elevação hidráulica e TDP de dupla velocidade."
        },
        features: {
            en: [
                "12×12 transmission with shuttle shift for wide speed range and easy operation",
                "Streamline hood design for improved visibility and elegant appearance",
                "Side-shifting transmission with compact structure and optimized layout",
                "Strong hydraulic lifting capacity for heavy implements",
                "Double-speed PTO (540/720 rpm) for versatile implement matching",
                "Stepless rear wheel adjustment for wide application range",
                "Short wheelbase with small turning radius for excellent maneuverability",
                "Optional dual-stage clutch for enhanced working efficiency",
                "High traction force (≥19.7kN) for demanding field conditions",
                "Available in 90HP (TTB904), 100HP (TTB1004), and 120HP (TTB1204) models"
            ],
            es: [
                "Transmisión 12×12 con cambio de lanzadera",
                "Diseño de capó aerodinámico",
                "Transmisión lateral con estructura compacta",
                "Fuerte capacidad de elevación hidráulica",
                "TDF de doble velocidad (540/720 rpm)",
                "Ajuste trasero sin escalas",
                "Radio de giro reducido",
                "Embrague de doble etapa opcional",
                "Fuerza de tracción ≥19.7kN",
                "Modelos de 90HP, 100HP y 120HP"
            ],
            fr: [
                "Transmission 12×12 avec navette",
                "Capot profilé pour meilleure visibilité",
                "Transmission latérale compacte",
                "Forte capacité de levage hydraulique",
                "Prise de force double vitesse (540/720 rpm)",
                "Réglage arrière sans graduation",
                "Rayon de braquage réduit",
                "Embrayage double étage optionnel",
                "Force de traction ≥19.7kN",
                "Modèles 90HP, 100HP et 120HP"
            ],
            ar: [
                "ناقل حركة 12×12 مع مكوك",
                "تصميم غطاء انسيابي",
                "ناقل حركة جانبي مدمج",
                "قدرة رفع هيدروليكية قوية",
                "PTO مزدوج السرعة (540/720 دورة)",
                "تعديل خلفي غير متدرج",
                "نصف قطر دوران صغير",
                "قابض مزدوج المرحلة اختياري",
                "قوة جر ≥19.7 كيلو نيوتن",
                "موديلات 90 و 100 و 120 حصاناً"
            ],
            ru: [
                "Трансмиссия 12×12 с шаттлом",
                "Обтекаемый капот",
                "Боковая компактная трансмиссия",
                "Мощная гидравлика",
                "Двойной ВОМ (540/720 об/мин)",
                "Бесступенчатая регулировка",
                "Малый радиус поворота",
                "Опциональное двухдисковое сцепление",
                "Сила тяги ≥19.7 кН",
                "Модели 90, 100 и 120 л.с."
            ],
            pt: [
                "Transmissão 12×12 com shuttle",
                "Design de capô aerodinâmico",
                "Transmissão lateral compacta",
                "Forte capacidade de elevação hidráulica",
                "TDP de dupla velocidade (540/720 rpm)",
                "Ajuste traseiro sem degraus",
                "Raio de viragem reduzido",
                "Embreagem de dupla etapa opcional",
                "Força de tração ≥19.7kN",
                "Modelos 90HP, 100HP e 120HP"
            ]
        },
        specs: {
            en: {
                "Model": "TTB904 / TTB1004 / TTB1204",
                "Engine Power": "66.2kW (90HP) / 73.5kW (100HP) / 88.2kW (120HP)",
                "PTO Speed": "540/720 rpm (dual speed)",
                "Transmission": "12×12 with shuttle shift",
                "Front Tread": "1350, 1450, 1550mm (adjustable)",
                "Rear Tread": "1500-1800mm (stepless adjustable)",
                "Max Traction Force": "≥19.7kN",
                "Wheelbase": "Short wheelbase for maneuverability",
                "Hydraulic System": "Strong pressure lifter",
                "Clutch": "Optional dual-stage clutch",
                "Steering": "Hydraulic power steering"
            },
            es: {
                "Modelo": "TTB904 / TTB1004 / TTB1204",
                "Potencia": "66.2kW (90HP) / 73.5kW (100HP) / 88.2kW (120HP)",
                "Velocidad TDF": "540/720 rpm (doble velocidad)",
                "Transmisión": "12×12 con cambio de lanzadera",
                "Vía delantera": "1350, 1450, 1550mm (ajustable)",
                "Vía trasera": "1500-1800mm (ajuste sin escalas)",
                "Tracción máxima": "≥19.7kN",
                "Sistema hidráulico": "Elevador de presión fuerte",
                "Embrague": "Doble etapa opcional",
                "Dirección": "Dirección hidráulica asistida"
            },
            fr: {
                "Modèle": "TTB904 / TTB1004 / TTB1204",
                "Puissance": "66.2kW (90HP) / 73.5kW (100HP) / 88.2kW (120HP)",
                "Vitesse PTO": "540/720 rpm (double vitesse)",
                "Transmission": "12×12 avec navette",
                "Voie avant": "1350, 1450, 1550mm (réglable)",
                "Voie arrière": "1500-1800mm (réglage continu)",
                "Traction max": "≥19.7kN",
                "Système hydraulique": "Vérin à pression forte",
                "Embrayage": "Double étage optionnel",
                "Direction": "Direction hydraulique assistée"
            },
            ar: {
                "الموديل": "TTB904 / TTB1004 / TTB1204",
                "قوة المحرك": "66.2 كيلوواط (90 حصان) / 73.5 كيلوواط (100 حصان) / 88.2 كيلوواط (120 حصان)",
                "سرعة PTO": "540/720 دورة/دقيقة (سرعة مزدوجة)",
                "ناقل الحركة": "12×12 مع مكوك",
                "المسار الأمامي": "1350، 1450، 1550 ملم (قابل للتعديل)",
                "المسار الخلفي": "1500-1800 ملم (تعديل مستمر)",
                "قوة الجر القصوى": "≥19.7 كيلو نيوتن",
                "النظام الهيدروليكي": "رافع ضغط قوي",
                "القابض": "مزدوج المرحلة اختياري",
                "التوجيه": "توجيه هيدروليكي معزز"
            },
            ru: {
                "Модель": "TTB904 / TTB1004 / TTB1204",
                "Мощность": "66.2кВт (90 л.с.) / 73.5кВт (100 л.с.) / 88.2кВт (120 л.с.)",
                "Скорость ВОМ": "540/720 об/мин (двойная)",
                "Трансмиссия": "12×12 с шаттлом",
                "Передняя колея": "1350, 1450, 1550 мм (регулируемая)",
                "Задняя колея": "1500-1800 мм (бесступенчатая)",
                "Тяговое усилие": "≥19.7 кН",
                "Гидравлика": "Мощный подъемник",
                "Сцепление": "Опциональное двухдисковое",
                "Рулевое": "Гидроусилитель"
            },
            pt: {
                "Modelo": "TTB904 / TTB1004 / TTB1204",
                "Potência": "66.2kW (90HP) / 73.5kW (100HP) / 88.2kW (120HP)",
                "Velocidade TDP": "540/720 rpm (dupla velocidade)",
                "Transmissão": "12×12 com shuttle",
                "Via dianteira": "1350, 1450, 1550mm (ajustável)",
                "Via traseira": "1500-1800mm (ajuste contínuo)",
                "Tração máxima": "≥19.7kN",
                "Sistema hidráulico": "Elevador de pressão forte",
                "Embreagem": "Dupla etapa opcional",
                "Direção": "Direção hidráulica assistida"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months / 2000 hours",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Large-scale farming, heavy tillage, transport, plantation operations"
        }
    },
        // ============================================================
    //  🚜 拖拉机 → TTE系列 (70-80HP 中马力拖拉机)
    // ============================================================
    {
        id: "TR-004",
        category: "tractors",
        subCategory: null,
        image: "/image/tte70.jpg",
        name: {
            en: "TTE Series Medium-Duty Tractor (70-80HP) - Versatile Farm Power",
            es: "Tractor de Potencia Media Serie TTE (70-80HP) - Potencia Agrícola Versátil",
            fr: "Tracteur de Puissance Moyenne Série TTE (70-80HP) - Puissance Agricole Polyvalente",
            ar: "جرار متوسط القدرة سلسلة TTE (70-80 حصان) - قوة زراعية متعددة الاستخدامات",
            ru: "Трактор средней мощности серии TTE (70-80 л.с.) - Универсальная сельхозмощность",
            pt: "Trator de Potência Média Série TTE (70-80HP) - Potência Agrícola Versátil"
        },
        desc: {
            en: "The TTE Series medium-duty tractor delivers 70-80HP of reliable power for versatile farming operations. Features an 8+2 transmission with optional shuttle shift for wide speed range, strong hydraulic lifting capacity up to 14.11kN, and double-speed PTO (540/720 rpm). The streamline hood design offers excellent visibility while the side-shifting transmission ensures compact structure and easy operation. Ideal for diversified farming, medium-scale tillage, transport, and implement operations.",
            es: "El tractor de potencia media TTE ofrece 70-80HP de potencia confiable para operaciones agrícolas versátiles. Transmisión 8+2 con cambio de lanzadera opcional, capacidad de elevación hidráulica de hasta 14.11kN y TDF de doble velocidad. Ideal para agricultura diversificada y labranza mediana.",
            fr: "Le tracteur de puissance moyenne TTE offre 70-80HP de puissance fiable pour des opérations agricoles polyvalentes. Transmission 8+2 avec navette optionnelle, capacité de levage hydraulique jusqu'à 14.11kN et prise de force double vitesse.",
            ar: "يوفر الجرار متوسط القدرة TTE قوة 70-80 حصاناً للعمليات الزراعية المتنوعة. ناقل حركة 8+2 مع مكوك اختياري، قدرة رفع هيدروليكية تصل إلى 14.11 كيلو نيوتن، و PTO مزدوج السرعة.",
            ru: "Трактор средней мощности TTE обеспечивает 70-80 л.с. надежной мощности для разнообразных сельхозработ. Трансмиссия 8+2 с опциональным шаттлом, гидравлика до 14.11 кН, двойной ВОМ.",
            pt: "O trator de potência média TTE oferece 70-80HP de potência confiável para operações agrícolas versáteis. Transmissão 8+2 com shuttle opcional, capacidade de elevação hidráulica até 14.11kN e TDP de dupla velocidade."
        },
        features: {
            en: [
                "8+2 transmission with optional shuttle shift for wide speed range",
                "Streamline hood design for improved visibility and elegant appearance",
                "Side-shifting transmission with compact structure and optimized layout",
                "Strong hydraulic lifting capacity up to 14.11kN for medium implements",
                "Double-speed PTO (540/720 rpm) for versatile implement matching",
                "Stepless rear wheel adjustment for wide application range",
                "Short wheelbase with small turning radius for excellent maneuverability",
                "Optional dual-stage clutch for enhanced working efficiency",
                "High traction force (≥15.69kN) for demanding field conditions",
                "Available in 70HP (TTE700/704) and 80HP (TTE800/804) models with 2WD/4WD options"
            ],
            es: [
                "Transmisión 8+2 con cambio de lanzadera opcional",
                "Diseño de capó aerodinámico",
                "Transmisión lateral con estructura compacta",
                "Capacidad de elevación hidráulica hasta 14.11kN",
                "TDF de doble velocidad (540/720 rpm)",
                "Ajuste trasero sin escalas",
                "Radio de giro reducido",
                "Embrague de doble etapa opcional",
                "Fuerza de tracción ≥15.69kN",
                "Modelos de 70HP y 80HP con opción 2WD/4WD"
            ],
            fr: [
                "Transmission 8+2 avec navette optionnelle",
                "Capot profilé pour meilleure visibilité",
                "Transmission latérale compacte",
                "Capacité de levage hydraulique jusqu'à 14.11kN",
                "Prise de force double vitesse (540/720 rpm)",
                "Réglage arrière sans graduation",
                "Rayon de braquage réduit",
                "Embrayage double étage optionnel",
                "Force de traction ≥15.69kN",
                "Modèles 70HP et 80HP avec option 2WD/4WD"
            ],
            ar: [
                "ناقل حركة 8+2 مع مكوك اختياري",
                "تصميم غطاء انسيابي",
                "ناقل حركة جانبي مدمج",
                "قدرة رفع هيدروليكية تصل إلى 14.11 كيلو نيوتن",
                "PTO مزدوج السرعة (540/720 دورة)",
                "تعديل خلفي غير متدرج",
                "نصف قطر دوران صغير",
                "قابض مزدوج المرحلة اختياري",
                "قوة جر ≥15.69 كيلو نيوتن",
                "موديلات 70 و 80 حصاناً مع خيار 2WD/4WD"
            ],
            ru: [
                "Трансмиссия 8+2 с опциональным шаттлом",
                "Обтекаемый капот",
                "Боковая компактная трансмиссия",
                "Гидравлика до 14.11 кН",
                "Двойной ВОМ (540/720 об/мин)",
                "Бесступенчатая регулировка",
                "Малый радиус поворота",
                "Опциональное двухдисковое сцепление",
                "Сила тяги ≥15.69 кН",
                "Модели 70 и 80 л.с. с опцией 2WD/4WD"
            ],
            pt: [
                "Transmissão 8+2 com shuttle opcional",
                "Design de capô aerodinâmico",
                "Transmissão lateral compacta",
                "Capacidade de elevação hidráulica até 14.11kN",
                "TDP de dupla velocidade (540/720 rpm)",
                "Ajuste traseiro sem degraus",
                "Raio de viragem reduzido",
                "Embreagem de dupla etapa opcional",
                "Força de tração ≥15.69kN",
                "Modelos 70HP e 80HP com opção 2WD/4WD"
            ]
        },
        specs: {
            en: {
                "Model": "TTE700 / TTE704 / TTE800 / TTE804",
                "Engine Power": "51.5kW (70HP) / 58.8kW (80HP)",
                "PTO Speed": "540/720 rpm (dual speed)",
                "Transmission": "8+2 with optional shuttle shift",
                "Front Tread": "1130, 1230, 1330, 1430mm (adjustable) / 1180, 1400mm (adjustable)",
                "Rear Tread": "1100-1500mm (stepless adjustable)",
                "Max Traction Force": "≥9.3kN (2WD) / ≥15.69kN (4WD)",
                "Max Lift Force": "12.36kN / 14.11kN",
                "Wheelbase": "Short wheelbase for maneuverability",
                "Hydraulic System": "Strong pressure lifter",
                "Clutch": "Optional dual-stage clutch",
                "Steering": "Hydraulic power steering",
                "Drive Options": "2WD (TTE700/800) / 4WD (TTE704/804)"
            },
            es: {
                "Modelo": "TTE700 / TTE704 / TTE800 / TTE804",
                "Potencia": "51.5kW (70HP) / 58.8kW (80HP)",
                "Velocidad TDF": "540/720 rpm (doble velocidad)",
                "Transmisión": "8+2 con cambio de lanzadera opcional",
                "Vía delantera": "1130, 1230, 1330, 1430mm (ajustable) / 1180, 1400mm (ajustable)",
                "Vía trasera": "1100-1500mm (ajuste sin escalas)",
                "Tracción máxima": "≥9.3kN (2WD) / ≥15.69kN (4WD)",
                "Elevación máxima": "12.36kN / 14.11kN",
                "Sistema hidráulico": "Elevador de presión fuerte",
                "Embrague": "Doble etapa opcional",
                "Dirección": "Dirección hidráulica asistida",
                "Opciones de tracción": "2WD / 4WD"
            },
            fr: {
                "Modèle": "TTE700 / TTE704 / TTE800 / TTE804",
                "Puissance": "51.5kW (70HP) / 58.8kW (80HP)",
                "Vitesse PTO": "540/720 rpm (double vitesse)",
                "Transmission": "8+2 avec navette optionnelle",
                "Voie avant": "1130, 1230, 1330, 1430mm (réglable) / 1180, 1400mm (réglable)",
                "Voie arrière": "1100-1500mm (réglage continu)",
                "Traction max": "≥9.3kN (2WD) / ≥15.69kN (4WD)",
                "Levage max": "12.36kN / 14.11kN",
                "Système hydraulique": "Vérin à pression forte",
                "Embrayage": "Double étage optionnel",
                "Direction": "Direction hydraulique assistée",
                "Options de traction": "2WD / 4WD"
            },
            ar: {
                "الموديل": "TTE700 / TTE704 / TTE800 / TTE804",
                "قوة المحرك": "51.5 كيلوواط (70 حصان) / 58.8 كيلوواط (80 حصان)",
                "سرعة PTO": "540/720 دورة/دقيقة (سرعة مزدوجة)",
                "ناقل الحركة": "8+2 مع مكوك اختياري",
                "المسار الأمامي": "1130، 1230، 1330، 1430 ملم (قابل للتعديل) / 1180، 1400 ملم (قابل للتعديل)",
                "المسار الخلفي": "1100-1500 ملم (تعديل مستمر)",
                "قوة الجر القصوى": "≥9.3 كيلو نيوتن (2WD) / ≥15.69 كيلو نيوتن (4WD)",
                "قوة الرفع القصوى": "12.36 كيلو نيوتن / 14.11 كيلو نيوتن",
                "النظام الهيدروليكي": "رافع ضغط قوي",
                "القابض": "مزدوج المرحلة اختياري",
                "التوجيه": "توجيه هيدروليكي معزز",
                "خيارات الدفع": "2WD / 4WD"
            },
            ru: {
                "Модель": "TTE700 / TTE704 / TTE800 / TTE804",
                "Мощность": "51.5кВт (70 л.с.) / 58.8кВт (80 л.с.)",
                "Скорость ВОМ": "540/720 об/мин (двойная)",
                "Трансмиссия": "8+2 с опциональным шаттлом",
                "Передняя колея": "1130, 1230, 1330, 1430 мм / 1180, 1400 мм",
                "Задняя колея": "1100-1500 мм (бесступенчатая)",
                "Тяговое усилие": "≥9.3 кН (2WD) / ≥15.69 кН (4WD)",
                "Подъемная сила": "12.36 кН / 14.11 кН",
                "Гидравлика": "Мощный подъемник",
                "Сцепление": "Опциональное двухдисковое",
                "Рулевое": "Гидроусилитель",
                "Опции привода": "2WD / 4WD"
            },
            pt: {
                "Modelo": "TTE700 / TTE704 / TTE800 / TTE804",
                "Potência": "51.5kW (70HP) / 58.8kW (80HP)",
                "Velocidade TDP": "540/720 rpm (dupla velocidade)",
                "Transmissão": "8+2 com shuttle opcional",
                "Via dianteira": "1130, 1230, 1330, 1430mm (ajustável) / 1180, 1400mm (ajustável)",
                "Via traseira": "1100-1500mm (ajuste contínuo)",
                "Tração máxima": "≥9.3kN (2WD) / ≥15.69kN (4WD)",
                "Elevação máxima": "12.36kN / 14.11kN",
                "Sistema hidráulico": "Elevador de pressão forte",
                "Embreagem": "Dupla etapa opcional",
                "Direção": "Direção hidráulica assistida",
                "Opções de tração": "2WD / 4WD"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months / 2000 hours",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Medium-scale farming, diversified agriculture, transport, implement operations, orchard work"
        }
    },
        // ============================================================
    //  🚜 拖拉机 → TTS系列 (45-50HP 果园/温室专用拖拉机)
    // ============================================================
    {
        id: "TR-005",
        category: "tractors",
        subCategory: null,
        image: "/image/tts45.png",
        name: {
            en: "TTS Series Orchard & Greenhouse Tractor (45-50HP) - Narrow Width Specialist",
            es: "Tractor para Huertos e Invernaderos Serie TTS (45-50HP) - Especialista en Anchura Estrecha",
            fr: "Tracteur de Verger et Serre Série TTS (45-50HP) - Spécialiste de la Largeur Étroite",
            ar: "جرار البساتين والدفيئات سلسلة TTS (45-50 حصان) - متخصص في العرض الضيق",
            ru: "Трактор для садов и теплиц серии TTS (45-50 л.с.) - Специалист по узкой колее",
            pt: "Trator para Pomares e Estufas Série TTS (45-50HP) - Especialista em Largura Estreita"
        },
        desc: {
            en: "The TTS Series Orchard & Greenhouse Tractor delivers 45-50HP of reliable power in a narrow-width design (as narrow as 960mm wheel track). Features 8+2 transmission with optional 10+2, dual-speed PTO (540/750/1000 rpm), and hydraulic power steering. High ground clearance ensures excellent passability in rough terrain. Optional multi-channel hydraulic output for various implements. Ideal for orchards, vineyards, greenhouses, and specialized crop farming.",
            es: "El tractor para huertos e invernaderos TTS ofrece 45-50HP de potencia confiable en diseño de anchura estrecha (hasta 960mm de vía). Transmisión 8+2 con opción 10+2, TDF de doble velocidad y dirección hidráulica. Ideal para huertos, viñedos e invernaderos.",
            fr: "Le tracteur de verger et serre TTS offre 45-50HP de puissance fiable en conception étroite (voie jusqu'à 960mm). Transmission 8+2 avec option 10+2, prise de force double vitesse et direction hydraulique. Idéal pour les vergers, vignobles et serres.",
            ar: "يوفر جرار البساتين والدفيئات TTS قوة 45-50 حصاناً بتصميم ضيق (مسار يصل إلى 960 ملم). ناقل حركة 8+2 مع خيار 10+2، PTO مزدوج السرعة وتوجيه هيدروليكي. مثالي للبساتين والكروم والدفيئات.",
            ru: "Трактор для садов и теплиц TTS обеспечивает 45-50 л.с. в узком исполнении (колея до 960 мм). Трансмиссия 8+2 с опцией 10+2, двойной ВОМ и гидравлическое рулевое. Идеален для садов, виноградников и теплиц.",
            pt: "O trator para pomares e estufas TTS oferece 45-50HP de potência confiável em design de largura estreita (via até 960mm). Transmissão 8+2 com opção 10+2, TDP de dupla velocidade e direção hidráulica. Ideal para pomares, vinhedos e estufas."
        },
        features: {
            en: [
                "Narrow wheel track design (960mm optional) for orchard and greenhouse operations",
                "8+2 transmission with optional 10+2 for flexible speed matching",
                "Dual-speed PTO (540/750/1000 rpm) for versatile implement matching",
                "Hydraulic power steering for easy and precise operation",
                "High ground clearance for excellent passability in rough terrain",
                "Optional multi-channel hydraulic output for various implements",
                "Optional dual-stage clutch for enhanced working efficiency",
                "China Stage III emission-compliant engine with high torque reserve",
                "Multiple engine brand options (Laidong, Xichai, etc.) for customer preference",
                "Available in 45HP (TTS450/454) and 50HP (TTS500/504) models with 2WD/4WD options"
            ],
            es: [
                "Diseño de vía estrecha (960mm opcional) para huertos e invernaderos",
                "Transmisión 8+2 con opción 10+2",
                "TDF de doble velocidad (540/750/1000 rpm)",
                "Dirección hidráulica asistida",
                "Alta distancia al suelo",
                "Salida hidráulica multicanal opcional",
                "Embrague de doble etapa opcional",
                "Motor con emisiones China Etapa III",
                "Múltiples opciones de motor (Laidong, Xichai, etc.)",
                "Modelos de 45HP y 50HP con opción 2WD/4WD"
            ],
            fr: [
                "Conception de voie étroite (960mm optionnel) pour vergers et serres",
                "Transmission 8+2 avec option 10+2",
                "Prise de force double vitesse (540/750/1000 rpm)",
                "Direction hydraulique assistée",
                "Garde au sol élevée",
                "Sortie hydraulique multicanal optionnelle",
                "Embrayage double étage optionnel",
                "Moteur conforme aux émissions Chine Stage III",
                "Multiples options de moteur (Laidong, Xichai, etc.)",
                "Modèles 45HP et 50HP avec option 2WD/4WD"
            ],
            ar: [
                "تصميم مسار ضيق (960 ملم اختياري) للبساتين والدفيئات",
                "ناقل حركة 8+2 مع خيار 10+2",
                "PTO مزدوج السرعة (540/750/1000 دورة)",
                "توجيه هيدروليكي معزز",
                "خلوص أرضي عالٍ",
                "مخرج هيدروليكي متعدد القنوات اختياري",
                "قابض مزدوج المرحلة اختياري",
                "محرك متوافق مع معايير الانبعاثات الصينية المرحلة III",
                "خيارات متعددة للمحرك (Laidong، Xichai، إلخ)",
                "موديلات 45 و 50 حصاناً مع خيار 2WD/4WD"
            ],
            ru: [
                "Узкая колея (опция 960 мм) для садов и теплиц",
                "Трансмиссия 8+2 с опцией 10+2",
                "Двойной ВОМ (540/750/1000 об/мин)",
                "Гидравлическое рулевое управление",
                "Высокий дорожный просвет",
                "Опциональный многоканальный гидравлический выход",
                "Опциональное двухдисковое сцепление",
                "Двигатель с нормами выбросов China Stage III",
                "Несколько вариантов двигателя (Laidong, Xichai и др.)",
                "Модели 45 и 50 л.с. с опцией 2WD/4WD"
            ],
            pt: [
                "Design de via estreita (960mm opcional) para pomares e estufas",
                "Transmissão 8+2 com opção 10+2",
                "TDP de dupla velocidade (540/750/1000 rpm)",
                "Direção hidráulica assistida",
                "Alta distância do solo",
                "Saída hidráulica multicanal opcional",
                "Embreagem de dupla etapa opcional",
                "Motor com emissões China Estágio III",
                "Múltiplas opções de motor (Laidong, Xichai, etc.)",
                "Modelos 45HP e 50HP com opção 2WD/4WD"
            ]
        },
        specs: {
            en: {
                "Model": "TTS450 / TTS454 / TTS500 / TTS504",
                "Engine Power": "33.1kW (45HP) / 36.8kW (50HP)",
                "PTO Speed": "540/750 / 540/1000 / 750/1000 rpm",
                "Transmission": "8+2 (optional 10+2)",
                "Front Tread": "1210mm (adjustable) / 1250mm (non-adjustable) / 1200mm (adjustable)",
                "Rear Tread": "1200mm (adjustable) / 1200mm (adjustable) / 1200mm (adjustable) / 1200mm (adjustable)",
                "Max Traction Force": "8.3-9.2kN",
                "Min Operating Weight": "≥7.4-8.5 tons",
                "High Ground Clearance": "Yes",
                "Optional Narrow Track": "960mm for greenhouse and orchard",
                "Drive Options": "2WD (TTS450/500) / 4WD (TTS454/504)"
            },
            es: {
                "Modelo": "TTS450 / TTS454 / TTS500 / TTS504",
                "Potencia": "33.1kW (45HP) / 36.8kW (50HP)",
                "Velocidad TDF": "540/750 / 540/1000 / 750/1000 rpm",
                "Transmisión": "8+2 (opción 10+2)",
                "Vía delantera": "1210mm (ajustable) / 1250mm (fijo) / 1200mm (ajustable)",
                "Vía trasera": "1200mm (ajustable)",
                "Tracción máxima": "8.3-9.2kN",
                "Peso mínimo": "≥7.4-8.5 toneladas",
                "Vía estrecha opcional": "960mm para invernaderos",
                "Opciones de tracción": "2WD / 4WD"
            },
            fr: {
                "Modèle": "TTS450 / TTS454 / TTS500 / TTS504",
                "Puissance": "33.1kW (45HP) / 36.8kW (50HP)",
                "Vitesse PTO": "540/750 / 540/1000 / 750/1000 rpm",
                "Transmission": "8+2 (option 10+2)",
                "Voie avant": "1210mm (réglable) / 1250mm (fixe) / 1200mm (réglable)",
                "Voie arrière": "1200mm (réglable)",
                "Traction max": "8.3-9.2kN",
                "Poids min": "≥7.4-8.5 tonnes",
                "Voie étroite optionnelle": "960mm pour serres",
                "Options de traction": "2WD / 4WD"
            },
            ar: {
                "الموديل": "TTS450 / TTS454 / TTS500 / TTS504",
                "قوة المحرك": "33.1 كيلوواط (45 حصان) / 36.8 كيلوواط (50 حصان)",
                "سرعة PTO": "540/750 / 540/1000 / 750/1000 دورة/دقيقة",
                "ناقل الحركة": "8+2 (خيار 10+2)",
                "المسار الأمامي": "1210 ملم (قابل للتعديل) / 1250 ملم (ثابت) / 1200 ملم (قابل للتعديل)",
                "المسار الخلفي": "1200 ملم (قابل للتعديل)",
                "قوة الجر القصوى": "8.3-9.2 كيلو نيوتن",
                "الوزن الأدنى": "≥7.4-8.5 طن",
                "مسار ضيق اختياري": "960 ملم للدفيئات",
                "خيارات الدفع": "2WD / 4WD"
            },
            ru: {
                "Модель": "TTS450 / TTS454 / TTS500 / TTS504",
                "Мощность": "33.1кВт (45 л.с.) / 36.8кВт (50 л.с.)",
                "Скорость ВОМ": "540/750 / 540/1000 / 750/1000 об/мин",
                "Трансмиссия": "8+2 (опция 10+2)",
                "Передняя колея": "1210мм / 1250мм / 1200мм",
                "Задняя колея": "1200мм (регулируемая)",
                "Тяговое усилие": "8.3-9.2 кН",
                "Мин. вес": "≥7.4-8.5 тонн",
                "Опция узкой колеи": "960 мм для теплиц",
                "Опции привода": "2WD / 4WD"
            },
            pt: {
                "Modelo": "TTS450 / TTS454 / TTS500 / TTS504",
                "Potência": "33.1kW (45HP) / 36.8kW (50HP)",
                "Velocidade TDP": "540/750 / 540/1000 / 750/1000 rpm",
                "Transmissão": "8+2 (opção 10+2)",
                "Via dianteira": "1210mm (ajustável) / 1250mm (fixo) / 1200mm (ajustável)",
                "Via traseira": "1200mm (ajustável)",
                "Tração máxima": "8.3-9.2kN",
                "Peso mínimo": "≥7.4-8.5 toneladas",
                "Via estreita opcional": "960mm para estufas",
                "Opções de tração": "2WD / 4WD"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months / 2000 hours",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Orchards, vineyards, greenhouses, specialized crop farming, narrow-row crops"
        }
    },

    // ============================================================
    //  🚜 拖拉机 → TTE系列 (50-60HP 中马力拖拉机)
    // ============================================================
    {
        id: "TR-006",
        category: "tractors",
        subCategory: null,
        image: "/image/tte50.jpg",
        name: {
            en: "TTE Series Medium Tractor (50-60HP) - Versatile Farm Power",
            es: "Tractor de Potencia Media Serie TTE (50-60HP) - Potencia Agrícola Versátil",
            fr: "Tracteur de Puissance Moyenne Série TTE (50-60HP) - Puissance Agricole Polyvalente",
            ar: "جرار متوسط القدرة سلسلة TTE (50-60 حصان) - قوة زراعية متعددة الاستخدامات",
            ru: "Трактор средней мощности серии TTE (50-60 л.с.) - Универсальная сельхозмощность",
            pt: "Trator de Potência Média Série TTE (50-60HP) - Potência Agrícola Versátil"
        },
        desc: {
            en: "The TTE Series medium tractor delivers 50-60HP of reliable power for versatile farming operations. Features 8+2 transmission with optional shuttle shift for wide speed range, strong hydraulic lifting capacity up to 9.95kN, and double-speed PTO (540/720 rpm). The streamline hood design offers excellent visibility while the side-shifting transmission ensures compact structure. Ideal for diversified farming, medium-scale tillage, transport, and implement operations.",
            es: "El tractor medio TTE ofrece 50-60HP de potencia confiable para operaciones agrícolas versátiles. Transmisión 8+2 con cambio de lanzadera opcional, capacidad de elevación hidráulica de hasta 9.95kN y TDF de doble velocidad. Ideal para agricultura diversificada y labranza mediana.",
            fr: "Le tracteur moyen TTE offre 50-60HP de puissance fiable pour des opérations agricoles polyvalentes. Transmission 8+2 avec navette optionnelle, capacité de levage hydraulique jusqu'à 9.95kN et prise de force double vitesse.",
            ar: "يوفر الجرار المتوسط TTE قوة 50-60 حصاناً للعمليات الزراعية المتنوعة. ناقل حركة 8+2 مع مكوك اختياري، قدرة رفع هيدروليكية تصل إلى 9.95 كيلو نيوتن، و PTO مزدوج السرعة.",
            ru: "Трактор средней мощности TTE обеспечивает 50-60 л.с. надежной мощности для разнообразных сельхозработ. Трансмиссия 8+2 с опциональным шаттлом, гидравлика до 9.95 кН, двойной ВОМ.",
            pt: "O trator médio TTE oferece 50-60HP de potência confiável para operações agrícolas versáteis. Transmissão 8+2 com shuttle opcional, capacidade de elevação hidráulica até 9.95kN e TDP de dupla velocidade."
        },
        features: {
            en: [
                "8+2 transmission with optional shuttle shift for wide speed range",
                "Streamline hood design for improved visibility and elegant appearance",
                "Side-shifting transmission with compact structure and optimized layout",
                "Strong hydraulic lifting capacity up to 9.95kN for medium implements",
                "Double-speed PTO (540/720 rpm) for versatile implement matching",
                "Stepless rear wheel adjustment for wide application range",
                "Short wheelbase with small turning radius for excellent maneuverability",
                "Optional dual-stage clutch for enhanced working efficiency",
                "High traction force (≥9.3-13.97kN) for demanding field conditions",
                "Available in 50HP (TTE500/504) and 60HP (TTE600/604) models with 2WD/4WD options"
            ],
            es: [
                "Transmisión 8+2 con cambio de lanzadera opcional",
                "Diseño de capó aerodinámico",
                "Transmisión lateral con estructura compacta",
                "Capacidad de elevación hidráulica hasta 9.95kN",
                "TDF de doble velocidad (540/720 rpm)",
                "Ajuste trasero sin escalas",
                "Radio de giro reducido",
                "Embrague de doble etapa opcional",
                "Fuerza de tracción ≥9.3-13.97kN",
                "Modelos de 50HP y 60HP con opción 2WD/4WD"
            ],
            fr: [
                "Transmission 8+2 avec navette optionnelle",
                "Capot profilé pour meilleure visibilité",
                "Transmission latérale compacte",
                "Capacité de levage hydraulique jusqu'à 9.95kN",
                "Prise de force double vitesse (540/720 rpm)",
                "Réglage arrière sans graduation",
                "Rayon de braquage réduit",
                "Embrayage double étage optionnel",
                "Force de traction ≥9.3-13.97kN",
                "Modèles 50HP et 60HP avec option 2WD/4WD"
            ],
            ar: [
                "ناقل حركة 8+2 مع مكوك اختياري",
                "تصميم غطاء انسيابي",
                "ناقل حركة جانبي مدمج",
                "قدرة رفع هيدروليكية تصل إلى 9.95 كيلو نيوتن",
                "PTO مزدوج السرعة (540/720 دورة)",
                "تعديل خلفي غير متدرج",
                "نصف قطر دوران صغير",
                "قابض مزدوج المرحلة اختياري",
                "قوة جر ≥9.3-13.97 كيلو نيوتن",
                "موديلات 50 و 60 حصاناً مع خيار 2WD/4WD"
            ],
            ru: [
                "Трансмиссия 8+2 с опциональным шаттлом",
                "Обтекаемый капот",
                "Боковая компактная трансмиссия",
                "Гидравлика до 9.95 кН",
                "Двойной ВОМ (540/720 об/мин)",
                "Бесступенчатая регулировка",
                "Малый радиус поворота",
                "Опциональное двухдисковое сцепление",
                "Сила тяги ≥9.3-13.97 кН",
                "Модели 50 и 60 л.с. с опцией 2WD/4WD"
            ],
            pt: [
                "Transmissão 8+2 com shuttle opcional",
                "Design de capô aerodinâmico",
                "Transmissão lateral compacta",
                "Capacidade de elevação hidráulica até 9.95kN",
                "TDP de dupla velocidade (540/720 rpm)",
                "Ajuste traseiro sem degraus",
                "Raio de viragem reduzido",
                "Embreagem de dupla etapa opcional",
                "Força de tração ≥9.3-13.97kN",
                "Modelos 50HP e 60HP com opção 2WD/4WD"
            ]
        },
        specs: {
            en: {
                "Model": "TTE500 / TTE504 / TTE600 / TTE604",
                "Engine Power": "36.8kW (50HP) / 44.2kW (60HP)",
                "PTO Speed": "540/720 rpm (dual speed)",
                "Transmission": "8+2 with optional shuttle shift",
                "Front Tread": "1190-1490mm (adjustable) / 1200mm (non-adjustable) / 1130-1430mm (adjustable) / 1180-1400mm (adjustable)",
                "Rear Tread": "1200-1400mm (adjustable) / 1100-1500mm (adjustable) / 1205mm (adjustable)",
                "Max Traction Force": "9.6-10.1kN (2WD) / ≥9.3-13.97kN (4WD)",
                "Max Lift Force": "≥8.3kN / 9.95kN",
                "Wheelbase": "Short wheelbase for maneuverability",
                "Hydraulic System": "Strong pressure lifter",
                "Clutch": "Optional dual-stage clutch",
                "Steering": "Hydraulic power steering",
                "Drive Options": "2WD (TTE500/600) / 4WD (TTE504/604)"
            },
            es: {
                "Modelo": "TTE500 / TTE504 / TTE600 / TTE604",
                "Potencia": "36.8kW (50HP) / 44.2kW (60HP)",
                "Velocidad TDF": "540/720 rpm (doble velocidad)",
                "Transmisión": "8+2 con cambio de lanzadera opcional",
                "Vía delantera": "1190-1490mm (ajustable) / 1200mm (fijo) / 1130-1430mm (ajustable) / 1180-1400mm (ajustable)",
                "Vía trasera": "1200-1400mm (ajustable) / 1100-1500mm (ajustable) / 1205mm (ajustable)",
                "Tracción máxima": "9.6-10.1kN (2WD) / ≥9.3-13.97kN (4WD)",
                "Elevación máxima": "≥8.3kN / 9.95kN",
                "Sistema hidráulico": "Elevador de presión fuerte",
                "Embrague": "Doble etapa opcional",
                "Dirección": "Dirección hidráulica asistida",
                "Opciones de tracción": "2WD / 4WD"
            },
            fr: {
                "Modèle": "TTE500 / TTE504 / TTE600 / TTE604",
                "Puissance": "36.8kW (50HP) / 44.2kW (60HP)",
                "Vitesse PTO": "540/720 rpm (double vitesse)",
                "Transmission": "8+2 avec navette optionnelle",
                "Voie avant": "1190-1490mm (réglable) / 1200mm (fixe) / 1130-1430mm (réglable) / 1180-1400mm (réglable)",
                "Voie arrière": "1200-1400mm (réglable) / 1100-1500mm (réglable) / 1205mm (réglable)",
                "Traction max": "9.6-10.1kN (2WD) / ≥9.3-13.97kN (4WD)",
                "Levage max": "≥8.3kN / 9.95kN",
                "Système hydraulique": "Vérin à pression forte",
                "Embrayage": "Double étage optionnel",
                "Direction": "Direction hydraulique assistée",
                "Options de traction": "2WD / 4WD"
            },
            ar: {
                "الموديل": "TTE500 / TTE504 / TTE600 / TTE604",
                "قوة المحرك": "36.8 كيلوواط (50 حصان) / 44.2 كيلوواط (60 حصان)",
                "سرعة PTO": "540/720 دورة/دقيقة (سرعة مزدوجة)",
                "ناقل الحركة": "8+2 مع مكوك اختياري",
                "المسار الأمامي": "1190-1490 ملم (قابل للتعديل) / 1200 ملم (ثابت) / 1130-1430 ملم (قابل للتعديل) / 1180-1400 ملم (قابل للتعديل)",
                "المسار الخلفي": "1200-1400 ملم (قابل للتعديل) / 1100-1500 ملم (قابل للتعديل) / 1205 ملم (قابل للتعديل)",
                "قوة الجر القصوى": "9.6-10.1 كيلو نيوتن (2WD) / ≥9.3-13.97 كيلو نيوتن (4WD)",
                "قوة الرفع القصوى": "≥8.3 كيلو نيوتن / 9.95 كيلو نيوتن",
                "النظام الهيدروليكي": "رافع ضغط قوي",
                "القابض": "مزدوج المرحلة اختياري",
                "التوجيه": "توجيه هيدروليكي معزز",
                "خيارات الدفع": "2WD / 4WD"
            },
            ru: {
                "Модель": "TTE500 / TTE504 / TTE600 / TTE604",
                "Мощность": "36.8кВт (50 л.с.) / 44.2кВт (60 л.с.)",
                "Скорость ВОМ": "540/720 об/мин (двойная)",
                "Трансмиссия": "8+2 с опциональным шаттлом",
                "Передняя колея": "1190-1490мм / 1200мм / 1130-1430мм / 1180-1400мм",
                "Задняя колея": "1200-1400мм / 1100-1500мм / 1205мм",
                "Тяговое усилие": "9.6-10.1 кН (2WD) / ≥9.3-13.97 кН (4WD)",
                "Подъемная сила": "≥8.3 кН / 9.95 кН",
                "Гидравлика": "Мощный подъемник",
                "Сцепление": "Опциональное двухдисковое",
                "Рулевое": "Гидроусилитель",
                "Опции привода": "2WD / 4WD"
            },
            pt: {
                "Modelo": "TTE500 / TTE504 / TTE600 / TTE604",
                "Potência": "36.8kW (50HP) / 44.2kW (60HP)",
                "Velocidade TDP": "540/720 rpm (dupla velocidade)",
                "Transmissão": "8+2 com shuttle opcional",
                "Via dianteira": "1190-1490mm (ajustável) / 1200mm (fixo) / 1130-1430mm (ajustável) / 1180-1400mm (ajustável)",
                "Via traseira": "1200-1400mm (ajustável) / 1100-1500mm (ajustável) / 1205mm (ajustável)",
                "Tração máxima": "9.6-10.1kN (2WD) / ≥9.3-13.97kN (4WD)",
                "Elevação máxima": "≥8.3kN / 9.95kN",
                "Sistema hidráulico": "Elevador de pressão forte",
                "Embreagem": "Dupla etapa opcional",
                "Direção": "Direção hidráulica assistida",
                "Opções de tração": "2WD / 4WD"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months / 2000 hours",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Medium-scale farming, diversified agriculture, transport, implement operations, mixed farming"
        }
    },
        // ============================================================
    //  🧪 农机具 → 施肥机械 → 牵引式搅拌加肥机
    // ============================================================
    {
        id: "FT-002",
        category: "farm-machinery",
        subCategory: "fertilizing",
        image: "/image/mixer-trailed.jpg",
        name: {
            en: "Trailed Fertilizer Mixer & Spreader - 1.2-2T Capacity",
            es: "Mezclador y Esparcidor de Fertilizante Remolcado - Capacidad 1.2-2T",
            fr: "Mélangeur et Épandeur d'Engrais Remorqué - Capacité 1.2-2T",
            ar: "خلاط وناشر أسمدة مقطور - سعة 1.2-2 طن",
            ru: "Прицепной смеситель и разбрасыватель удобрений - 1.2-2 т",
            pt: "Misturador e Espalhador de Fertilizante Reboque - Capacidade 1.2-2T"
        },
        desc: {
            en: "The Trailed Fertilizer Mixer & Spreader is a versatile machine for mixing and spreading granular fertilizers, grain, wheat bran, corn flour, and feed. Powered by tractor PTO or diesel engine, it features a spiral auger for thorough mixing and 360° rotating discharge pipe. Available in 1.2m³ and 2m³ capacities with load capacities up to 2 tons. Ideal for large-scale farming operations requiring efficient fertilizer handling and application.",
            es: "El mezclador y esparcidor de fertilizante remolcado es una máquina versátil para mezclar y esparcir fertilizantes granulares, granos y piensos. Disponible en capacidades de 1.2m³ y 2m³. Ideal para operaciones agrícolas a gran escala.",
            fr: "Le mélangeur et épandeur d'engrais remorqué est une machine polyvalente pour mélanger et épandre des engrais granulaires. Disponible en capacités de 1.2m³ et 2m³. Idéal pour les opérations agricoles à grande échelle.",
            ar: "خلاط وناشر الأسمدة المقطور هو آلة متعددة الاستخدامات لخلط ونشر الأسمدة الحبيبية. متوفر بسعات 1.2 م³ و 2 م³. مثالي للعمليات الزراعية واسعة النطاق.",
            ru: "Прицепной смеситель-разбрасыватель - универсальная машина для смешивания и разбрасывания гранулированных удобрений. Доступен в 1.2м³ и 2м³.",
            pt: "O misturador e espalhador de fertilizante reboque é uma máquina versátil para misturar e espalhar fertilizantes granulares. Disponível em 1.2m³ e 2m³."
        },
        features: {
            en: [
                "1.2m³ or 2m³ hopper capacity for flexible operation",
                "Load capacity up to 2 tons for efficient handling",
                "Spiral auger mixing design for thorough fertilizer blending",
                "360° rotating discharge pipe for easy positioning",
                "Prevents fertilizer adhesion to pipe walls with spiral design",
                "Thickened carbon steel body for durability",
                "Heavy-duty tires for stability and safety",
                "Minimum 30kW tractor power requirement",
                "Suitable for grain, fertilizer, bran, corn flour, and feed"
            ],
            es: [
                "Capacidad de tolva de 1.2m³ o 2m³",
                "Capacidad de carga hasta 2 toneladas",
                "Diseño de mezcla con sinfín espiral",
                "Tubo de descarga giratorio 360°",
                "Evita la adhesión de fertilizante a las paredes",
                "Cuerpo de acero al carbono reforzado",
                "Neumáticos resistentes",
                "Requiere tractor de ≥30kW",
                "Adecuado para granos, fertilizantes y piensos"
            ],
            fr: [
                "Capacité de trémie 1.2m³ ou 2m³",
                "Capacité de charge jusqu'à 2 tonnes",
                "Mélange par vis sans fin",
                "Tube de décharge rotatif 360°",
                "Évite l'adhésion du fertilisant aux parois",
                "Corps en acier au carbone renforcé",
                "Pneus résistants",
                "Tracteur ≥30kW requis",
                "Convient aux céréales, engrais et aliments"
            ],
            ar: [
                "سعة قادوس 1.2 م³ أو 2 م³",
                "سعة تحميل تصل إلى 2 طن",
                "تصميم خلط لولبي حلزوني",
                "أنبوب تفريغ دوار 360°",
                "يمنع التصاق الأسمدة بالجدران",
                "هيكل من الصلب الكربوني السميك",
                "إطارات مقاومة",
                "يتطلب جرار ≥30 كيلوواط",
                "مناسب للحبوب والأسمدة والأعلاف"
            ],
            ru: [
                "Емкость бункера 1.2м³ или 2м³",
                "Грузоподъемность до 2 тонн",
                "Спиральный шнек для смешивания",
                "Поворотная труба 360°",
                "Предотвращает прилипание удобрений",
                "Корпус из толстой углеродистой стали",
                "Прочные шины",
                "Трактор ≥30 кВт",
                "Подходит для зерна, удобрений и кормов"
            ],
            pt: [
                "Capacidade de tremonha 1.2m³ ou 2m³",
                "Capacidade de carga até 2 toneladas",
                "Mistura com rosca helicoidal",
                "Tubo de descarga rotativo 360°",
                "Evita aderência de fertilizante",
                "Corpo em aço carbono reforçado",
                "Pneus resistentes",
                "Trator ≥30kW necessário",
                "Adequado para grãos, fertilizantes e ração"
            ]
        },
        specs: {
            en: {
                "Models": "1.2m³ / 2m³",
                "Hopper Volume": "1.2m³ / 2m³",
                "Load Capacity": "1t / 2t",
                "Power Requirement": "≥30kW",
                "Machine Size (L×W×H)": "3400×1790×2650mm / 3750×1850×2800mm",
                "Discharge Height": "2.2m / 2.4m",
                "Discharge Radius": "3.2m (both models)",
                "Weight": "390kg / 560kg",
                "Tire Type": "165/70R13 / 10.0/75-15.3"
            },
            es: {
                "Modelos": "1.2m³ / 2m³",
                "Volumen de tolva": "1.2m³ / 2m³",
                "Capacidad de carga": "1t / 2t",
                "Potencia requerida": "≥30kW",
                "Tamaño (L×A×H)": "3400×1790×2650mm / 3750×1850×2800mm",
                "Altura de descarga": "2.2m / 2.4m",
                "Radio de descarga": "3.2m",
                "Peso": "390kg / 560kg",
                "Neumáticos": "165/70R13 / 10.0/75-15.3"
            },
            fr: {
                "Modèles": "1.2m³ / 2m³",
                "Volume trémie": "1.2m³ / 2m³",
                "Capacité de charge": "1t / 2t",
                "Puissance requise": "≥30kW",
                "Taille (L×l×H)": "3400×1790×2650mm / 3750×1850×2800mm",
                "Hauteur de décharge": "2.2m / 2.4m",
                "Rayon de décharge": "3.2m",
                "Poids": "390kg / 560kg",
                "Pneus": "165/70R13 / 10.0/75-15.3"
            },
            ar: {
                "الموديلات": "1.2 م³ / 2 م³",
                "سعة القادوس": "1.2 م³ / 2 م³",
                "سعة التحميل": "1 طن / 2 طن",
                "القوة المطلوبة": "≥30 كيلوواط",
                "الحجم (طول×عرض×ارتفاع)": "3400×1790×2650 ملم / 3750×1850×2800 ملم",
                "ارتفاع التفريغ": "2.2 م / 2.4 م",
                "نصف قطر التفريغ": "3.2 م",
                "الوزن": "390 كجم / 560 كجم",
                "الإطارات": "165/70R13 / 10.0/75-15.3"
            },
            ru: {
                "Модели": "1.2м³ / 2м³",
                "Объем бункера": "1.2м³ / 2м³",
                "Грузоподъемность": "1т / 2т",
                "Мощность": "≥30 кВт",
                "Размеры": "3400×1790×2650мм / 3750×1850×2800мм",
                "Высота выгрузки": "2.2м / 2.4м",
                "Радиус выгрузки": "3.2м",
                "Вес": "390кг / 560кг",
                "Шины": "165/70R13 / 10.0/75-15.3"
            },
            pt: {
                "Modelos": "1.2m³ / 2m³",
                "Volume tremonha": "1.2m³ / 2m³",
                "Capacidade de carga": "1t / 2t",
                "Potência necessária": "≥30kW",
                "Tamanho (C×L×A)": "3400×1790×2650mm / 3750×1850×2800mm",
                "Altura de descarga": "2.2m / 2.4m",
                "Raio de descarga": "3.2m",
                "Peso": "390kg / 560kg",
                "Pneus": "165/70R13 / 10.0/75-15.3"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Large-scale farming, fertilizer blending and application, grain handling, feed processing"
        }
    },

    // ============================================================
    //  🧪 农机具 → 施肥机械 → 悬挂式加肥机
    // ============================================================
    {
        id: "FT-003",
        category: "farm-machinery",
        subCategory: "fertilizing",
        image: "/image/spreader-mounted.png",
        name: {
            en: "Mounted Fertilizer Spreader - Electric & Hydraulic Drive Options",
            es: "Esparcidor de Fertilizante Montado - Opciones de Accionamiento Eléctrico e Hidráulico",
            fr: "Épandeur d'Engrais Porté - Options d'Entraînement Électrique et Hydraulique",
            ar: "ناشر أسمدة مثبت - خيارات محرك كهربائي وهيدروليكي",
            ru: "Навесной разбрасыватель удобрений - Электрический и гидравлический привод",
            pt: "Espalhador de Fertilizante Montado - Opções de Acionamento Elétrico e Hidráulico"
        },
        desc: {
            en: "The Mounted Fertilizer Spreader is a versatile and efficient machine for fertilizer application. Available in electric motor and hydraulic motor drive options. Features stainless steel construction for corrosion resistance, 500kg/200kg tank capacity options, and 180° rotating discharge pipe. The spiral auger design prevents fertilizer adhesion to pipe walls. Quick connection to 12V battery or tractor hydraulic system. Ideal for farms seeking labor-saving fertilizer application solutions.",
            es: "El esparcidor de fertilizante montado es una máquina versátil y eficiente. Disponible con motor eléctrico o hidráulico. Construcción en acero inoxidable, capacidad de 500/200kg y tubo giratorio 180°. Ideal para ahorrar mano de obra.",
            fr: "L'épandeur d'engrais porté est une machine polyvalente. Disponible avec moteur électrique ou hydraulique. Construction en acier inoxydable, capacité 500/200kg et tube rotatif 180°.",
            ar: "ناشر الأسمدة المثبت هو آلة متعددة الاستخدامات. متوفر بمحرك كهربائي أو هيدروليكي. هيكل من الفولاذ المقاوم للصدأ، سعة 500/200 كجم وأنبوب دوار 180°.",
            ru: "Навесной разбрасыватель удобрений - универсальная машина. Доступен с электродвигателем или гидромотором. Корпус из нержавеющей стали, емкость 500/200 кг.",
            pt: "O espalhador de fertilizante montado é uma máquina versátil. Disponível com motor elétrico ou hidráulico. Construção em aço inoxidável, capacidade 500/200kg."
        },
        features: {
            en: [
                "Electric motor or hydraulic motor drive options",
                "Stainless steel construction for corrosion resistance",
                "500kg or 200kg tank capacity options",
                "180° rotating discharge pipe for flexible positioning",
                "Spiral auger design prevents fertilizer adhesion",
                "Quick connection to 12V battery or tractor hydraulics",
                "Fast application speed up to 300kg/min",
                "Adjustable discharge height (1.8-2.2m)",
                "Durable and reliable operation"
            ],
            es: [
                "Opciones de motor eléctrico o hidráulico",
                "Construcción en acero inoxidable",
                "Capacidad de tanque de 500kg o 200kg",
                "Tubo de descarga giratorio 180°",
                "Diseño de sinfín espiral",
                "Conexión rápida a batería 12V",
                "Velocidad de hasta 300kg/min",
                "Altura ajustable 1.8-2.2m",
                "Operación duradera y confiable"
            ],
            fr: [
                "Options moteur électrique ou hydraulique",
                "Construction en acier inoxydable",
                "Capacité de réservoir 500kg ou 200kg",
                "Tube de décharge rotatif 180°",
                "Conception à vis sans fin",
                "Connexion rapide à la batterie 12V",
                "Vitesse jusqu'à 300kg/min",
                "Hauteur réglable 1.8-2.2m",
                "Fonctionnement durable"
            ],
            ar: [
                "خيارات محرك كهربائي أو هيدروليكي",
                "هيكل من الفولاذ المقاوم للصدأ",
                "سعة خزان 500 كجم أو 200 كجم",
                "أنبوب تفريغ دوار 180°",
                "تصميم لولبي حلزوني",
                "اتصال سريع ببطارية 12 فولت",
                "سرعة تصل إلى 300 كجم/دقيقة",
                "ارتفاع قابل للتعديل 1.8-2.2 م",
                "تشغيل متين وموثوق"
            ],
            ru: [
                "Опции электродвигателя или гидромотора",
                "Корпус из нержавеющей стали",
                "Емкость бака 500кг или 200кг",
                "Поворотная труба 180°",
                "Шнек для предотвращения налипания",
                "Подключение к 12В аккумулятору",
                "Скорость до 300 кг/мин",
                "Регулируемая высота 1.8-2.2м",
                "Надежная работа"
            ],
            pt: [
                "Opções de motor elétrico ou hidráulico",
                "Construção em aço inoxidável",
                "Capacidade do tanque 500kg ou 200kg",
                "Tubo de descarga rotativo 180°",
                "Design de rosca helicoidal",
                "Conexão rápida à bateria 12V",
                "Velocidade até 300kg/min",
                "Altura ajustável 1.8-2.2m",
                "Operação durável"
            ]
        },
        specs: {
            en: {
                "Drive Options": "Electric Motor / Hydraulic Motor",
                "Tank Capacity": "500kg / 200kg",
                "Application Speed": "300kg/min",
                "Discharge Height": "1.8-2.2m (adjustable)",
                "Machine Size (L×W×H)": "1350×600×750mm / 1050×500×600mm",
                "Tube Diameter": "168mm / 140mm",
                "Weight": "190kg / 150kg",
                "Power Source": "12V Battery / Tractor Hydraulics"
            },
            es: {
                "Opciones de accionamiento": "Motor eléctrico / Motor hidráulico",
                "Capacidad del tanque": "500kg / 200kg",
                "Velocidad": "300kg/min",
                "Altura de descarga": "1.8-2.2m (ajustable)",
                "Tamaño (L×A×H)": "1350×600×750mm / 1050×500×600mm",
                "Diámetro del tubo": "168mm / 140mm",
                "Peso": "190kg / 150kg",
                "Fuente de alimentación": "Batería 12V / Hidráulica del tractor"
            },
            fr: {
                "Options d'entraînement": "Moteur électrique / Moteur hydraulique",
                "Capacité du réservoir": "500kg / 200kg",
                "Vitesse": "300kg/min",
                "Hauteur de décharge": "1.8-2.2m (réglable)",
                "Taille": "1350×600×750mm / 1050×500×600mm",
                "Diamètre du tube": "168mm / 140mm",
                "Poids": "190kg / 150kg",
                "Alimentation": "Batterie 12V / Hydraulique tracteur"
            },
            ar: {
                "خيارات التشغيل": "محرك كهربائي / محرك هيدروليكي",
                "سعة الخزان": "500 كجم / 200 كجم",
                "السرعة": "300 كجم/دقيقة",
                "ارتفاع التفريغ": "1.8-2.2 م (قابل للتعديل)",
                "الحجم (طول×عرض×ارتفاع)": "1350×600×750 ملم / 1050×500×600 ملم",
                "قطر الأنبوب": "168 ملم / 140 ملم",
                "الوزن": "190 كجم / 150 كجم",
                "مصدر الطاقة": "بطارية 12 فولت / هيدروليك الجرار"
            },
            ru: {
                "Привод": "Электродвигатель / Гидромотор",
                "Емкость": "500кг / 200кг",
                "Скорость": "300 кг/мин",
                "Высота": "1.8-2.2м",
                "Размеры": "1350×600×750мм / 1050×500×600мм",
                "Диаметр": "168мм / 140мм",
                "Вес": "190кг / 150кг",
                "Питание": "12В / Гидравлика"
            },
            pt: {
                "Opções de acionamento": "Motor elétrico / Motor hidráulico",
                "Capacidade do tanque": "500kg / 200kg",
                "Velocidade": "300kg/min",
                "Altura de descarga": "1.8-2.2m (ajustável)",
                "Tamanho": "1350×600×750mm / 1050×500×600mm",
                "Diâmetro do tubo": "168mm / 140mm",
                "Peso": "190kg / 150kg",
                "Fonte de energia": "Bateria 12V / Hidráulica do trator"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Fertilizer application, grain handling, small to medium farms, greenhouse operations"
        }
    },

    // ============================================================
    //  🔩 农机具 → 其他农机具 → 自走式三轮高炮运粮加肥车
    // ============================================================
    {
        id: "OT-003",
        category: "farm-machinery",
        subCategory: "other-farm",
        image: "/image/self-propelled.jpg",
        name: {
            en: "Self-Propelled 3-Wheel Grain & Fertilizer Transporter - 3m³ Capacity",
            es: "Transportador Autopropulsado de Grano y Fertilizante de 3 Ruedas - Capacidad 3m³",
            fr: "Transporteur Automoteur de Grain et Engrais à 3 Roues - Capacité 3m³",
            ar: "ناقل حبوب وأسمدة ذاتي الحركة 3 عجلات - سعة 3 م³",
            ru: "Самоходный 3-колесный транспортер зерна и удобрений - 3м³",
            pt: "Transportador Autopropulsado de Grão e Fertilizante de 3 Rodas - Capacidade 3m³"
        },
        desc: {
            en: "The Self-Propelled 3-Wheel Grain & Fertilizer Transporter is a versatile machine for grain and fertilizer handling in large-scale farming. Features a Wuzheng chassis with Changchai engine, thickened steel body, and hydraulic control system. The 3m³ hopper with auger delivery system enables fast loading and unloading with 360° rotating discharge pipe. LED lights for night operation. Ideal for rice, wheat, rapeseed, and other granular crop transport and fertilizer application.",
            es: "El transportador autopropulsado de 3 ruedas es una máquina versátil para el manejo de granos y fertilizantes. Chasis Wuzheng con motor Changchai, cuerpo de acero reforzado y sistema hidráulico. Ideal para arroz, trigo y otros cultivos.",
            fr: "Le transporteur automoteur à 3 roues est une machine polyvalente pour la manutention des grains et engrais. Châssis Wuzheng avec moteur Changchai. Idéal pour le riz, le blé et autres cultures.",
            ar: "ناقل الحبوب والأسمدة ذاتي الحركة هو آلة متعددة الاستخدامات. هيكل Wuzheng مع محرك Changchai. مثالي للأرز والقمح والمحاصيل الأخرى.",
            ru: "Самоходный 3-колесный транспортер - универсальная машина для зерна и удобрений. Шасси Wuzheng с двигателем Changchai.",
            pt: "O transportador autopropulsado de 3 rodas é uma máquina versátil. Chassi Wuzheng com motor Changchai."
        },
        features: {
            en: [
                "Wuzheng chassis with Changchai engine for reliability",
                "Thickened steel body for durability",
                "3m³ hopper capacity for efficient transport",
                "Hydraulic control system for easy operation",
                "360° rotating discharge pipe with height adjustment",
                "Internal auger for fast loading and unloading",
                "LED lights for night operation",
                "Heavy-duty tires for stability",
                "Spreader disc option available (customizable)",
                "4-ton load capacity for large-scale operations"
            ],
            es: [
                "Chasis Wuzheng con motor Changchai",
                "Cuerpo de acero reforzado",
                "Capacidad de tolva de 3m³",
                "Sistema de control hidráulico",
                "Tubo de descarga giratorio 360°",
                "Sinfín interno para carga rápida",
                "Luces LED para operación nocturna",
                "Neumáticos resistentes",
                "Disco esparcidor opcional (personalizable)",
                "Capacidad de carga de 4 toneladas"
            ],
            fr: [
                "Châssis Wuzheng avec moteur Changchai",
                "Corps en acier renforcé",
                "Capacité de trémie 3m³",
                "Système de contrôle hydraulique",
                "Tube de décharge rotatif 360°",
                "Vis sans fin pour chargement rapide",
                "Lumières LED pour fonctionnement nocturne",
                "Pneus résistants",
                "Disque d'épandage optionnel",
                "Capacité de charge 4 tonnes"
            ],
            ar: [
                "هيكل Wuzheng مع محرك Changchai",
                "هيكل صلب سميك",
                "سعة قادوس 3 م³",
                "نظام تحكم هيدروليكي",
                "أنبوب تفريغ دوار 360°",
                "مثقب داخلي للتحميل السريع",
                "أضواء LED للعمل الليلي",
                "إطارات مقاومة",
                "قرص نثر اختياري",
                "سعة تحميل 4 طن"
            ],
            ru: [
                "Шасси Wuzheng с двигателем Changchai",
                "Утолщенный стальной корпус",
                "Бункер 3м³",
                "Гидравлическое управление",
                "Поворотная труба 360°",
                "Шнек для быстрой загрузки",
                "Светодиодные фары",
                "Прочные шины",
                "Опция разбрасывающего диска",
                "Грузоподъемность 4 т"
            ],
            pt: [
                "Chassi Wuzheng com motor Changchai",
                "Corpo em aço reforçado",
                "Capacidade de tremonha 3m³",
                "Sistema de controle hidráulico",
                "Tubo de descarga rotativo 360°",
                "Rosca para carregamento rápido",
                "Luzes LED para operação noturna",
                "Pneus resistentes",
                "Disco espalhador opcional",
                "Capacidade de carga 4 toneladas"
            ]
        },
        specs: {
            en: {
                "Hopper Volume": "3m³",
                "Load Capacity": "4 tons",
                "Engine Power": "≥32kW (Changchai)",
                "Machine Size (L×W×H)": "5300×1600×2300mm",
                "Discharge Height": "3.8m",
                "Weight": "1880kg",
                "Wheelbase": "1300mm",
                "Tire Type": "Front 6.00-14 / Rear 7.5-16 (customizable)",
                "Chassis": "Wuzheng"
            },
            es: {
                "Volumen de tolva": "3m³",
                "Capacidad de carga": "4 toneladas",
                "Potencia del motor": "≥32kW (Changchai)",
                "Tamaño": "5300×1600×2300mm",
                "Altura de descarga": "3.8m",
                "Peso": "1880kg",
                "Distancia entre ejes": "1300mm",
                "Neumáticos": "Del. 6.00-14 / Tras. 7.5-16",
                "Chasis": "Wuzheng"
            },
            fr: {
                "Volume trémie": "3m³",
                "Capacité de charge": "4 tonnes",
                "Puissance moteur": "≥32kW (Changchai)",
                "Taille": "5300×1600×2300mm",
                "Hauteur de décharge": "3.8m",
                "Poids": "1880kg",
                "Empattement": "1300mm",
                "Pneus": "Av. 6.00-14 / Arr. 7.5-16",
                "Châssis": "Wuzheng"
            },
            ar: {
                "سعة القادوس": "3 م³",
                "سعة التحميل": "4 طن",
                "قوة المحرك": "≥32 كيلوواط (Changchai)",
                "الحجم (طول×عرض×ارتفاع)": "5300×1600×2300 ملم",
                "ارتفاع التفريغ": "3.8 م",
                "الوزن": "1880 كجم",
                "قاعدة العجلات": "1300 ملم",
                "الإطارات": "أمامي 6.00-14 / خلفي 7.5-16",
                "الهيكل": "Wuzheng"
            },
            ru: {
                "Объем бункера": "3м³",
                "Грузоподъемность": "4 т",
                "Двигатель": "≥32 кВт (Changchai)",
                "Размеры": "5300×1600×2300мм",
                "Высота": "3.8м",
                "Вес": "1880кг",
                "Колесная база": "1300мм",
                "Шины": "Перед 6.00-14 / Зад 7.5-16",
                "Шасси": "Wuzheng"
            },
            pt: {
                "Volume tremonha": "3m³",
                "Capacidade de carga": "4 toneladas",
                "Potência do motor": "≥32kW (Changchai)",
                "Tamanho": "5300×1600×2300mm",
                "Altura de descarga": "3.8m",
                "Peso": "1880kg",
                "Distância entre eixos": "1300mm",
                "Pneus": "Dianteiro 6.00-14 / Traseiro 7.5-16",
                "Chassi": "Wuzheng"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Large-scale farming, grain transport, fertilizer application, rice/wheat/corn harvesting support"
        }
    },

    // ============================================================
    //  🔩 农机具 → 其他农机具 → 牵引式高炮运粮加肥撒肥机
    // ============================================================
    {
        id: "OT-004",
        category: "farm-machinery",
        subCategory: "other-farm",
        image: "/image/grain-trailer.jpg",
        name: {
            en: "Trailed Grain & Fertilizer Transporter - 3-9m³ Capacity",
            es: "Transportador de Grano y Fertilizante Remolcado - Capacidad 3-9m³",
            fr: "Transporteur de Grain et Engrais Remorqué - Capacité 3-9m³",
            ar: "ناقل حبوب وأسمدة مقطور - سعة 3-9 م³",
            ru: "Прицепной транспортер зерна и удобрений - 3-9м³",
            pt: "Transportador de Grão e Fertilizante Reboque - Capacidade 3-9m³"
        },
        desc: {
            en: "The Trailed Grain & Fertilizer Transporter is a versatile machine for grain and fertilizer handling in large-scale farming. Powered by tractor PTO, it features a large-capacity hopper (3-9m³) with auger delivery system and 360° rotating discharge pipe. Available in 3m³, 6m³, and 9m³ models with load capacities from 4 to 11 tons. Ideal for rice, wheat, corn, rapeseed, and other granular crop transport and fertilizer application in large fields.",
            es: "El transportador remolcado de grano y fertilizante es una máquina versátil para el manejo en agricultura a gran escala. Disponible en modelos de 3, 6 y 9m³ con capacidades de carga de 4 a 11 toneladas.",
            fr: "Le transporteur remorqué de grain et engrais est une machine polyvalente. Disponible en 3, 6 et 9m³ avec capacités de charge de 4 à 11 tonnes.",
            ar: "ناقل الحبوب والأسمدة المقطور هو آلة متعددة الاستخدامات. متوفر بسعات 3 و 6 و 9 م³ بسعات تحميل 4 إلى 11 طن.",
            ru: "Прицепной транспортер зерна и удобрений - универсальная машина. Доступен в 3, 6 и 9м³ с грузоподъемностью от 4 до 11 тонн.",
            pt: "O transportador de grão e fertilizante reboque é uma máquina versátil. Disponível em 3, 6 e 9m³ com capacidades de carga de 4 a 11 toneladas."
        },
        features: {
            en: [
                "3m³, 6m³, or 9m³ hopper capacity for flexible operation",
                "Load capacity from 4 to 11 tons for efficient transport",
                "PTO-driven auger delivery system",
                "360° rotating discharge pipe with height adjustment",
                "Hydraulic control for easy operation",
                "Thickened steel body for durability",
                "Heavy-duty tires for stability",
                "Spreader disc option available (customizable)",
                "Applicable to rice, wheat, corn, rapeseed, and granular fertilizers"
            ],
            es: [
                "Capacidad de tolva de 3, 6 o 9m³",
                "Capacidad de carga de 4 a 11 toneladas",
                "Sistema de descarga por sinfín accionado por TDF",
                "Tubo de descarga giratorio 360°",
                "Control hidráulico",
                "Cuerpo de acero reforzado",
                "Neumáticos resistentes",
                "Disco esparcidor opcional",
                "Adecuado para arroz, trigo, maíz y fertilizantes"
            ],
            fr: [
                "Capacité de trémie 3, 6 ou 9m³",
                "Capacité de charge de 4 à 11 tonnes",
                "Système de décharge par vis sans fin entraînée par PTO",
                "Tube de décharge rotatif 360°",
                "Contrôle hydraulique",
                "Corps en acier renforcé",
                "Pneus résistants",
                "Disque d'épandage optionnel",
                "Convient au riz, blé, maïs et engrais"
            ],
            ar: [
                "سعة قادوس 3 و 6 و 9 م³",
                "سعة تحميل 4 إلى 11 طن",
                "نظام تفريغ لولبي يعمل بـ PTO",
                "أنبوب تفريغ دوار 360°",
                "تحكم هيدروليكي",
                "هيكل صلب سميك",
                "إطارات مقاومة",
                "قرص نثر اختياري",
                "مناسب للأرز والقمح والذرة والأسمدة"
            ],
            ru: [
                "Бункер 3, 6 или 9м³",
                "Грузоподъемность от 4 до 11 тонн",
                "Шнек с приводом от ВОМ",
                "Поворотная труба 360°",
                "Гидравлическое управление",
                "Утолщенный стальной корпус",
                "Прочные шины",
                "Опция разбрасывающего диска",
                "Подходит для зерна и удобрений"
            ],
            pt: [
                "Capacidade de tremonha 3, 6 ou 9m³",
                "Capacidade de carga de 4 a 11 toneladas",
                "Sistema de descarga por rosca acionado por TDP",
                "Tubo de descarga rotativo 360°",
                "Controle hidráulico",
                "Corpo em aço reforçado",
                "Pneus resistentes",
                "Disco espalhador opcional",
                "Adequado para arroz, trigo, milho e fertilizantes"
            ]
        },
        specs: {
            en: {
                "Models": "3m³ / 6m³ / 9m³",
                "Hopper Volume": "3m³ / 6m³ / 9m³",
                "Load Capacity": "4t / 7t / 11t",
                "Power Requirement": "≥40kW / ≥60kW / ≥90kW",
                "Machine Size (L×W×H)": "4050×1600×2000mm / 4580×2060×2500mm / 5170×2400×2900mm",
                "Discharge Height": "3.5m / 4.3m / 4.9m",
                "Weight": "1100kg / 1300kg / 1900kg",
                "Wheelbase": "1300mm / 1700mm / 2030mm",
                "Tire Type": "11.5/80-15.3 / 14-17.5 / 40/60-22.5"
            },
            es: {
                "Modelos": "3m³ / 6m³ / 9m³",
                "Volumen de tolva": "3m³ / 6m³ / 9m³",
                "Capacidad de carga": "4t / 7t / 11t",
                "Potencia requerida": "≥40kW / ≥60kW / ≥90kW",
                "Tamaño": "4050×1600×2000mm / 4580×2060×2500mm / 5170×2400×2900mm",
                "Altura de descarga": "3.5m / 4.3m / 4.9m",
                "Peso": "1100kg / 1300kg / 1900kg",
                "Distancia entre ejes": "1300mm / 1700mm / 2030mm",
                "Neumáticos": "11.5/80-15.3 / 14-17.5 / 40/60-22.5"
            },
            fr: {
                "Modèles": "3m³ / 6m³ / 9m³",
                "Volume trémie": "3m³ / 6m³ / 9m³",
                "Capacité de charge": "4t / 7t / 11t",
                "Puissance requise": "≥40kW / ≥60kW / ≥90kW",
                "Taille": "4050×1600×2000mm / 4580×2060×2500mm / 5170×2400×2900mm",
                "Hauteur de décharge": "3.5m / 4.3m / 4.9m",
                "Poids": "1100kg / 1300kg / 1900kg",
                "Empattement": "1300mm / 1700mm / 2030mm",
                "Pneus": "11.5/80-15.3 / 14-17.5 / 40/60-22.5"
            },
            ar: {
                "الموديلات": "3 م³ / 6 م³ / 9 م³",
                "سعة القادوس": "3 م³ / 6 م³ / 9 م³",
                "سعة التحميل": "4 طن / 7 طن / 11 طن",
                "القوة المطلوبة": "≥40 كيلوواط / ≥60 كيلوواط / ≥90 كيلوواط",
                "الحجم (طول×عرض×ارتفاع)": "4050×1600×2000 ملم / 4580×2060×2500 ملم / 5170×2400×2900 ملم",
                "ارتفاع التفريغ": "3.5 م / 4.3 م / 4.9 م",
                "الوزن": "1100 كجم / 1300 كجم / 1900 كجم",
                "قاعدة العجلات": "1300 ملم / 1700 ملم / 2030 ملم",
                "الإطارات": "11.5/80-15.3 / 14-17.5 / 40/60-22.5"
            },
            ru: {
                "Модели": "3м³ / 6м³ / 9м³",
                "Объем бункера": "3м³ / 6м³ / 9м³",
                "Грузоподъемность": "4т / 7т / 11т",
                "Мощность": "≥40кВт / ≥60кВт / ≥90кВт",
                "Размеры": "4050×1600×2000мм / 4580×2060×2500мм / 5170×2400×2900мм",
                "Высота": "3.5м / 4.3м / 4.9м",
                "Вес": "1100кг / 1300кг / 1900кг",
                "Колесная база": "1300мм / 1700мм / 2030мм",
                "Шины": "11.5/80-15.3 / 14-17.5 / 40/60-22.5"
            },
            pt: {
                "Modelos": "3m³ / 6m³ / 9m³",
                "Volume tremonha": "3m³ / 6m³ / 9m³",
                "Capacidade de carga": "4t / 7t / 11t",
                "Potência necessária": "≥40kW / ≥60kW / ≥90kW",
                "Tamanho": "4050×1600×2000mm / 4580×2060×2500mm / 5170×2400×2900mm",
                "Altura de descarga": "3.5m / 4.3m / 4.9m",
                "Peso": "1100kg / 1300kg / 1900kg",
                "Distância entre eixos": "1300mm / 1700mm / 2030mm",
                "Pneus": "11.5/80-15.3 / 14-17.5 / 40/60-22.5"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Large-scale grain transport, fertilizer application, rice/wheat/corn farming, bulk material handling"
        }
    },

    // ============================================================
    //  🔩 农机具 → 其他农机具 → 12方牵引式高炮运粮加肥机
    // ============================================================
    {
        id: "OT-005",
        category: "farm-machinery",
        subCategory: "other-farm",
        image: "/image/12.jpg",
        name: {
            en: "12m³ Trailed Grain & Fertilizer Transporter - Large Capacity Bulk Handler",
            es: "Transportador de Grano y Fertilizante Remolcado 12m³ - Manejo a Granel de Gran Capacidad",
            fr: "Transporteur de Grain et Engrais Remorqué 12m³ - Manutention en Vrac Grande Capacité",
            ar: "ناقل حبوب وأسمدة مقطور 12 م³ - مناولة سائبة كبيرة السعة",
            ru: "12м³ Прицепной транспортер зерна и удобрений - Большой объем",
            pt: "Transportador de Grão e Fertilizante Reboque 12m³ - Grande Capacidade"
        },
        desc: {
            en: "The 12m³ Trailed Grain & Fertilizer Transporter is a large-capacity machine for bulk grain and fertilizer handling in large-scale agricultural operations. Powered by tractor PTO (≥100kW), it features a 12m³ hopper with 14-ton load capacity, auger delivery system, and 360° rotating discharge pipe with 5.5m height. Ideal for rice, wheat, corn, and other granular crops, as well as fertilizer application in extensive farming operations.",
            es: "El transportador remolcado de 12m³ es una máquina de gran capacidad para el manejo a granel en operaciones agrícolas extensivas. Capacidad de tolva de 12m³ y carga de 14 toneladas. Ideal para arroz, trigo, maíz y fertilizantes.",
            fr: "Le transporteur remorqué 12m³ est une machine de grande capacité pour la manutention en vrac. Capacité de trémie 12m³ et charge de 14 tonnes. Idéal pour le riz, le blé, le maïs et les engrais.",
            ar: "ناقل الحبوب والأسمدة المقطور 12 م³ هو آلة كبيرة السعة. سعة قادوس 12 م³ وحمولة 14 طن. مثالي للأرز والقمح والذرة والأسمدة.",
            ru: "12м³ прицепной транспортер - машина большой емкости. Бункер 12м³ и грузоподъемность 14 тонн. Подходит для зерна и удобрений.",
            pt: "O transportador reboque 12m³ é uma máquina de grande capacidade. Tremonha de 12m³ e carga de 14 toneladas. Ideal para grãos e fertilizantes."
        },
        features: {
            en: [
                "12m³ hopper capacity for bulk material handling",
                "14-ton load capacity for efficient transport",
                "PTO-driven auger delivery system (≥100kW tractor)",
                "360° rotating discharge pipe with height adjustment",
                "Hydraulic control for easy operation",
                "Thickened steel body for durability",
                "Heavy-duty tires for stability",
                "Rear large discharge port for fast unloading",
                "Spreader disc option available (customizable)",
                "Applicable to rice, wheat, corn, rapeseed, and granular fertilizers"
            ],
            es: [
                "Capacidad de tolva de 12m³",
                "Capacidad de carga de 14 toneladas",
                "Sistema de descarga por sinfín accionado por TDF",
                "Tubo de descarga giratorio 360°",
                "Control hidráulico",
                "Cuerpo de acero reforzado",
                "Neumáticos resistentes",
                "Puerto de descarga trasero grande",
                "Disco esparcidor opcional",
                "Adecuado para arroz, trigo, maíz y fertilizantes"
            ],
            fr: [
                "Capacité de trémie 12m³",
                "Capacité de charge 14 tonnes",
                "Système de décharge par vis sans fin entraînée par PTO",
                "Tube de décharge rotatif 360°",
                "Contrôle hydraulique",
                "Corps en acier renforcé",
                "Pneus résistants",
                "Grande porte de décharge arrière",
                "Disque d'épandage optionnel",
                "Convient au riz, blé, maïs et engrais"
            ],
            ar: [
                "سعة قادوس 12 م³",
                "سعة تحميل 14 طن",
                "نظام تفريغ لولبي يعمل بـ PTO",
                "أنبوب تفريغ دوار 360°",
                "تحكم هيدروليكي",
                "هيكل صلب سميك",
                "إطارات مقاومة",
                "منفذ تفريغ خلفي كبير",
                "قرص نثر اختياري",
                "مناسب للأرز والقمح والذرة والأسمدة"
            ],
            ru: [
                "Бункер 12м³",
                "Грузоподъемность 14 тонн",
                "Шнек с приводом от ВОМ",
                "Поворотная труба 360°",
                "Гидравлическое управление",
                "Утолщенный стальной корпус",
                "Прочные шины",
                "Большой задний патрубок",
                "Опция разбрасывающего диска",
                "Подходит для зерна и удобрений"
            ],
            pt: [
                "Capacidade de tremonha 12m³",
                "Capacidade de carga 14 toneladas",
                "Sistema de descarga por rosca acionado por TDP",
                "Tubo de descarga rotativo 360°",
                "Controle hidráulico",
                "Corpo em aço reforçado",
                "Pneus resistentes",
                "Grande porta de descarga traseira",
                "Disco espalhador opcional",
                "Adequado para arroz, trigo, milho e fertilizantes"
            ]
        },
        specs: {
            en: {
                "Hopper Volume": "12m³",
                "Load Capacity": "14 tons",
                "Power Requirement": "≥100kW",
                "Machine Size (L×W×H)": "6140×2560×2860mm",
                "Discharge Height": "5.5m",
                "Weight": "2500kg",
                "Wheelbase": "2120mm",
                "Tire Type": "600/50-22.5"
            },
            es: {
                "Volumen de tolva": "12m³",
                "Capacidad de carga": "14 toneladas",
                "Potencia requerida": "≥100kW",
                "Tamaño": "6140×2560×2860mm",
                "Altura de descarga": "5.5m",
                "Peso": "2500kg",
                "Distancia entre ejes": "2120mm",
                "Neumáticos": "600/50-22.5"
            },
            fr: {
                "Volume trémie": "12m³",
                "Capacité de charge": "14 tonnes",
                "Puissance requise": "≥100kW",
                "Taille": "6140×2560×2860mm",
                "Hauteur de décharge": "5.5m",
                "Poids": "2500kg",
                "Empattement": "2120mm",
                "Pneus": "600/50-22.5"
            },
            ar: {
                "سعة القادوس": "12 م³",
                "سعة التحميل": "14 طن",
                "القوة المطلوبة": "≥100 كيلوواط",
                "الحجم": "6140×2560×2860 ملم",
                "ارتفاع التفريغ": "5.5 م",
                "الوزن": "2500 كجم",
                "قاعدة العجلات": "2120 ملم",
                "الإطارات": "600/50-22.5"
            },
            ru: {
                "Объем бункера": "12м³",
                "Грузоподъемность": "14 т",
                "Мощность": "≥100 кВт",
                "Размеры": "6140×2560×2860мм",
                "Высота": "5.5м",
                "Вес": "2500кг",
                "Колесная база": "2120мм",
                "Шины": "600/50-22.5"
            },
            pt: {
                "Volume tremonha": "12m³",
                "Capacidade de carga": "14 toneladas",
                "Potência necessária": "≥100kW",
                "Tamanho": "6140×2560×2860mm",
                "Altura de descarga": "5.5m",
                "Peso": "2500kg",
                "Distância entre eixos": "2120mm",
                "Pneus": "600/50-22.5"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-35 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Large-scale grain transport, fertilizer application, bulk material handling, extensive farming operations"
        }
    },

    // ============================================================
    //  🔩 农机具 → 其他农机具 → 20方牵引式高炮运粮加肥机
    // ============================================================
    {
        id: "OT-006",
        category: "farm-machinery",
        subCategory: "other-farm",
        image: "/image/20.jpg",
        name: {
            en: "20m³ Trailed Grain & Fertilizer Transporter - Ultra-Large Capacity Bulk Handler",
            es: "Transportador de Grano y Fertilizante Remolcado 20m³ - Manejo a Granel de Ultra Gran Capacidad",
            fr: "Transporteur de Grain et Engrais Remorqué 20m³ - Manutention en Vrac Ultra Grande Capacité",
            ar: "ناقل حبوب وأسمدة مقطور 20 م³ - مناولة سائبة فائقة السعة",
            ru: "20м³ Прицепной транспортер зерна и удобрений - Сверхбольшой объем",
            pt: "Transportador de Grão e Fertilizante Reboque 20m³ - Ultra Grande Capacidade"
        },
        desc: {
            en: "The 20m³ Trailed Grain & Fertilizer Transporter is an ultra-large-capacity machine for bulk grain and fertilizer handling in large-scale agricultural operations. Powered by tractor PTO (≥220kW), it features a 20m³ hopper with 24-ton load capacity, auger delivery system, and 360° rotating discharge pipe with 6.3m height. Features Italian Adir axle and reinforced crossbeam for exceptional durability. Ideal for extensive farming, grain storage facilities, and large-scale fertilizer application.",
            es: "El transportador remolcado de 20m³ es una máquina de ultra gran capacidad para el manejo a granel en operaciones agrícolas extensivas. Capacidad de tolva de 20m³ y carga de 24 toneladas. Ideal para agricultura extensiva y grandes almacenes de grano.",
            fr: "Le transporteur remorqué 20m³ est une machine de ultra grande capacité pour la manutention en vrac. Capacité de trémie 20m³ et charge de 24 tonnes. Idéal pour l'agriculture extensive.",
            ar: "ناقل الحبوب والأسمدة المقطور 20 م³ هو آلة فائقة السعة. سعة قادوس 20 م³ وحمولة 24 طن. مثالي للزراعة الواسعة.",
            ru: "20м³ прицепной транспортер - машина сверхбольшой емкости. Бункер 20м³ и грузоподъемность 24 тонны.",
            pt: "O transportador reboque 20m³ é uma máquina de ultra grande capacidade. Tremonha de 20m³ e carga de 24 toneladas."
        },
        features: {
            en: [
                "20m³ hopper capacity for ultra-large bulk material handling",
                "24-ton load capacity for maximum efficiency",
                "PTO-driven auger delivery system (≥220kW tractor)",
                "360° rotating discharge pipe with height adjustment",
                "Hydraulic control for easy operation",
                "Italian Adir axle for exceptional durability",
                "Reinforced crossbeam for added strength",
                "Thickened steel body for long service life",
                "Heavy-duty tires for stability",
                "Spreader disc option available (customizable)"
            ],
            es: [
                "Capacidad de tolva de 20m³",
                "Capacidad de carga de 24 toneladas",
                "Sistema de descarga por sinfín accionado por TDF",
                "Tubo de descarga giratorio 360°",
                "Control hidráulico",
                "Eje italiano Adir",
                "Viga transversal reforzada",
                "Cuerpo de acero reforzado",
                "Neumáticos resistentes",
                "Disco esparcidor opcional"
            ],
            fr: [
                "Capacité de trémie 20m³",
                "Capacité de charge 24 tonnes",
                "Système de décharge par vis sans fin entraînée par PTO",
                "Tube de décharge rotatif 360°",
                "Contrôle hydraulique",
                "Essieu italien Adir",
                "Poutre transversale renforcée",
                "Corps en acier renforcé",
                "Pneus résistants",
                "Disque d'épandage optionnel"
            ],
            ar: [
                "سعة قادوس 20 م³",
                "سعة تحميل 24 طن",
                "نظام تفريغ لولبي يعمل بـ PTO",
                "أنبوب تفريغ دوار 360°",
                "تحكم هيدروليكي",
                "محور Adir إيطالي",
                "عارضة عرضية معززة",
                "هيكل صلب سميك",
                "إطارات مقاومة",
                "قرص نثر اختياري"
            ],
            ru: [
                "Бункер 20м³",
                "Грузоподъемность 24 тонны",
                "Шнек с приводом от ВОМ",
                "Поворотная труба 360°",
                "Гидравлическое управление",
                "Ось Adir (Италия)",
                "Усиленная поперечная балка",
                "Утолщенный стальной корпус",
                "Прочные шины",
                "Опция разбрасывающего диска"
            ],
            pt: [
                "Capacidade de tremonha 20m³",
                "Capacidade de carga 24 toneladas",
                "Sistema de descarga por rosca acionado por TDP",
                "Tubo de descarga rotativo 360°",
                "Controle hidráulico",
                "Eixo italiano Adir",
                "Viga transversal reforçada",
                "Corpo em aço reforçado",
                "Pneus resistentes",
                "Disco espalhador opcional"
            ]
        },
        specs: {
            en: {
                "Hopper Volume": "20m³",
                "Load Capacity": "24 tons",
                "Power Requirement": "≥220kW",
                "Machine Size (L×W×H)": "7400×2960×3400mm",
                "Discharge Height": "6.3m",
                "Weight": "5210kg",
                "Wheelbase": "2300mm",
                "Tire Type": "500/60-22.5 (dual axle)",
                "Axle": "Italian Adir axle"
            },
            es: {
                "Volumen de tolva": "20m³",
                "Capacidad de carga": "24 toneladas",
                "Potencia requerida": "≥220kW",
                "Tamaño": "7400×2960×3400mm",
                "Altura de descarga": "6.3m",
                "Peso": "5210kg",
                "Distancia entre ejes": "2300mm",
                "Neumáticos": "500/60-22.5 (eje dual)",
                "Eje": "Eje italiano Adir"
            },
            fr: {
                "Volume trémie": "20m³",
                "Capacité de charge": "24 tonnes",
                "Puissance requise": "≥220kW",
                "Taille": "7400×2960×3400mm",
                "Hauteur de décharge": "6.3m",
                "Poids": "5210kg",
                "Empattement": "2300mm",
                "Pneus": "500/60-22.5 (essieu double)",
                "Essieu": "Essieu italien Adir"
            },
            ar: {
                "سعة القادوس": "20 م³",
                "سعة التحميل": "24 طن",
                "القوة المطلوبة": "≥220 كيلوواط",
                "الحجم": "7400×2960×3400 ملم",
                "ارتفاع التفريغ": "6.3 م",
                "الوزن": "5210 كجم",
                "قاعدة العجلات": "2300 ملم",
                "الإطارات": "500/60-22.5 (محور مزدوج)",
                "المحور": "محور Adir إيطالي"
            },
            ru: {
                "Объем бункера": "20м³",
                "Грузоподъемность": "24 т",
                "Мощность": "≥220 кВт",
                "Размеры": "7400×2960×3400мм",
                "Высота": "6.3м",
                "Вес": "5210кг",
                "Колесная база": "2300мм",
                "Шины": "500/60-22.5 (двойная ось)",
                "Ось": "Ось Adir (Италия)"
            },
            pt: {
                "Volume tremonha": "20m³",
                "Capacidade de carga": "24 toneladas",
                "Potência necessária": "≥220kW",
                "Tamanho": "7400×2960×3400mm",
                "Altura de descarga": "6.3m",
                "Peso": "5210kg",
                "Distância entre eixos": "2300mm",
                "Pneus": "500/60-22.5 (eixo duplo)",
                "Eixo": "Eixo italiano Adir"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "25-40 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Extensive grain transport, large-scale fertilizer application, bulk material handling, mega-farm operations"
        }
    },
        // ============================================================
    //  🧪 农机具 → 施肥机械 → 双竖绞龙撒肥机 (6-16方)
    // ============================================================
    {
        id: "FT-004",
        category: "farm-machinery",
        subCategory: "fertilizing",
        image: "/image/manure-spreader-vertical.jpg",
        name: {
            en: "Twin Vertical Auger Manure Spreader - 6-16m³ Capacity",
            es: "Esparcidor de Estiércol de Doble Sinfín Vertical - Capacidad 6-16m³",
            fr: "Épandeur de Fumier à Double Vis Verticale - Capacité 6-16m³",
            ar: "ناشر سماد بمثقبين عموديين - سعة 6-16 م³",
            ru: "Разбрасыватель навоза с двумя вертикальными шнеками - 6-16м³",
            pt: "Espalhador de Esterco com Dupla Rosca Vertical - Capacidade 6-16m³"
        },
        desc: {
            en: "The Twin Vertical Auger Manure Spreader is a professional fertilizer application machine designed for spreading various types of manure, organic fertilizer, distiller's grains, frozen fertilizer, and wet manure (moisture ≤80%). Features strong crushing capability, uniform spreading (8-15m width), and large capacity up to 16m³. Available in 6m³ to 16m³ models with load capacities from 7 to 19 tons. Ideal for large-scale livestock farms and organic farming operations.",
            es: "El esparcidor de estiércol de doble sinfín vertical es una máquina profesional para esparcir diversos tipos de estiércol y fertilizante orgánico. Capacidad de 6-16m³ y ancho de esparcimiento de 8-15m. Ideal para granjas ganaderas y agricultura orgánica.",
            fr: "L'épandeur de fumier à double vis verticale est une machine professionnelle pour épandre divers types de fumier et engrais organique. Capacité 6-16m³ et largeur d'épandage 8-15m.",
            ar: "ناشر السماد ذو المثقبين العموديين هو آلة احترافية لنشر أنواع مختلفة من السماد والأسمدة العضوية. سعة 6-16 م³ وعرض نثر 8-15 م.",
            ru: "Разбрасыватель навоза с двумя вертикальными шнеками - профессиональная машина для внесения различных видов навоза и органических удобрений. Емкость 6-16м³.",
            pt: "O espalhador de esterco com dupla rosca vertical é uma máquina profissional para espalhar vários tipos de esterco e fertilizante orgânico. Capacidade 6-16m³."
        },
        features: {
            en: [
                "6m³ to 16m³ hopper capacity for flexible operation",
                "Load capacity from 7 to 19 tons for efficient transport",
                "Twin vertical auger design for excellent crushing and mixing",
                "Spreading width 8-15m for wide coverage",
                "Chain conveyor for fast delivery (5 minutes per load)",
                "Thickened steel body with hydraulic oil tank and cooling system",
                "Heavy-duty tires for stability and safety",
                "Import reducer and precision hydraulic speed control valve",
                "Adjustable discharge opening for different application rates",
                "Suitable for manure, organic fertilizer, distiller's grains, and wet manure"
            ],
            es: [
                "Capacidad de tolva de 6-16m³",
                "Capacidad de carga de 7-19 toneladas",
                "Doble sinfín vertical para excelente trituración",
                "Ancho de esparcimiento 8-15m",
                "Transportador de cadena para entrega rápida",
                "Cuerpo de acero reforzado con sistema hidráulico",
                "Neumáticos resistentes",
                "Válvula de control de velocidad hidráulica de precisión",
                "Apertura de descarga ajustable",
                "Adecuado para estiércol y fertilizante orgánico"
            ],
            fr: [
                "Capacité de trémie 6-16m³",
                "Capacité de charge 7-19 tonnes",
                "Double vis verticale pour excellent broyage",
                "Largeur d'épandage 8-15m",
                "Convoyeur à chaîne pour livraison rapide",
                "Corps en acier renforcé avec système hydraulique",
                "Pneus résistants",
                "Vanne de régulation hydraulique de précision",
                "Ouverture de décharge réglable",
                "Convient au fumier et engrais organique"
            ],
            ar: [
                "سعة قادوس 6-16 م³",
                "سعة تحميل 7-19 طن",
                "مثقبان عموديان للتكسير الممتاز",
                "عرض نثر 8-15 م",
                "ناقل سلسلة للتسليم السريع",
                "هيكل صلب سميك مع نظام هيدروليكي",
                "إطارات مقاومة",
                "صمام تحكم هيدروليكي دقيق",
                "فتحة تفريغ قابلة للتعديل",
                "مناسب للسماد والأسمدة العضوية"
            ],
            ru: [
                "Бункер 6-16м³",
                "Грузоподъемность 7-19 тонн",
                "Два вертикальных шнека для отличного измельчения",
                "Ширина разбрасывания 8-15м",
                "Цепной конвейер для быстрой подачи",
                "Утолщенный стальной корпус с гидросистемой",
                "Прочные шины",
                "Точный гидравлический клапан регулировки скорости",
                "Регулируемое выходное отверстие",
                "Подходит для навоза и органических удобрений"
            ],
            pt: [
                "Capacidade de tremonha 6-16m³",
                "Capacidade de carga 7-19 toneladas",
                "Dupla rosca vertical para excelente trituração",
                "Largura de espalhamento 8-15m",
                "Transportador de corrente para entrega rápida",
                "Corpo em aço reforçado com sistema hidráulico",
                "Pneus resistentes",
                "Válvula de controle hidráulico de precisão",
                "Abertura de descarga ajustável",
                "Adequado para esterco e fertilizante orgânico"
            ]
        },
        specs: {
            en: {
                "Models": "6m³ / 8m³ / 10m³ / 12m³ / 16m³",
                "Hopper Volume": "6m³ / 8m³ / 10m³ / 12m³ / 16m³",
                "Load Capacity": "7t / 10t / 12t / 14t / 19t",
                "Power Requirement": "≥80kW / ≥80kW / ≥100kW / ≥140kW / ≥180kW",
                "Machine Size (L×W×H)": "6450×2650×2130mm / 6050×2640×2180mm / 6370×2820×2310mm / 7200×2970×2500mm / 8520×2850×3060mm",
                "Spreading Width": "8-15m (all models)",
                "Weight": "2580kg / 2980kg / 3140kg / 4100kg / 5900kg",
                "Wheelbase": "2220mm / 2230mm / 2300mm / 2350mm / 2350mm",
                "Tire Type": "16/70-20 / 16/70-20 / 500/60-22.5 / 600/55-26.5 / 500/60-22.5 (dual)"
            },
            es: {
                "Modelos": "6m³ / 8m³ / 10m³ / 12m³ / 16m³",
                "Volumen de tolva": "6m³ / 8m³ / 10m³ / 12m³ / 16m³",
                "Capacidad de carga": "7t / 10t / 12t / 14t / 19t",
                "Potencia requerida": "≥80kW / ≥80kW / ≥100kW / ≥140kW / ≥180kW",
                "Tamaño": "6450×2650×2130mm / 6050×2640×2180mm / 6370×2820×2310mm / 7200×2970×2500mm / 8520×2850×3060mm",
                "Ancho de esparcimiento": "8-15m",
                "Peso": "2580kg / 2980kg / 3140kg / 4100kg / 5900kg",
                "Distancia entre ejes": "2220mm / 2230mm / 2300mm / 2350mm / 2350mm",
                "Neumáticos": "16/70-20 / 16/70-20 / 500/60-22.5 / 600/55-26.5 / 500/60-22.5"
            },
            fr: {
                "Modèles": "6m³ / 8m³ / 10m³ / 12m³ / 16m³",
                "Volume trémie": "6m³ / 8m³ / 10m³ / 12m³ / 16m³",
                "Capacité de charge": "7t / 10t / 12t / 14t / 19t",
                "Puissance requise": "≥80kW / ≥80kW / ≥100kW / ≥140kW / ≥180kW",
                "Taille": "6450×2650×2130mm / 6050×2640×2180mm / 6370×2820×2310mm / 7200×2970×2500mm / 8520×2850×3060mm",
                "Largeur d'épandage": "8-15m",
                "Poids": "2580kg / 2980kg / 3140kg / 4100kg / 5900kg",
                "Empattement": "2220mm / 2230mm / 2300mm / 2350mm / 2350mm",
                "Pneus": "16/70-20 / 16/70-20 / 500/60-22.5 / 600/55-26.5 / 500/60-22.5"
            },
            ar: {
                "الموديلات": "6 م³ / 8 م³ / 10 م³ / 12 م³ / 16 م³",
                "سعة القادوس": "6 م³ / 8 م³ / 10 م³ / 12 م³ / 16 م³",
                "سعة التحميل": "7 طن / 10 طن / 12 طن / 14 طن / 19 طن",
                "القوة المطلوبة": "≥80 كيلوواط / ≥80 كيلوواط / ≥100 كيلوواط / ≥140 كيلوواط / ≥180 كيلوواط",
                "الحجم (طول×عرض×ارتفاع)": "6450×2650×2130 ملم / 6050×2640×2180 ملم / 6370×2820×2310 ملم / 7200×2970×2500 ملم / 8520×2850×3060 ملم",
                "عرض النثر": "8-15 م",
                "الوزن": "2580 كجم / 2980 كجم / 3140 كجم / 4100 كجم / 5900 كجم",
                "قاعدة العجلات": "2220 ملم / 2230 ملم / 2300 ملم / 2350 ملم / 2350 ملم",
                "الإطارات": "16/70-20 / 16/70-20 / 500/60-22.5 / 600/55-26.5 / 500/60-22.5"
            },
            ru: {
                "Модели": "6м³ / 8м³ / 10м³ / 12м³ / 16м³",
                "Объем бункера": "6м³ / 8м³ / 10м³ / 12м³ / 16м³",
                "Грузоподъемность": "7т / 10т / 12т / 14т / 19т",
                "Мощность": "≥80кВт / ≥80кВт / ≥100кВт / ≥140кВт / ≥180кВт",
                "Размеры": "6450×2650×2130мм / 6050×2640×2180мм / 6370×2820×2310мм / 7200×2970×2500мм / 8520×2850×3060мм",
                "Ширина": "8-15м",
                "Вес": "2580кг / 2980кг / 3140кг / 4100кг / 5900кг",
                "Колесная база": "2220мм / 2230мм / 2300мм / 2350мм / 2350мм",
                "Шины": "16/70-20 / 16/70-20 / 500/60-22.5 / 600/55-26.5 / 500/60-22.5"
            },
            pt: {
                "Modelos": "6m³ / 8m³ / 10m³ / 12m³ / 16m³",
                "Volume tremonha": "6m³ / 8m³ / 10m³ / 12m³ / 16m³",
                "Capacidade de carga": "7t / 10t / 12t / 14t / 19t",
                "Potência necessária": "≥80kW / ≥80kW / ≥100kW / ≥140kW / ≥180kW",
                "Tamanho": "6450×2650×2130mm / 6050×2640×2180mm / 6370×2820×2310mm / 7200×2970×2500mm / 8520×2850×3060mm",
                "Largura de espalhamento": "8-15m",
                "Peso": "2580kg / 2980kg / 3140kg / 4100kg / 5900kg",
                "Distância entre eixos": "2220mm / 2230mm / 2300mm / 2350mm / 2350mm",
                "Pneus": "16/70-20 / 16/70-20 / 500/60-22.5 / 600/55-26.5 / 500/60-22.5"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-35 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Large-scale livestock farms, organic farming, manure management, agricultural waste recycling"
        }
    },

    // ============================================================
    //  🧪 农机具 → 施肥机械 → 横绞龙撒肥机 (8-10方)
    // ============================================================
    {
        id: "FT-005",
        category: "farm-machinery",
        subCategory: "fertilizing",
        image: "/image/manure-spreader-horizontal.jpg",
        name: {
            en: "Horizontal Auger Manure Spreader - 8-10m³ Capacity",
            es: "Esparcidor de Estiércol de Sinfín Horizontal - Capacidad 8-10m³",
            fr: "Épandeur de Fumier à Vis Horizontale - Capacité 8-10m³",
            ar: "ناشر سماد بمثقب أفقي - سعة 8-10 م³",
            ru: "Разбрасыватель навоза с горизонтальным шнеком - 8-10м³",
            pt: "Espalhador de Esterco com Rosca Horizontal - Capacidade 8-10m³"
        },
        desc: {
            en: "The Horizontal Auger Manure Spreader is a professional fertilizer application machine designed for spreading fresh manure, wet manure, hard manure, and various types of livestock waste including cow, pig, sheep, and chicken manure. Features horizontal auger design with powerful crushing capability, uniform spreading (8-15m width), and large capacity. Available in 8m³ and 10m³ models with load capacities up to 12 tons. Ideal for livestock farms and organic fertilizer application.",
            es: "El esparcidor de estiércol de sinfín horizontal es una máquina profesional para esparcir estiércol fresco, húmedo y duro. Capacidad de 8-10m³ y ancho de esparcimiento de 8-15m. Ideal para granjas ganaderas.",
            fr: "L'épandeur de fumier à vis horizontale est une machine professionnelle pour épandre du fumier frais, humide et dur. Capacité 8-10m³ et largeur d'épandage 8-15m.",
            ar: "ناشر السماد ذو المثقب الأفقي هو آلة احترافية لنشر السماد الطازج والرطب والصلب. سعة 8-10 م³ وعرض نثر 8-15 م.",
            ru: "Разбрасыватель навоза с горизонтальным шнеком - профессиональная машина для внесения свежего, влажного и твердого навоза. Емкость 8-10м³.",
            pt: "O espalhador de esterco com rosca horizontal é uma máquina profissional para espalhar esterco fresco, úmido e duro. Capacidade 8-10m³."
        },
        features: {
            en: [
                "8m³ or 10m³ hopper capacity for flexible operation",
                "Load capacity up to 12 tons for efficient transport",
                "Horizontal auger design for effective crushing and uniform spreading",
                "Spreading width 8-15m for wide coverage",
                "Chain conveyor for fast delivery (5 minutes per load)",
                "Thickened steel body with hydraulic oil tank and cooling system",
                "Heavy-duty tires for stability",
                "Import reducer and precision hydraulic speed control valve",
                "Adjustable discharge opening for different application rates",
                "Suitable for cow, pig, sheep, and chicken manure"
            ],
            es: [
                "Capacidad de tolva de 8-10m³",
                "Capacidad de carga hasta 12 toneladas",
                "Sinfín horizontal para trituración efectiva",
                "Ancho de esparcimiento 8-15m",
                "Transportador de cadena para entrega rápida",
                "Cuerpo de acero reforzado con sistema hidráulico",
                "Neumáticos resistentes",
                "Válvula de control de velocidad hidráulica de precisión",
                "Apertura de descarga ajustable",
                "Adecuado para estiércol de vaca, cerdo, oveja y pollo"
            ],
            fr: [
                "Capacité de trémie 8-10m³",
                "Capacité de charge jusqu'à 12 tonnes",
                "Vis horizontale pour broyage efficace",
                "Largeur d'épandage 8-15m",
                "Convoyeur à chaîne pour livraison rapide",
                "Corps en acier renforcé avec système hydraulique",
                "Pneus résistants",
                "Vanne de régulation hydraulique de précision",
                "Ouverture de décharge réglable",
                "Convient au fumier de vache, porc, mouton et poulet"
            ],
            ar: [
                "سعة قادوس 8-10 م³",
                "سعة تحميل تصل إلى 12 طن",
                "مثقب أفقي للتكسير الفعال",
                "عرض نثر 8-15 م",
                "ناقل سلسلة للتسليم السريع",
                "هيكل صلب سميك مع نظام هيدروليكي",
                "إطارات مقاومة",
                "صمام تحكم هيدروليكي دقيق",
                "فتحة تفريغ قابلة للتعديل",
                "مناسب لسماد البقر والخنزير والأغنام والدجاج"
            ],
            ru: [
                "Бункер 8-10м³",
                "Грузоподъемность до 12 тонн",
                "Горизонтальный шнек для эффективного измельчения",
                "Ширина разбрасывания 8-15м",
                "Цепной конвейер для быстрой подачи",
                "Утолщенный стальной корпус с гидросистемой",
                "Прочные шины",
                "Точный гидравлический клапан регулировки скорости",
                "Регулируемое выходное отверстие",
                "Подходит для навоза КРС, свиней, овец и кур"
            ],
            pt: [
                "Capacidade de tremonha 8-10m³",
                "Capacidade de carga até 12 toneladas",
                "Rosca horizontal para trituração eficaz",
                "Largura de espalhamento 8-15m",
                "Transportador de corrente para entrega rápida",
                "Corpo em aço reforçado com sistema hidráulico",
                "Pneus resistentes",
                "Válvula de controle hidráulico de precisão",
                "Abertura de descarga ajustável",
                "Adequado para esterco de vaca, porco, ovelha e frango"
            ]
        },
        specs: {
            en: {
                "Models": "8m³ / 10m³",
                "Hopper Volume": "8m³ / 10m³",
                "Load Capacity": "10t / 12t",
                "Power Requirement": "≥80kW / ≥100kW",
                "Machine Size (L×W×H)": "6050×2450×2200mm / 6500×2750×2400mm",
                "Spreading Width": "8-15m (both models)",
                "Weight": "2540kg / 2860kg",
                "Wheelbase": "2030mm / 2200mm",
                "Tire Type": "16/70-20 / 500/60-22.5"
            },
            es: {
                "Modelos": "8m³ / 10m³",
                "Volumen de tolva": "8m³ / 10m³",
                "Capacidad de carga": "10t / 12t",
                "Potencia requerida": "≥80kW / ≥100kW",
                "Tamaño": "6050×2450×2200mm / 6500×2750×2400mm",
                "Ancho de esparcimiento": "8-15m",
                "Peso": "2540kg / 2860kg",
                "Distancia entre ejes": "2030mm / 2200mm",
                "Neumáticos": "16/70-20 / 500/60-22.5"
            },
            fr: {
                "Modèles": "8m³ / 10m³",
                "Volume trémie": "8m³ / 10m³",
                "Capacité de charge": "10t / 12t",
                "Puissance requise": "≥80kW / ≥100kW",
                "Taille": "6050×2450×2200mm / 6500×2750×2400mm",
                "Largeur d'épandage": "8-15m",
                "Poids": "2540kg / 2860kg",
                "Empattement": "2030mm / 2200mm",
                "Pneus": "16/70-20 / 500/60-22.5"
            },
            ar: {
                "الموديلات": "8 م³ / 10 م³",
                "سعة القادوس": "8 م³ / 10 م³",
                "سعة التحميل": "10 طن / 12 طن",
                "القوة المطلوبة": "≥80 كيلوواط / ≥100 كيلوواط",
                "الحجم": "6050×2450×2200 ملم / 6500×2750×2400 ملم",
                "عرض النثر": "8-15 م",
                "الوزن": "2540 كجم / 2860 كجم",
                "قاعدة العجلات": "2030 ملم / 2200 ملم",
                "الإطارات": "16/70-20 / 500/60-22.5"
            },
            ru: {
                "Модели": "8м³ / 10м³",
                "Объем бункера": "8м³ / 10м³",
                "Грузоподъемность": "10т / 12т",
                "Мощность": "≥80кВт / ≥100кВт",
                "Размеры": "6050×2450×2200мм / 6500×2750×2400мм",
                "Ширина": "8-15м",
                "Вес": "2540кг / 2860кг",
                "Колесная база": "2030мм / 2200мм",
                "Шины": "16/70-20 / 500/60-22.5"
            },
            pt: {
                "Modelos": "8m³ / 10m³",
                "Volume tremonha": "8m³ / 10m³",
                "Capacidade de carga": "10t / 12t",
                "Potência necessária": "≥80kW / ≥100kW",
                "Tamanho": "6050×2450×2200mm / 6500×2750×2400mm",
                "Largura de espalhamento": "8-15m",
                "Peso": "2540kg / 2860kg",
                "Distância entre eixos": "2030mm / 2200mm",
                "Pneus": "16/70-20 / 500/60-22.5"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-35 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Livestock farms, manure management, organic fertilizer application, pasture fertilization"
        }
    },

    // ============================================================
    //  🧪 农机具 → 施肥机械 → 双圆盘撒肥机 (8-10方)
    // ============================================================
    {
        id: "FT-006",
        category: "farm-machinery",
        subCategory: "fertilizing",
        image: "/image/fertilizer-spreader-double-disc.jpg",
        name: {
            en: "Twin Disc Fertilizer Spreader - 8-10m³ Capacity",
            es: "Esparcidor de Fertilizante de Doble Disco - Capacidad 8-10m³",
            fr: "Épandeur d'Engrais à Double Disque - Capacité 8-10m³",
            ar: "ناشر أسمدة بقرصين مزدوجين - سعة 8-10 م³",
            ru: "Разбрасыватель удобрений с двумя дисками - 8-10м³",
            pt: "Espalhador de Fertilizante com Disco Duplo - Capacidade 8-10m³"
        },
        desc: {
            en: "The Twin Disc Fertilizer Spreader is a professional machine designed for spreading organic fertilizer, distiller's grains, sugar residue granules, and manure. Features twin disc spreading mechanism for uniform distribution (8-15m width), large capacity up to 10m³, and versatile application for various fertilizer types. Available in 8m³ and 10m³ models with load capacities up to 12 tons. Ideal for farms, pastures, and agricultural operations requiring efficient fertilizer application.",
            es: "El esparcidor de fertilizante de doble disco es una máquina profesional para esparcir fertilizante orgánico, granos de destilería y estiércol. Capacidad de 8-10m³ y ancho de esparcimiento de 8-15m.",
            fr: "L'épandeur d'engrais à double disque est une machine professionnelle pour épandre des engrais organiques et du fumier. Capacité 8-10m³ et largeur d'épandage 8-15m.",
            ar: "ناشر الأسمدة ذو القرصين المزدوجين هو آلة احترافية لنشر الأسمدة العضوية. سعة 8-10 م³ وعرض نثر 8-15 م.",
            ru: "Разбрасыватель удобрений с двумя дисками - профессиональная машина для внесения органических удобрений и навоза. Емкость 8-10м³.",
            pt: "O espalhador de fertilizante com disco duplo é uma máquina profissional para espalhar fertilizante orgânico e esterco. Capacidade 8-10m³."
        },
        features: {
            en: [
                "8m³ or 10m³ hopper capacity for flexible operation",
                "Load capacity up to 12 tons for efficient transport",
                "Twin disc spreading mechanism for uniform distribution",
                "Spreading width 8-15m for wide coverage",
                "Chain conveyor for fast delivery (5 minutes per load)",
                "Thickened steel body with hydraulic oil tank and cooling system",
                "Heavy-duty tires for stability",
                "Import reducer and precision hydraulic speed control valve",
                "Adjustable discharge opening for different application rates",
                "Suitable for powder fertilizer, granular fertilizer, and manure"
            ],
            es: [
                "Capacidad de tolva de 8-10m³",
                "Capacidad de carga hasta 12 toneladas",
                "Mecanismo de doble disco para distribución uniforme",
                "Ancho de esparcimiento 8-15m",
                "Transportador de cadena para entrega rápida",
                "Cuerpo de acero reforzado con sistema hidráulico",
                "Neumáticos resistentes",
                "Válvula de control de velocidad hidráulica de precisión",
                "Apertura de descarga ajustable",
                "Adecuado para fertilizante en polvo y granulado"
            ],
            fr: [
                "Capacité de trémie 8-10m³",
                "Capacité de charge jusqu'à 12 tonnes",
                "Mécanisme à double disque pour distribution uniforme",
                "Largeur d'épandage 8-15m",
                "Convoyeur à chaîne pour livraison rapide",
                "Corps en acier renforcé avec système hydraulique",
                "Pneus résistants",
                "Vanne de régulation hydraulique de précision",
                "Ouverture de décharge réglable",
                "Convient aux engrais en poudre et granulés"
            ],
            ar: [
                "سعة قادوس 8-10 م³",
                "سعة تحميل تصل إلى 12 طن",
                "آلية قرصين للتوزيع الموحد",
                "عرض نثر 8-15 م",
                "ناقل سلسلة للتسليم السريع",
                "هيكل صلب سميك مع نظام هيدروليكي",
                "إطارات مقاومة",
                "صمام تحكم هيدروليكي دقيق",
                "فتحة تفريغ قابلة للتعديل",
                "مناسب للأسمدة البودرة والحبيبية"
            ],
            ru: [
                "Бункер 8-10м³",
                "Грузоподъемность до 12 тонн",
                "Двухдисковый механизм для равномерного распределения",
                "Ширина разбрасывания 8-15м",
                "Цепной конвейер для быстрой подачи",
                "Утолщенный стальной корпус с гидросистемой",
                "Прочные шины",
                "Точный гидравлический клапан регулировки скорости",
                "Регулируемое выходное отверстие",
                "Подходит для порошковых и гранулированных удобрений"
            ],
            pt: [
                "Capacidade de tremonha 8-10m³",
                "Capacidade de carga até 12 toneladas",
                "Mecanismo de disco duplo para distribuição uniforme",
                "Largura de espalhamento 8-15m",
                "Transportador de corrente para entrega rápida",
                "Corpo em aço reforçado com sistema hidráulico",
                "Pneus resistentes",
                "Válvula de controle hidráulico de precisão",
                "Abertura de descarga ajustável",
                "Adequado para fertilizante em pó e granulado"
            ]
        },
        specs: {
            en: {
                "Models": "8m³ / 10m³",
                "Hopper Volume": "8m³ / 10m³",
                "Load Capacity": "10t / 12t",
                "Power Requirement": "≥80kW / ≥100kW",
                "Machine Size (L×W×H)": "6150×2450×2200mm / 6500×2750×2400mm",
                "Spreading Width": "8-15m (both models)",
                "Weight": "2540kg / 2860kg",
                "Wheelbase": "2030mm / 2200mm",
                "Tire Type": "16/70-20 / 500/60-22.5"
            },
            es: {
                "Modelos": "8m³ / 10m³",
                "Volumen de tolva": "8m³ / 10m³",
                "Capacidad de carga": "10t / 12t",
                "Potencia requerida": "≥80kW / ≥100kW",
                "Tamaño": "6150×2450×2200mm / 6500×2750×2400mm",
                "Ancho de esparcimiento": "8-15m",
                "Peso": "2540kg / 2860kg",
                "Distancia entre ejes": "2030mm / 2200mm",
                "Neumáticos": "16/70-20 / 500/60-22.5"
            },
            fr: {
                "Modèles": "8m³ / 10m³",
                "Volume trémie": "8m³ / 10m³",
                "Capacité de charge": "10t / 12t",
                "Puissance requise": "≥80kW / ≥100kW",
                "Taille": "6150×2450×2200mm / 6500×2750×2400mm",
                "Largeur d'épandage": "8-15m",
                "Poids": "2540kg / 2860kg",
                "Empattement": "2030mm / 2200mm",
                "Pneus": "16/70-20 / 500/60-22.5"
            },
            ar: {
                "الموديلات": "8 م³ / 10 م³",
                "سعة القادوس": "8 م³ / 10 م³",
                "سعة التحميل": "10 طن / 12 طن",
                "القوة المطلوبة": "≥80 كيلوواط / ≥100 كيلوواط",
                "الحجم": "6150×2450×2200 ملم / 6500×2750×2400 ملم",
                "عرض النثر": "8-15 م",
                "الوزن": "2540 كجم / 2860 كجم",
                "قاعدة العجلات": "2030 ملم / 2200 ملم",
                "الإطارات": "16/70-20 / 500/60-22.5"
            },
            ru: {
                "Модели": "8м³ / 10м³",
                "Объем бункера": "8м³ / 10м³",
                "Грузоподъемность": "10т / 12т",
                "Мощность": "≥80кВт / ≥100кВт",
                "Размеры": "6150×2450×2200мм / 6500×2750×2400мм",
                "Ширина": "8-15м",
                "Вес": "2540кг / 2860кг",
                "Колесная база": "2030мм / 2200мм",
                "Шины": "16/70-20 / 500/60-22.5"
            },
            pt: {
                "Modelos": "8m³ / 10m³",
                "Volume tremonha": "8m³ / 10m³",
                "Capacidade de carga": "10t / 12t",
                "Potência necessária": "≥80kW / ≥100kW",
                "Tamanho": "6150×2450×2200mm / 6500×2750×2400mm",
                "Largura de espalhamento": "8-15m",
                "Peso": "2540kg / 2860kg",
                "Distância entre eixos": "2030mm / 2200mm",
                "Pneus": "16/70-20 / 500/60-22.5"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-35 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Organic fertilizer application, pasture fertilization, agricultural waste recycling, granular fertilizer spreading"
        }
    },

    // ============================================================
    //  🧪 农机具 → 施肥机械 → 液态肥撒肥机 (6-10方)
    // ============================================================
    {
        id: "FT-007",
        category: "farm-machinery",
        subCategory: "fertilizing",
        image: "/image/liquid-manure-spreader.jpg",
        name: {
            en: "Liquid Manure Spreader - 6-10m³ Capacity",
            es: "Esparcidor de Estiércol Líquido - Capacidad 6-10m³",
            fr: "Épandeur de Fumier Liquide - Capacité 6-10m³",
            ar: "ناشر سماد سائل - سعة 6-10 م³",
            ru: "Разбрасыватель жидкого навоза - 6-10м³",
            pt: "Espalhador de Esterco Líquido - Capacidade 6-10m³"
        },
        desc: {
            en: "The Liquid Manure Spreader is a professional machine for applying liquid organic fertilizer, livestock urine, liquid manure, biogas slurry, and other liquid media. Powered by tractor PTO, it features a vacuum pump for suction and spraying, uniform application (10-15m range), and high-strength steel tank with anti-corrosion coating. Available in 6m³ and 10m³ models. Ideal for livestock farms, biogas plants, and liquid organic fertilizer application.",
            es: "El esparcidor de estiércol líquido es una máquina profesional para aplicar fertilizante orgánico líquido, orina de ganado y purines. Capacidad de 6-10m³ y alcance de 10-15m. Ideal para granjas ganaderas y plantas de biogás.",
            fr: "L'épandeur de fumier liquide est une machine professionnelle pour appliquer des engrais organiques liquides. Capacité 6-10m³ et portée 10-15m.",
            ar: "ناشر السماد السائل هو آلة احترافية لتطبيق الأسمدة العضوية السائلة. سعة 6-10 م³ ومدى 10-15 م.",
            ru: "Разбрасыватель жидкого навоза - профессиональная машина для внесения жидких органических удобрений. Емкость 6-10м³.",
            pt: "O espalhador de esterco líquido é uma máquina profissional para aplicar fertilizante orgânico líquido. Capacidade 6-10m³."
        },
        features: {
            en: [
                "6m³ or 10m³ tank capacity for flexible operation",
                "Vacuum pump for suction and spraying (≥1m³/min)",
                "Spraying range 10-15m for wide coverage",
                "High-strength steel tank with anti-corrosion coating",
                "Anti-surge baffles inside tank for stability",
                "Liquid level indicator for real-time monitoring",
                "Heavy-duty tires for stability",
                "High-quality pump, control valve, and axle",
                "Pressure gauge and anti-overflow valve for safety",
                "Suitable for liquid manure, biogas slurry, and livestock urine"
            ],
            es: [
                "Capacidad de tanque de 6-10m³",
                "Bomba de vacío para succión y pulverización",
                "Alcance de pulverización 10-15m",
                "Tanque de acero de alta resistencia con revestimiento anticorrosión",
                "Deflectores antivuelco en el interior",
                "Indicador de nivel de líquido",
                "Neumáticos resistentes",
                "Bomba y válvula de control de alta calidad",
                "Manómetro y válvula antivuelco",
                "Adecuado para purines y lodos de biogás"
            ],
            fr: [
                "Capacité de réservoir 6-10m³",
                "Pompe à vide pour aspiration et pulvérisation",
                "Portée de pulvérisation 10-15m",
                "Réservoir en acier haute résistance avec revêtement anticorrosion",
                "Déflecteurs anti-soulèvement",
                "Indicateur de niveau de liquide",
                "Pneus résistants",
                "Pompe et vanne de contrôle de haute qualité",
                "Manomètre et vanne anti-débordement",
                "Convient aux purins et boues de biogaz"
            ],
            ar: [
                "سعة خزان 6-10 م³",
                "مضخة تفريغ للشفط والرش",
                "مدى رش 10-15 م",
                "خزان فولاذي عالي المقاومة مع طلاء مضاد للتآكل",
                "حواجز مضادة للتموج في الداخل",
                "مؤشر مستوى السائل",
                "إطارات مقاومة",
                "مضخة وصمام تحكم عالي الجودة",
                "مقياس ضغط وصمام مانع للفيضان",
                "مناسب للسماد السائل والحمأة الحيوية"
            ],
            ru: [
                "Бак 6-10м³",
                "Вакуумный насос для всасывания и распыления",
                "Дальность распыления 10-15м",
                "Высокопрочный стальной бак с антикоррозионным покрытием",
                "Антиволновые перегородки внутри",
                "Индикатор уровня жидкости",
                "Прочные шины",
                "Высококачественный насос и клапан",
                "Манометр и антипереливной клапан",
                "Подходит для жидкого навоза и биогазовой жижи"
            ],
            pt: [
                "Capacidade do tanque 6-10m³",
                "Bomba de vácuo para sucção e pulverização",
                "Alcance de pulverização 10-15m",
                "Tanque de aço de alta resistência com revestimento anticorrosão",
                "Defletores anti-onda no interior",
                "Indicador de nível de líquido",
                "Pneus resistentes",
                "Bomba e válvula de controle de alta qualidade",
                "Manômetro e válvula anti-transbordamento",
                "Adequado para chorume e lama de biogás"
            ]
        },
        specs: {
            en: {
                "Models": "6m³ / 10m³",
                "Tank Capacity": "6m³ / 10m³",
                "Power Requirement": "≥70kW / ≥100kW",
                "Machine Size (L×W×H)": "6100×2000×2700mm / 7340×2540×2700mm",
                "Spraying Speed": "≥1m³/min (both models)",
                "Spraying Range": "10-15m (both models)",
                "Weight": "2100kg / 3210kg",
                "Wheelbase": "1600mm / 1940mm",
                "Tire Type": "400/55-22.5 / 500/60-22.5"
            },
            es: {
                "Modelos": "6m³ / 10m³",
                "Capacidad del tanque": "6m³ / 10m³",
                "Potencia requerida": "≥70kW / ≥100kW",
                "Tamaño": "6100×2000×2700mm / 7340×2540×2700mm",
                "Velocidad de pulverización": "≥1m³/min",
                "Alcance de pulverización": "10-15m",
                "Peso": "2100kg / 3210kg",
                "Distancia entre ejes": "1600mm / 1940mm",
                "Neumáticos": "400/55-22.5 / 500/60-22.5"
            },
            fr: {
                "Modèles": "6m³ / 10m³",
                "Capacité du réservoir": "6m³ / 10m³",
                "Puissance requise": "≥70kW / ≥100kW",
                "Taille": "6100×2000×2700mm / 7340×2540×2700mm",
                "Vitesse de pulvérisation": "≥1m³/min",
                "Portée de pulvérisation": "10-15m",
                "Poids": "2100kg / 3210kg",
                "Empattement": "1600mm / 1940mm",
                "Pneus": "400/55-22.5 / 500/60-22.5"
            },
            ar: {
                "الموديلات": "6 م³ / 10 م³",
                "سعة الخزان": "6 م³ / 10 م³",
                "القوة المطلوبة": "≥70 كيلوواط / ≥100 كيلوواط",
                "الحجم": "6100×2000×2700 ملم / 7340×2540×2700 ملم",
                "سرعة الرش": "≥1 م³/دقيقة",
                "مدى الرش": "10-15 م",
                "الوزن": "2100 كجم / 3210 كجم",
                "قاعدة العجلات": "1600 ملم / 1940 ملم",
                "الإطارات": "400/55-22.5 / 500/60-22.5"
            },
            ru: {
                "Модели": "6м³ / 10м³",
                "Емкость бака": "6м³ / 10м³",
                "Мощность": "≥70кВт / ≥100кВт",
                "Размеры": "6100×2000×2700мм / 7340×2540×2700мм",
                "Скорость": "≥1м³/мин",
                "Дальность": "10-15м",
                "Вес": "2100кг / 3210кг",
                "Колесная база": "1600мм / 1940мм",
                "Шины": "400/55-22.5 / 500/60-22.5"
            },
            pt: {
                "Modelos": "6m³ / 10m³",
                "Capacidade do tanque": "6m³ / 10m³",
                "Potência necessária": "≥70kW / ≥100kW",
                "Tamanho": "6100×2000×2700mm / 7340×2540×2700mm",
                "Velocidade de pulverização": "≥1m³/min",
                "Alcance de pulverização": "10-15m",
                "Peso": "2100kg / 3210kg",
                "Distância entre eixos": "1600mm / 1940mm",
                "Pneus": "400/55-22.5 / 500/60-22.5"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-35 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Livestock farms, biogas plants, liquid organic fertilizer application, manure management"
        }
    },

    // ============================================================
    //  🧪 农机具 → 施肥机械 → 开沟施肥回填一体撒肥机
    // ============================================================
    {
        id: "FT-008",
        category: "farm-machinery",
        subCategory: "fertilizing",
        image: "/image/trench-fertilizer-backfill.jpg",
        name: {
            en: "Trenching Fertilizer & Backfill Spreader - All-in-One Orchard Fertilizer Solution",
            es: "Esparcidor de Fertilizante con Zanjeo y Relleno - Solución Integral para Huertos",
            fr: "Épandeur d'Engrais avec Tranchage et Remblayage - Solution Tout-en-Un pour Vergers",
            ar: "ناشر أسمدة مع حفر وخندق وردم - حل متكامل للبساتين",
            ru: "Разбрасыватель удобрений с траншеей и обратной засыпкой - Комплексное решение для садов",
            pt: "Espalhador de Fertilizante com Vala e Reaterro - Solução Completa para Pomares"
        },
        desc: {
            en: "The Trenching Fertilizer & Backfill Spreader is a professional all-in-one machine for orchard fertilization. It performs trenching (25-35cm depth), fertilizer application, and backfill in a single pass. Powered by tractor PTO (≥60kW), it features a 2m³ hopper with 2-ton capacity, manganese steel trenching blades for durability, and adjustable discharge opening. Ideal for orchards, vineyards, and fruit farms requiring efficient fertilization.",
            es: "El esparcidor con zanjeo y relleno es una máquina profesional todo en uno para la fertilización de huertos. Realiza zanjeo (25-35cm), aplicación de fertilizante y relleno en una sola pasada. Ideal para huertos y viñedos.",
            fr: "L'épandeur avec tranchage et remblayage est une machine professionnelle tout-en-un pour la fertilisation des vergers. Réalise le tranchage (25-35cm) et le remblayage en un seul passage.",
            ar: "ناشر الأسمدة مع الحفر والردم هو آلة احترافية متكاملة لتسميد البساتين. يقوم بالحفر (25-35 سم) والردم في تمريرة واحدة.",
            ru: "Разбрасыватель с траншеей и обратной засыпкой - профессиональная машина для удобрения садов. Выполняет траншею (25-35 см) и обратную засыпку за один проход.",
            pt: "O espalhador com vala e reaterro é uma máquina profissional completa para fertilização de pomares. Realiza vala (25-35cm) e reaterro em uma única passagem."
        },
        features: {
            en: [
                "2m³ hopper capacity for efficient fertilization",
                "2-ton load capacity for extended operation",
                "Trenching depth 25-35cm (hydraulically adjustable)",
                "Chain conveyor for fast and consistent delivery",
                "Manganese steel trenching blades for wear resistance",
                "Twin disc spreading mechanism for uniform distribution",
                "Side spreading function for orchard row application",
                "Adjustable discharge opening for different application rates",
                "Thickened steel body with hydraulic oil tank and electric radiator",
                "High-quality oil pump, motor, reducer, and hydraulic valve"
            ],
            es: [
                "Capacidad de tolva de 2m³",
                "Capacidad de carga de 2 toneladas",
                "Profundidad de zanjeo 25-35cm (ajustable hidráulicamente)",
                "Transportador de cadena para entrega rápida",
                "Cuchillas de zanjeo de acero al manganeso",
                "Mecanismo de doble disco para distribución uniforme",
                "Función de esparcimiento lateral",
                "Apertura de descarga ajustable",
                "Cuerpo de acero reforzado con radiador eléctrico",
                "Bomba y motor de alta calidad"
            ],
            fr: [
                "Capacité de trémie 2m³",
                "Capacité de charge 2 tonnes",
                "Profondeur de tranchage 25-35cm (réglable hydrauliquement)",
                "Convoyeur à chaîne pour livraison rapide",
                "Lames de tranchage en acier au manganèse",
                "Mécanisme à double disque pour distribution uniforme",
                "Fonction d'épandage latéral",
                "Ouverture de décharge réglable",
                "Corps en acier renforcé avec radiateur électrique",
                "Pompe et moteur de haute qualité"
            ],
            ar: [
                "سعة قادوس 2 م³",
                "سعة تحميل 2 طن",
                "عمق الحفر 25-35 سم (قابل للتعديل هيدروليكياً)",
                "ناقل سلسلة للتسليم السريع",
                "شفرات حفر من الصلب المنغنيزي",
                "آلية قرصين للتوزيع الموحد",
                "وظيفة نثر جانبية",
                "فتحة تفريغ قابلة للتعديل",
                "هيكل صلب سميك مع رادياتير كهربائي",
                "مضخة ومحرك عالي الجودة"
            ],
            ru: [
                "Бункер 2м³",
                "Грузоподъемность 2 тонны",
                "Глубина траншеи 25-35 см (гидравлическая регулировка)",
                "Цепной конвейер для быстрой подачи",
                "Ножи из марганцевой стали",
                "Двухдисковый механизм для равномерного распределения",
                "Боковое разбрасывание",
                "Регулируемое выходное отверстие",
                "Утолщенный стальной корпус с электрорадиатором",
                "Высококачественный насос и двигатель"
            ],
            pt: [
                "Capacidade de tremonha 2m³",
                "Capacidade de carga 2 toneladas",
                "Profundidade de vala 25-35cm (ajustável hidraulicamente)",
                "Transportador de corrente para entrega rápida",
                "Lâminas de vala em aço manganês",
                "Mecanismo de disco duplo para distribuição uniforme",
                "Função de espalhamento lateral",
                "Abertura de descarga ajustável",
                "Corpo em aço reforçado com radiador elétrico",
                "Bomba e motor de alta qualidade"
            ]
        },
        specs: {
            en: {
                "Hopper Volume": "2m³",
                "Load Capacity": "2 tons",
                "Power Requirement": "≥60kW",
                "Machine Size (L×W×H)": "4510×1800×1700mm",
                "Trenching Depth": "25-35cm (adjustable)",
                "Weight": "1300kg",
                "Wheelbase": "1400mm",
                "Tire Type": "10.0/75-15.3"
            },
            es: {
                "Volumen de tolva": "2m³",
                "Capacidad de carga": "2 toneladas",
                "Potencia requerida": "≥60kW",
                "Tamaño": "4510×1800×1700mm",
                "Profundidad de zanjeo": "25-35cm (ajustable)",
                "Peso": "1300kg",
                "Distancia entre ejes": "1400mm",
                "Neumáticos": "10.0/75-15.3"
            },
            fr: {
                "Volume trémie": "2m³",
                "Capacité de charge": "2 tonnes",
                "Puissance requise": "≥60kW",
                "Taille": "4510×1800×1700mm",
                "Profondeur de tranchage": "25-35cm (réglable)",
                "Poids": "1300kg",
                "Empattement": "1400mm",
                "Pneus": "10.0/75-15.3"
            },
            ar: {
                "سعة القادوس": "2 م³",
                "سعة التحميل": "2 طن",
                "القوة المطلوبة": "≥60 كيلوواط",
                "الحجم": "4510×1800×1700 ملم",
                "عمق الحفر": "25-35 سم (قابل للتعديل)",
                "الوزن": "1300 كجم",
                "قاعدة العجلات": "1400 ملم",
                "الإطارات": "10.0/75-15.3"
            },
            ru: {
                "Объем бункера": "2м³",
                "Грузоподъемность": "2 т",
                "Мощность": "≥60 кВт",
                "Размеры": "4510×1800×1700мм",
                "Глубина": "25-35 см",
                "Вес": "1300кг",
                "Колесная база": "1400мм",
                "Шины": "10.0/75-15.3"
            },
            pt: {
                "Volume tremonha": "2m³",
                "Capacidade de carga": "2 toneladas",
                "Potência necessária": "≥60kW",
                "Tamanho": "4510×1800×1700mm",
                "Profundidade de vala": "25-35cm (ajustável)",
                "Peso": "1300kg",
                "Distância entre eixos": "1400mm",
                "Pneus": "10.0/75-15.3"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Orchards, vineyards, fruit farms, row crop fertilization, tree farming"
        }
    },

    // ============================================================
    //  🔩 农机具 → 其他农机具 → 自走式三轮撒肥车
    // ============================================================
    {
        id: "OT-007",
        category: "farm-machinery",
        subCategory: "other-farm",
        image: "/image/self-propelled-3wheel-spreader.jpg",
        name: {
            en: "Self-Propelled 3-Wheel Manure Spreader - 1.5-2.5m³ Capacity",
            es: "Esparcidor de Estiércol Autopropulsado de 3 Ruedas - Capacidad 1.5-2.5m³",
            fr: "Épandeur de Fumier Automoteur à 3 Roues - Capacité 1.5-2.5m³",
            ar: "ناشر سماد ذاتي الحركة 3 عجلات - سعة 1.5-2.5 م³",
            ru: "Самоходный 3-колесный разбрасыватель навоза - 1.5-2.5м³",
            pt: "Espalhador de Esterco Autopropulsado de 3 Rodas - Capacidade 1.5-2.5m³"
        },
        desc: {
            en: "The Self-Propelled 3-Wheel Manure Spreader is a versatile machine for fertilizer application in various terrains. Features Wuzheng chassis with 32kW engine, 1.5-2.5m³ hopper capacity, and hydraulic control. Available with twin disc or horizontal auger spreading mechanism. LED lights for night operation. Ideal for greenhouses, farmland, orchards, and pastures.",
            es: "El esparcidor de estiércol autopropulsado de 3 ruedas es una máquina versátil para la aplicación de fertilizantes. Capacidad de 1.5-2.5m³ y control hidráulico. Ideal para invernaderos, campos y huertos.",
            fr: "L'épandeur de fumier automoteur à 3 roues est une machine polyvalente. Capacité 1.5-2.5m³ et contrôle hydraulique. Idéal pour les serres et les vergers.",
            ar: "ناشر السماد ذاتي الحركة 3 عجلات هو آلة متعددة الاستخدامات. سعة 1.5-2.5 م³ وتحكم هيدروليكي.",
            ru: "Самоходный 3-колесный разбрасыватель навоза - универсальная машина. Емкость 1.5-2.5м³ и гидравлическое управление.",
            pt: "O espalhador de esterco autopropulsado de 3 rodas é uma máquina versátil. Capacidade 1.5-2.5m³ e controle hidráulico."
        },
        features: {
            en: [
                "Wuzheng chassis with 32kW engine for reliable power",
                "1.5m³ or 2.5m³ hopper capacity (customizable)",
                "Load capacity up to 3 tons for efficient operation",
                "Twin disc or horizontal auger spreading mechanism",
                "Hydraulic control for speed and application rate adjustment",
                "Spreading width 8-15m for wide coverage",
                "Thickened steel body for durability",
                "Heavy-duty tires for stability",
                "LED lights for night operation",
                "Suitable for greenhouses, farmland, orchards, and pastures"
            ],
            es: [
                "Chasis Wuzheng con motor de 32kW",
                "Capacidad de tolva de 1.5-2.5m³ (personalizable)",
                "Capacidad de carga hasta 3 toneladas",
                "Mecanismo de doble disco o sinfín horizontal",
                "Control hidráulico",
                "Ancho de esparcimiento 8-15m",
                "Cuerpo de acero reforzado",
                "Neumáticos resistentes",
                "Luces LED para operación nocturna",
                "Adecuado para invernaderos, campos y huertos"
            ],
            fr: [
                "Châssis Wuzheng avec moteur 32kW",
                "Capacité de trémie 1.5-2.5m³ (personnalisable)",
                "Capacité de charge jusqu'à 3 tonnes",
                "Mécanisme à double disque ou vis horizontale",
                "Contrôle hydraulique",
                "Largeur d'épandage 8-15m",
                "Corps en acier renforcé",
                "Pneus résistants",
                "Lumières LED pour fonctionnement nocturne",
                "Convient aux serres, champs et vergers"
            ],
            ar: [
                "هيكل Wuzheng مع محرك 32 كيلوواط",
                "سعة قادوس 1.5-2.5 م³ (قابل للتخصيص)",
                "سعة تحميل تصل إلى 3 طن",
                "آلية قرصين أو مثقب أفقي",
                "تحكم هيدروليكي",
                "عرض نثر 8-15 م",
                "هيكل صلب سميك",
                "إطارات مقاومة",
                "أضواء LED للعمل الليلي",
                "مناسب للدفيئات والحقول والبساتين"
            ],
            ru: [
                "Шасси Wuzheng с двигателем 32 кВт",
                "Бункер 1.5-2.5м³ (на заказ)",
                "Грузоподъемность до 3 тонн",
                "Двухдисковый или горизонтальный шнек",
                "Гидравлическое управление",
                "Ширина 8-15м",
                "Утолщенный стальной корпус",
                "Прочные шины",
                "Светодиодные фары",
                "Подходит для теплиц, полей и садов"
            ],
            pt: [
                "Chassi Wuzheng com motor 32kW",
                "Capacidade de tremonha 1.5-2.5m³ (personalizável)",
                "Capacidade de carga até 3 toneladas",
                "Mecanismo de disco duplo ou rosca horizontal",
                "Controle hidráulico",
                "Largura de espalhamento 8-15m",
                "Corpo em aço reforçado",
                "Pneus resistentes",
                "Luzes LED para operação noturna",
                "Adequado para estufas, campos e pomares"
            ]
        },
        specs: {
            en: {
                "Models": "1.5m³ / 2.5m³",
                "Hopper Volume": "1.5m³ / 2.5m³ (customizable)",
                "Load Capacity": "2t / 3t",
                "Engine Power": "32kW (Changchai)",
                "Machine Size (L×W×H)": "4550×1400×1500mm / 4650×1400×1700mm",
                "Spreading Width": "8-15m (both models)",
                "Weight": "1480kg / 1540kg",
                "Tire Type": "Front 6.00-14 / Rear 7.00-16"
            },
            es: {
                "Modelos": "1.5m³ / 2.5m³",
                "Volumen de tolva": "1.5m³ / 2.5m³ (personalizable)",
                "Capacidad de carga": "2t / 3t",
                "Potencia del motor": "32kW (Changchai)",
                "Tamaño": "4550×1400×1500mm / 4650×1400×1700mm",
                "Ancho de esparcimiento": "8-15m",
                "Peso": "1480kg / 1540kg",
                "Neumáticos": "Del. 6.00-14 / Tras. 7.00-16"
            },
            fr: {
                "Modèles": "1.5m³ / 2.5m³",
                "Volume trémie": "1.5m³ / 2.5m³ (personnalisable)",
                "Capacité de charge": "2t / 3t",
                "Puissance moteur": "32kW (Changchai)",
                "Taille": "4550×1400×1500mm / 4650×1400×1700mm",
                "Largeur d'épandage": "8-15m",
                "Poids": "1480kg / 1540kg",
                "Pneus": "Av. 6.00-14 / Arr. 7.00-16"
            },
            ar: {
                "الموديلات": "1.5 م³ / 2.5 م³",
                "سعة القادوس": "1.5 م³ / 2.5 م³ (قابل للتخصيص)",
                "سعة التحميل": "2 طن / 3 طن",
                "قوة المحرك": "32 كيلوواط (Changchai)",
                "الحجم": "4550×1400×1500 ملم / 4650×1400×1700 ملم",
                "عرض النثر": "8-15 م",
                "الوزن": "1480 كجم / 1540 كجم",
                "الإطارات": "أمامي 6.00-14 / خلفي 7.00-16"
            },
            ru: {
                "Модели": "1.5м³ / 2.5м³",
                "Объем бункера": "1.5м³ / 2.5м³",
                "Грузоподъемность": "2т / 3т",
                "Двигатель": "32 кВт (Changchai)",
                "Размеры": "4550×1400×1500мм / 4650×1400×1700мм",
                "Ширина": "8-15м",
                "Вес": "1480кг / 1540кг",
                "Шины": "Перед 6.00-14 / Зад 7.00-16"
            },
            pt: {
                "Modelos": "1.5m³ / 2.5m³",
                "Volume tremonha": "1.5m³ / 2.5m³ (personalizável)",
                "Capacidade de carga": "2t / 3t",
                "Potência do motor": "32kW (Changchai)",
                "Tamanho": "4550×1400×1500mm / 4650×1400×1700mm",
                "Largura de espalhamento": "8-15m",
                "Peso": "1480kg / 1540kg",
                "Pneus": "Dianteiro 6.00-14 / Traseiro 7.00-16"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Greenhouses, farmland, orchards, pastures, small to medium farms"
        }
    },

    // ============================================================
    //  🔩 农机具 → 其他农机具 → 自走式五轮撒肥车
    // ============================================================
    {
        id: "OT-008",
        category: "farm-machinery",
        subCategory: "other-farm",
        image: "/image/self-propelled-5wheel-spreader.jpg",
        name: {
            en: "Self-Propelled 5-Wheel Manure Spreader - 1.5-3m³ Capacity",
            es: "Esparcidor de Estiércol Autopropulsado de 5 Ruedas - Capacidad 1.5-3m³",
            fr: "Épandeur de Fumier Automoteur à 5 Roues - Capacité 1.5-3m³",
            ar: "ناشر سماد ذاتي الحركة 5 عجلات - سعة 1.5-3 م³",
            ru: "Самоходный 5-колесный разбрасыватель навоза - 1.5-3м³",
            pt: "Espalhador de Esterco Autopropulsado de 5 Rodas - Capacidade 1.5-3m³"
        },
        desc: {
            en: "The Self-Propelled 5-Wheel Manure Spreader is a powerful and stable machine for fertilizer application. Features 5-wheel chassis with 32kW engine, 1.5-3m³ hopper capacity, and hydraulic control. Available with twin disc or horizontal auger spreading mechanism. LED lights for night operation. Ideal for greenhouses, farmland, orchards, and pastures requiring stable and efficient fertilizer application.",
            es: "El esparcidor de estiércol autopropulsado de 5 ruedas es una máquina potente y estable. Capacidad de 1.5-3m³ y control hidráulico. Ideal para invernaderos, campos y huertos.",
            fr: "L'épandeur de fumier automoteur à 5 roues est une machine puissante et stable. Capacité 1.5-3m³ et contrôle hydraulique.",
            ar: "ناشر السماد ذاتي الحركة 5 عجلات هو آلة قوية ومستقرة. سعة 1.5-3 م³ وتحكم هيدروليكي.",
            ru: "Самоходный 5-колесный разбрасыватель навоза - мощная и стабильная машина. Емкость 1.5-3м³.",
            pt: "O espalhador de esterco autopropulsado de 5 rodas é uma máquina potente e estável. Capacidade 1.5-3m³."
        },
        features: {
            en: [
                "5-wheel chassis with 32kW engine for superior stability",
                "1.5m³ or 3m³ hopper capacity (customizable)",
                "Load capacity up to 4 tons for efficient operation",
                "Twin disc or horizontal auger spreading mechanism",
                "Hydraulic control for speed and application rate adjustment",
                "Spreading width 8-15m for wide coverage",
                "Thickened steel body for durability",
                "Heavy-duty tires for stability",
                "LED lights for night operation",
                "Suitable for greenhouses, farmland, orchards, and pastures"
            ],
            es: [
                "Chasis de 5 ruedas con motor de 32kW",
                "Capacidad de tolva de 1.5-3m³ (personalizable)",
                "Capacidad de carga hasta 4 toneladas",
                "Mecanismo de doble disco o sinfín horizontal",
                "Control hidráulico",
                "Ancho de esparcimiento 8-15m",
                "Cuerpo de acero reforzado",
                "Neumáticos resistentes",
                "Luces LED",
                "Adecuado para invernaderos, campos y huertos"
            ],
            fr: [
                "Châssis 5 roues avec moteur 32kW",
                "Capacité de trémie 1.5-3m³ (personnalisable)",
                "Capacité de charge jusqu'à 4 tonnes",
                "Mécanisme à double disque ou vis horizontale",
                "Contrôle hydraulique",
                "Largeur d'épandage 8-15m",
                "Corps en acier renforcé",
                "Pneus résistants",
                "Lumières LED",
                "Convient aux serres, champs et vergers"
            ],
            ar: [
                "هيكل 5 عجلات مع محرك 32 كيلوواط",
                "سعة قادوس 1.5-3 م³ (قابل للتخصيص)",
                "سعة تحميل تصل إلى 4 طن",
                "آلية قرصين أو مثقب أفقي",
                "تحكم هيدروليكي",
                "عرض نثر 8-15 م",
                "هيكل صلب سميك",
                "إطارات مقاومة",
                "أضواء LED",
                "مناسب للدفيئات والحقول والبساتين"
            ],
            ru: [
                "5-колесное шасси с двигателем 32 кВт",
                "Бункер 1.5-3м³ (на заказ)",
                "Грузоподъемность до 4 тонн",
                "Двухдисковый или горизонтальный шнек",
                "Гидравлическое управление",
                "Ширина 8-15м",
                "Утолщенный стальной корпус",
                "Прочные шины",
                "Светодиодные фары",
                "Подходит для теплиц, полей и садов"
            ],
            pt: [
                "Chassi de 5 rodas com motor 32kW",
                "Capacidade de tremonha 1.5-3m³ (personalizável)",
                "Capacidade de carga até 4 toneladas",
                "Mecanismo de disco duplo ou rosca horizontal",
                "Controle hidráulico",
                "Largura de espalhamento 8-15m",
                "Corpo em aço reforçado",
                "Pneus resistentes",
                "Luzes LED",
                "Adequado para estufas, campos e pomares"
            ]
        },
        specs: {
            en: {
                "Models": "1.5m³ / 3m³",
                "Hopper Volume": "1.5m³ / 3m³ (customizable)",
                "Load Capacity": "2t / 4t",
                "Engine Power": "32kW (Changchai)",
                "Machine Size (L×W×H)": "4600×1850×1500mm / 4700×1850×1830mm",
                "Spreading Width": "8-15m (both models)",
                "Weight": "1490kg / 1640kg",
                "Tire Type": "Front 6.00-14 / Rear 7.00-16"
            },
            es: {
                "Modelos": "1.5m³ / 3m³",
                "Volumen de tolva": "1.5m³ / 3m³ (personalizable)",
                "Capacidad de carga": "2t / 4t",
                "Potencia del motor": "32kW (Changchai)",
                "Tamaño": "4600×1850×1500mm / 4700×1850×1830mm",
                "Ancho de esparcimiento": "8-15m",
                "Peso": "1490kg / 1640kg",
                "Neumáticos": "Del. 6.00-14 / Tras. 7.00-16"
            },
            fr: {
                "Modèles": "1.5m³ / 3m³",
                "Volume trémie": "1.5m³ / 3m³ (personnalisable)",
                "Capacité de charge": "2t / 4t",
                "Puissance moteur": "32kW (Changchai)",
                "Taille": "4600×1850×1500mm / 4700×1850×1830mm",
                "Largeur d'épandage": "8-15m",
                "Poids": "1490kg / 1640kg",
                "Pneus": "Av. 6.00-14 / Arr. 7.00-16"
            },
            ar: {
                "الموديلات": "1.5 م³ / 3 م³",
                "سعة القادوس": "1.5 م³ / 3 م³ (قابل للتخصيص)",
                "سعة التحميل": "2 طن / 4 طن",
                "قوة المحرك": "32 كيلوواط (Changchai)",
                "الحجم": "4600×1850×1500 ملم / 4700×1850×1830 ملم",
                "عرض النثر": "8-15 م",
                "الوزن": "1490 كجم / 1640 كجم",
                "الإطارات": "أمامي 6.00-14 / خلفي 7.00-16"
            },
            ru: {
                "Модели": "1.5м³ / 3м³",
                "Объем бункера": "1.5м³ / 3м³",
                "Грузоподъемность": "2т / 4т",
                "Двигатель": "32 кВт (Changchai)",
                "Размеры": "4600×1850×1500мм / 4700×1850×1830мм",
                "Ширина": "8-15м",
                "Вес": "1490кг / 1640кг",
                "Шины": "Перед 6.00-14 / Зад 7.00-16"
            },
            pt: {
                "Modelos": "1.5m³ / 3m³",
                "Volume tremonha": "1.5m³ / 3m³ (personalizável)",
                "Capacidade de carga": "2t / 4t",
                "Potência do motor": "32kW (Changchai)",
                "Tamanho": "4600×1850×1500mm / 4700×1850×1830mm",
                "Largura de espalhamento": "8-15m",
                "Peso": "1490kg / 1640kg",
                "Pneus": "Dianteiro 6.00-14 / Traseiro 7.00-16"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Greenhouses, farmland, orchards, pastures, medium farms"
        }
    },

    // ============================================================
    //  🔩 农机具 → 其他农机具 → 履带式撒肥车
    // ============================================================
    {
        id: "OT-009",
        category: "farm-machinery",
        subCategory: "other-farm",
        image: "/image/tracked-spreader.jpg",
        name: {
            en: "Tracked Manure Spreader - 3-5m³ Capacity (All-Terrain)",
            es: "Esparcidor de Estiércol con Orugas - Capacidad 3-5m³ (Todo Terreno)",
            fr: "Épandeur de Fumier à Chenilles - Capacité 3-5m³ (Tout Terrain)",
            ar: "ناشر سماد مجنزر - سعة 3-5 م³ (جميع التضاريس)",
            ru: "Гусеничный разбрасыватель навоза - 3-5м³ (вездеход)",
            pt: "Espalhador de Esterco com Esteiras - Capacidade 3-5m³ (Todo Terreno)"
        },
        desc: {
            en: "The Tracked Manure Spreader is a powerful all-terrain machine for fertilizer application in challenging conditions. Features tracked chassis with 490 engine, 3-5m³ hopper capacity, and hydraulic control. Available with twin disc or horizontal auger spreading mechanism with reinforced crushing blades for excellent breaking capability. Ideal for greenhouses, farmland, paddy fields, orchards, and wet or soft terrain.",
            es: "El esparcidor de estiércol con orugas es una máquina todoterreno potente. Capacidad de 3-5m³ y control hidráulico. Ideal para invernaderos, campos, arrozales y terrenos húmedos.",
            fr: "L'épandeur de fumier à chenilles est une machine tout-terrain puissante. Capacité 3-5m³ et contrôle hydraulique. Idéal pour les serres, champs et rizières.",
            ar: "ناشر السماد المجنزر هو آلة قوية لجميع التضاريس. سعة 3-5 م³ وتحكم هيدروليكي. مثالي للدفيئات والحقول والأراضي الرطبة.",
            ru: "Гусеничный разбрасыватель навоза - мощная вездеходная машина. Емкость 3-5м³ и гидравлическое управление. Идеален для теплиц, полей и влажных почв.",
            pt: "O espalhador de esterco com esteiras é uma máquina todo-terreno potente. Capacidade 3-5m³ e controle hidráulico. Ideal para estufas, campos e terrenos úmidos."
        },
        features: {
            en: [
                "Tracked chassis with 490 engine for excellent traction",
                "3m³ or 5m³ hopper capacity (customizable)",
                "Load capacity up to 6 tons for efficient operation",
                "Twin disc or horizontal auger spreading mechanism",
                "Reinforced crushing blades for excellent breaking capability",
                "Hydraulic control for speed and application rate adjustment",
                "Spreading width 8-15m for wide coverage",
                "Thickened steel body for durability",
                "Import reducer and precision hydraulic speed control valve",
                "Suitable for greenhouses, farmland, paddy fields, orchards, and wet terrain"
            ],
            es: [
                "Chasis con orugas y motor 490",
                "Capacidad de tolva de 3-5m³ (personalizable)",
                "Capacidad de carga hasta 6 toneladas",
                "Mecanismo de doble disco o sinfín horizontal",
                "Cuchillas de trituración reforzadas",
                "Control hidráulico",
                "Ancho de esparcimiento 8-15m",
                "Cuerpo de acero reforzado",
                "Válvula de control de velocidad hidráulica de precisión",
                "Adecuado para invernaderos, campos, arrozales y terrenos húmedos"
            ],
            fr: [
                "Châssis à chenilles avec moteur 490",
                "Capacité de trémie 3-5m³ (personnalisable)",
                "Capacité de charge jusqu'à 6 tonnes",
                "Mécanisme à double disque ou vis horizontale",
                "Lames de broyage renforcées",
                "Contrôle hydraulique",
                "Largeur d'épandage 8-15m",
                "Corps en acier renforcé",
                "Vanne de régulation hydraulique de précision",
                "Convient aux serres, champs, rizières et terrains humides"
            ],
            ar: [
                "هيكل مجنزر مع محرك 490",
                "سعة قادوس 3-5 م³ (قابل للتخصيص)",
                "سعة تحميل تصل إلى 6 طن",
                "آلية قرصين أو مثقب أفقي",
                "شفرات تكسير معززة",
                "تحكم هيدروليكي",
                "عرض نثر 8-15 م",
                "هيكل صلب سميك",
                "صمام تحكم هيدروليكي دقيق",
                "مناسب للدفيئات والحقول والأراضي الرطبة"
            ],
            ru: [
                "Гусеничное шасси с двигателем 490",
                "Бункер 3-5м³ (на заказ)",
                "Грузоподъемность до 6 тонн",
                "Двухдисковый или горизонтальный шнек",
                "Усиленные ножи для измельчения",
                "Гидравлическое управление",
                "Ширина 8-15м",
                "Утолщенный стальной корпус",
                "Точный гидравлический клапан регулировки скорости",
                "Подходит для теплиц, полей, рисовых полей и влажных почв"
            ],
            pt: [
                "Chassi com esteiras e motor 490",
                "Capacidade de tremonha 3-5m³ (personalizável)",
                "Capacidade de carga até 6 toneladas",
                "Mecanismo de disco duplo ou rosca horizontal",
                "Lâminas de trituração reforçadas",
                "Controle hidráulico",
                "Largura de espalhamento 8-15m",
                "Corpo em aço reforçado",
                "Válvula de controle hidráulico de precisão",
                "Adequado para estufas, campos, arrozais e terrenos úmidos"
            ]
        },
        specs: {
            en: {
                "Models": "3m³ / 5m³",
                "Hopper Volume": "3m³ / 5m³ (customizable)",
                "Load Capacity": "4t / 6t",
                "Engine": "490 engine",
                "Machine Size (L×W×H)": "3650×1950×1700mm / 4200×2100×2120mm",
                "Spreading Width": "8-15m (both models)",
                "Weight": "2210kg / 2450kg",
                "Track Size": "320×90×56 (both models)"
            },
            es: {
                "Modelos": "3m³ / 5m³",
                "Volumen de tolva": "3m³ / 5m³ (personalizable)",
                "Capacidad de carga": "4t / 6t",
                "Motor": "Motor 490",
                "Tamaño": "3650×1950×1700mm / 4200×2100×2120mm",
                "Ancho de esparcimiento": "8-15m",
                "Peso": "2210kg / 2450kg",
                "Tamaño de oruga": "320×90×56"
            },
            fr: {
                "Modèles": "3m³ / 5m³",
                "Volume trémie": "3m³ / 5m³ (personnalisable)",
                "Capacité de charge": "4t / 6t",
                "Moteur": "Moteur 490",
                "Taille": "3650×1950×1700mm / 4200×2100×2120mm",
                "Largeur d'épandage": "8-15m",
                "Poids": "2210kg / 2450kg",
                "Taille de chenille": "320×90×56"
            },
            ar: {
                "الموديلات": "3 م³ / 5 م³",
                "سعة القادوس": "3 م³ / 5 م³ (قابل للتخصيص)",
                "سعة التحميل": "4 طن / 6 طن",
                "المحرك": "محرك 490",
                "الحجم": "3650×1950×1700 ملم / 4200×2100×2120 ملم",
                "عرض النثر": "8-15 م",
                "الوزن": "2210 كجم / 2450 كجم",
                "حجم الجنزير": "320×90×56"
            },
            ru: {
                "Модели": "3м³ / 5м³",
                "Объем бункера": "3м³ / 5м³",
                "Грузоподъемность": "4т / 6т",
                "Двигатель": "Двигатель 490",
                "Размеры": "3650×1950×1700мм / 4200×2100×2120мм",
                "Ширина": "8-15м",
                "Вес": "2210кг / 2450кг",
                "Гусеницы": "320×90×56"
            },
            pt: {
                "Modelos": "3m³ / 5m³",
                "Volume tremonha": "3m³ / 5m³ (personalizável)",
                "Capacidade de carga": "4t / 6t",
                "Motor": "Motor 490",
                "Tamanho": "3650×1950×1700mm / 4200×2100×2120mm",
                "Largura de espalhamento": "8-15m",
                "Peso": "2210kg / 2450kg",
                "Tamanho da esteira": "320×90×56"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-35 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Wet terrain, paddy fields, orchards, greenhouses, soft soil, all-terrain farming"
        }
    },
        // ============================================================
    //  🔧 配件 → 风冷式液压油冷却器 KY系列
    // ============================================================
    
    // ============================================================
    //  KY-40 风冷式液压油冷却器
    // ============================================================
    {
        id: "PT-003",
        category: "parts",
        subCategory: null,
        image: "/image/oil-cooler-ky40.jpg",
        name: {
            en: "KY-40 Air Cooled Hydraulic Oil Cooler - 40L/min Capacity",
            es: "Enfriador de Aceite Hidráulico Refrigerado por Aire KY-40 - Capacidad 40L/min",
            fr: "Refroidisseur d'Huile Hydraulique Refroidi par Air KY-40 - Capacité 40L/min",
            ar: "مبردة زيت هيدروليكي مبردة بالهواء KY-40 - سعة 40 لتر/دقيقة",
            ru: "Воздушный маслоохладитель KY-40 - Производительность 40 л/мин",
            pt: "Resfriador de Óleo Hidráulico Refrigerado a Ar KY-40 - Capacidade 40L/min"
        },
        desc: {
            en: "The KY-40 air cooled hydraulic oil cooler is a compact and efficient cooling solution for hydraulic systems, lubrication systems, and industrial equipment. Features high-performance axial fan with powerful heat sink, suitable for oil drain cooling and return oil cooling. Available with AC220/380V, DC12/24V fan options. Ideal for hydraulic power stations, machine tools, gearboxes, and agricultural machinery hydraulic systems.",
            es: "El enfriador de aceite hidráulico KY-40 es una solución compacta y eficiente para sistemas hidráulicos. Disponible con opciones de ventilador AC220/380V y DC12/24V. Ideal para centrales hidráulicas y maquinaria agrícola.",
            fr: "Le refroidisseur d'huile hydraulique KY-40 est une solution compacte et efficace pour les systèmes hydrauliques. Disponible avec options de ventilateur AC220/380V et DC12/24V.",
            ar: "مبردة الزيت الهيدروليكي KY-40 هي حل مضغوط وفعال للأنظمة الهيدروليكية. متوفرة بخيارات مروحة AC220/380V و DC12/24V.",
            ru: "Маслоохладитель KY-40 - компактное и эффективное решение для гидравлических систем. Доступен с вентиляторами AC220/380V и DC12/24V.",
            pt: "O resfriador de óleo hidráulico KY-40 é uma solução compacta e eficiente para sistemas hidráulicos. Disponível com opções de ventilador AC220/380V e DC12/24V."
        },
        features: {
            en: [
                "Compact design with high-performance axial fan",
                "Oil passing capacity up to 40L/min at 10MPa",
                "Powerful heat sink for efficient cooling",
                "Cooling capacity up to 34.4W/°C",
                "Multiple voltage options: AC220/380V, DC12/24V",
                "Low power consumption (25-38W)",
                "Suitable for oil drain cooling and return oil cooling",
                "Test pressure: 2.8MPa strength test, 1.8MPa air tightness test",
                "Operating temperature: -2°C to +55°C",
                "Fan default suction type, IP protection available"
            ],
            es: [
                "Diseño compacto con ventilador axial de alto rendimiento",
                "Capacidad de paso de aceite hasta 40L/min a 10MPa",
                "Disipador de calor potente",
                "Capacidad de refrigeración hasta 34.4W/°C",
                "Múltiples opciones de voltaje",
                "Bajo consumo de energía (25-38W)",
                "Adecuado para refrigeración de retorno",
                "Presión de prueba: 2.8MPa",
                "Temperatura de operación: -2°C a +55°C"
            ],
            fr: [
                "Conception compacte avec ventilateur axial haute performance",
                "Capacité de passage d'huile jusqu'à 40L/min à 10MPa",
                "Dissipateur thermique puissant",
                "Capacité de refroidissement jusqu'à 34.4W/°C",
                "Multiples options de tension",
                "Faible consommation (25-38W)",
                "Convient au refroidissement de retour",
                "Pression d'essai: 2.8MPa",
                "Température de fonctionnement: -2°C à +55°C"
            ],
            ar: [
                "تصميم مضغوط مع مروحة محورية عالية الأداء",
                "سعة مرور الزيت تصل إلى 40 لتر/دقيقة عند 10 ميجا باسكال",
                "مشتت حراري قوي",
                "سعة تبريد تصل إلى 34.4 واط/درجة مئوية",
                "خيارات جهد متعددة",
                "استهلاك منخفض للطاقة (25-38 واط)",
                "مناسب لتبريد زيت العودة",
                "ضغط اختبار: 2.8 ميجا باسكال",
                "درجة حرارة التشغيل: -2 درجة مئوية إلى +55 درجة مئوية"
            ],
            ru: [
                "Компактная конструкция с высокопроизводительным осевым вентилятором",
                "Пропускная способность до 40 л/мин при 10 МПа",
                "Мощный радиатор",
                "Охлаждающая способность до 34.4 Вт/°C",
                "Несколько вариантов напряжения",
                "Низкое энергопотребление (25-38 Вт)",
                "Подходит для обратного охлаждения",
                "Давление испытания: 2.8 МПа",
                "Температура: -2°C до +55°C"
            ],
            pt: [
                "Design compacto com ventilador axial de alto desempenho",
                "Capacidade de passagem de óleo até 40L/min a 10MPa",
                "Dissipador de calor potente",
                "Capacidade de refrigeração até 34.4W/°C",
                "Múltiplas opções de tensão",
                "Baixo consumo de energia (25-38W)",
                "Adequado para refrigeração de retorno",
                "Pressão de teste: 2.8MPa",
                "Temperatura de operação: -2°C a +55°C"
            ]
        },
        specs: {
            en: {
                "Model": "KY-40",
                "Oil Passing Capacity": "≤40L/min (10MPa) / ≤30L/min (15MPa) / ≤20L/min (20MPa) / ≤10L/min (25MPa)",
                "Cooling Capacity": "34.4W/°C (10L/min flow)",
                "Fan Voltage": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Fan Power": "36W / 38W / 25W / 25W",
                "Fan Current": "0.23A / 0.12A / 2.0A / 1.0A",
                "Test Pressure": "2.8MPa (strength) / 1.8MPa (air tightness)",
                "Operating Temp": "-2°C to +55°C",
                "Application": "Oil drain cooling / Return oil cooling"
            },
            es: {
                "Modelo": "KY-40",
                "Capacidad de paso de aceite": "≤40L/min (10MPa) / ≤30L/min (15MPa) / ≤20L/min (20MPa) / ≤10L/min (25MPa)",
                "Capacidad de refrigeración": "34.4W/°C",
                "Voltaje del ventilador": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Potencia del ventilador": "36W / 38W / 25W / 25W",
                "Corriente": "0.23A / 0.12A / 2.0A / 1.0A",
                "Presión de prueba": "2.8MPa / 1.8MPa",
                "Temperatura": "-2°C a +55°C"
            },
            fr: {
                "Modèle": "KY-40",
                "Capacité de passage": "≤40L/min (10MPa) / ≤30L/min (15MPa) / ≤20L/min (20MPa) / ≤10L/min (25MPa)",
                "Capacité de refroidissement": "34.4W/°C",
                "Tension ventilateur": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Puissance ventilateur": "36W / 38W / 25W / 25W",
                "Courant": "0.23A / 0.12A / 2.0A / 1.0A",
                "Pression d'essai": "2.8MPa / 1.8MPa",
                "Température": "-2°C à +55°C"
            },
            ar: {
                "الموديل": "KY-40",
                "سعة مرور الزيت": "≤40 لتر/دقيقة (10 ميجا باسكال) / ≤30 لتر/دقيقة (15 ميجا باسكال) / ≤20 لتر/دقيقة (20 ميجا باسكال) / ≤10 لتر/دقيقة (25 ميجا باسكال)",
                "سعة التبريد": "34.4 واط/درجة مئوية",
                "جهد المروحة": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "قوة المروحة": "36 واط / 38 واط / 25 واط / 25 واط",
                "التيار": "0.23 أمبير / 0.12 أمبير / 2.0 أمبير / 1.0 أمبير",
                "ضغط الاختبار": "2.8 ميجا باسكال / 1.8 ميجا باسكال",
                "درجة الحرارة": "-2 درجة مئوية إلى +55 درجة مئوية"
            },
            ru: {
                "Модель": "KY-40",
                "Пропускная способность": "≤40 л/мин (10МПа) / ≤30 л/мин (15МПа) / ≤20 л/мин (20МПа) / ≤10 л/мин (25МПа)",
                "Охлаждающая способность": "34.4 Вт/°C",
                "Напряжение вентилятора": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Мощность вентилятора": "36Вт / 38Вт / 25Вт / 25Вт",
                "Ток": "0.23А / 0.12А / 2.0А / 1.0А",
                "Давление": "2.8МПа / 1.8МПа",
                "Температура": "-2°C до +55°C"
            },
            pt: {
                "Modelo": "KY-40",
                "Capacidade de passagem": "≤40L/min (10MPa) / ≤30L/min (15MPa) / ≤20L/min (20MPa) / ≤10L/min (25MPa)",
                "Capacidade de refrigeração": "34.4W/°C",
                "Tensão do ventilador": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Potência do ventilador": "36W / 38W / 25W / 25W",
                "Corrente": "0.23A / 0.12A / 2.0A / 1.0A",
                "Pressão de teste": "2.8MPa / 1.8MPa",
                "Temperatura": "-2°C a +55°C"
            }
        },
        inquiry: {
            minOrder: "10 units",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "5 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Hydraulic power stations, machine tools, gearboxes, agricultural machinery hydraulic systems"
        }
    },

    // ============================================================
    //  KY-60 风冷式液压油冷却器
    // ============================================================
    {
        id: "PT-004",
        category: "parts",
        subCategory: null,
        image: "/image/oil-cooler-ky60.jpg",
        name: {
            en: "KY-60 Air Cooled Hydraulic Oil Cooler - 60L/min Capacity",
            es: "Enfriador de Aceite Hidráulico Refrigerado por Aire KY-60 - Capacidad 60L/min",
            fr: "Refroidisseur d'Huile Hydraulique Refroidi par Air KY-60 - Capacité 60L/min",
            ar: "مبردة زيت هيدروليكي مبردة بالهواء KY-60 - سعة 60 لتر/دقيقة",
            ru: "Воздушный маслоохладитель KY-60 - Производительность 60 л/мин",
            pt: "Resfriador de Óleo Hidráulico Refrigerado a Ar KY-60 - Capacidade 60L/min"
        },
        desc: {
            en: "The KY-60 air cooled hydraulic oil cooler is a medium-capacity cooling solution for hydraulic and lubrication systems. Features high-performance axial fan with optimized heat sink design for efficient heat dissipation. Available with AC220/380V, DC12/24V fan options. Suitable for oil drain cooling and return oil cooling in industrial and agricultural applications.",
            es: "El enfriador de aceite hidráulico KY-60 es una solución de refrigeración de capacidad media. Disponible con opciones de ventilador AC220/380V y DC12/24V.",
            fr: "Le refroidisseur d'huile hydraulique KY-60 est une solution de refroidissement de capacité moyenne. Disponible avec options de ventilateur AC220/380V et DC12/24V.",
            ar: "مبردة الزيت الهيدروليكي KY-60 هي حل تبريد متوسط السعة. متوفرة بخيارات مروحة AC220/380V و DC12/24V.",
            ru: "Маслоохладитель KY-60 - решение средней мощности для гидравлических систем. Доступен с вентиляторами AC220/380V и DC12/24V.",
            pt: "O resfriador de óleo hidráulico KY-60 é uma solução de refrigeração de média capacidade. Disponível com opções de ventilador AC220/380V e DC12/24V."
        },
        features: {
            en: [
                "Medium capacity design for hydraulic systems",
                "Oil passing capacity up to 60L/min at 10MPa",
                "Cooling capacity up to 43.0W/°C",
                "Multiple voltage options: AC220/380V, DC12/24V",
                "Low power consumption (25-38W)",
                "Suitable for oil drain cooling and return oil cooling",
                "Test pressure: 2.8MPa strength test, 1.8MPa air tightness test",
                "Operating temperature: -2°C to +55°C",
                "Fan default suction type"
            ],
            es: [
                "Diseño de capacidad media",
                "Capacidad de paso de aceite hasta 60L/min a 10MPa",
                "Capacidad de refrigeración hasta 43.0W/°C",
                "Múltiples opciones de voltaje",
                "Bajo consumo de energía",
                "Adecuado para refrigeración de retorno",
                "Presión de prueba: 2.8MPa"
            ],
            fr: [
                "Conception de capacité moyenne",
                "Capacité de passage jusqu'à 60L/min à 10MPa",
                "Capacité de refroidissement jusqu'à 43.0W/°C",
                "Multiples options de tension",
                "Faible consommation",
                "Convient au refroidissement de retour",
                "Pression d'essai: 2.8MPa"
            ],
            ar: [
                "تصميم متوسط السعة",
                "سعة مرور الزيت تصل إلى 60 لتر/دقيقة عند 10 ميجا باسكال",
                "سعة تبريد تصل إلى 43.0 واط/درجة مئوية",
                "خيارات جهد متعددة",
                "استهلاك منخفض للطاقة",
                "مناسب لتبريد زيت العودة",
                "ضغط اختبار: 2.8 ميجا باسكال"
            ],
            ru: [
                "Конструкция средней мощности",
                "Пропускная способность до 60 л/мин при 10 МПа",
                "Охлаждающая способность до 43.0 Вт/°C",
                "Несколько вариантов напряжения",
                "Низкое энергопотребление",
                "Подходит для обратного охлаждения",
                "Давление испытания: 2.8 МПа"
            ],
            pt: [
                "Design de média capacidade",
                "Capacidade de passagem até 60L/min a 10MPa",
                "Capacidade de refrigeração até 43.0W/°C",
                "Múltiplas opções de tensão",
                "Baixo consumo de energia",
                "Adequado para refrigeração de retorno",
                "Pressão de teste: 2.8MPa"
            ]
        },
        specs: {
            en: {
                "Model": "KY-60",
                "Oil Passing Capacity": "≤60L/min (10MPa) / ≤35L/min (15MPa) / ≤25L/min (20MPa) / ≤15L/min (25MPa)",
                "Cooling Capacity": "43.0W/°C (10L/min flow)",
                "Fan Voltage": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Fan Power": "36W / 38W / 25W / 25W",
                "Fan Current": "0.23A / 0.12A / 2.0A / 1.0A",
                "Test Pressure": "2.8MPa (strength) / 1.8MPa (air tightness)",
                "Operating Temp": "-2°C to +55°C",
                "Application": "Oil drain cooling / Return oil cooling"
            },
            es: {
                "Modelo": "KY-60",
                "Capacidad de paso": "≤60L/min (10MPa) / ≤35L/min (15MPa) / ≤25L/min (20MPa) / ≤15L/min (25MPa)",
                "Capacidad de refrigeración": "43.0W/°C",
                "Voltaje del ventilador": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Potencia del ventilador": "36W / 38W / 25W / 25W",
                "Corriente": "0.23A / 0.12A / 2.0A / 1.0A",
                "Presión de prueba": "2.8MPa / 1.8MPa"
            },
            fr: {
                "Modèle": "KY-60",
                "Capacité de passage": "≤60L/min (10MPa) / ≤35L/min (15MPa) / ≤25L/min (20MPa) / ≤15L/min (25MPa)",
                "Capacité de refroidissement": "43.0W/°C",
                "Tension ventilateur": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Puissance ventilateur": "36W / 38W / 25W / 25W",
                "Courant": "0.23A / 0.12A / 2.0A / 1.0A",
                "Pression d'essai": "2.8MPa / 1.8MPa"
            },
            ar: {
                "الموديل": "KY-60",
                "سعة مرور الزيت": "≤60 لتر/دقيقة (10 ميجا باسكال) / ≤35 لتر/دقيقة (15 ميجا باسكال) / ≤25 لتر/دقيقة (20 ميجا باسكال) / ≤15 لتر/دقيقة (25 ميجا باسكال)",
                "سعة التبريد": "43.0 واط/درجة مئوية",
                "جهد المروحة": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "قوة المروحة": "36 واط / 38 واط / 25 واط / 25 واط",
                "التيار": "0.23 أمبير / 0.12 أمبير / 2.0 أمبير / 1.0 أمبير",
                "ضغط الاختبار": "2.8 ميجا باسكال / 1.8 ميجا باسكال"
            },
            ru: {
                "Модель": "KY-60",
                "Пропускная способность": "≤60 л/мин (10МПа) / ≤35 л/мин (15МПа) / ≤25 л/мин (20МПа) / ≤15 л/мин (25МПа)",
                "Охлаждающая способность": "43.0 Вт/°C",
                "Напряжение": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Мощность": "36Вт / 38Вт / 25Вт / 25Вт",
                "Ток": "0.23А / 0.12А / 2.0А / 1.0А",
                "Давление": "2.8МПа / 1.8МПа"
            },
            pt: {
                "Modelo": "KY-60",
                "Capacidade de passagem": "≤60L/min (10MPa) / ≤35L/min (15MPa) / ≤25L/min (20MPa) / ≤15L/min (25MPa)",
                "Capacidade de refrigeração": "43.0W/°C",
                "Tensão do ventilador": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Potência do ventilador": "36W / 38W / 25W / 25W",
                "Corrente": "0.23A / 0.12A / 2.0A / 1.0A",
                "Pressão de teste": "2.8MPa / 1.8MPa"
            }
        },
        inquiry: {
            minOrder: "10 units",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "5 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Hydraulic systems, lubrication systems, industrial equipment, agricultural machinery"
        }
    },

    // ============================================================
    //  KY-150 风冷式液压油冷却器
    // ============================================================
    {
        id: "PT-005",
        category: "parts",
        subCategory: null,
        image: "/image/oil-cooler-ky150.jpg",
        name: {
            en: "KY-150 Air Cooled Hydraulic Oil Cooler - 150L/min Capacity",
            es: "Enfriador de Aceite Hidráulico Refrigerado por Aire KY-150 - Capacidad 150L/min",
            fr: "Refroidisseur d'Huile Hydraulique Refroidi par Air KY-150 - Capacité 150L/min",
            ar: "مبردة زيت هيدروليكي مبردة بالهواء KY-150 - سعة 150 لتر/دقيقة",
            ru: "Воздушный маслоохладитель KY-150 - Производительность 150 л/мин",
            pt: "Resfriador de Óleo Hidráulico Refrigerado a Ar KY-150 - Capacidade 150L/min"
        },
        desc: {
            en: "The KY-150 air cooled hydraulic oil cooler is a high-capacity cooling solution for large hydraulic systems and industrial applications. Features high-performance axial fan with IP54/IP56 protection, powerful heat sink, and cooling capacity up to 35.2W/°C. Available with AC220/380V, DC12/24V fan options. Suitable for heavy-duty hydraulic systems, lubrication systems, and industrial machinery cooling.",
            es: "El enfriador de aceite hidráulico KY-150 es una solución de alta capacidad para sistemas hidráulicos grandes. Protección IP54/IP56, capacidad de refrigeración hasta 35.2W/°C.",
            fr: "Le refroidisseur d'huile hydraulique KY-150 est une solution haute capacité pour les grands systèmes hydrauliques. Protection IP54/IP56, capacité de refroidissement jusqu'à 35.2W/°C.",
            ar: "مبردة الزيت الهيدروليكي KY-150 هي حل عالي السعة للأنظمة الهيدروليكية الكبيرة. حماية IP54/IP56، سعة تبريد تصل إلى 35.2 واط/درجة مئوية.",
            ru: "Маслоохладитель KY-150 - высокопроизводительное решение для крупных гидравлических систем. Защита IP54/IP56, охлаждение до 35.2 Вт/°C.",
            pt: "O resfriador de óleo hidráulico KY-150 é uma solução de alta capacidade para grandes sistemas hidráulicos. Proteção IP54/IP56, capacidade de refrigeração até 35.2W/°C."
        },
        features: {
            en: [
                "High capacity design for large hydraulic systems",
                "Oil passing capacity up to 150L/min at 10MPa",
                "Cooling capacity up to 35.2W/°C",
                "IP54/IP56 protection for harsh environments",
                "Multiple voltage options: AC220/380V, DC12/24V",
                "Low noise operation (56-60 dB)",
                "Test pressure: 3.5MPa strength, 2.5MPa air tightness",
                "Operating temperature: -20°C to +75°C",
                "Suitable for heavy-duty hydraulic and lubrication systems"
            ],
            es: [
                "Diseño de alta capacidad",
                "Capacidad de paso hasta 150L/min a 10MPa",
                "Capacidad de refrigeración hasta 35.2W/°C",
                "Protección IP54/IP56",
                "Múltiples opciones de voltaje",
                "Bajo nivel de ruido (56-60 dB)",
                "Presión de prueba: 3.5MPa"
            ],
            fr: [
                "Conception haute capacité",
                "Capacité de passage jusqu'à 150L/min à 10MPa",
                "Capacité de refroidissement jusqu'à 35.2W/°C",
                "Protection IP54/IP56",
                "Multiples options de tension",
                "Faible bruit (56-60 dB)",
                "Pression d'essai: 3.5MPa"
            ],
            ar: [
                "تصميم عالي السعة",
                "سعة مرور تصل إلى 150 لتر/دقيقة عند 10 ميجا باسكال",
                "سعة تبريد تصل إلى 35.2 واط/درجة مئوية",
                "حماية IP54/IP56",
                "خيارات جهد متعددة",
                "ضجيج منخفض (56-60 ديسيبل)",
                "ضغط اختبار: 3.5 ميجا باسكال"
            ],
            ru: [
                "Высокопроизводительная конструкция",
                "Пропускная способность до 150 л/мин при 10 МПа",
                "Охлаждающая способность до 35.2 Вт/°C",
                "Защита IP54/IP56",
                "Несколько вариантов напряжения",
                "Низкий уровень шума (56-60 дБ)",
                "Давление испытания: 3.5 МПа"
            ],
            pt: [
                "Design de alta capacidade",
                "Capacidade de passagem até 150L/min a 10MPa",
                "Capacidade de refrigeração até 35.2W/°C",
                "Proteção IP54/IP56",
                "Múltiplas opções de tensão",
                "Baixo ruído (56-60 dB)",
                "Pressão de teste: 3.5MPa"
            ]
        },
        specs: {
            en: {
                "Model": "KY-150",
                "Oil Passing Capacity": "≤150L/min (10MPa) / ≤110L/min (15MPa) / ≤80L/min (20MPa) / ≤50L/min (25MPa)",
                "Cooling Capacity": "35.2W/°C (10L/min flow)",
                "Fan Voltage": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Fan Power": "95W / 95W / ≤16.0A / ≤8.5A",
                "Protection Class": "IP54 / IP54 / IP56 / IP56",
                "Noise Level": "56dB / 56dB / 60dB / 60dB",
                "Test Pressure": "3.5MPa (strength) / 2.5MPa (air tightness)",
                "Operating Temp": "-20°C to +75°C"
            },
            es: {
                "Modelo": "KY-150",
                "Capacidad de paso": "≤150L/min (10MPa) / ≤110L/min (15MPa) / ≤80L/min (20MPa) / ≤50L/min (25MPa)",
                "Capacidad de refrigeración": "35.2W/°C",
                "Voltaje del ventilador": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Potencia": "95W / 95W / ≤16.0A / ≤8.5A",
                "Protección": "IP54 / IP54 / IP56 / IP56",
                "Ruido": "56dB / 56dB / 60dB / 60dB",
                "Presión de prueba": "3.5MPa / 2.5MPa"
            },
            fr: {
                "Modèle": "KY-150",
                "Capacité de passage": "≤150L/min (10MPa) / ≤110L/min (15MPa) / ≤80L/min (20MPa) / ≤50L/min (25MPa)",
                "Capacité de refroidissement": "35.2W/°C",
                "Tension": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Puissance": "95W / 95W / ≤16.0A / ≤8.5A",
                "Protection": "IP54 / IP54 / IP56 / IP56",
                "Bruit": "56dB / 56dB / 60dB / 60dB",
                "Pression d'essai": "3.5MPa / 2.5MPa"
            },
            ar: {
                "الموديل": "KY-150",
                "سعة مرور الزيت": "≤150 لتر/دقيقة (10 ميجا باسكال) / ≤110 لتر/دقيقة (15 ميجا باسكال) / ≤80 لتر/دقيقة (20 ميجا باسكال) / ≤50 لتر/دقيقة (25 ميجا باسكال)",
                "سعة التبريد": "35.2 واط/درجة مئوية",
                "جهد المروحة": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "القوة": "95 واط / 95 واط / ≤16.0 أمبير / ≤8.5 أمبير",
                "الحماية": "IP54 / IP54 / IP56 / IP56",
                "الضجيج": "56 ديسيبل / 56 ديسيبل / 60 ديسيبل / 60 ديسيبل",
                "ضغط الاختبار": "3.5 ميجا باسكال / 2.5 ميجا باسكال"
            },
            ru: {
                "Модель": "KY-150",
                "Пропускная способность": "≤150 л/мин (10МПа) / ≤110 л/мин (15МПа) / ≤80 л/мин (20МПа) / ≤50 л/мин (25МПа)",
                "Охлаждающая способность": "35.2 Вт/°C",
                "Напряжение": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Мощность": "95Вт / 95Вт / ≤16.0А / ≤8.5А",
                "Защита": "IP54 / IP54 / IP56 / IP56",
                "Шум": "56дБ / 56дБ / 60дБ / 60дБ",
                "Давление": "3.5МПа / 2.5МПа"
            },
            pt: {
                "Modelo": "KY-150",
                "Capacidade de passagem": "≤150L/min (10MPa) / ≤110L/min (15MPa) / ≤80L/min (20MPa) / ≤50L/min (25MPa)",
                "Capacidade de refrigeração": "35.2W/°C",
                "Tensão": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Potência": "95W / 95W / ≤16.0A / ≤8.5A",
                "Proteção": "IP54 / IP54 / IP56 / IP56",
                "Ruído": "56dB / 56dB / 60dB / 60dB",
                "Pressão de teste": "3.5MPa / 2.5MPa"
            }
        },
        inquiry: {
            minOrder: "10 units",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "5 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Large hydraulic systems, industrial machinery, heavy equipment cooling, lubrication systems"
        }
    },

    // ============================================================
    //  KY-200 风冷式液压油冷却器
    // ============================================================
    {
        id: "PT-006",
        category: "parts",
        subCategory: null,
        image: "/image/oil-cooler-ky200.png",
        name: {
            en: "KY-200 Air Cooled Hydraulic Oil Cooler - 200L/min Capacity",
            es: "Enfriador de Aceite Hidráulico Refrigerado por Aire KY-200 - Capacidad 200L/min",
            fr: "Refroidisseur d'Huile Hydraulique Refroidi par Air KY-200 - Capacité 200L/min",
            ar: "مبردة زيت هيدروليكي مبردة بالهواء KY-200 - سعة 200 لتر/دقيقة",
            ru: "Воздушный маслоохладитель KY-200 - Производительность 200 л/мин",
            pt: "Resfriador de Óleo Hidráulico Refrigerado a Ar KY-200 - Capacidade 200L/min"
        },
        desc: {
            en: "The KY-200 air cooled hydraulic oil cooler is a high-performance cooling solution for heavy-duty hydraulic systems and industrial applications. Features powerful axial fan with IP54/IP56 protection, robust heat sink design, and cooling capacity optimized for large oil flows. Available with AC220/380V, DC12/24V fan options. Suitable for heavy machinery, construction equipment, and large industrial hydraulic systems.",
            es: "El enfriador de aceite hidráulico KY-200 es una solución de refrigeración de alto rendimiento para sistemas hidráulicos pesados. Protección IP54/IP56, capacidad optimizada para grandes caudales de aceite.",
            fr: "Le refroidisseur d'huile hydraulique KY-200 est une solution de refroidissement haute performance pour les systèmes hydrauliques lourds. Protection IP54/IP56, capacité optimisée pour les grands débits d'huile.",
            ar: "مبردة الزيت الهيدروليكي KY-200 هي حل تبريد عالي الأداء للأنظمة الهيدروليكية الثقيلة. حماية IP54/IP56، سعة محسنة للتدفقات الكبيرة.",
            ru: "Маслоохладитель KY-200 - высокопроизводительное решение для тяжелых гидравлических систем. Защита IP54/IP56, оптимизирован для больших потоков масла.",
            pt: "O resfriador de óleo hidráulico KY-200 é uma solução de refrigeração de alto desempenho para sistemas hidráulicos pesados. Proteção IP54/IP56, capacidade otimizada para grandes fluxos."
        },
        features: {
            en: [
                "High performance cooling for heavy-duty systems",
                "Oil passing capacity up to 200L/min at 10MPa",
                "Cooling capacity optimized for large oil flows",
                "IP54/IP56 protection for demanding environments",
                "Multiple voltage options: AC220/380V, DC12/24V",
                "High power fan (120-135W AC, up to 16A DC)",
                "Noise level: 64-68 dB",
                "Test pressure: 3.5MPa strength, 2.5MPa air tightness",
                "Operating temperature: -20°C to +75°C",
                "Suitable for construction equipment and heavy machinery"
            ],
            es: [
                "Refrigeración de alto rendimiento",
                "Capacidad de paso hasta 200L/min a 10MPa",
                "Protección IP54/IP56",
                "Múltiples opciones de voltaje",
                "Ventilador de alta potencia (120-135W AC)",
                "Nivel de ruido: 64-68 dB",
                "Presión de prueba: 3.5MPa"
            ],
            fr: [
                "Refroidissement haute performance",
                "Capacité de passage jusqu'à 200L/min à 10MPa",
                "Protection IP54/IP56",
                "Multiples options de tension",
                "Ventilateur haute puissance (120-135W AC)",
                "Niveau de bruit: 64-68 dB",
                "Pression d'essai: 3.5MPa"
            ],
            ar: [
                "تبريد عالي الأداء",
                "سعة مرور تصل إلى 200 لتر/دقيقة عند 10 ميجا باسكال",
                "حماية IP54/IP56",
                "خيارات جهد متعددة",
                "مروحة عالية الطاقة (120-135 واط AC)",
                "مستوى الضجيج: 64-68 ديسيبل",
                "ضغط اختبار: 3.5 ميجا باسكال"
            ],
            ru: [
                "Высокопроизводительное охлаждение",
                "Пропускная способность до 200 л/мин при 10 МПа",
                "Защита IP54/IP56",
                "Несколько вариантов напряжения",
                "Мощный вентилятор (120-135 Вт AC)",
                "Уровень шума: 64-68 дБ",
                "Давление испытания: 3.5 МПа"
            ],
            pt: [
                "Refrigeração de alto desempenho",
                "Capacidade de passagem até 200L/min a 10MPa",
                "Proteção IP54/IP56",
                "Múltiplas opções de tensão",
                "Ventilador de alta potência (120-135W AC)",
                "Nível de ruído: 64-68 dB",
                "Pressão de teste: 3.5MPa"
            ]
        },
        specs: {
            en: {
                "Model": "KY-200",
                "Oil Passing Capacity": "≤200L/min (10MPa) / ≤140L/min (15MPa) / ≤120L/min (20MPa) / ≤70L/min (25MPa)",
                "Fan Voltage": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Fan Power": "120W/1.0A / 135W/0.46A / ≤16.0A / ≤8.5A",
                "Protection Class": "IP54 / IP54 / IP56 / IP56",
                "Noise Level": "64dB / 64dB / 68dB / 68dB",
                "Test Pressure": "3.5MPa (strength) / 2.5MPa (air tightness)",
                "Operating Temp": "-20°C to +75°C"
            },
            es: {
                "Modelo": "KY-200",
                "Capacidad de paso": "≤200L/min (10MPa) / ≤140L/min (15MPa) / ≤120L/min (20MPa) / ≤70L/min (25MPa)",
                "Voltaje": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Potencia": "120W/1.0A / 135W/0.46A / ≤16.0A / ≤8.5A",
                "Protección": "IP54 / IP54 / IP56 / IP56",
                "Ruido": "64dB / 64dB / 68dB / 68dB",
                "Presión": "3.5MPa / 2.5MPa"
            },
            fr: {
                "Modèle": "KY-200",
                "Capacité de passage": "≤200L/min (10MPa) / ≤140L/min (15MPa) / ≤120L/min (20MPa) / ≤70L/min (25MPa)",
                "Tension": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Puissance": "120W/1.0A / 135W/0.46A / ≤16.0A / ≤8.5A",
                "Protection": "IP54 / IP54 / IP56 / IP56",
                "Bruit": "64dB / 64dB / 68dB / 68dB",
                "Pression": "3.5MPa / 2.5MPa"
            },
            ar: {
                "الموديل": "KY-200",
                "سعة مرور الزيت": "≤200 لتر/دقيقة (10 ميجا باسكال) / ≤140 لتر/دقيقة (15 ميجا باسكال) / ≤120 لتر/دقيقة (20 ميجا باسكال) / ≤70 لتر/دقيقة (25 ميجا باسكال)",
                "جهد المروحة": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "القوة": "120 واط/1.0 أمبير / 135 واط/0.46 أمبير / ≤16.0 أمبير / ≤8.5 أمبير",
                "الحماية": "IP54 / IP54 / IP56 / IP56",
                "الضجيج": "64 ديسيبل / 64 ديسيبل / 68 ديسيبل / 68 ديسيبل",
                "ضغط الاختبار": "3.5 ميجا باسكال / 2.5 ميجا باسكال"
            },
            ru: {
                "Модель": "KY-200",
                "Пропускная способность": "≤200 л/мин (10МПа) / ≤140 л/мин (15МПа) / ≤120 л/мин (20МПа) / ≤70 л/мин (25МПа)",
                "Напряжение": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Мощность": "120Вт/1.0А / 135Вт/0.46А / ≤16.0А / ≤8.5А",
                "Защита": "IP54 / IP54 / IP56 / IP56",
                "Шум": "64дБ / 64дБ / 68дБ / 68дБ",
                "Давление": "3.5МПа / 2.5МПа"
            },
            pt: {
                "Modelo": "KY-200",
                "Capacidade de passagem": "≤200L/min (10MPa) / ≤140L/min (15MPa) / ≤120L/min (20MPa) / ≤70L/min (25MPa)",
                "Tensão": "AC220V/50Hz / AC380V/50Hz / DC12V / DC24V",
                "Potência": "120W/1.0A / 135W/0.46A / ≤16.0A / ≤8.5A",
                "Proteção": "IP54 / IP54 / IP56 / IP56",
                "Ruído": "64dB / 64dB / 68dB / 68dB",
                "Pressão": "3.5MPa / 2.5MPa"
            }
        },
        inquiry: {
            minOrder: "10 units",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "5 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Heavy machinery, construction equipment, large hydraulic systems, industrial cooling"
        }
    },

    // ============================================================
    //  KY-600/KY-700 大型风冷式液压油冷却器
    // ============================================================
    {
        id: "PT-007",
        category: "parts",
        subCategory: null,
        image: "/image/oil-cooler-ky600.jpg",
        name: {
            en: "KY-600/KY-700 Heavy-Duty Air Cooled Oil Cooler - 550-650L/min Capacity",
            es: "Enfriador de Aceite Refrigerado por Aire KY-600/KY-700 - Capacidad 550-650L/min",
            fr: "Refroidisseur d'Huile Refroidi par Air KY-600/KY-700 - Capacité 550-650L/min",
            ar: "مبردة زيت مبردة بالهواء KY-600/KY-700 - سعة 550-650 لتر/دقيقة",
            ru: "Маслоохладитель KY-600/KY-700 - Производительность 550-650 л/мин",
            pt: "Resfriador de Óleo Refrigerado a Ar KY-600/KY-700 - Capacidade 550-650L/min"
        },
        desc: {
            en: "The KY-600/KY-700 series air cooled oil coolers are industrial-grade cooling solutions for large hydraulic systems, power stations, and heavy machinery. Features high-power external rotor fans (750-800W), IP54/IP56 protection, and exceptional cooling capacity for oil flows up to 650L/min. Available with AC380V, DC12/24V, and hydraulic motor drive options. Ideal for mining equipment, large construction machinery, and industrial hydraulic power units.",
            es: "Los enfriadores de aceite KY-600/KY-700 son soluciones de refrigeración de grado industrial. Ventiladores de rotor externo de alta potencia (750-800W), protección IP54/IP56, capacidad de refrigeración excepcional. Ideales para equipos de minería y maquinaria de construcción.",
            fr: "Les refroidisseurs d'huile KY-600/KY-700 sont des solutions de refroidissement de qualité industrielle. Ventilateurs à rotor externe haute puissance (750-800W), protection IP54/IP56. Idéaux pour les équipements miniers.",
            ar: "مبرادات الزيت KY-600/KY-700 هي حلول تبريد صناعية. مراوح دوار خارجي عالية الطاقة (750-800 واط)، حماية IP54/IP56. مثالية لمعدات التعدين.",
            ru: "Маслоохладители KY-600/KY-700 - промышленные решения для охлаждения. Вентиляторы с внешним ротором (750-800 Вт), защита IP54/IP56. Идеальны для горного оборудования.",
            pt: "Os resfriadores de óleo KY-600/KY-700 são soluções de refrigeração de grau industrial. Ventiladores de rotor externo de alta potência (750-800W), proteção IP54/IP56. Ideais para equipamentos de mineração."
        },
        features: {
            en: [
                "Industrial-grade cooling for large hydraulic systems",
                "Oil passing capacity: ≤550-650L/min at 10MPa",
                "High-power external rotor fan (750-800W)",
                "IP54/IP56 protection for demanding industrial environments",
                "Multiple drive options: AC380V, DC12/24V, Hydraulic motor",
                "High air flow for maximum cooling efficiency",
                "Robust construction for continuous heavy-duty operation",
                "Test pressure: 3.5MPa strength, 2.5MPa air tightness",
                "Operating temperature: -20°C to +75°C",
                "Suitable for mining, construction, and industrial applications"
            ],
            es: [
                "Refrigeración de grado industrial",
                "Capacidad de paso: ≤550-650L/min a 10MPa",
                "Ventilador de rotor externo de alta potencia (750-800W)",
                "Protección IP54/IP56",
                "Múltiples opciones de accionamiento",
                "Construcción robusta",
                "Presión de prueba: 3.5MPa"
            ],
            fr: [
                "Refroidissement de qualité industrielle",
                "Capacité de passage: ≤550-650L/min à 10MPa",
                "Ventilateur à rotor externe haute puissance (750-800W)",
                "Protection IP54/IP56",
                "Multiples options d'entraînement",
                "Construction robuste",
                "Pression d'essai: 3.5MPa"
            ],
            ar: [
                "تبريد صناعي",
                "سعة مرور: ≤550-650 لتر/دقيقة عند 10 ميجا باسكال",
                "مروحة دوار خارجي عالية الطاقة (750-800 واط)",
                "حماية IP54/IP56",
                "خيارات تشغيل متعددة",
                "بناء قوي",
                "ضغط اختبار: 3.5 ميجا باسكال"
            ],
            ru: [
                "Промышленное охлаждение",
                "Пропускная способность: ≤550-650 л/мин при 10 МПа",
                "Вентилятор с внешним ротором (750-800 Вт)",
                "Защита IP54/IP56",
                "Несколько вариантов привода",
                "Прочная конструкция",
                "Давление испытания: 3.5 МПа"
            ],
            pt: [
                "Refrigeração de grau industrial",
                "Capacidade de passagem: ≤550-650L/min a 10MPa",
                "Ventilador de rotor externo de alta potência (750-800W)",
                "Proteção IP54/IP56",
                "Múltiplas opções de acionamento",
                "Construção robusta",
                "Pressão de teste: 3.5MPa"
            ]
        },
        specs: {
            en: {
                "Models": "KY-600 / KY-700",
                "Oil Passing Capacity": "≤550L/min (10MPa) / ≤650L/min (10MPa)",
                "Fan Type": "External rotor fan / Axial flow fan / DC fan / Hydraulic motor",
                "Fan Power": "750W/3.6A / 800W/7.0A / ≤8.0A×4 / ≤8.5A×4",
                "Protection Class": "IP54 / IP54 / IP56 / IP56",
                "Noise Level": "75dB (all models)",
                "Test Pressure": "3.5MPa (strength) / 2.5MPa (air tightness)",
                "Operating Temp": "-20°C to +75°C"
            },
            es: {
                "Modelos": "KY-600 / KY-700",
                "Capacidad de paso": "≤550L/min (10MPa) / ≤650L/min (10MPa)",
                "Tipo de ventilador": "Rotor externo / Flujo axial / DC / Motor hidráulico",
                "Potencia": "750W/3.6A / 800W/7.0A / ≤8.0A×4 / ≤8.5A×4",
                "Protección": "IP54 / IP54 / IP56 / IP56",
                "Ruido": "75dB",
                "Presión": "3.5MPa / 2.5MPa"
            },
            fr: {
                "Modèles": "KY-600 / KY-700",
                "Capacité de passage": "≤550L/min (10MPa) / ≤650L/min (10MPa)",
                "Type de ventilateur": "Rotor externe / Flux axial / DC / Moteur hydraulique",
                "Puissance": "750W/3.6A / 800W/7.0A / ≤8.0A×4 / ≤8.5A×4",
                "Protection": "IP54 / IP54 / IP56 / IP56",
                "Bruit": "75dB",
                "Pression": "3.5MPa / 2.5MPa"
            },
            ar: {
                "الموديلات": "KY-600 / KY-700",
                "سعة مرور الزيت": "≤550 لتر/دقيقة (10 ميجا باسكال) / ≤650 لتر/دقيقة (10 ميجا باسكال)",
                "نوع المروحة": "دوار خارجي / تدفق محوري / DC / محرك هيدروليكي",
                "القوة": "750 واط/3.6 أمبير / 800 واط/7.0 أمبير / ≤8.0 أمبير×4 / ≤8.5 أمبير×4",
                "الحماية": "IP54 / IP54 / IP56 / IP56",
                "الضجيج": "75 ديسيبل",
                "ضغط الاختبار": "3.5 ميجا باسكال / 2.5 ميجا باسكال"
            },
            ru: {
                "Модели": "KY-600 / KY-700",
                "Пропускная способность": "≤550 л/мин (10МПа) / ≤650 л/мин (10МПа)",
                "Тип вентилятора": "Внешний ротор / Осевой / DC / Гидромотор",
                "Мощность": "750Вт/3.6А / 800Вт/7.0А / ≤8.0А×4 / ≤8.5А×4",
                "Защита": "IP54 / IP54 / IP56 / IP56",
                "Шум": "75дБ",
                "Давление": "3.5МПа / 2.5МПа"
            },
            pt: {
                "Modelos": "KY-600 / KY-700",
                "Capacidade de passagem": "≤550L/min (10MPa) / ≤650L/min (10MPa)",
                "Tipo de ventilador": "Rotor externo / Fluxo axial / DC / Motor hidráulico",
                "Potência": "750W/3.6A / 800W/7.0A / ≤8.0A×4 / ≤8.5A×4",
                "Proteção": "IP54 / IP54 / IP56 / IP56",
                "Ruído": "75dB",
                "Pressão": "3.5MPa / 2.5MPa"
            }
        },
        inquiry: {
            minOrder: "5 units",
            leadTime: "20-30 days",
            warranty: "12 months",
            moq: "2 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Mining equipment, large construction machinery, industrial hydraulic power units, power stations"
        }
    },
        // ============================================================
    //  🌱 农机具 → 播种机械 → 手提播种器
    // ============================================================
    {
        id: "PL-004",
        category: "farm-machinery",
        subCategory: "planting",
        image: "/image/handheld-seeder.jpg",
        name: {
            en: "Handheld Push Seeder - Portable Manual Planter for Small Farms & Gardens",
            es: "Sembradora Manual Portátil - Plantadora Manual para Pequeñas Granjas y Jardines",
            fr: "Semoir Manuel Portatif - Planteuse Manuelle pour Petites Fermes et Jardins",
            ar: "بذارة يدوية محمولة - آلة زراعة يدوية للمزارع الصغيرة والحدائق",
            ru: "Ручная сеялка - Портативное ручное посадочное устройство для малых ферм и садов",
            pt: "Semeadeira Manual Portátil - Plantadora Manual para Pequenas Fazendas e Jardins"
        },
        desc: {
            en: "The Handheld Push Seeder is a lightweight, portable manual planting tool designed for efficient seed sowing in small farms, vegetable gardens, greenhouses, and orchards. Features an ergonomic design with adjustable seeding depth, suitable for various seed types including vegetables, grains, and flowers. Available in three models with different seed hopper capacities. Ideal for small-scale farmers, home gardeners, and horticulture enthusiasts looking for a cost-effective planting solution.",
            es: "La sembradora manual portátil es una herramienta de siembra ligera y portátil para granjas pequeñas, huertos, invernaderos y huertos frutales. Diseño ergonómico con profundidad de siembra ajustable. Ideal para agricultores pequeños y jardineros.",
            fr: "Le semoir manuel portatif est un outil de semis léger et portable pour les petites fermes, potagers, serres et vergers. Conception ergonomique avec profondeur de semis réglable.",
            ar: "البذارة اليدوية المحمولة هي أداة زراعة خفيفة الوزن للمزارع الصغيرة والحدائق والدفيئات. تصميم مريح مع عمق زراعة قابل للتعديل.",
            ru: "Ручная сеялка - легкий портативный инструмент для посева на малых фермах, в огородах и теплицах. Эргономичный дизайн с регулируемой глубиной посева.",
            pt: "A semeadeira manual portátil é uma ferramenta de plantio leve e portátil para pequenas fazendas, hortas e estufas. Design ergonômico com profundidade de plantio ajustável."
        },
        features: {
            en: [
                "Lightweight and portable design for easy operation",
                "Ergonomic handle for comfortable extended use",
                "Adjustable seeding depth for different seed types",
                "Suitable for vegetables, grains, flowers, and herbs",
                "Three models: FR-VPS (standard), FR-HHN (heavy-duty), FR-HHD (heavy-duty with larger hopper)",
                "Compact size for easy storage and transport",
                "High loading capacity: 1200-1500pcs per container",
                "Durable construction for long service life",
                "Ideal for small farms, home gardens, greenhouses, and orchards"
            ],
            es: [
                "Diseño ligero y portátil",
                "Mango ergonómico para uso prolongado",
                "Profundidad de siembra ajustable",
                "Adecuado para verduras, granos y flores",
                "Tres modelos disponibles",
                "Tamaño compacto para fácil almacenamiento",
                "Alta capacidad de carga",
                "Construcción duradera"
            ],
            fr: [
                "Conception légère et portable",
                "Poignée ergonomique",
                "Profondeur de semis réglable",
                "Convient aux légumes, céréales et fleurs",
                "Trois modèles disponibles",
                "Taille compacte",
                "Haute capacité de chargement",
                "Construction durable"
            ],
            ar: [
                "تصميم خفيف ومحمول",
                "مقبض مريح للاستخدام المطول",
                "عمق زراعة قابل للتعديل",
                "مناسب للخضروات والحبوب والزهور",
                "ثلاثة موديلات متوفرة",
                "حجم مضغوط للتخزين السهل",
                "سعة تحميل عالية",
                "بناء متين"
            ],
            ru: [
                "Легкая и портативная конструкция",
                "Эргономичная ручка",
                "Регулируемая глубина посева",
                "Подходит для овощей, зерновых и цветов",
                "Три модели",
                "Компактный размер",
                "Высокая загрузочная способность",
                "Прочная конструкция"
            ],
            pt: [
                "Design leve e portátil",
                "Cabo ergonômico",
                "Profundidade de plantio ajustável",
                "Adequado para vegetais, grãos e flores",
                "Três modelos disponíveis",
                "Tamanho compacto",
                "Alta capacidade de carga",
                "Construção durável"
            ]
        },
        specs: {
            en: {
                "Models": "FR-VPS / FR-HHN / FR-HHD",
                "Net Weight": "1.5kg / 2.0kg / 2.35kg",
                "Gross Weight": "1.8kg / 2.25kg / 2.6kg",
                "Dimensions": "150×150×820mm / 150×150×820mm / 200×140×820mm",
                "Container Loading": "1500pcs / 3680pcs (20ft) / 1500pcs / 3680pcs (20ft) / 1200pcs / 2950pcs (20ft)",
                "Application": "Vegetables, grains, flowers, herbs",
                "Type": "Manual push seeder",
                "Features": "Adjustable depth, ergonomic handle"
            },
            es: {
                "Modelos": "FR-VPS / FR-HHN / FR-HHD",
                "Peso neto": "1.5kg / 2.0kg / 2.35kg",
                "Peso bruto": "1.8kg / 2.25kg / 2.6kg",
                "Dimensiones": "150×150×820mm / 150×150×820mm / 200×140×820mm",
                "Carga en contenedor": "1500pcs / 3680pcs (20ft) / 1500pcs / 3680pcs (20ft) / 1200pcs / 2950pcs (20ft)",
                "Aplicación": "Verduras, granos, flores, hierbas",
                "Tipo": "Sembradora manual de empuje"
            },
            fr: {
                "Modèles": "FR-VPS / FR-HHN / FR-HHD",
                "Poids net": "1.5kg / 2.0kg / 2.35kg",
                "Poids brut": "1.8kg / 2.25kg / 2.6kg",
                "Dimensions": "150×150×820mm / 150×150×820mm / 200×140×820mm",
                "Chargement conteneur": "1500pcs / 3680pcs (20ft) / 1500pcs / 3680pcs (20ft) / 1200pcs / 2950pcs (20ft)",
                "Application": "Légumes, céréales, fleurs, herbes",
                "Type": "Semoir manuel à pousser"
            },
            ar: {
                "الموديلات": "FR-VPS / FR-HHN / FR-HHD",
                "الوزن الصافي": "1.5 كجم / 2.0 كجم / 2.35 كجم",
                "الوزن الإجمالي": "1.8 كجم / 2.25 كجم / 2.6 كجم",
                "الأبعاد": "150×150×820 ملم / 150×150×820 ملم / 200×140×820 ملم",
                "تحميل الحاوية": "1500 قطعة / 3680 قطعة (20 قدم) / 1500 قطعة / 3680 قطعة (20 قدم) / 1200 قطعة / 2950 قطعة (20 قدم)",
                "التطبيق": "خضروات، حبوب، زهور، أعشاب",
                "النوع": "بذارة دفع يدوية"
            },
            ru: {
                "Модели": "FR-VPS / FR-HHN / FR-HHD",
                "Вес нетто": "1.5кг / 2.0кг / 2.35кг",
                "Вес брутто": "1.8кг / 2.25кг / 2.6кг",
                "Размеры": "150×150×820мм / 150×150×820мм / 200×140×820мм",
                "Загрузка контейнера": "1500шт / 3680шт (20ft) / 1500шт / 3680шт (20ft) / 1200шт / 2950шт (20ft)",
                "Применение": "Овощи, зерновые, цветы, травы",
                "Тип": "Ручная толкающая сеялка"
            },
            pt: {
                "Modelos": "FR-VPS / FR-HHN / FR-HHD",
                "Peso líquido": "1.5kg / 2.0kg / 2.35kg",
                "Peso bruto": "1.8kg / 2.25kg / 2.6kg",
                "Dimensões": "150×150×820mm / 150×150×820mm / 200×140×820mm",
                "Carga no contêiner": "1500pcs / 3680pcs (20ft) / 1500pcs / 3680pcs (20ft) / 1200pcs / 2950pcs (20ft)",
                "Aplicação": "Vegetais, grãos, flores, ervas",
                "Tipo": "Semeadeira manual de empurrar"
            }
        },
        inquiry: {
            minOrder: "50 units",
            leadTime: "15-20 days",
            warranty: "6 months",
            moq: "20 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Small farms, home gardens, greenhouses, orchards, vegetable planting, horticulture"
        }
    },
        // ============================================================
    //  🧪 农机具 → 施肥机械 → 手推施肥器
    // ============================================================
    {
        id: "FT-009",
        category: "farm-machinery",
        subCategory: "fertilizing",
        image: "/image/hand-push-fertilizer.jpg",
        name: {
            en: "Hand Push Fertilizer Spreader - Portable Manual Fertilizer Applicator",
            es: "Esparcidor de Fertilizante Manual - Aplicador de Fertilizante Portátil",
            fr: "Épandeur d'Engrais à Pousser Manuel - Applicateur d'Engrais Portatif",
            ar: "ناشر أسمدة يدوي بالدفع - موزع أسمدة محمول",
            ru: "Ручной разбрасыватель удобрений - Портативный аппликатор удобрений",
            pt: "Espalhador de Fertilizante Manual - Aplicador de Fertilizante Portátil"
        },
        desc: {
            en: "The Hand Push Fertilizer Spreader is a lightweight, portable manual fertilizer applicator designed for efficient and precise fertilizer distribution in small farms, vegetable gardens, greenhouses, and orchards. Features an ergonomic design with adjustable application rate, suitable for granular fertilizers, organic fertilizers, and seed application. Ideal for small-scale farmers, home gardeners, and horticulture enthusiasts looking for a cost-effective fertilizing solution.",
            es: "El esparcidor de fertilizante manual es un aplicador ligero y portátil para una distribución eficiente y precisa en granjas pequeñas, huertos, invernaderos y huertos frutales. Diseño ergonómico con tasa de aplicación ajustable. Ideal para agricultores pequeños y jardineros.",
            fr: "L'épandeur d'engrais à pousser manuel est un applicateur léger et portatif pour une distribution efficace et précise dans les petites fermes, potagers, serres et vergers. Conception ergonomique avec débit d'application réglable.",
            ar: "ناشر الأسمدة اليدوي بالدفع هو موزع أسمدة خفيف ومحمول للتوزيع الفعال والدقيق في المزارع الصغيرة والحدائق والدفيئات. تصميم مريح مع معدل تطبيق قابل للتعديل.",
            ru: "Ручной разбрасыватель удобрений - легкий портативный аппликатор для эффективного и точного внесения удобрений на малых фермах, в огородах и теплицах. Эргономичный дизайн с регулируемой нормой внесения.",
            pt: "O espalhador de fertilizante manual é um aplicador leve e portátil para distribuição eficiente e precisa em pequenas fazendas, hortas e estufas. Design ergonômico com taxa de aplicação ajustável."
        },
        features: {
            en: [
                "Lightweight and portable design for easy operation",
                "Ergonomic handle for comfortable extended use",
                "Adjustable application rate for different fertilizer types",
                "Suitable for granular fertilizers, organic fertilizers, and seeds",
                "Model FR-HPF-8 with 7kg net weight",
                "Compact size: 560×280×545mm for easy storage",
                "High loading capacity: 320pcs/790pcs per container",
                "Durable construction for long service life",
                "Ideal for small farms, home gardens, greenhouses, and orchards",
                "Precise fertilizer distribution for optimal crop growth"
            ],
            es: [
                "Diseño ligero y portátil",
                "Mango ergonómico para uso prolongado",
                "Tasa de aplicación ajustable",
                "Adecuado para fertilizantes granulares y orgánicos",
                "Modelo FR-HPF-8 con 7kg de peso neto",
                "Tamaño compacto: 560×280×545mm",
                "Alta capacidad de carga",
                "Construcción duradera",
                "Distribución precisa de fertilizante"
            ],
            fr: [
                "Conception légère et portable",
                "Poignée ergonomique",
                "Débit d'application réglable",
                "Convient aux engrais granulaires et organiques",
                "Modèle FR-HPF-8 avec 7kg de poids net",
                "Taille compacte: 560×280×545mm",
                "Haute capacité de chargement",
                "Construction durable",
                "Distribution précise d'engrais"
            ],
            ar: [
                "تصميم خفيف ومحمول",
                "مقبض مريح للاستخدام المطول",
                "معدل تطبيق قابل للتعديل",
                "مناسب للأسمدة الحبيبية والعضوية",
                "موديل FR-HPF-8 بوزن صافي 7 كجم",
                "حجم مضغوط: 560×280×545 ملم",
                "سعة تحميل عالية",
                "بناء متين",
                "توزيع دقيق للأسمدة"
            ],
            ru: [
                "Легкая и портативная конструкция",
                "Эргономичная ручка",
                "Регулируемая норма внесения",
                "Подходит для гранулированных и органических удобрений",
                "Модель FR-HPF-8 с весом 7 кг",
                "Компактный размер: 560×280×545мм",
                "Высокая загрузочная способность",
                "Прочная конструкция",
                "Точное распределение удобрений"
            ],
            pt: [
                "Design leve e portátil",
                "Cabo ergonômico",
                "Taxa de aplicação ajustável",
                "Adequado para fertilizantes granulares e orgânicos",
                "Modelo FR-HPF-8 com 7kg de peso líquido",
                "Tamanho compacto: 560×280×545mm",
                "Alta capacidade de carga",
                "Construção durável",
                "Distribuição precisa de fertilizante"
            ]
        },
        specs: {
            en: {
                "Model": "FR-HPF-8",
                "Net Weight": "7kg",
                "Gross Weight": "7.5kg",
                "Dimensions": "560×280×545mm",
                "Container Loading": "320pcs / 790pcs (20ft)",
                "Application": "Granular fertilizer, organic fertilizer, seeds",
                "Type": "Manual push fertilizer spreader",
                "Features": "Adjustable application rate, ergonomic handle"
            },
            es: {
                "Modelo": "FR-HPF-8",
                "Peso neto": "7kg",
                "Peso bruto": "7.5kg",
                "Dimensiones": "560×280×545mm",
                "Carga en contenedor": "320pcs / 790pcs (20ft)",
                "Aplicación": "Fertilizante granular, orgánico, semillas",
                "Tipo": "Esparcidor de fertilizante manual"
            },
            fr: {
                "Modèle": "FR-HPF-8",
                "Poids net": "7kg",
                "Poids brut": "7.5kg",
                "Dimensions": "560×280×545mm",
                "Chargement conteneur": "320pcs / 790pcs (20ft)",
                "Application": "Engrais granulaire, organique, semences",
                "Type": "Épandeur d'engrais manuel"
            },
            ar: {
                "الموديل": "FR-HPF-8",
                "الوزن الصافي": "7 كجم",
                "الوزن الإجمالي": "7.5 كجم",
                "الأبعاد": "560×280×545 ملم",
                "تحميل الحاوية": "320 قطعة / 790 قطعة (20 قدم)",
                "التطبيق": "أسمدة حبيبية، عضوية، بذور",
                "النوع": "ناشر أسمدة يدوي بالدفع"
            },
            ru: {
                "Модель": "FR-HPF-8",
                "Вес нетто": "7кг",
                "Вес брутто": "7.5кг",
                "Размеры": "560×280×545мм",
                "Загрузка контейнера": "320шт / 790шт (20ft)",
                "Применение": "Гранулированные удобрения, органические, семена",
                "Тип": "Ручной разбрасыватель удобрений"
            },
            pt: {
                "Modelo": "FR-HPF-8",
                "Peso líquido": "7kg",
                "Peso bruto": "7.5kg",
                "Dimensões": "560×280×545mm",
                "Carga no contêiner": "320pcs / 790pcs (20ft)",
                "Aplicação": "Fertilizante granular, orgânico, sementes",
                "Tipo": "Espalhador de fertilizante manual"
            }
        },
        inquiry: {
            minOrder: "50 units",
            leadTime: "15-20 days",
            warranty: "6 months",
            moq: "20 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Small farms, home gardens, greenhouses, orchards, vegetable planting, horticulture"
        }
    },
           // ============================================================
    //  💧 灌溉设备 → 背负式电动喷药机
    // ============================================================
    {
        id: "IR-003",
        category: "irrigation",
        subCategory: null,
        image: "/image/electric-sprayer.jpg",
        name: {
            en: "Electric Knapsack Sprayer - 16-20L Battery Powered Sprayer",
            es: "Pulverizador Eléctrico de Mochila - Pulverizador a Batería 16-20L",
            fr: "Pulvérisateur Électrique à Dos - Pulvérisateur à Batterie 16-20L",
            ar: "مرش ظهري كهربائي - مرش ببطارية 16-20 لتر",
            ru: "Электрический ранцевый опрыскиватель - Аккумуляторный опрыскиватель 16-20л",
            pt: "Pulverizador Elétrico de Mochila - Pulverizador a Bateria 16-20L"
        },
        desc: {
            en: "The Electric Knapsack Sprayer is a high-performance battery-powered sprayer designed for efficient pest control and liquid application in small farms, orchards, gardens, and greenhouses. Features dual-core power with double pump pressurization for consistent spray pressure, dynamic mixer to prevent chemical sedimentation, and removable lead-acid/lithium battery options. Available in 16L, 18L, and 20L capacities. Ideal for farmers and gardeners seeking a portable, reliable, and easy-to-use spraying solution.",
            es: "El pulverizador eléctrico de mochila es un pulverizador a batería de alto rendimiento para el control de plagas en granjas pequeñas, huertos y jardines. Cuenta con doble núcleo de potencia con doble bomba de presión, mezclador dinámico y batería extraíble. Disponible en capacidades de 16L, 18L y 20L.",
            fr: "Le pulvérisateur électrique à dos est un pulvérisateur à batterie haute performance pour le contrôle des ravageurs. Dispose d'une double puissance avec double pompe de pressurisation, d'un mélangeur dynamique et d'une batterie amovible. Disponible en 16L, 18L et 20L.",
            ar: "المرش الكهربائي الظهري هو مرش عالي الأداء يعمل بالبطارية لمكافحة الآفات. يتميز بقوة مزدوجة مع مضخة ضغط مزدوجة، خلاط ديناميكي، وبطارية قابلة للإزالة. متوفر بسعات 16 لتر، 18 لتر، و 20 لتر.",
            ru: "Электрический ранцевый опрыскиватель - высокопроизводительный аккумуляторный опрыскиватель для борьбы с вредителями. Имеет двойную мощность с двойным насосом давления, динамический смеситель и съемный аккумулятор. Доступен в 16л, 18л и 20л.",
            pt: "O pulverizador elétrico de mochila é um pulverizador a bateria de alto desempenho para controle de pragas. Possui dupla potência com bomba de pressão dupla, misturador dinâmico e bateria removível. Disponível em 16L, 18L e 20L."
        },
        features: {
            en: [
                "Dual-core power with double pump pressurization for consistent spray pressure",
                "Dynamic mixer prevents chemical sedimentation and ensures uniform liquid",
                "Removable lead-acid or lithium battery options for flexible power source",
                "Three capacity options: 16L (FR-2027), 18L (FR-2028), 20L (FR-2029)",
                "Lightweight and ergonomic design for comfortable operation",
                "High loading capacity: 650-750pcs per container",
                "Suitable for pesticides, herbicides, fertilizers, and liquid applications",
                "Ideal for small farms, orchards, gardens, greenhouses, and plantations"
            ],
            es: [
                "Doble núcleo de potencia con doble bomba de presión",
                "Mezclador dinámico para evitar sedimentación",
                "Batería de plomo-ácido o litio extraíble",
                "Tres opciones de capacidad: 16L, 18L, 20L",
                "Diseño ergonómico y ligero",
                "Alta capacidad de carga",
                "Adecuado para pesticidas, herbicidas y fertilizantes"
            ],
            fr: [
                "Double puissance avec double pompe de pression",
                "Mélangeur dynamique pour éviter la sédimentation",
                "Batterie au plomb ou lithium amovible",
                "Trois options de capacité: 16L, 18L, 20L",
                "Conception ergonomique et légère",
                "Haute capacité de chargement",
                "Convient aux pesticides, herbicides et engrais"
            ],
            ar: [
                "قوة مزدوجة مع مضخة ضغط مزدوجة",
                "خلاط ديناميكي لمنع ترسب المواد الكيميائية",
                "بطارية حمض الرصاص أو ليثيوم قابلة للإزالة",
                "ثلاث خيارات للسعة: 16 لتر، 18 لتر، 20 لتر",
                "تصميم مريح وخفيف",
                "سعة تحميل عالية",
                "مناسب للمبيدات الحشرية والأعشاب والأسمدة"
            ],
            ru: [
                "Двойная мощность с двойным насосом давления",
                "Динамический смеситель для предотвращения осаждения",
                "Съемный свинцово-кислотный или литиевый аккумулятор",
                "Три варианта емкости: 16л, 18л, 20л",
                "Эргономичный и легкий дизайн",
                "Высокая загрузочная способность",
                "Подходит для пестицидов, гербицидов и удобрений"
            ],
            pt: [
                "Dupla potência com bomba de pressão dupla",
                "Misturador dinâmico para evitar sedimentação",
                "Bateria de chumbo-ácido ou lítio removível",
                "Três opções de capacidade: 16L, 18L, 20L",
                "Design ergonômico e leve",
                "Alta capacidade de carga",
                "Adequado para pesticidas, herbicidas e fertilizantes"
            ]
        },
        specs: {
            en: {
                "Models": "FR-2027 / FR-2028 / FR-2029",
                "Capacity": "16L / 18L / 20L",
                "Dimensions": "400×205×455mm / 405×200×485mm / 405×200×505mm",
                "Container Loading": "750pcs/1830pcs (20ft) / 710pcs/1780pcs (20ft) / 650pcs/1650pcs (20ft)",
                "Power System": "Dual-core power, double pump pressurization",
                "Battery Type": "Removable lead-acid or lithium battery",
                "Features": "Dynamic mixer, anti-sedimentation design",
                "Application": "Pesticides, herbicides, liquid fertilizers, water"
            },
            es: {
                "Modelos": "FR-2027 / FR-2028 / FR-2029",
                "Capacidad": "16L / 18L / 20L",
                "Dimensiones": "400×205×455mm / 405×200×485mm / 405×200×505mm",
                "Carga en contenedor": "750pcs/1830pcs (20ft) / 710pcs/1780pcs (20ft) / 650pcs/1650pcs (20ft)",
                "Sistema de potencia": "Doble núcleo, doble bomba de presión",
                "Tipo de batería": "Batería de plomo-ácido o litio extraíble",
                "Características": "Mezclador dinámico, anti-sedimentación"
            },
            fr: {
                "Modèles": "FR-2027 / FR-2028 / FR-2029",
                "Capacité": "16L / 18L / 20L",
                "Dimensions": "400×205×455mm / 405×200×485mm / 405×200×505mm",
                "Chargement conteneur": "750pcs/1830pcs (20ft) / 710pcs/1780pcs (20ft) / 650pcs/1650pcs (20ft)",
                "Système de puissance": "Double puissance, double pompe",
                "Type de batterie": "Batterie au plomb ou lithium amovible",
                "Caractéristiques": "Mélangeur dynamique, anti-sédimentation"
            },
            ar: {
                "الموديلات": "FR-2027 / FR-2028 / FR-2029",
                "السعة": "16 لتر / 18 لتر / 20 لتر",
                "الأبعاد": "400×205×455 ملم / 405×200×485 ملم / 405×200×505 ملم",
                "تحميل الحاوية": "750 قطعة/1830 قطعة (20 قدم) / 710 قطعة/1780 قطعة (20 قدم) / 650 قطعة/1650 قطعة (20 قدم)",
                "نظام الطاقة": "قوة مزدوجة، مضخة ضغط مزدوجة",
                "نوع البطارية": "بطارية حمض الرصاص أو ليثيوم قابلة للإزالة",
                "الميزات": "خلاط ديناميكي، مضاد للترسب"
            },
            ru: {
                "Модели": "FR-2027 / FR-2028 / FR-2029",
                "Емкость": "16л / 18л / 20л",
                "Размеры": "400×205×455мм / 405×200×485мм / 405×200×505мм",
                "Загрузка контейнера": "750шт/1830шт (20ft) / 710шт/1780шт (20ft) / 650шт/1650шт (20ft)",
                "Система питания": "Двойная мощность, двойной насос",
                "Тип батареи": "Съемный свинцово-кислотный или литиевый",
                "Особенности": "Динамический смеситель, анти-осаждение"
            },
            pt: {
                "Modelos": "FR-2027 / FR-2028 / FR-2029",
                "Capacidade": "16L / 18L / 20L",
                "Dimensões": "400×205×455mm / 405×200×485mm / 405×200×505mm",
                "Carga no contêiner": "750pcs/1830pcs (20ft) / 710pcs/1780pcs (20ft) / 650pcs/1650pcs (20ft)",
                "Sistema de potência": "Dupla potência, bomba de pressão dupla",
                "Tipo de bateria": "Bateria de chumbo-ácido ou lítio removível",
                "Características": "Misturador dinâmico, anti-sedimentação"
            }
        },
        inquiry: {
            minOrder: "50 units",
            leadTime: "15-20 days",
            warranty: "6-12 months",
            moq: "20 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Small farms, orchards, gardens, greenhouses, pest control, liquid fertilizer application"
        }
    },
        // ============================================================
    //  🧪 农机具 → 施肥机械 → 电动施肥器
    // ============================================================
    {
        id: "FT-010",
        category: "farm-machinery",
        subCategory: "fertilizing",
        image: "/image/electric-fertilizer-spreader.jpg",
        name: {
            en: "FR-F001 Electric Fertilizer Spreader - Portable Battery Powered Fertilizer Applicator",
            es: "Esparcidor de Fertilizante Eléctrico FR-F001 - Aplicador de Fertilizante Portátil a Batería",
            fr: "Épandeur d'Engrais Électrique FR-F001 - Applicateur d'Engrais Portatif à Batterie",
            ar: "ناشر أسمدة كهربائي FR-F001 - موزع أسمدة محمول يعمل بالبطارية",
            ru: "Электрический разбрасыватель удобрений FR-F001 - Портативный аккумуляторный аппликатор",
            pt: "Espalhador de Fertilizante Elétrico FR-F001 - Aplicador de Fertilizante Portátil a Bateria"
        },
        desc: {
            en: "The FR-F001 Electric Fertilizer Spreader is a portable battery-powered fertilizer applicator designed for efficient and precise fertilizer distribution in small farms, vegetable gardens, greenhouses, and orchards. Features an ergonomic design with adjustable application rate, suitable for granular fertilizers, organic fertilizers, and seed application. Weighing only 5.5kg, it is lightweight and easy to operate. Ideal for small-scale farmers, home gardeners, and horticulture enthusiasts looking for a cost-effective fertilizing solution.",
            es: "El esparcidor de fertilizante eléctrico FR-F001 es un aplicador portátil a batería para una distribución eficiente y precisa en granjas pequeñas, huertos, invernaderos y huertos frutales. Peso ligero de 5.5kg, diseño ergonómico con tasa de aplicación ajustable. Ideal para agricultores pequeños y jardineros.",
            fr: "L'épandeur d'engrais électrique FR-F001 est un applicateur portatif à batterie pour une distribution efficace et précise dans les petites fermes, potagers, serres et vergers. Poids léger de 5.5kg, conception ergonomique avec débit d'application réglable.",
            ar: "ناشر الأسمدة الكهربائي FR-F001 هو موزع أسمدة محمول يعمل بالبطارية للتوزيع الفعال والدقيق في المزارع الصغيرة والحدائق والدفيئات. وزن خفيف 5.5 كجم، تصميم مريح مع معدل تطبيق قابل للتعديل.",
            ru: "Электрический разбрасыватель удобрений FR-F001 - портативный аккумуляторный аппликатор для эффективного и точного внесения удобрений на малых фермах, в огородах и теплицах. Легкий вес 5.5 кг, эргономичный дизайн с регулируемой нормой внесения.",
            pt: "O espalhador de fertilizante elétrico FR-F001 é um aplicador portátil a bateria para distribuição eficiente e precisa em pequenas fazendas, hortas e estufas. Peso leve de 5.5kg, design ergonômico com taxa de aplicação ajustável."
        },
        features: {
            en: [
                "Portable battery-powered design for easy operation",
                "Lightweight construction: only 5.5kg net weight",
                "Ergonomic handle for comfortable extended use",
                "Adjustable application rate for different fertilizer types",
                "Suitable for granular fertilizers, organic fertilizers, and seeds",
                "Model FR-F001 with compact size: 455×290×465mm",
                "High loading capacity: 450pcs/1100pcs per container",
                "Durable construction for long service life",
                "Ideal for small farms, home gardens, greenhouses, and orchards",
                "Efficient fertilizer distribution for optimal crop growth"
            ],
            es: [
                "Diseño portátil a batería",
                "Construcción ligera: solo 5.5kg de peso neto",
                "Mango ergonómico para uso prolongado",
                "Tasa de aplicación ajustable",
                "Adecuado para fertilizantes granulares y orgánicos",
                "Modelo FR-F001 con tamaño compacto",
                "Alta capacidad de carga",
                "Construcción duradera",
                "Distribución eficiente de fertilizante"
            ],
            fr: [
                "Conception portative à batterie",
                "Construction légère: seulement 5.5kg",
                "Poignée ergonomique",
                "Débit d'application réglable",
                "Convient aux engrais granulaires et organiques",
                "Modèle FR-F001 avec taille compacte",
                "Haute capacité de chargement",
                "Construction durable",
                "Distribution efficace d'engrais"
            ],
            ar: [
                "تصميم محمول يعمل بالبطارية",
                "بناء خفيف الوزن: 5.5 كجم فقط",
                "مقبض مريح للاستخدام المطول",
                "معدل تطبيق قابل للتعديل",
                "مناسب للأسمدة الحبيبية والعضوية",
                "موديل FR-F001 بحجم مضغوط",
                "سعة تحميل عالية",
                "بناء متين",
                "توزيع فعال للأسمدة"
            ],
            ru: [
                "Портативный аккумуляторный дизайн",
                "Легкая конструкция: всего 5.5 кг",
                "Эргономичная ручка",
                "Регулируемая норма внесения",
                "Подходит для гранулированных и органических удобрений",
                "Модель FR-F001 с компактным размером",
                "Высокая загрузочная способность",
                "Прочная конструкция",
                "Эффективное распределение удобрений"
            ],
            pt: [
                "Design portátil a bateria",
                "Construção leve: apenas 5.5kg",
                "Cabo ergonômico",
                "Taxa de aplicação ajustável",
                "Adequado para fertilizantes granulares e orgânicos",
                "Modelo FR-F001 com tamanho compacto",
                "Alta capacidade de carga",
                "Construção durável",
                "Distribuição eficiente de fertilizante"
            ]
        },
        specs: {
            en: {
                "Model": "FR-F001",
                "Net Weight": "5.5kg",
                "Gross Weight": "6kg",
                "Dimensions": "455×290×465mm",
                "Container Loading": "450pcs / 1100pcs (20ft)",
                "Application": "Granular fertilizer, organic fertilizer, seeds",
                "Type": "Battery-powered electric fertilizer spreader",
                "Features": "Adjustable application rate, ergonomic handle"
            },
            es: {
                "Modelo": "FR-F001",
                "Peso neto": "5.5kg",
                "Peso bruto": "6kg",
                "Dimensiones": "455×290×465mm",
                "Carga en contenedor": "450pcs / 1100pcs (20ft)",
                "Aplicación": "Fertilizante granular, orgánico, semillas",
                "Tipo": "Esparcidor de fertilizante eléctrico a batería"
            },
            fr: {
                "Modèle": "FR-F001",
                "Poids net": "5.5kg",
                "Poids brut": "6kg",
                "Dimensions": "455×290×465mm",
                "Chargement conteneur": "450pcs / 1100pcs (20ft)",
                "Application": "Engrais granulaire, organique, semences",
                "Type": "Épandeur d'engrais électrique à batterie"
            },
            ar: {
                "الموديل": "FR-F001",
                "الوزن الصافي": "5.5 كجم",
                "الوزن الإجمالي": "6 كجم",
                "الأبعاد": "455×290×465 ملم",
                "تحميل الحاوية": "450 قطعة / 1100 قطعة (20 قدم)",
                "التطبيق": "أسمدة حبيبية، عضوية، بذور",
                "النوع": "ناشر أسمدة كهربائي يعمل بالبطارية"
            },
            ru: {
                "Модель": "FR-F001",
                "Вес нетто": "5.5кг",
                "Вес брутто": "6кг",
                "Размеры": "455×290×465мм",
                "Загрузка контейнера": "450шт / 1100шт (20ft)",
                "Применение": "Гранулированные удобрения, органические, семена",
                "Тип": "Электрический разбрасыватель удобрений"
            },
            pt: {
                "Modelo": "FR-F001",
                "Peso líquido": "5.5kg",
                "Peso bruto": "6kg",
                "Dimensões": "455×290×465mm",
                "Carga no contêiner": "450pcs / 1100pcs (20ft)",
                "Aplicação": "Fertilizante granular, orgânico, sementes",
                "Tipo": "Espalhador de fertilizante elétrico a bateria"
            }
        },
        inquiry: {
            minOrder: "50 units",
            leadTime: "15-20 days",
            warranty: "6 months",
            moq: "20 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Small farms, home gardens, greenhouses, orchards, vegetable planting, horticulture"
        }
    },
        // ============================================================
    //  🌾 农机具 → 耕整地机械 → 1LY系列圆盘犁
    // ============================================================
    {
        id: "TL-010",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/1ly.jpg",
        name: {
            en: "1LY Series Disc Plough - 2-5 Disc Heavy-Duty Tillage Equipment",
            es: "Arado de Discos Serie 1LY - Equipo de Labranza Pesada de 2-5 Discos",
            fr: "Charrue à Disques Série 1LY - Équipement de Travail du Sol Lourd 2-5 Disques",
            ar: "محراث قرصي سلسلة 1LY - معدات حراثة ثقيلة 2-5 أقراص",
            ru: "Дисковый плуг серии 1LY - Тяжелое почвообрабатывающее оборудование 2-5 дисков",
            pt: "Arado de Discos Série 1LY - Equipamento de Preparo do Solo Pesado 2-5 Discos"
        },
        desc: {
            en: "The 1LY Series Disc Plough is a heavy-duty tillage implement designed for efficient ploughing of cultivated land and virgin land. Features a rugged construction with 2 to 5 disc configurations, working widths from 600-1500mm, and working depth of 250-300mm. Equipped with Category II three-point linkage for easy mounting on tractors. Ideal for medium to large-scale farming operations requiring reliable and efficient primary tillage.",
            es: "El arado de discos 1LY es un implemento de labranza pesada para el arado eficiente de tierras cultivadas y vírgenes. Construcción robusta con configuraciones de 2 a 5 discos, anchos de trabajo de 600-1500mm y profundidad de 250-300mm. Ideal para operaciones agrícolas de mediana a gran escala.",
            fr: "La charrue à disques 1LY est un outil de travail du sol lourd pour le labour efficace des terres cultivées et vierges. Construction robuste avec 2 à 5 disques, largeurs de travail de 600-1500mm et profondeur de 250-300mm.",
            ar: "محراث الأقراص 1LY هو أداة حراثة ثقيلة للحراثة الفعالة للأراضي المزروعة والبكر. بناء قوي مع تكوينات 2-5 أقراص، وعرض عمل 600-1500 ملم وعمق 250-300 ملم.",
            ru: "Дисковый плуг 1LY - тяжелое почвообрабатывающее орудие для эффективной вспашки пахотных и целинных земель. Прочная конструкция с 2-5 дисками, рабочей шириной 600-1500 мм и глубиной 250-300 мм.",
            pt: "O arado de discos 1LY é um implemento de preparo do solo pesado para aração eficiente de terras cultivadas e virgens. Construção robusta com 2 a 5 discos, larguras de trabalho de 600-1500mm e profundidade de 250-300mm."
        },
        features: {
            en: [
                "2 to 5 disc configurations for flexible operation",
                "Working width from 600-1500mm to suit different field sizes",
                "Working depth 250-300mm for effective tillage",
                "Category II three-point linkage for easy mounting",
                "Durable construction for long service life",
                "Low working resistance for fuel efficiency",
                "Suitable for cultivated land and virgin land",
                "Matched power: 40-120HP tractors"
            ],
            es: [
                "Configuraciones de 2 a 5 discos",
                "Ancho de trabajo de 600-1500mm",
                "Profundidad de trabajo 250-300mm",
                "Enganche de tres puntos Categoría II",
                "Construcción duradera",
                "Baja resistencia al trabajo",
                "Adecuado para tierras cultivadas y vírgenes",
                "Potencia recomendada: 40-120HP"
            ],
            fr: [
                "Configurations de 2 à 5 disques",
                "Largeur de travail de 600-1500mm",
                "Profondeur de travail 250-300mm",
                "Attelage trois points Catégorie II",
                "Construction durable",
                "Faible résistance au travail",
                "Convient aux terres cultivées et vierges",
                "Puissance recommandée: 40-120HP"
            ],
            ar: [
                "تكوينات من 2 إلى 5 أقراص",
                "عرض العمل 600-1500 ملم",
                "عمق العمل 250-300 ملم",
                "توصيل ثلاث نقاط الفئة II",
                "بناء متين",
                "مقاومة عمل منخفضة",
                "مناسب للأراضي المزروعة والبكر",
                "القوة الملائمة: 40-120 حصان"
            ],
            ru: [
                "Конфигурации от 2 до 5 дисков",
                "Рабочая ширина 600-1500 мм",
                "Рабочая глубина 250-300 мм",
                "Трехточечная навеска категории II",
                "Прочная конструкция",
                "Низкое сопротивление работе",
                "Подходит для пахотных и целинных земель",
                "Рекомендуемая мощность: 40-120 л.с."
            ],
            pt: [
                "Configurações de 2 a 5 discos",
                "Largura de trabalho de 600-1500mm",
                "Profundidade de trabalho 250-300mm",
                "Engate de três pontos Categoria II",
                "Construção durável",
                "Baixa resistência ao trabalho",
                "Adequado para terras cultivadas e virgens",
                "Potência recomendada: 40-120HP"
            ]
        },
        specs: {
            en: {
                "Models": "1LY-2 / 1LY-3 / 1LY-4 / 1LY-5",
                "Discs": "2 / 3 / 4 / 5",
                "Working Width": "600mm / 900mm / 1200mm / 1500mm",
                "Working Depth": "250-300mm (all models)",
                "Weight": "350kg / 400kg / 470kg / 560kg",
                "Matched Power": "40HP / 60HP / 80HP / 120HP",
                "Linkage": "Category II Three-Point Mounted",
                "Application": "Primary tillage, cultivated land, virgin land"
            },
            es: {
                "Modelos": "1LY-2 / 1LY-3 / 1LY-4 / 1LY-5",
                "Discos": "2 / 3 / 4 / 5",
                "Ancho de trabajo": "600mm / 900mm / 1200mm / 1500mm",
                "Profundidad de trabajo": "250-300mm",
                "Peso": "350kg / 400kg / 470kg / 560kg",
                "Potencia recomendada": "40HP / 60HP / 80HP / 120HP",
                "Enganche": "Tres Puntos Categoría II"
            },
            fr: {
                "Modèles": "1LY-2 / 1LY-3 / 1LY-4 / 1LY-5",
                "Disques": "2 / 3 / 4 / 5",
                "Largeur de travail": "600mm / 900mm / 1200mm / 1500mm",
                "Profondeur de travail": "250-300mm",
                "Poids": "350kg / 400kg / 470kg / 560kg",
                "Puissance recommandée": "40HP / 60HP / 80HP / 120HP",
                "Attelage": "Trois Points Catégorie II"
            },
            ar: {
                "الموديلات": "1LY-2 / 1LY-3 / 1LY-4 / 1LY-5",
                "الأقراص": "2 / 3 / 4 / 5",
                "عرض العمل": "600 ملم / 900 ملم / 1200 ملم / 1500 ملم",
                "عمق العمل": "250-300 ملم",
                "الوزن": "350 كجم / 400 كجم / 470 كجم / 560 كجم",
                "القوة الملائمة": "40 حصان / 60 حصان / 80 حصان / 120 حصان",
                "التوصيل": "ثلاث نقاط الفئة II"
            },
            ru: {
                "Модели": "1LY-2 / 1LY-3 / 1LY-4 / 1LY-5",
                "Диски": "2 / 3 / 4 / 5",
                "Рабочая ширина": "600мм / 900мм / 1200мм / 1500мм",
                "Рабочая глубина": "250-300мм",
                "Вес": "350кг / 400кг / 470кг / 560кг",
                "Рекомендуемая мощность": "40 л.с. / 60 л.с. / 80 л.с. / 120 л.с.",
                "Навеска": "Трехточечная категории II"
            },
            pt: {
                "Modelos": "1LY-2 / 1LY-3 / 1LY-4 / 1LY-5",
                "Discos": "2 / 3 / 4 / 5",
                "Largura de trabalho": "600mm / 900mm / 1200mm / 1500mm",
                "Profundidade de trabalho": "250-300mm",
                "Peso": "350kg / 400kg / 470kg / 560kg",
                "Potência recomendada": "40HP / 60HP / 80HP / 120HP",
                "Engate": "Três Pontos Categoria II"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Primary tillage, cultivated land, virgin land, large-scale farming"
        }
    },
        // ============================================================
    //  🔧 配件 → DCV20多路换向阀
    // ============================================================
    {
        id: "PT-008",
        category: "parts",
        subCategory: null,
        image: "/image/dcv20.jpg",
        name: {
            en: "DCV20 Multi-Way Directional Valve - 20L/min Hydraulic Control Valve",
            es: "Válvula Direccional Multi-Vía DCV20 - Válvula de Control Hidráulico 20L/min",
            fr: "Vanne Directionnelle Multi-Voie DCV20 - Vanne de Commande Hydraulique 20L/min",
            ar: "صمام اتجاهي متعدد المسارات DCV20 - صمام تحكم هيدروليكي 20 لتر/دقيقة",
            ru: "Многоходовой распределительный клапан DCV20 - Гидравлический клапан управления 20 л/мин",
            pt: "Válvula Direcional Multi-Via DCV20 - Válvula de Controle Hidráulico 20L/min"
        },
        desc: {
            en: "The DCV20 Multi-Way Directional Valve is a high-performance hydraulic control valve designed for precise flow control in hydraulic systems. Features a monoblock 6-section construction, nominal flow rate of 20L/min, and maximum pressure of 350 bar (5076 psi). Suitable for a wide viscosity range (15-75mm²/s) and ambient temperatures from -40°C to +80°C. Ideal for agricultural machinery, construction equipment, and industrial hydraulic systems requiring reliable and durable flow control.",
            es: "La válvula direccional multi-vía DCV20 es una válvula de control hidráulico de alto rendimiento para control preciso del flujo. Construcción monobloque de 6 secciones, caudal nominal de 20L/min y presión máxima de 350 bar. Ideal para maquinaria agrícola y equipos de construcción.",
            fr: "La vanne directionnelle multi-voie DCV20 est une vanne de commande hydraulique haute performance. Construction monobloc 6 sections, débit nominal de 20L/min et pression maximale de 350 bar. Idéale pour les machines agricoles et les engins de construction.",
            ar: "صمام DCV20 متعدد الاتجاهات هو صمام تحكم هيدروليكي عالي الأداء. بناء متكامل من 6 أقسام، تدفق اسمي 20 لتر/دقيقة وضغط أقصى 350 بار. مثالي للمعدات الزراعية ومعدات البناء.",
            ru: "Многоходовой распределительный клапан DCV20 - высокопроизводительный гидравлический клапан управления. Моноблочная конструкция 6 секций, номинальный расход 20 л/мин и максимальное давление 350 бар. Идеален для сельхозтехники и строительного оборудования.",
            pt: "A válvula direcional multi-via DCV20 é uma válvula de controle hidráulico de alto desempenho. Construção monobloco de 6 seções, vazão nominal de 20L/min e pressão máxima de 350 bar. Ideal para máquinas agrícolas e equipamentos de construção."
        },
        features: {
            en: [
                "Monoblock 6-section construction for compact and durable design",
                "Nominal flow rate: 20L/min (5.3 US GPM)",
                "Maximum pressure: 350 bar (5076 psi)",
                "Wide viscosity range: 15-75mm²/s (15-75 cst)",
                "Operating temperature: -40°C to +80°C (-40°F to +176°F)",
                "Suitable for agricultural machinery, construction equipment, and industrial hydraulics",
                "Precision flow control for hydraulic systems",
                "Durable construction for long service life",
                "Standard mounting dimensions for easy installation",
                "High reliability in demanding working conditions"
            ],
            es: [
                "Construcción monobloque de 6 secciones",
                "Caudal nominal: 20L/min (5.3 US GPM)",
                "Presión máxima: 350 bar (5076 psi)",
                "Amplio rango de viscosidad: 15-75mm²/s",
                "Temperatura de operación: -40°C a +80°C",
                "Adecuado para maquinaria agrícola y construcción",
                "Control de flujo de precisión",
                "Construcción duradera",
                "Dimensiones de montaje estándar",
                "Alta fiabilidad en condiciones exigentes"
            ],
            fr: [
                "Construction monobloc 6 sections",
                "Débit nominal: 20L/min (5.3 US GPM)",
                "Pression maximale: 350 bar (5076 psi)",
                "Large plage de viscosité: 15-75mm²/s",
                "Température de fonctionnement: -40°C à +80°C",
                "Convient aux machines agricoles et de construction",
                "Contrôle de débit de précision",
                "Construction durable",
                "Dimensions de montage standard",
                "Haute fiabilité"
            ],
            ar: [
                "بناء متكامل من 6 أقسام",
                "التدفق الاسمي: 20 لتر/دقيقة (5.3 غالون/دقيقة)",
                "الضغط الأقصى: 350 بار (5076 رطل/بوصة مربعة)",
                "نطاق لزوجة واسع: 15-75 ملم²/ثانية",
                "درجة حرارة التشغيل: -40 درجة مئوية إلى +80 درجة مئوية",
                "مناسب للمعدات الزراعية ومعدات البناء",
                "تحكم دقيق في التدفق",
                "بناء متين",
                "أبعاد تركيب قياسية",
                "موثوقية عالية"
            ],
            ru: [
                "Моноблочная конструкция 6 секций",
                "Номинальный расход: 20 л/мин (5.3 US GPM)",
                "Максимальное давление: 350 бар (5076 psi)",
                "Широкий диапазон вязкости: 15-75 мм²/с",
                "Температура: -40°C до +80°C",
                "Подходит для сельхозтехники и строительного оборудования",
                "Точное управление потоком",
                "Прочная конструкция",
                "Стандартные монтажные размеры",
                "Высокая надежность"
            ],
            pt: [
                "Construção monobloco de 6 seções",
                "Vazão nominal: 20L/min (5.3 US GPM)",
                "Pressão máxima: 350 bar (5076 psi)",
                "Ampla faixa de viscosidade: 15-75mm²/s",
                "Temperatura de operação: -40°C a +80°C",
                "Adequado para máquinas agrícolas e de construção",
                "Controle de fluxo de precisão",
                "Construção durável",
                "Dimensões de montagem padrão",
                "Alta confiabilidade"
            ]
        },
        specs: {
            en: {
                "Model": "DCV20",
                "Nominal Flow Rate": "20L/min (5.3 US GPM)",
                "Maximum Pressure": "350 bar (5076 psi)",
                "Viscosity Range": "15-75mm²/s (15-75 cst)",
                "Min Viscosity": "12mm²/s (12 cst)",
                "Max Viscosity": "400mm²/s (400 cst)",
                "Ambient Temperature": "-40°C to +80°C (-40°F to +176°F)",
                "Structure": "Monoblock: 6 sections",
                "Application": "Hydraulic system flow control"
            },
            es: {
                "Modelo": "DCV20",
                "Caudal nominal": "20L/min (5.3 US GPM)",
                "Presión máxima": "350 bar (5076 psi)",
                "Rango de viscosidad": "15-75mm²/s (15-75 cst)",
                "Viscosidad mínima": "12mm²/s (12 cst)",
                "Viscosidad máxima": "400mm²/s (400 cst)",
                "Temperatura ambiente": "-40°C a +80°C",
                "Estructura": "Monobloque: 6 secciones",
                "Aplicación": "Control de flujo hidráulico"
            },
            fr: {
                "Modèle": "DCV20",
                "Débit nominal": "20L/min (5.3 US GPM)",
                "Pression maximale": "350 bar (5076 psi)",
                "Plage de viscosité": "15-75mm²/s (15-75 cst)",
                "Viscosité min": "12mm²/s (12 cst)",
                "Viscosité max": "400mm²/s (400 cst)",
                "Température ambiante": "-40°C à +80°C",
                "Structure": "Monobloc: 6 sections",
                "Application": "Contrôle de flux hydraulique"
            },
            ar: {
                "الموديل": "DCV20",
                "التدفق الاسمي": "20 لتر/دقيقة (5.3 غالون/دقيقة)",
                "الضغط الأقصى": "350 بار (5076 رطل/بوصة مربعة)",
                "نطاق اللزوجة": "15-75 ملم²/ثانية (15-75 سنتيستوكس)",
                "اللزوجة الدنيا": "12 ملم²/ثانية (12 سنتيستوكس)",
                "اللزوجة القصوى": "400 ملم²/ثانية (400 سنتيستوكس)",
                "درجة الحرارة": "-40 درجة مئوية إلى +80 درجة مئوية",
                "الهيكل": "متكامل: 6 أقسام",
                "التطبيق": "التحكم في تدفق النظام الهيدروليكي"
            },
            ru: {
                "Модель": "DCV20",
                "Номинальный расход": "20 л/мин (5.3 US GPM)",
                "Максимальное давление": "350 бар (5076 psi)",
                "Диапазон вязкости": "15-75 мм²/с (15-75 сст)",
                "Мин. вязкость": "12 мм²/с (12 сст)",
                "Макс. вязкость": "400 мм²/с (400 сст)",
                "Температура": "-40°C до +80°C",
                "Конструкция": "Моноблочная: 6 секций",
                "Применение": "Управление гидравлическим потоком"
            },
            pt: {
                "Modelo": "DCV20",
                "Vazão nominal": "20L/min (5.3 US GPM)",
                "Pressão máxima": "350 bar (5076 psi)",
                "Faixa de viscosidade": "15-75mm²/s (15-75 cst)",
                "Viscosidade min": "12mm²/s (12 cst)",
                "Viscosidade max": "400mm²/s (400 cst)",
                "Temperatura ambiente": "-40°C a +80°C",
                "Estrutura": "Monobloco: 6 seções",
                "Aplicação": "Controle de fluxo hidráulico"
            }
        },
        inquiry: {
            minOrder: "10 units",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "5 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Agricultural machinery, construction equipment, industrial hydraulic systems, tractor hydraulic control"
        }
    },
        // ============================================================
    //  🔧 配件 → DCV40多路换向阀
    // ============================================================
    {
        id: "PT-009",
        category: "parts",
        subCategory: null,
        image: "/image/dcv40.jpg",
        name: {
            en: "DCV40 Multi-Way Directional Valve - 40L/min Hydraulic Control Valve",
            es: "Válvula Direccional Multi-Vía DCV40 - Válvula de Control Hidráulico 40L/min",
            fr: "Vanne Directionnelle Multi-Voie DCV40 - Vanne de Commande Hydraulique 40L/min",
            ar: "صمام اتجاهي متعدد المسارات DCV40 - صمام تحكم هيدروليكي 40 لتر/دقيقة",
            ru: "Многоходовой распределительный клапан DCV40 - Гидравлический клапан управления 40 л/мин",
            pt: "Válvula Direcional Multi-Via DCV40 - Válvula de Controle Hidráulico 40L/min"
        },
        desc: {
            en: "The DCV40 Multi-Way Directional Valve is a high-capacity hydraulic control valve designed for precise flow control in demanding hydraulic systems. Features a monoblock 1-8 section construction (configurable), nominal flow rate of 40L/min (10.5 US GPM), and maximum pressure of 350 bar (5076 psi). Available with manual, pneumatic, or electro-hydraulic control options. Suitable for a wide viscosity range (15-75mm²/s) and ambient temperatures from -40°C to +80°C. Ideal for agricultural machinery, construction equipment, and industrial hydraulic systems requiring reliable and durable flow control.",
            es: "La válvula direccional multi-vía DCV40 es una válvula de control hidráulico de alta capacidad para control preciso del flujo. Construcción monobloque de 1-8 secciones (configurable), caudal nominal de 40L/min y presión máxima de 350 bar. Disponible con control manual, neumático o electro-hidráulico.",
            fr: "La vanne directionnelle multi-voie DCV40 est une vanne de commande hydraulique haute capacité. Construction monobloc 1-8 sections (configurable), débit nominal de 40L/min et pression maximale de 350 bar. Disponible avec commande manuelle, pneumatique ou électro-hydraulique.",
            ar: "صمام DCV40 متعدد الاتجاهات هو صمام تحكم هيدروليكي عالي السعة. بناء متكامل من 1-8 أقسام (قابل للتكوين)، تدفق اسمي 40 لتر/دقيقة وضغط أقصى 350 بار. متوفر مع تحكم يدوي أو هوائي أو كهربائي هيدروليكي.",
            ru: "Многоходовой распределительный клапан DCV40 - высокопроизводительный гидравлический клапан управления. Моноблочная конструкция 1-8 секций (настраиваемая), номинальный расход 40 л/мин и максимальное давление 350 бар. Доступен с ручным, пневматическим или электро-гидравлическим управлением.",
            pt: "A válvula direcional multi-via DCV40 é uma válvula de controle hidráulico de alta capacidade. Construção monobloco de 1-8 seções (configurável), vazão nominal de 40L/min e pressão máxima de 350 bar. Disponível com controle manual, pneumático ou eletro-hidráulico."
        },
        features: {
            en: [
                "Monoblock 1-8 section construction (configurable sections)",
                "Nominal flow rate: 40L/min (10.5 US GPM)",
                "Maximum pressure: 350 bar (5076 psi)",
                "Wide viscosity range: 15-75mm²/s (15-75 cst)",
                "Operating temperature: -40°C to +80°C (-40°F to +176°F)",
                "Multiple control options: Manual / Pneumatic / Electro-hydraulic",
                "Suitable for agricultural machinery, construction equipment, and industrial hydraulics",
                "Precision flow control for hydraulic systems",
                "Durable construction for long service life",
                "High reliability in demanding working conditions",
                "Flexible section configuration for custom applications"
            ],
            es: [
                "Construcción monobloque de 1-8 secciones (configurable)",
                "Caudal nominal: 40L/min (10.5 US GPM)",
                "Presión máxima: 350 bar (5076 psi)",
                "Amplio rango de viscosidad: 15-75mm²/s",
                "Temperatura de operación: -40°C a +80°C",
                "Múltiples opciones de control",
                "Adecuado para maquinaria agrícola y construcción",
                "Control de flujo de precisión",
                "Construcción duradera",
                "Alta fiabilidad en condiciones exigentes",
                "Configuración flexible de secciones"
            ],
            fr: [
                "Construction monobloc 1-8 sections (configurable)",
                "Débit nominal: 40L/min (10.5 US GPM)",
                "Pression maximale: 350 bar (5076 psi)",
                "Large plage de viscosité: 15-75mm²/s",
                "Température de fonctionnement: -40°C à +80°C",
                "Multiples options de commande",
                "Convient aux machines agricoles et de construction",
                "Contrôle de débit de précision",
                "Construction durable",
                "Haute fiabilité",
                "Configuration flexible des sections"
            ],
            ar: [
                "بناء متكامل من 1-8 أقسام (قابل للتكوين)",
                "التدفق الاسمي: 40 لتر/دقيقة (10.5 غالون/دقيقة)",
                "الضغط الأقصى: 350 بار (5076 رطل/بوصة مربعة)",
                "نطاق لزوجة واسع: 15-75 ملم²/ثانية",
                "درجة حرارة التشغيل: -40 درجة مئوية إلى +80 درجة مئوية",
                "خيارات تحكم متعددة",
                "مناسب للمعدات الزراعية ومعدات البناء",
                "تحكم دقيق في التدفق",
                "بناء متين",
                "موثوقية عالية",
                "تكوين مرن للأقسام"
            ],
            ru: [
                "Моноблочная конструкция 1-8 секций (настраиваемая)",
                "Номинальный расход: 40 л/мин (10.5 US GPM)",
                "Максимальное давление: 350 бар (5076 psi)",
                "Широкий диапазон вязкости: 15-75 мм²/с",
                "Температура: -40°C до +80°C",
                "Несколько вариантов управления",
                "Подходит для сельхозтехники и строительного оборудования",
                "Точное управление потоком",
                "Прочная конструкция",
                "Высокая надежность",
                "Гибкая конфигурация секций"
            ],
            pt: [
                "Construção monobloco de 1-8 seções (configurável)",
                "Vazão nominal: 40L/min (10.5 US GPM)",
                "Pressão máxima: 350 bar (5076 psi)",
                "Ampla faixa de viscosidade: 15-75mm²/s",
                "Temperatura de operação: -40°C a +80°C",
                "Múltiplas opções de controle",
                "Adequado para máquinas agrícolas e de construção",
                "Controle de fluxo de precisão",
                "Construção durável",
                "Alta confiabilidade",
                "Configuração flexível de seções"
            ]
        },
        specs: {
            en: {
                "Model": "DCV40",
                "Nominal Flow Rate": "40L/min (10.5 US GPM)",
                "Maximum Pressure": "350 bar (5076 psi)",
                "Viscosity Range": "15-75mm²/s (15-75 cst)",
                "Min Viscosity": "12mm²/s (12 cst)",
                "Max Viscosity": "400mm²/s (400 cst)",
                "Ambient Temperature": "-40°C to +80°C (-40°F to +176°F)",
                "Structure": "Monoblock: 1-8 sections (configurable)",
                "Control Options": "Manual / Pneumatic / Electro-hydraulic",
                "Application": "Hydraulic system flow control"
            },
            es: {
                "Modelo": "DCV40",
                "Caudal nominal": "40L/min (10.5 US GPM)",
                "Presión máxima": "350 bar (5076 psi)",
                "Rango de viscosidad": "15-75mm²/s (15-75 cst)",
                "Viscosidad mínima": "12mm²/s (12 cst)",
                "Viscosidad máxima": "400mm²/s (400 cst)",
                "Temperatura ambiente": "-40°C a +80°C",
                "Estructura": "Monobloque: 1-8 secciones (configurable)",
                "Opciones de control": "Manual / Neumático / Electro-hidráulico",
                "Aplicación": "Control de flujo hidráulico"
            },
            fr: {
                "Modèle": "DCV40",
                "Débit nominal": "40L/min (10.5 US GPM)",
                "Pression maximale": "350 bar (5076 psi)",
                "Plage de viscosité": "15-75mm²/s (15-75 cst)",
                "Viscosité min": "12mm²/s (12 cst)",
                "Viscosité max": "400mm²/s (400 cst)",
                "Température ambiante": "-40°C à +80°C",
                "Structure": "Monobloc: 1-8 sections (configurable)",
                "Options de commande": "Manuelle / Pneumatique / Électro-hydraulique",
                "Application": "Contrôle de flux hydraulique"
            },
            ar: {
                "الموديل": "DCV40",
                "التدفق الاسمي": "40 لتر/دقيقة (10.5 غالون/دقيقة)",
                "الضغط الأقصى": "350 بار (5076 رطل/بوصة مربعة)",
                "نطاق اللزوجة": "15-75 ملم²/ثانية (15-75 سنتيستوكس)",
                "اللزوجة الدنيا": "12 ملم²/ثانية (12 سنتيستوكس)",
                "اللزوجة القصوى": "400 ملم²/ثانية (400 سنتيستوكس)",
                "درجة الحرارة": "-40 درجة مئوية إلى +80 درجة مئوية",
                "الهيكل": "متكامل: 1-8 أقسام (قابل للتكوين)",
                "خيارات التحكم": "يدوي / هوائي / كهربائي هيدروليكي",
                "التطبيق": "التحكم في تدفق النظام الهيدروليكي"
            },
            ru: {
                "Модель": "DCV40",
                "Номинальный расход": "40 л/мин (10.5 US GPM)",
                "Максимальное давление": "350 бар (5076 psi)",
                "Диапазон вязкости": "15-75 мм²/с (15-75 сст)",
                "Мин. вязкость": "12 мм²/с (12 сст)",
                "Макс. вязкость": "400 мм²/с (400 сст)",
                "Температура": "-40°C до +80°C",
                "Конструкция": "Моноблочная: 1-8 секций (настраиваемая)",
                "Варианты управления": "Ручное / Пневматическое / Электро-гидравлическое",
                "Применение": "Управление гидравлическим потоком"
            },
            pt: {
                "Modelo": "DCV40",
                "Vazão nominal": "40L/min (10.5 US GPM)",
                "Pressão máxima": "350 bar (5076 psi)",
                "Faixa de viscosidade": "15-75mm²/s (15-75 cst)",
                "Viscosidade min": "12mm²/s (12 cst)",
                "Viscosidade max": "400mm²/s (400 cst)",
                "Temperatura ambiente": "-40°C a +80°C",
                "Estrutura": "Monobloco: 1-8 seções (configurável)",
                "Opções de controle": "Manual / Pneumático / Eletro-hidráulico",
                "Aplicação": "Controle de fluxo hidráulico"
            }
        },
        inquiry: {
            minOrder: "10 units",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "5 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Agricultural machinery, construction equipment, industrial hydraulic systems, tractor hydraulic control, heavy equipment",
            customization: "Section count configurable (1-8 sections), control type customizable (manual/pneumatic/electro-hydraulic)"
        }
    },
        // ============================================================
    //  🔧 配件 → DCV45多路换向阀
    // ============================================================
    {
        id: "PT-010",
        category: "parts",
        subCategory: null,
        image: "/image/dcv45.jpg",
        name: {
            en: "DCV45 Multi-Way Directional Valve - 45L/min High-Flow Hydraulic Control Valve",
            es: "Válvula Direccional Multi-Vía DCV45 - Válvula de Control Hidráulico de Alto Flujo 45L/min",
            fr: "Vanne Directionnelle Multi-Voie DCV45 - Vanne de Commande Hydraulique Haut Débit 45L/min",
            ar: "صمام اتجاهي متعدد المسارات DCV45 - صمام تحكم هيدروليكي عالي التدفق 45 لتر/دقيقة",
            ru: "Многоходовой распределительный клапан DCV45 - Гидравлический клапан управления высокого расхода 45 л/мин",
            pt: "Válvula Direcional Multi-Via DCV45 - Válvula de Controle Hidráulico de Alto Fluxo 45L/min"
        },
        desc: {
            en: "The DCV45 Multi-Way Directional Valve is a high-capacity hydraulic control valve designed for precise flow control in demanding hydraulic systems. Features a monoblock 1-8 section construction (configurable), nominal flow rate of 45L/min (11.8 US GPM), and maximum pressure of 350 bar (5076 psi). Available with manual, pneumatic, or electro-hydraulic control options. Suitable for a wide viscosity range (15-75mm²/s) and ambient temperatures from -40°C to +80°C. Ideal for agricultural machinery, construction equipment, and industrial hydraulic systems requiring reliable and durable flow control.",
            es: "La válvula direccional multi-vía DCV45 es una válvula de control hidráulico de alta capacidad para control preciso del flujo. Construcción monobloque de 1-8 secciones (configurable), caudal nominal de 45L/min (11.8 US GPM) y presión máxima de 350 bar. Disponible con control manual, neumático o electro-hidráulico.",
            fr: "La vanne directionnelle multi-voie DCV45 est une vanne de commande hydraulique haute capacité. Construction monobloc 1-8 sections (configurable), débit nominal de 45L/min (11.8 US GPM) et pression maximale de 350 bar. Disponible avec commande manuelle, pneumatique ou électro-hydraulique.",
            ar: "صمام DCV45 متعدد الاتجاهات هو صمام تحكم هيدروليكي عالي السعة. بناء متكامل من 1-8 أقسام (قابل للتكوين)، تدفق اسمي 45 لتر/دقيقة (11.8 غالون/دقيقة) وضغط أقصى 350 بار. متوفر مع تحكم يدوي أو هوائي أو كهربائي هيدروليكي.",
            ru: "Многоходовой распределительный клапан DCV45 - высокопроизводительный гидравлический клапан управления. Моноблочная конструкция 1-8 секций (настраиваемая), номинальный расход 45 л/мин (11.8 US GPM) и максимальное давление 350 бар. Доступен с ручным, пневматическим или электро-гидравлическим управлением.",
            pt: "A válvula direcional multi-via DCV45 é uma válvula de controle hidráulico de alta capacidade. Construção monobloco de 1-8 seções (configurável), vazão nominal de 45L/min (11.8 US GPM) e pressão máxima de 350 bar. Disponível com controle manual, pneumático ou eletro-hidráulico."
        },
        features: {
            en: [
                "Monoblock 1-8 section construction (configurable sections)",
                "Nominal flow rate: 45L/min (11.8 US GPM) - higher capacity than DCV40",
                "Maximum pressure: 350 bar (5076 psi)",
                "Wide viscosity range: 15-75mm²/s (15-75 cst)",
                "Operating temperature: -40°C to +80°C (-40°F to +176°F)",
                "Multiple control options: Manual / Pneumatic / Electro-hydraulic",
                "Compact design with formula A=35n+73.5 for section spacing",
                "Suitable for agricultural machinery, construction equipment, and industrial hydraulics",
                "Precision flow control for hydraulic systems",
                "Durable construction for long service life",
                "High reliability in demanding working conditions"
            ],
            es: [
                "Construcción monobloque de 1-8 secciones (configurable)",
                "Caudal nominal: 45L/min (11.8 US GPM)",
                "Presión máxima: 350 bar (5076 psi)",
                "Amplio rango de viscosidad: 15-75mm²/s",
                "Temperatura de operación: -40°C a +80°C",
                "Múltiples opciones de control",
                "Diseño compacto",
                "Adecuado para maquinaria agrícola y construcción",
                "Control de flujo de precisión",
                "Construcción duradera",
                "Alta fiabilidad"
            ],
            fr: [
                "Construction monobloc 1-8 sections (configurable)",
                "Débit nominal: 45L/min (11.8 US GPM)",
                "Pression maximale: 350 bar (5076 psi)",
                "Large plage de viscosité: 15-75mm²/s",
                "Température de fonctionnement: -40°C à +80°C",
                "Multiples options de commande",
                "Conception compacte",
                "Convient aux machines agricoles et de construction",
                "Contrôle de débit de précision",
                "Construction durable",
                "Haute fiabilité"
            ],
            ar: [
                "بناء متكامل من 1-8 أقسام (قابل للتكوين)",
                "التدفق الاسمي: 45 لتر/دقيقة (11.8 غالون/دقيقة)",
                "الضغط الأقصى: 350 بار (5076 رطل/بوصة مربعة)",
                "نطاق لزوجة واسع: 15-75 ملم²/ثانية",
                "درجة حرارة التشغيل: -40 درجة مئوية إلى +80 درجة مئوية",
                "خيارات تحكم متعددة",
                "تصميم مضغوط",
                "مناسب للمعدات الزراعية ومعدات البناء",
                "تحكم دقيق في التدفق",
                "بناء متين",
                "موثوقية عالية"
            ],
            ru: [
                "Моноблочная конструкция 1-8 секций (настраиваемая)",
                "Номинальный расход: 45 л/мин (11.8 US GPM)",
                "Максимальное давление: 350 бар (5076 psi)",
                "Широкий диапазон вязкости: 15-75 мм²/с",
                "Температура: -40°C до +80°C",
                "Несколько вариантов управления",
                "Компактный дизайн",
                "Подходит для сельхозтехники и строительного оборудования",
                "Точное управление потоком",
                "Прочная конструкция",
                "Высокая надежность"
            ],
            pt: [
                "Construção monobloco de 1-8 seções (configurável)",
                "Vazão nominal: 45L/min (11.8 US GPM)",
                "Pressão máxima: 350 bar (5076 psi)",
                "Ampla faixa de viscosidade: 15-75mm²/s",
                "Temperatura de operação: -40°C a +80°C",
                "Múltiplas opções de controle",
                "Design compacto",
                "Adequado para máquinas agrícolas e de construção",
                "Controle de fluxo de precisão",
                "Construção durável",
                "Alta confiabilidade"
            ]
        },
        specs: {
            en: {
                "Model": "DCV45",
                "Nominal Flow Rate": "45L/min (11.8 US GPM)",
                "Maximum Pressure": "350 bar (5076 psi)",
                "Viscosity Range": "15-75mm²/s (15-75 cst)",
                "Min Viscosity": "12mm²/s (12 cst)",
                "Max Viscosity": "400mm²/s (400 cst)",
                "Ambient Temperature": "-40°C to +80°C (-40°F to +176°F)",
                "Structure": "Monoblock: 1-8 sections (configurable)",
                "Section Spacing Formula": "A=35n+73.5",
                "Control Options": "Manual / Pneumatic / Electro-hydraulic",
                "Application": "Hydraulic system flow control"
            },
            es: {
                "Modelo": "DCV45",
                "Caudal nominal": "45L/min (11.8 US GPM)",
                "Presión máxima": "350 bar (5076 psi)",
                "Rango de viscosidad": "15-75mm²/s (15-75 cst)",
                "Viscosidad mínima": "12mm²/s (12 cst)",
                "Viscosidad máxima": "400mm²/s (400 cst)",
                "Temperatura ambiente": "-40°C a +80°C",
                "Estructura": "Monobloque: 1-8 secciones (configurable)",
                "Fórmula de espaciado": "A=35n+73.5",
                "Opciones de control": "Manual / Neumático / Electro-hidráulico",
                "Aplicación": "Control de flujo hidráulico"
            },
            fr: {
                "Modèle": "DCV45",
                "Débit nominal": "45L/min (11.8 US GPM)",
                "Pression maximale": "350 bar (5076 psi)",
                "Plage de viscosité": "15-75mm²/s (15-75 cst)",
                "Viscosité min": "12mm²/s (12 cst)",
                "Viscosité max": "400mm²/s (400 cst)",
                "Température ambiante": "-40°C à +80°C",
                "Structure": "Monobloc: 1-8 sections (configurable)",
                "Formule d'espacement": "A=35n+73.5",
                "Options de commande": "Manuelle / Pneumatique / Électro-hydraulique",
                "Application": "Contrôle de flux hydraulique"
            },
            ar: {
                "الموديل": "DCV45",
                "التدفق الاسمي": "45 لتر/دقيقة (11.8 غالون/دقيقة)",
                "الضغط الأقصى": "350 بار (5076 رطل/بوصة مربعة)",
                "نطاق اللزوجة": "15-75 ملم²/ثانية (15-75 سنتيستوكس)",
                "اللزوجة الدنيا": "12 ملم²/ثانية (12 سنتيستوكس)",
                "اللزوجة القصوى": "400 ملم²/ثانية (400 سنتيستوكس)",
                "درجة الحرارة": "-40 درجة مئوية إلى +80 درجة مئوية",
                "الهيكل": "متكامل: 1-8 أقسام (قابل للتكوين)",
                "معادلة التباعد": "A=35n+73.5",
                "خيارات التحكم": "يدوي / هوائي / كهربائي هيدروليكي",
                "التطبيق": "التحكم في تدفق النظام الهيدروليكي"
            },
            ru: {
                "Модель": "DCV45",
                "Номинальный расход": "45 л/мин (11.8 US GPM)",
                "Максимальное давление": "350 бар (5076 psi)",
                "Диапазон вязкости": "15-75 мм²/с (15-75 сст)",
                "Мин. вязкость": "12 мм²/с (12 сст)",
                "Макс. вязкость": "400 мм²/с (400 сст)",
                "Температура": "-40°C до +80°C",
                "Конструкция": "Моноблочная: 1-8 секций (настраиваемая)",
                "Формула шага": "A=35n+73.5",
                "Варианты управления": "Ручное / Пневматическое / Электро-гидравлическое",
                "Применение": "Управление гидравлическим потоком"
            },
            pt: {
                "Modelo": "DCV45",
                "Vazão nominal": "45L/min (11.8 US GPM)",
                "Pressão máxima": "350 bar (5076 psi)",
                "Faixa de viscosidade": "15-75mm²/s (15-75 cst)",
                "Viscosidade min": "12mm²/s (12 cst)",
                "Viscosidade max": "400mm²/s (400 cst)",
                "Temperatura ambiente": "-40°C a +80°C",
                "Estrutura": "Monobloco: 1-8 seções (configurável)",
                "Fórmula de espaçamento": "A=35n+73.5",
                "Opções de controle": "Manual / Pneumático / Eletro-hidráulico",
                "Aplicação": "Controle de fluxo hidráulico"
            }
        },
        inquiry: {
            minOrder: "10 units",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "5 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Agricultural machinery, construction equipment, industrial hydraulic systems, tractor hydraulic control, heavy equipment",
            customization: "Section count configurable (1-8 sections), control type customizable (manual/pneumatic/electro-hydraulic)"
        }
    },
        // ============================================================
    //  🔧 配件 → DCV60多路换向阀
    // ============================================================
    {
        id: "PT-011",
        category: "parts",
        subCategory: null,
        image: "/image/dcv60.jpg",
        name: {
            en: "DCV60 Multi-Way Directional Valve - 60L/min High-Capacity Hydraulic Control Valve",
            es: "Válvula Direccional Multi-Vía DCV60 - Válvula de Control Hidráulico de Alta Capacidad 60L/min",
            fr: "Vanne Directionnelle Multi-Voie DCV60 - Vanne de Commande Hydraulique Haute Capacité 60L/min",
            ar: "صمام اتجاهي متعدد المسارات DCV60 - صمام تحكم هيدروليكي عالي السعة 60 لتر/دقيقة",
            ru: "Многоходовой распределительный клапан DCV60 - Гидравлический клапан управления высокой производительности 60 л/мин",
            pt: "Válvula Direcional Multi-Via DCV60 - Válvula de Controle Hidráulico de Alta Capacidade 60L/min"
        },
        desc: {
            en: "The DCV60 Multi-Way Directional Valve is a high-capacity hydraulic control valve designed for demanding hydraulic systems requiring large flow capacity. Features a sectional 1-12 section construction (configurable), nominal flow rate of 60L/min (15.8 US GPM), and maximum pressure of 350 bar (5076 psi). Available with manual, pneumatic, or electro-hydraulic control options. The sectional design allows for flexible configuration and easy maintenance. Suitable for a wide viscosity range (15-75mm²/s) and ambient temperatures from -40°C to +80°C. Ideal for large agricultural machinery, heavy construction equipment, and industrial hydraulic systems.",
            es: "La válvula direccional multi-vía DCV60 es una válvula de control hidráulico de alta capacidad para sistemas hidráulicos exigentes. Construcción seccional de 1-12 secciones (configurable), caudal nominal de 60L/min (15.8 US GPM) y presión máxima de 350 bar. Disponible con control manual, neumático o electro-hidráulico.",
            fr: "La vanne directionnelle multi-voie DCV60 est une vanne de commande hydraulique haute capacité pour les systèmes hydrauliques exigeants. Construction sectionnelle 1-12 sections (configurable), débit nominal de 60L/min (15.8 US GPM) et pression maximale de 350 bar. Disponible avec commande manuelle, pneumatique ou électro-hydraulique.",
            ar: "صمام DCV60 متعدد الاتجاهات هو صمام تحكم هيدروليكي عالي السعة للأنظمة الهيدروليكية المتطلبة. بناء مقطعي من 1-12 قسم (قابل للتكوين)، تدفق اسمي 60 لتر/دقيقة (15.8 غالون/دقيقة) وضغط أقصى 350 بار. متوفر مع تحكم يدوي أو هوائي أو كهربائي هيدروليكي.",
            ru: "Многоходовой распределительный клапан DCV60 - высокопроизводительный гидравлический клапан управления для требовательных гидравлических систем. Секционная конструкция 1-12 секций (настраиваемая), номинальный расход 60 л/мин (15.8 US GPM) и максимальное давление 350 бар. Доступен с ручным, пневматическим или электро-гидравлическим управлением.",
            pt: "A válvula direcional multi-via DCV60 é uma válvula de controle hidráulico de alta capacidade para sistemas hidráulicos exigentes. Construção seccional de 1-12 seções (configurável), vazão nominal de 60L/min (15.8 US GPM) e pressão máxima de 350 bar. Disponível com controle manual, pneumático ou eletro-hidráulico."
        },
        features: {
            en: [
                "Sectional 1-12 section construction for maximum flexibility (configurable sections)",
                "Nominal flow rate: 60L/min (15.8 US GPM) - highest capacity in DCV series",
                "Maximum pressure: 350 bar (5076 psi)",
                "Wide viscosity range: 15-75mm²/s (15-75 cst)",
                "Operating temperature: -40°C to +80°C (-40°F to +176°F)",
                "Multiple control options: Manual / Pneumatic / Electro-hydraulic",
                "Sectional design allows for easy maintenance and section replacement",
                "Suitable for large agricultural machinery, heavy construction equipment, and industrial hydraulics",
                "Precision flow control for demanding hydraulic systems",
                "Durable construction for long service life",
                "High reliability in extreme working conditions"
            ],
            es: [
                "Construcción seccional de 1-12 secciones (configurable)",
                "Caudal nominal: 60L/min (15.8 US GPM)",
                "Presión máxima: 350 bar (5076 psi)",
                "Amplio rango de viscosidad: 15-75mm²/s",
                "Temperatura de operación: -40°C a +80°C",
                "Múltiples opciones de control",
                "Diseño seccional para fácil mantenimiento",
                "Adecuado para maquinaria agrícola grande y construcción pesada",
                "Control de flujo de precisión",
                "Construcción duradera",
                "Alta fiabilidad en condiciones extremas"
            ],
            fr: [
                "Construction sectionnelle 1-12 sections (configurable)",
                "Débit nominal: 60L/min (15.8 US GPM)",
                "Pression maximale: 350 bar (5076 psi)",
                "Large plage de viscosité: 15-75mm²/s",
                "Température de fonctionnement: -40°C à +80°C",
                "Multiples options de commande",
                "Conception sectionnelle pour entretien facile",
                "Convient aux grandes machines agricoles et à la construction lourde",
                "Contrôle de débit de précision",
                "Construction durable",
                "Haute fiabilité en conditions extrêmes"
            ],
            ar: [
                "بناء مقطعي من 1-12 قسم (قابل للتكوين)",
                "التدفق الاسمي: 60 لتر/دقيقة (15.8 غالون/دقيقة)",
                "الضغط الأقصى: 350 بار (5076 رطل/بوصة مربعة)",
                "نطاق لزوجة واسع: 15-75 ملم²/ثانية",
                "درجة حرارة التشغيل: -40 درجة مئوية إلى +80 درجة مئوية",
                "خيارات تحكم متعددة",
                "تصميم مقطعي لسهولة الصيانة",
                "مناسب للمعدات الزراعية الكبيرة والبناء الثقيل",
                "تحكم دقيق في التدفق",
                "بناء متين",
                "موثوقية عالية في الظروف القاسية"
            ],
            ru: [
                "Секционная конструкция 1-12 секций (настраиваемая)",
                "Номинальный расход: 60 л/мин (15.8 US GPM)",
                "Максимальное давление: 350 бар (5076 psi)",
                "Широкий диапазон вязкости: 15-75 мм²/с",
                "Температура: -40°C до +80°C",
                "Несколько вариантов управления",
                "Секционная конструкция для легкого обслуживания",
                "Подходит для крупной сельхозтехники и тяжелого строительства",
                "Точное управление потоком",
                "Прочная конструкция",
                "Высокая надежность в экстремальных условиях"
            ],
            pt: [
                "Construção seccional de 1-12 seções (configurável)",
                "Vazão nominal: 60L/min (15.8 US GPM)",
                "Pressão máxima: 350 bar (5076 psi)",
                "Ampla faixa de viscosidade: 15-75mm²/s",
                "Temperatura de operação: -40°C a +80°C",
                "Múltiplas opções de controle",
                "Design seccional para fácil manutenção",
                "Adequado para grandes máquinas agrícolas e construção pesada",
                "Controle de fluxo de precisão",
                "Construção durável",
                "Alta confiabilidade em condições extremas"
            ]
        },
        specs: {
            en: {
                "Model": "DCV60",
                "Nominal Flow Rate": "60L/min (15.8 US GPM)",
                "Maximum Pressure": "350 bar (5076 psi)",
                "Viscosity Range": "15-75mm²/s (15-75 cst)",
                "Min Viscosity": "12mm²/s (12 cst)",
                "Max Viscosity": "400mm²/s (400 cst)",
                "Ambient Temperature": "-40°C to +80°C (-40°F to +176°F)",
                "Structure": "Sectional: 1-12 sections (configurable)",
                "Control Options": "Manual / Pneumatic / Electro-hydraulic",
                "Application": "Hydraulic system flow control"
            },
            es: {
                "Modelo": "DCV60",
                "Caudal nominal": "60L/min (15.8 US GPM)",
                "Presión máxima": "350 bar (5076 psi)",
                "Rango de viscosidad": "15-75mm²/s (15-75 cst)",
                "Viscosidad mínima": "12mm²/s (12 cst)",
                "Viscosidad máxima": "400mm²/s (400 cst)",
                "Temperatura ambiente": "-40°C a +80°C",
                "Estructura": "Seccional: 1-12 secciones (configurable)",
                "Opciones de control": "Manual / Neumático / Electro-hidráulico",
                "Aplicación": "Control de flujo hidráulico"
            },
            fr: {
                "Modèle": "DCV60",
                "Débit nominal": "60L/min (15.8 US GPM)",
                "Pression maximale": "350 bar (5076 psi)",
                "Plage de viscosité": "15-75mm²/s (15-75 cst)",
                "Viscosité min": "12mm²/s (12 cst)",
                "Viscosité max": "400mm²/s (400 cst)",
                "Température ambiante": "-40°C à +80°C",
                "Structure": "Sectionnelle: 1-12 sections (configurable)",
                "Options de commande": "Manuelle / Pneumatique / Électro-hydraulique",
                "Application": "Contrôle de flux hydraulique"
            },
            ar: {
                "الموديل": "DCV60",
                "التدفق الاسمي": "60 لتر/دقيقة (15.8 غالون/دقيقة)",
                "الضغط الأقصى": "350 بار (5076 رطل/بوصة مربعة)",
                "نطاق اللزوجة": "15-75 ملم²/ثانية (15-75 سنتيستوكس)",
                "اللزوجة الدنيا": "12 ملم²/ثانية (12 سنتيستوكس)",
                "اللزوجة القصوى": "400 ملم²/ثانية (400 سنتيستوكس)",
                "درجة الحرارة": "-40 درجة مئوية إلى +80 درجة مئوية",
                "الهيكل": "مقطعي: 1-12 قسم (قابل للتكوين)",
                "خيارات التحكم": "يدوي / هوائي / كهربائي هيدروليكي",
                "التطبيق": "التحكم في تدفق النظام الهيدروليكي"
            },
            ru: {
                "Модель": "DCV60",
                "Номинальный расход": "60 л/мин (15.8 US GPM)",
                "Максимальное давление": "350 бар (5076 psi)",
                "Диапазон вязкости": "15-75 мм²/с (15-75 сст)",
                "Мин. вязкость": "12 мм²/с (12 сст)",
                "Макс. вязкость": "400 мм²/с (400 сст)",
                "Температура": "-40°C до +80°C",
                "Конструкция": "Секционная: 1-12 секций (настраиваемая)",
                "Варианты управления": "Ручное / Пневматическое / Электро-гидравлическое",
                "Применение": "Управление гидравлическим потоком"
            },
            pt: {
                "Modelo": "DCV60",
                "Vazão nominal": "60L/min (15.8 US GPM)",
                "Pressão máxima": "350 bar (5076 psi)",
                "Faixa de viscosidade": "15-75mm²/s (15-75 cst)",
                "Viscosidade min": "12mm²/s (12 cst)",
                "Viscosidade max": "400mm²/s (400 cst)",
                "Temperatura ambiente": "-40°C a +80°C",
                "Estrutura": "Seccional: 1-12 seções (configurável)",
                "Opções de controle": "Manual / Pneumático / Eletro-hidráulico",
                "Aplicação": "Controle de fluxo hidráulico"
            }
        },
        inquiry: {
            minOrder: "10 units",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "5 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Large agricultural machinery, heavy construction equipment, industrial hydraulic systems, mining equipment, forestry machinery",
            customization: "Section count configurable (1-12 sections), control type customizable (manual/pneumatic/electro-hydraulic)"
        }
    },
        // ============================================================
    //  🌾 农机具 → 耕整地机械 → 链耙/拖链耙
    // ============================================================
    {
        id: "TL-011",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/chain-harrow.jpg",
        name: {
            en: "Chain Harrow / Drag Harrow - Land Leveling & Weed Control Tool",
            es: "Grada de Cadenas / Rastra de Arrastre - Herramienta de Nivelación y Control de Malezas",
            fr: "Herse à Chaînes / Herse Traînée - Outil de Nivellement et de Désherbage",
            ar: "مشط سلسلة / مشط جر - أداة تسوية الأراضي ومكافحة الأعشاب",
            ru: "Цепная борона / Волокуша - Инструмент для выравнивания почвы и борьбы с сорняками",
            pt: "Grade de Correntes / Grade de Arraste - Ferramenta de Nivelamento e Controle de Ervas Daninhas"
        },
        desc: {
            en: "The Chain Harrow / Drag Harrow is a versatile land preparation tool designed for clearing weeds, roots, leveling gravel, and preparing seedbeds. Perfect for ATV, UTV, or garden tractor attachment. Features heavy-duty chain construction with spring hook connection for easy attachment. Available in 4ft to 10ft working widths with 12mm or 16mm chain diameters. Ideal for food plots, lawn preparation, pasture maintenance, and light to medium soil cultivation.",
            es: "La grada de cadenas es una herramienta versátil para la preparación del terreno, diseñada para limpiar malezas, raíces, nivelar grava y preparar lechos de siembra. Perfecta para ATV, UTV o tractor de jardín. Disponible en anchos de 4ft a 10ft.",
            fr: "La herse à chaînes est un outil polyvalent de préparation du sol conçu pour nettoyer les mauvaises herbes, les racines, niveler le gravier et préparer les lits de semences. Disponible en largeurs de 4ft à 10ft.",
            ar: "مشط السلسلة هو أداة متعددة الاستخدامات لإعداد الأراضي، مصمم لتنظيف الأعشاب والجذور وتسوية الحصى وتجهيز أحواض البذور. متوفر بعروض عمل من 4 إلى 10 أقدام.",
            ru: "Цепная борона - универсальный инструмент для подготовки почвы. Идеальна для ATV, UTV или садового трактора. Доступна в ширине от 4 до 10 футов.",
            pt: "A grade de correntes é uma ferramenta versátil de preparação do solo, projetada para limpar ervas daninhas, raízes, nivelar cascalho e preparar canteiros. Disponível em larguras de 4ft a 10ft."
        },
        features: {
            en: [
                "4ft, 6ft, 8ft, and 10ft working width options for versatile applications",
                "Heavy-duty 12mm or 16mm chain construction for durability",
                "Spring hook attachment for quick and easy connection to ATV/UTV/garden tractor",
                "Fully assembled and ready to use out of the box",
                "Rolls up for compact storage when not in use",
                "Ideal for weed removal, root clearing, gravel leveling, and seedbed preparation",
                "Perfect for food plots, lawn prep, pasture maintenance, and light tillage",
                "Matched power: 25-70 HP tractors or ATV/UTV",
                "Working width from 1220-3050mm (4-10ft)"
            ],
            es: [
                "Opciones de ancho de 4ft, 6ft, 8ft y 10ft",
                "Construcción de cadena pesada de 12mm o 16mm",
                "Conexión con gancho de resorte para enganche rápido",
                "Completamente ensamblado",
                "Se enrolla para almacenamiento compacto",
                "Ideal para eliminación de malezas y nivelación",
                "Perfecto para parcelas de alimentos y mantenimiento de pastos",
                "Potencia recomendada: 25-70 HP"
            ],
            fr: [
                "Options de largeur de 4ft, 6ft, 8ft et 10ft",
                "Construction en chaîne lourde de 12mm ou 16mm",
                "Crochet à ressort pour attache rapide",
                "Entièrement assemblé",
                "S'enroule pour un rangement compact",
                "Idéal pour l'élimination des mauvaises herbes et le nivellement",
                "Parfait pour les parcelles alimentaires et l'entretien des pâturages",
                "Puissance recommandée: 25-70 HP"
            ],
            ar: [
                "خيارات عرض العمل 4 و 6 و 8 و 10 أقدام",
                "بناء سلسلة ثقيلة 12 ملم أو 16 ملم",
                "ربط خطاف زنبركي للتوصيل السريع",
                "مجمع بالكامل",
                "يلف للتخزين المضغوط",
                "مثالي لإزالة الأعشاب والتسوية",
                "مناسب لبقع الطعام وصيانة المراعي",
                "القوة الملائمة: 25-70 حصان"
            ],
            ru: [
                "Ширина 4, 6, 8 и 10 футов",
                "Цепи 12 мм или 16 мм",
                "Пружинный крюк для быстрого крепления",
                "Полностью собрана",
                "Сворачивается для компактного хранения",
                "Идеальна для удаления сорняков и выравнивания",
                "Подходит для кормовых участков и пастбищ",
                "Рекомендуемая мощность: 25-70 л.с."
            ],
            pt: [
                "Opções de largura de 4ft, 6ft, 8ft e 10ft",
                "Construção de corrente pesada de 12mm ou 16mm",
                "Gancho de mola para fixação rápida",
                "Totalmente montado",
                "Enrola para armazenamento compacto",
                "Ideal para remoção de ervas daninhas e nivelamento",
                "Perfeito para parcelas de alimentos e manutenção de pastagens",
                "Potência recomendada: 25-70 HP"
            ]
        },
        specs: {
            en: {
                "Models": "DC-4FT / DC-6FT / DC-8FT / DC-10FT",
                "Working Width": "1220mm (4ft) / 1830mm (6ft) / 2440mm (8ft) / 3050mm (10ft)",
                "Chain Length": "1220mm (4ft) — all models",
                "Chain Diameter": "12mm or 16mm (varies by model)",
                "Weight": "80-110kg / 100-135kg / 120-150kg / 150-190kg",
                "Matched Power": "25-35 HP / 35-40 HP / 45-60 HP / 70 HP",
                "Attachment": "Spring hook for ATV/UTV/garden tractor",
                "Application": "Weed removal, root clearing, gravel leveling, seedbed prep"
            },
            es: {
                "Modelos": "DC-4FT / DC-6FT / DC-8FT / DC-10FT",
                "Ancho de trabajo": "1220mm (4ft) / 1830mm (6ft) / 2440mm (8ft) / 3050mm (10ft)",
                "Longitud de cadena": "1220mm (4ft)",
                "Diámetro de cadena": "12mm o 16mm",
                "Peso": "80-110kg / 100-135kg / 120-150kg / 150-190kg",
                "Potencia recomendada": "25-35 HP / 35-40 HP / 45-60 HP / 70 HP",
                "Conexión": "Gancho de resorte para ATV/UTV"
            },
            fr: {
                "Modèles": "DC-4FT / DC-6FT / DC-8FT / DC-10FT",
                "Largeur de travail": "1220mm (4ft) / 1830mm (6ft) / 2440mm (8ft) / 3050mm (10ft)",
                "Longueur de chaîne": "1220mm (4ft)",
                "Diamètre de chaîne": "12mm ou 16mm",
                "Poids": "80-110kg / 100-135kg / 120-150kg / 150-190kg",
                "Puissance recommandée": "25-35 HP / 35-40 HP / 45-60 HP / 70 HP",
                "Attache": "Crochet à ressort pour ATV/UTV"
            },
            ar: {
                "الموديلات": "DC-4FT / DC-6FT / DC-8FT / DC-10FT",
                "عرض العمل": "1220 ملم (4 قدم) / 1830 ملم (6 قدم) / 2440 ملم (8 قدم) / 3050 ملم (10 قدم)",
                "طول السلسلة": "1220 ملم (4 قدم)",
                "قطر السلسلة": "12 ملم أو 16 ملم",
                "الوزن": "80-110 كجم / 100-135 كجم / 120-150 كجم / 150-190 كجم",
                "القوة الملائمة": "25-35 حصان / 35-40 حصان / 45-60 حصان / 70 حصان",
                "التوصيل": "خطاف زنبركي لـ ATV/UTV"
            },
            ru: {
                "Модели": "DC-4FT / DC-6FT / DC-8FT / DC-10FT",
                "Рабочая ширина": "1220мм (4ft) / 1830мм (6ft) / 2440мм (8ft) / 3050мм (10ft)",
                "Длина цепи": "1220мм (4ft)",
                "Диаметр цепи": "12мм или 16мм",
                "Вес": "80-110кг / 100-135кг / 120-150кг / 150-190кг",
                "Рекомендуемая мощность": "25-35 л.с. / 35-40 л.с. / 45-60 л.с. / 70 л.с.",
                "Крепление": "Пружинный крюк для ATV/UTV"
            },
            pt: {
                "Modelos": "DC-4FT / DC-6FT / DC-8FT / DC-10FT",
                "Largura de trabalho": "1220mm (4ft) / 1830mm (6ft) / 2440mm (8ft) / 3050mm (10ft)",
                "Comprimento da corrente": "1220mm (4ft)",
                "Diâmetro da corrente": "12mm ou 16mm",
                "Peso": "80-110kg / 100-135kg / 120-150kg / 150-190kg",
                "Potência recomendada": "25-35 HP / 35-40 HP / 45-60 HP / 70 HP",
                "Conexão": "Gancho de mola para ATV/UTV"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Land leveling, weed control, seedbed preparation, pasture maintenance, food plots, lawn preparation"
        }
    },
        // ============================================================
    //  🔧 配件 → OPUA*B0系列齿轮泵
    // ============================================================
    {
        id: "PT-012",
        category: "parts",
        subCategory: null,
        image: "/image/opuaB0.jpg",
        name: {
            en: "OPUA*B0 Series Hydraulic Gear Pump - High-Performance Industrial Pump",
            es: "Bomba Hidráulica de Engranajes Serie OPUA*B0 - Bomba Industrial de Alto Rendimiento",
            fr: "Pompe Hydraulique à Engrenages Série OPUA*B0 - Pompe Industrielle Haute Performance",
            ar: "مضخة هيدروليكية تروس سلسلة OPUA*B0 - مضخة صناعية عالية الأداء",
            ru: "Гидравлический шестеренный насос серии OPUA*B0 - Высокопроизводительный промышленный насос",
            pt: "Bomba Hidráulica de Engrenagens Série OPUA*B0 - Bomba Industrial de Alto Desempenho"
        },
        desc: {
            en: "The OPUA*B0 Series hydraulic gear pump is a high-performance, reliable industrial pump designed for a wide range of hydraulic applications. Features displacements from 0.19 to 2.00 cm³/rev, maximum pressure up to 250 bar, and maximum speeds up to 7000 r/min. Equipped with G1/4 inlet and outlet ports for easy installation. Ideal for agricultural machinery, construction equipment, industrial machinery, and mobile hydraulic systems requiring precise and durable hydraulic power.",
            es: "La bomba hidráulica de engranajes OPUA*B0 es una bomba industrial confiable de alto rendimiento para aplicaciones hidráulicas. Desplazamientos de 0.19 a 2.00 cm³/rev, presión máxima de 250 bar y velocidades de hasta 7000 r/min. Ideal para maquinaria agrícola y equipos de construcción.",
            fr: "La pompe hydraulique à engrenages OPUA*B0 est une pompe industrielle fiable haute performance. Cylindrées de 0.19 à 2.00 cm³/rev, pression maximale de 250 bar et vitesses jusqu'à 7000 tr/min. Idéale pour les machines agricoles et les engins de construction.",
            ar: "مضخة التروس الهيدروليكية OPUA*B0 هي مضخة صناعية موثوقة وعالية الأداء. إزاحات من 0.19 إلى 2.00 سم³/دورة، ضغط أقصى 250 بار وسرعات تصل إلى 7000 دورة/دقيقة. مثالية للمعدات الزراعية ومعدات البناء.",
            ru: "Гидравлический шестеренный насос OPUA*B0 - надежный высокопроизводительный промышленный насос. Рабочий объем от 0.19 до 2.00 см³/об, максимальное давление до 250 бар и скорость до 7000 об/мин. Идеален для сельхозтехники и строительного оборудования.",
            pt: "A bomba hidráulica de engrenagens OPUA*B0 é uma bomba industrial confiável de alto desempenho. Cilindradas de 0.19 a 2.00 cm³/rev, pressão máxima de 250 bar e velocidades de até 7000 r/min. Ideal para máquinas agrícolas e equipamentos de construção."
        },
        features: {
            en: [
                "Wide displacement range: 0.19 to 2.00 cm³/rev for flexible system matching",
                "Maximum pressure up to 250 bar (P3) for demanding applications",
                "Maximum speed up to 7000 r/min for high-performance operation",
                "G1/4 inlet and outlet ports with 12mm thread depth for easy installation",
                "Compact dimensions for space-saving installation",
                "Durable construction for long service life",
                "Mounting with M5 screws (torque: 5.4±0.5 Nm)",
                "Suitable for agricultural machinery, construction equipment, and industrial hydraulics",
                "Reliable performance in demanding working conditions",
                "12 models available for precise system matching"
            ],
            es: [
                "Amplio rango de desplazamiento: 0.19 a 2.00 cm³/rev",
                "Presión máxima hasta 250 bar",
                "Velocidad máxima hasta 7000 r/min",
                "Puertos de entrada y salida G1/4",
                "Dimensiones compactas",
                "Construcción duradera",
                "Montaje con tornillos M5",
                "Adecuado para maquinaria agrícola y construcción"
            ],
            fr: [
                "Large gamme de cylindrées: 0.19 à 2.00 cm³/rev",
                "Pression maximale jusqu'à 250 bar",
                "Vitesse maximale jusqu'à 7000 tr/min",
                "Orifices d'entrée et de sortie G1/4",
                "Dimensions compactes",
                "Construction durable",
                "Montage avec vis M5",
                "Convient aux machines agricoles et de construction"
            ],
            ar: [
                "نطاق إزاحة واسع: 0.19 إلى 2.00 سم³/دورة",
                "ضغط أقصى يصل إلى 250 بار",
                "سرعة قصوى تصل إلى 7000 دورة/دقيقة",
                "منافذ دخول وخروج G1/4",
                "أبعاد مدمجة",
                "بناء متين",
                "تركيب بمسامير M5",
                "مناسب للمعدات الزراعية ومعدات البناء"
            ],
            ru: [
                "Широкий диапазон рабочего объема: 0.19-2.00 см³/об",
                "Максимальное давление до 250 бар",
                "Максимальная скорость до 7000 об/мин",
                "Входные и выходные порты G1/4",
                "Компактные размеры",
                "Прочная конструкция",
                "Крепление винтами M5",
                "Подходит для сельхозтехники и строительного оборудования"
            ],
            pt: [
                "Ampla gama de cilindradas: 0.19 a 2.00 cm³/rev",
                "Pressão máxima até 250 bar",
                "Velocidade máxima até 7000 r/min",
                "Portas de entrada e saída G1/4",
                "Dimensões compactas",
                "Construção durável",
                "Montagem com parafusos M5",
                "Adequado para máquinas agrícolas e de construção"
            ]
        },
        specs: {
            en: {
                "Series": "OPUA*B0 Series",
                "Displacement Range": "0.19 - 2.00 cm³/rev (12 models)",
                "Max Pressure (P1/P2/P3)": "200/230/250 bar (up to 2.00 cm³/rev)",
                "Max Speed": "3000 - 7000 r/min (varies by model)",
                "Min Speed": "500 - 1000 r/min (varies by model)",
                "Ports": "G1/4 inlet & outlet (thread depth 12mm)",
                "Mounting": "M5 screws, torque 5.4±0.5 Nm",
                "Dimensions": "60-74.5mm (M) / 51-65.5mm (N)",
                "Application": "Hydraulic systems, agricultural machinery, construction equipment"
            },
            es: {
                "Serie": "Serie OPUA*B0",
                "Rango de desplazamiento": "0.19 - 2.00 cm³/rev (12 modelos)",
                "Presión máxima": "200/230/250 bar",
                "Velocidad máxima": "3000 - 7000 r/min",
                "Velocidad mínima": "500 - 1000 r/min",
                "Puertos": "G1/4 entrada y salida",
                "Montaje": "Tornillos M5",
                "Dimensiones": "60-74.5mm (M) / 51-65.5mm (N)",
                "Aplicación": "Sistemas hidráulicos, maquinaria agrícola"
            },
            fr: {
                "Série": "Série OPUA*B0",
                "Cylindrée": "0.19 - 2.00 cm³/rev (12 modèles)",
                "Pression max": "200/230/250 bar",
                "Vitesse max": "3000 - 7000 tr/min",
                "Vitesse min": "500 - 1000 tr/min",
                "Orifices": "G1/4 entrée et sortie",
                "Montage": "Vis M5",
                "Dimensions": "60-74.5mm (M) / 51-65.5mm (N)",
                "Application": "Systèmes hydrauliques, machines agricoles"
            },
            ar: {
                "السلسلة": "سلسلة OPUA*B0",
                "نطاق الإزاحة": "0.19 - 2.00 سم³/دورة (12 موديلاً)",
                "الضغط الأقصى": "200/230/250 بار",
                "السرعة القصوى": "3000 - 7000 دورة/دقيقة",
                "السرعة الدنيا": "500 - 1000 دورة/دقيقة",
                "المنافذ": "G1/4 دخول وخروج",
                "التركيب": "مسامير M5",
                "الأبعاد": "60-74.5 ملم (M) / 51-65.5 ملم (N)",
                "التطبيق": "الأنظمة الهيدروليكية، المعدات الزراعية"
            },
            ru: {
                "Серия": "Серия OPUA*B0",
                "Рабочий объем": "0.19 - 2.00 см³/об (12 моделей)",
                "Макс. давление": "200/230/250 бар",
                "Макс. скорость": "3000 - 7000 об/мин",
                "Мин. скорость": "500 - 1000 об/мин",
                "Порты": "G1/4 вход и выход",
                "Крепление": "Винты M5",
                "Размеры": "60-74.5мм (M) / 51-65.5мм (N)",
                "Применение": "Гидравлические системы, сельхозтехника"
            },
            pt: {
                "Série": "Série OPUA*B0",
                "Cilindrada": "0.19 - 2.00 cm³/rev (12 modelos)",
                "Pressão máx": "200/230/250 bar",
                "Velocidade máx": "3000 - 7000 r/min",
                "Velocidade mín": "500 - 1000 r/min",
                "Portas": "G1/4 entrada e saída",
                "Montagem": "Parafusos M5",
                "Dimensões": "60-74.5mm (M) / 51-65.5mm (N)",
                "Aplicação": "Sistemas hidráulicos, máquinas agrícolas"
            }
        },
        inquiry: {
            minOrder: "10 units",
            leadTime: "15-25 days",
            warranty: "12 months",
            moq: "5 units",
            shipping: "FOB Qingdao / CIF available",
            application: "Agricultural machinery, construction equipment, industrial machinery, mobile hydraulic systems",
            customization: "Multiple displacement options available (0.19-2.00 cm³/rev), please specify model when ordering"
        }
    },
        // ============================================================
    //  🌾 农机具 → 割草机械 → 甩刀式割草机 (Finger-Type Rake Mower)
    // ============================================================
    {
        id: "MW-002",
        category: "farm-machinery",
        subCategory: "mowing",
        image: "/image/flail mower.jpg", // 请替换为您的真实产品图片路径
        name: {
            en: "AGL Series Finger-Type Rake Mower - Heavy-Duty Pasture & Orchard Mower",
            es: "Segadora de Dedos Serie AGL - Segadora de Pastos y Huertos de Alta Resistencia",
            fr: "Faucheuse à Doigts Série AGL - Faucheuse de Pâturages et Vergers Robuste",
            ar: "جزازة أصابع سلسلة AGL - جزازة مراعي وبساتين ثقيلة",
            ru: "Пальцевая роторная косилка серии AGL - Тяжелая косилка для пастбищ и садов",
            pt: "Segadora de Dedos Série AGL - Segadora Pesada para Pastagens e Pomares"
        },
        desc: {
            en: "The AGL Series Finger-Type Rake Mower is a versatile and heavy-duty implement designed for efficient cutting of grass, weeds, and light brush in pastures, orchards, and vineyards. Featuring a robust finger-type rotor and 3-point linkage, it ensures uniform cutting height and excellent mulching performance. Available in working widths from 1150mm to 1750mm, compatible with 35-90 HP tractors. Ideal for B2B distributors looking for reliable and durable agricultural mowing equipment.",
            es: "La segadora de dedos AGL está diseñada para cortar hierba y maleza en pastos y huertos. Cuenta con enganche de tres puntos y rotor de dedos resistente. Anchos de trabajo de 1150mm a 1750mm, compatible con tractores de 35-90 HP.",
            fr: "La faucheuse à doigts AGL est conçue pour couper l'herbe et les mauvaises herbes. Dispose d'un attelage trois points et d'un rotor à doigts robuste. Largeurs de 1150mm à 1750mm, compatible avec tracteurs de 35-90 HP.",
            ar: "جزازة الأصابع AGL مصممة لقص الأعشاب في المراعي والبساتين. تتميز بتوصيل ثلاث نقاط ودوار أصابع قوي. عروض عمل من 1150 ملم إلى 1750 ملم، متوافقة مع جرارات 35-90 حصان.",
            ru: "Пальцевая косилка AGL предназначена для скашивания травы на пастбищах и в садах. Оснащена трехточечной навеской и прочным пальцевым ротором. Ширина от 1150 до 1750 мм, совместима с тракторами 35-90 л.с.",
            pt: "A segadora de dedos AGL é projetada para cortar grama em pastagens e pomares. Possui engate de três pontos e rotor de dedos resistente. Larguras de 1150mm a 1750mm, compatível com tratores de 35-90 HP."
        },
        features: {
            en: [
                "Heavy-duty finger-type rotor for efficient cutting and mulching",
                "Available in 4 models: AGL-120, AGL-140, AGL-160, AGL-180",
                "Working width options from 1150mm to 1750mm",
                "Adjustable cutting height from 25mm to 100mm",
                "High blade count (18-28 knives) for finer mulching",
                "Category II three-point linkage for quick attachment",
                "Suitable for 35-90 HP tractors, highly versatile",
                "Ideal for pasture maintenance, orchards, vineyards, and set-aside land"
            ],
            es: [
                "Rotor de dedos resistente para corte y acolchado eficiente",
                "Disponible en 4 modelos: AGL-120, 140, 160, 180",
                "Ancho de trabajo de 1150mm a 1750mm",
                "Altura de corte ajustable de 25mm a 100mm",
                "Alto número de cuchillas (18-28) para un acolchado más fino",
                "Enganche de tres puntos Categoría II",
                "Adecuado para tractores de 35-90 HP",
                "Ideal para mantenimiento de pastos, huertos y viñedos"
            ],
            fr: [
                "Rotor à doigts robuste pour une coupe et un paillage efficaces",
                "Disponible en 4 modèles : AGL-120, 140, 160, 180",
                "Largeur de travail de 1150mm à 1750mm",
                "Hauteur de coupe réglable de 25mm à 100mm",
                "Nombre élevé de lames (18-28) pour un paillage plus fin",
                "Attelage trois points Catégorie II",
                "Convient aux tracteurs de 35 à 90 HP",
                "Idéal pour l'entretien des pâturages, vergers et vignobles"
            ],
            ar: [
                "دوار أصابع قوي لقص وتغطية فعالة",
                "متوفر بـ 4 موديلات: AGL-120، 140، 160، 180",
                "خيارات عرض العمل من 1150 ملم إلى 1750 ملم",
                "ارتفاع قطع قابل للتعديل من 25 ملم إلى 100 ملم",
                "عدد شفرات عالي (18-28) لتغطية أدق",
                "توصيل ثلاث نقاط الفئة II",
                "مناسب لجرارات 35-90 حصان",
                "مثالي لصيانة المراعي والبساتين والكروم"
            ],
            ru: [
                "Прочный пальцевый ротор для эффективного скашивания",
                "Доступно 4 модели: AGL-120, 140, 160, 180",
                "Ширина захвата от 1150 до 1750 мм",
                "Регулируемая высота среза от 25 до 100 мм",
                "Большое количество ножей (18-28) для мелкого мульчирования",
                "Трехточечная навеска категории II",
                "Подходит для тракторов 35-90 л.с.",
                "Идеально для ухода за пастбищами, садами и виноградниками"
            ],
            pt: [
                "Rotor de dedos resistente para corte e cobertura eficientes",
                "Disponível em 4 modelos: AGL-120, 140, 160, 180",
                "Larguras de trabalho de 1150mm a 1750mm",
                "Altura de corte ajustável de 25mm a 100mm",
                "Alto número de lâminas (18-28) para cobertura mais fina",
                "Engate de três pontos Categoria II",
                "Adequado para tratores de 35-90 HP",
                "Ideal para manutenção de pastagens, pomares e vinhedos"
            ]
        },
        specs: {
            en: {
                "Models": "AGL-120 / AGL-140 / AGL-160 / AGL-180",
                "Working Width": "1150mm / 1350mm / 1550mm / 1750mm",
                "Cutting Height": "25-100mm (all models)",
                "No. of Knives": "18 / 22 / 24 / 28",
                "Linkage": "Type II Three-Point Mounted",
                "Weight": "332kg / 345kg / 366kg / 289kg",
                "Working Speed": "5-7 km/h",
                "Dimension Size (L×W×H)": "1320×1520×880mm / 1520×1520×880mm / 1720×1520×880mm / 1920×1520×880mm",
                "Matched Power": "35-60 HP / 45-70 HP / 50-80 HP / 60-90 HP"
            },
            es: {
                "Modelos": "AGL-120 / AGL-140 / AGL-160 / AGL-180",
                "Ancho de trabajo": "1150mm / 1350mm / 1550mm / 1750mm",
                "Altura de corte": "25-100mm",
                "Cuchillas": "18 / 22 / 24 / 28",
                "Enganche": "Tres Puntos Categoría II",
                "Peso": "332kg / 345kg / 366kg / 289kg",
                "Velocidad": "5-7 km/h",
                "Dimensiones": "1320×1520×880mm / 1520×1520×880mm / 1720×1520×880mm / 1920×1520×880mm",
                "Potencia": "35-60 HP / 45-70 HP / 50-80 HP / 60-90 HP"
            },
            fr: {
                "Modèles": "AGL-120 / AGL-140 / AGL-160 / AGL-180",
                "Largeur de travail": "1150mm / 1350mm / 1550mm / 1750mm",
                "Hauteur de coupe": "25-100mm",
                "Lames": "18 / 22 / 24 / 28",
                "Attelage": "Trois Points Catégorie II",
                "Poids": "332kg / 345kg / 366kg / 289kg",
                "Vitesse": "5-7 km/h",
                "Dimensions": "1320×1520×880mm / 1520×1520×880mm / 1720×1520×880mm / 1920×1520×880mm",
                "Puissance": "35-60 HP / 45-70 HP / 50-80 HP / 60-90 HP"
            },
            ar: {
                "الموديلات": "AGL-120 / AGL-140 / AGL-160 / AGL-180",
                "عرض العمل": "1150 ملم / 1350 ملم / 1550 ملم / 1750 ملم",
                "ارتفاع القطع": "25-100 ملم",
                "الشفرات": "18 / 22 / 24 / 28",
                "التوصيل": "ثلاث نقاط الفئة II",
                "الوزن": "332 كجم / 345 كجم / 366 كجم / 289 كجم",
                "سرعة العمل": "5-7 كم/ساعة",
                "الأبعاد": "1320×1520×880 ملم / 1520×1520×880 ملم / 1720×1520×880 ملم / 1920×1520×880 ملم",
                "القوة": "35-60 حصان / 45-70 حصان / 50-80 حصان / 60-90 حصان"
            },
            ru: {
                "Модели": "AGL-120 / AGL-140 / AGL-160 / AGL-180",
                "Рабочая ширина": "1150мм / 1350мм / 1550мм / 1750мм",
                "Высота среза": "25-100мм",
                "Ножи": "18 / 22 / 24 / 28",
                "Навеска": "Трехточечная категории II",
                "Вес": "332кг / 345кг / 366кг / 289кг",
                "Скорость": "5-7 км/ч",
                "Размеры": "1320×1520×880мм / 1520×1520×880мм / 1720×1520×880мм / 1920×1520×880мм",
                "Мощность": "35-60 л.с. / 45-70 л.с. / 50-80 л.с. / 60-90 л.с."
            },
            pt: {
                "Modelos": "AGL-120 / AGL-140 / AGL-160 / AGL-180",
                "Largura de trabalho": "1150mm / 1350mm / 1550mm / 1750mm",
                "Altura de corte": "25-100mm",
                "Facas": "18 / 22 / 24 / 28",
                "Engate": "Três Pontos Categoria II",
                "Peso": "332kg / 345kg / 366kg / 289kg",
                "Velocidade": "5-7 km/h",
                "Dimensões": "1320×1520×880mm / 1520×1520×880mm / 1720×1520×880mm / 1920×1520×880mm",
                "Potência": "35-60 HP / 45-70 HP / 50-80 HP / 60-90 HP"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Pasture maintenance, orchard mowing, vineyard management, weed control"
        }
    },
        // ============================================================
    //  🌾 农机具 → 耕整地机械 → 圆盘起垄机 (Disc Ridger)
    // ============================================================
    {
        id: "TL-012",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/disc-ridger.jpg", // 请替换为您的真实产品图片路径
        name: {
            en: "1ZX Series Disc Ridger - Heavy-Duty 2/3-Row Ridging Machine",
            es: "Arado de Disco para Caballones Serie 1ZX - Máquina de 2/3 Hileras",
            fr: "Butteuse à Disques Série 1ZX - Machine de Buttage 2/3 Rangs",
            ar: "محراث قرصي لتشكيل الخطوط سلسلة 1ZX - آلة تكديس 2/3 صفوف",
            ru: "Дисковый окучник серии 1ZX - Тяжелая машина для гребней (2/3 ряда)",
            pt: "Arado de Disco para Camalhões Série 1ZX - Máquina de 2/3 Fileiras"
        },
        desc: {
            en: "The 1ZX Series Disc Ridger is a professional agricultural implement designed for forming ridges and furrows, ideal for planting potatoes, sugarcane, corn, and vegetables. It features high-strength disc blades (dia. 560-710mm) and a robust frame to ensure excellent soil turning and ridge shaping. Available in 2-row and 3-row configurations, compatible with 35-120 HP tractors. Ideal for B2B buyers looking for durable and efficient tillage equipment.",
            es: "La caballonadora de discos 1ZX está diseñada para formar caballones y surcos, ideal para patatas, caña de azúcar y hortalizas. Cuchillas de disco de alta resistencia (560-710mm). Disponible en configuraciones de 2 y 3 hileras, compatible con tractores de 35-120 HP.",
            fr: "La butteuse à disques 1ZX est conçue pour former des billons, idéale pour les pommes de terre et la canne à sucre. Lames de disque haute résistance (560-710mm). Disponible en 2 et 3 rangs, compatible avec tracteurs de 35-120 HP.",
            ar: "محراث الأقراص 1ZX مصمم لتشكيل الخطوط والأخاديد، مثالي للبطاطس وقصب السكر. شفرات أقراص عالية القوة (560-710 ملم). متوفر بتكوينات صفين و3 صفوف، متوافق مع جرارات 35-120 حصان.",
            ru: "Дисковый окучник 1ZX предназначен для формирования гребней, идеально подходит для картофеля и сахарного тростника. Высокопрочные диски (560-710мм). Доступен в 2-х и 3-рядном исполнении, совместим с тракторами 35-120 л.с.",
            pt: "O arado de disco 1ZX é projetado para formar camalhões, ideal para batata e cana-de-açúcar. Lâminas de disco de alta resistência (560-710mm). Disponível em configurações de 2 e 3 fileiras, compatível com tratores de 35-120 HP."
        },
        features: {
            en: [
                "Heavy-duty design for efficient ridge forming and soil pulverization",
                "Available in 3 models: 1ZX-3 (3-row), 1ZX-2 (2-row), 1ZXQ-2 (2-row light)",
                "High ridge height: ≥350mm for deep-rooted crops",
                "Large disc diameter (560mm / 660mm / 710mm) for deep tillage",
                "Type I or Type II three-point linkage for quick tractor attachment",
                "High working efficiency with 4 to 6 disc blades",
                "Ideal for potatoes, sugarcane, vegetables, and row crops",
                "Compatible with a wide range of tractor horsepower (35-120 HP)"
            ],
            es: [
                "Diseño resistente para la formación eficiente de caballones",
                "Disponible en 3 modelos: 1ZX-3 (3 hileras), 1ZX-2 (2 hileras), 1ZXQ-2 (2 hileras ligero)",
                "Altura de caballón: ≥350mm para cultivos de raíces profundas",
                "Gran diámetro de disco (560mm / 660mm / 710mm)",
                "Enganche de tres puntos Tipo I o Tipo II",
                "Ideal para patatas, caña de azúcar y hortalizas",
                "Compatible con tractores de 35-120 HP"
            ],
            fr: [
                "Conception robuste pour la formation efficace de billons",
                "Disponible en 3 modèles : 1ZX-3 (3 rangs), 1ZX-2 (2 rangs), 1ZXQ-2 (2 rangs léger)",
                "Hauteur de billon : ≥350mm pour les cultures à racines profondes",
                "Grand diamètre de disque (560mm / 660mm / 710mm)",
                "Attelage trois points Type I ou Type II",
                "Idéal pour pommes de terre, canne à sucre et légumes",
                "Compatible avec tracteurs de 35-120 HP"
            ],
            ar: [
                "تصميم ثقيل لتشكيل الخطوط بكفاءة",
                "متوفر بـ 3 موديلات: 1ZX-3 (3 صفوف)، 1ZX-2 (صفين)، 1ZXQ-2 (صفين خفيف)",
                "ارتفاع الخط: ≥350 ملم للمحاصيل ذات الجذور العميقة",
                "قطر قرص كبير (560 ملم / 660 ملم / 710 ملم)",
                "توصيل ثلاث نقاط النوع I أو النوع II",
                "مثالي للبطاطس وقصب السكر والخضروات",
                "متوافق مع جرارات 35-120 حصان"
            ],
            ru: [
                "Тяжелая конструкция для эффективного формирования гребней",
                "Доступно 3 модели: 1ZX-3 (3-рядная), 1ZX-2 (2-рядная), 1ZXQ-2 (2-рядная легкая)",
                "Высота гребня: ≥350мм для культур с глубокими корнями",
                "Большой диаметр диска (560мм / 660мм / 710мм)",
                "Трехточечная навеска Тип I или Тип II",
                "Идеально для картофеля, сахарного тростника и овощей",
                "Совместимость с тракторами 35-120 л.с."
            ],
            pt: [
                "Design robusto para formação eficiente de camalhões",
                "Disponível em 3 modelos: 1ZX-3 (3 fileiras), 1ZX-2 (2 fileiras), 1ZXQ-2 (2 fileiras leve)",
                "Altura do camalhão: ≥350mm para culturas de raízes profundas",
                "Grande diâmetro do disco (560mm / 660mm / 710mm)",
                "Engate de três pontos Tipo I ou Tipo II",
                "Ideal para batata, cana-de-açúcar e vegetais",
                "Compatível com tratores de 35-120 HP"
            ]
        },
        specs: {
            en: {
                "Models": "1ZX-3 / 1ZX-2 / 1ZXQ-2",
                "Ridger No.": "3 / 2 / 2",
                "Ridger Height": "≥350mm / ≥350mm / ≥300mm",
                "No. of Disc": "6 / 4 / 4",
                "Weight": "600kg / 450kg / 300kg",
                "Dia. of Disc": "660/710mm / 660mm / 560mm",
                "Linkage": "Type II Three-Point Mounted / Type II / Type I",
                "Matched Power": "100-120 HP / 60-80 HP / 35-40 HP"
            },
            es: {
                "Modelos": "1ZX-3 / 1ZX-2 / 1ZXQ-2",
                "Número de Caballones": "3 / 2 / 2",
                "Altura de Caballón": "≥350mm / ≥350mm / ≥300mm",
                "Número de Discos": "6 / 4 / 4",
                "Peso": "600kg / 450kg / 300kg",
                "Diámetro de Disco": "660/710mm / 660mm / 560mm",
                "Enganche": "Tres Puntos Tipo II / Tipo II / Tipo I",
                "Potencia": "100-120 HP / 60-80 HP / 35-40 HP"
            },
            fr: {
                "Modèles": "1ZX-3 / 1ZX-2 / 1ZXQ-2",
                "Nombre de Billons": "3 / 2 / 2",
                "Hauteur de Billon": "≥350mm / ≥350mm / ≥300mm",
                "Nombre de Disques": "6 / 4 / 4",
                "Poids": "600kg / 450kg / 300kg",
                "Diamètre de Disque": "660/710mm / 660mm / 560mm",
                "Attelage": "Trois Points Type II / Type II / Type I",
                "Puissance": "100-120 HP / 60-80 HP / 35-40 HP"
            },
            ar: {
                "الموديلات": "1ZX-3 / 1ZX-2 / 1ZXQ-2",
                "عدد الخطوط": "3 / 2 / 2",
                "ارتفاع الخط": "≥350 ملم / ≥350 ملم / ≥300 ملم",
                "عدد الأقراص": "6 / 4 / 4",
                "الوزن": "600 كجم / 450 كجم / 300 كجم",
                "قطر القرص": "660/710 ملم / 660 ملم / 560 ملم",
                "التوصيل": "ثلاث نقاط النوع II / النوع II / النوع I",
                "القوة": "100-120 حصان / 60-80 حصان / 35-40 حصان"
            },
            ru: {
                "Модели": "1ZX-3 / 1ZX-2 / 1ZXQ-2",
                "Количество гребней": "3 / 2 / 2",
                "Высота гребня": "≥350мм / ≥350мм / ≥300мм",
                "Количество дисков": "6 / 4 / 4",
                "Вес": "600кг / 450кг / 300кг",
                "Диаметр диска": "660/710мм / 660мм / 560мм",
                "Навеска": "Трехточечная Тип II / Тип II / Тип I",
                "Мощность": "100-120 л.с. / 60-80 л.с. / 35-40 л.с."
            },
            pt: {
                "Modelos": "1ZX-3 / 1ZX-2 / 1ZXQ-2",
                "Número de Camalhões": "3 / 2 / 2",
                "Altura do Camalhão": "≥350mm / ≥350mm / ≥300mm",
                "Número de Discos": "6 / 4 / 4",
                "Peso": "600kg / 450kg / 300kg",
                "Diâmetro do Disco": "660/710mm / 660mm / 560mm",
                "Engate": "Três Pontos Tipo II / Tipo II / Tipo I",
                "Potência": "100-120 HP / 60-80 HP / 35-40 HP"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Potato ridging, sugarcane planting, vegetable farming, row crop cultivation"
        }
    },
        // ============================================================
    //  🌾 农机具 → 耕整地机械 → 铧式起垄犁 (Moldboard Ridger)
    // ============================================================
    {
        id: "TL-013",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/moldboard-ridger.JPG", // 请替换为您的真实产品图片路径
        name: {
            en: "3QL Series Ridging Plough - Heavy-Duty 1 to 5-Row Ridger",
            es: "Arado de Vertedera para Caballones Serie 3QL - De 1 a 5 Hileras",
            fr: "Charrue Butteuse Série 3QL - 1 à 5 Rangs",
            ar: "محراث تشكيل الخطوط سلسلة 3QL - من 1 إلى 5 صفوف",
            ru: "Плуг-окучник серии 3QL - От 1 до 5 рядов",
            pt: "Arado de Aiveca para Camalhões Série 3QL - De 1 a 5 Fileiras"
        },
        desc: {
            en: "The 3QL Series Ridging Plough is a robust and efficient agricultural implement designed for forming high and wide ridges. Featuring high-quality moldboard blades, it ensures excellent soil turning, deep loosening, and ridge shaping. Available in 1 to 5-row configurations (working widths from 800mm to 3900mm), it is perfectly matched with 25-80 HP tractors. Ideal for planting potatoes, cassava, sugarcane, and various row crops.",
            es: "El arado de vertedera 3QL está diseñado para formar caballones altos y anchos. Con cuchillas de vertedera de alta calidad, asegura un excelente volteo del suelo. Disponible en configuraciones de 1 a 5 hileras (anchos de 800mm a 3900mm), compatible con tractores de 25-80 HP.",
            fr: "La charrue butteuse 3QL est conçue pour former des billons hauts et larges. Avec des lames de versoir de haute qualité, elle assure un excellent retournement du sol. Disponible en 1 à 5 rangs (largeurs de 800mm à 3900mm), compatible avec tracteurs de 25-80 HP.",
            ar: "محراث تشكيل الخطوط 3QL مصمم لتشكيل خطوط عالية وعريضة. مع شفرات قلب التربة عالية الجودة، يضمن تقليب ممتاز للتربة. متوفر بتكوينات من 1 إلى 5 صفوف (عروض من 800 ملم إلى 3900 ملم)، متوافق مع جرارات 25-80 حصان.",
            ru: "Плуг-окучник 3QL предназначен для формирования высоких и широких гребней. Оснащен высококачественными отвалами для отличного оборота пласта. Доступен в 1-5 рядном исполнении (ширина от 800 до 3900 мм), совместим с тракторами 25-80 л.с.",
            pt: "O arado de aiveca 3QL é projetado para formar camalhões altos e largos. Com lâminas de aiveca de alta qualidade, garante excelente revolvimento do solo. Disponível em configurações de 1 a 5 fileiras (larguras de 800mm a 3900mm), compatível com tratores de 25-80 HP."
        },
        features: {
            en: [
                "Available in 5 models: 3QL-1, 3QL-2, 3QL-3, 3QL-4, 3QL-5",
                "Working width options from 800mm up to 3900mm",
                "Consistent ridge width of 700-900mm for optimal crop planting",
                "Ridge height of 200-250mm for better drainage and root growth",
                "High-strength moldboard blades for excellent soil turning",
                "Standard three-point mounted linkage for easy attachment",
                "Matched power from 25 HP to 80 HP tractors",
                "Ideal for cassava, potatoes, sugarcane, and vegetable farming"
            ],
            es: [
                "Disponible en 5 modelos: 3QL-1, 3QL-2, 3QL-3, 3QL-4, 3QL-5",
                "Ancho de trabajo desde 800mm hasta 3900mm",
                "Ancho de caballón constante de 700-900mm",
                "Altura de caballón de 200-250mm para un mejor drenaje",
                "Cuchillas de vertedera de alta resistencia",
                "Enganche estándar de tres puntos",
                "Potencia compatible de 25 HP a 80 HP",
                "Ideal para yuca, patatas, caña de azúcar y hortalizas"
            ],
            fr: [
                "Disponible en 5 modèles : 3QL-1, 3QL-2, 3QL-3, 3QL-4, 3QL-5",
                "Largeur de travail de 800mm à 3900mm",
                "Largeur de billon constante de 700-900mm",
                "Hauteur de billon de 200-250mm pour un meilleur drainage",
                "Lames de versoir haute résistance",
                "Attelage standard trois points",
                "Puissance compatible de 25 HP à 80 HP",
                "Idéal pour le manioc, les pommes de terre, la canne à sucre et les légumes"
            ],
            ar: [
                "متوفر بـ 5 موديلات: 3QL-1، 3QL-2، 3QL-3، 3QL-4، 3QL-5",
                "خيارات عرض العمل من 800 ملم إلى 3900 ملم",
                "عرض خط ثابت 700-900 ملم للزراعة المثلى",
                "ارتفاع الخط 200-250 ملم لتصريف أفضل ونمو الجذور",
                "شفرات قلب تربة عالية القوة",
                "توصيل قياسي ثلاثي النقاط",
                "قوة مطابقة من 25 حصان إلى 80 حصان",
                "مثالي للكسافا والبطاطس وقصب السكر والخضروات"
            ],
            ru: [
                "Доступно 5 моделей: 3QL-1, 3QL-2, 3QL-3, 3QL-4, 3QL-5",
                "Рабочая ширина от 800 до 3900 мм",
                "Постоянная ширина гребня 700-900 мм",
                "Высота гребня 200-250 мм для лучшего дренажа",
                "Высокопрочные отвалы",
                "Стандартная трехточечная навеска",
                "Совместимая мощность от 25 до 80 л.с.",
                "Идеально для маниоки, картофеля, сахарного тростника и овощей"
            ],
            pt: [
                "Disponível em 5 modelos: 3QL-1, 3QL-2, 3QL-3, 3QL-4, 3QL-5",
                "Largura de trabalho de 800mm a 3900mm",
                "Largura de camalhão constante de 700-900mm",
                "Altura de camalhão de 200-250mm para melhor drenagem",
                "Lâminas de aiveca de alta resistência",
                "Engate padrão de três pontos",
                "Potência compatível de 25 HP a 80 HP",
                "Ideal para mandioca, batata, cana-de-açúcar e vegetais"
            ]
        },
        specs: {
            en: {
                "Models": "3QL-1 / 3QL-2 / 3QL-3 / 3QL-4 / 3QL-5",
                "Working Width": "800mm / 1600mm / 2500mm / 3200mm / 3900mm",
                "Width of Ridging": "700-900mm (all models)",
                "Height of Ridging": "200-250mm (all models)",
                "Weight": "150kg / 200kg / 240kg / 280kg / 330kg",
                "Linkage": "Standard Three-Point Mounted",
                "Matched Power": "25 HP / 35 HP / 40 HP / 60 HP / 80 HP"
            },
            es: {
                "Modelos": "3QL-1 / 3QL-2 / 3QL-3 / 3QL-4 / 3QL-5",
                "Ancho de trabajo": "800mm / 1600mm / 2500mm / 3200mm / 3900mm",
                "Ancho de caballón": "700-900mm",
                "Altura de caballón": "200-250mm",
                "Peso": "150kg / 200kg / 240kg / 280kg / 330kg",
                "Enganche": "Tres Puntos Estándar",
                "Potencia": "25 HP / 35 HP / 40 HP / 60 HP / 80 HP"
            },
            fr: {
                "Modèles": "3QL-1 / 3QL-2 / 3QL-3 / 3QL-4 / 3QL-5",
                "Largeur de travail": "800mm / 1600mm / 2500mm / 3200mm / 3900mm",
                "Largeur de billon": "700-900mm",
                "Hauteur de billon": "200-250mm",
                "Poids": "150kg / 200kg / 240kg / 280kg / 330kg",
                "Attelage": "Trois Points Standard",
                "Puissance": "25 HP / 35 HP / 40 HP / 60 HP / 80 HP"
            },
            ar: {
                "الموديلات": "3QL-1 / 3QL-2 / 3QL-3 / 3QL-4 / 3QL-5",
                "عرض العمل": "800 ملم / 1600 ملم / 2500 ملم / 3200 ملم / 3900 ملم",
                "عرض الخط": "700-900 ملم",
                "ارتفاع الخط": "200-250 ملم",
                "الوزن": "150 كجم / 200 كجم / 240 كجم / 280 كجم / 330 كجم",
                "التوصيل": "ثلاث نقاط قياسي",
                "القوة": "25 حصان / 35 حصان / 40 حصان / 60 حصان / 80 حصان"
            },
            ru: {
                "Модели": "3QL-1 / 3QL-2 / 3QL-3 / 3QL-4 / 3QL-5",
                "Рабочая ширина": "800мм / 1600мм / 2500мм / 3200мм / 3900мм",
                "Ширина гребня": "700-900мм",
                "Высота гребня": "200-250мм",
                "Вес": "150кг / 200кг / 240кг / 280кг / 330кг",
                "Навеска": "Стандартная трехточечная",
                "Мощность": "25 л.с. / 35 л.с. / 40 л.с. / 60 л.с. / 80 л.с."
            },
            pt: {
                "Modelos": "3QL-1 / 3QL-2 / 3QL-3 / 3QL-4 / 3QL-5",
                "Largura de trabalho": "800mm / 1600mm / 2500mm / 3200mm / 3900mm",
                "Largura do camalhão": "700-900mm",
                "Altura do camalhão": "200-250mm",
                "Peso": "150kg / 200kg / 240kg / 280kg / 330kg",
                "Engate": "Três Pontos Padrão",
                "Potência": "25 HP / 35 HP / 40 HP / 60 HP / 80 HP"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Cassava ridging, potato ridging, sugarcane cultivation, vegetable farming"
        }
    },
        // ============================================================
    //  🌾 农机具 → 中耕管理机械 → 弹簧中耕机 (Spring Cultivator)
    // ============================================================
    {
        id: "CU-002",
        category: "farm-machinery",
        subCategory: "cultivation",
        image: "/image/spring-cultivator.jpg", // 请替换为您的真实产品图片路径
        name: {
            en: "3ZS Series Spring Tine Cultivator - Heavy-Duty Field Cultivator",
            es: "Cultivador de Púas de Resorte Serie 3ZS - Cultivador de Campo de Alta Resistencia",
            fr: "Cultivateur à Dents Ressort Série 3ZS - Cultivateur de Champ Robuste",
            ar: "آلة تعشيب بأسنان زنبركية سلسلة 3ZS - آلة تعشيب حقول ثقيلة",
            ru: "Пружинный культиватор серии 3ZS - Тяжелый полевой культиватор",
            pt: "Cultivador de Hastes de Mola Série 3ZS - Cultivador de Campo Pesado"
        },
        desc: {
            en: "The 3ZS Series Spring Tine Cultivator is a versatile and heavy-duty implement designed for primary and secondary tillage. Featuring high-strength spring tines, it excels at breaking up soil clods, removing weeds, and preparing seedbeds without clogging. Available in working widths from 1500mm to 4000mm, and compatible with 20-120 HP tractors. It is the ideal choice for B2B buyers looking for reliable weed control and soil loosening equipment for row crops, orchards, and pastures.",
            es: "El cultivador de púas 3ZS está diseñado para labranza primaria y secundaria. Con púas de resorte de alta resistencia, es excelente para romper terrones y eliminar malezas. Anchos de trabajo de 1500mm a 4000mm, compatible con tractores de 20-120 HP.",
            fr: "Le cultivateur à dents 3ZS est conçu pour le travail du sol primaire et secondaire. Avec des dents à ressort haute résistance, il excelle à briser les mottes et à éliminer les mauvaises herbes. Largeurs de 1500mm à 4000mm, compatible avec tracteurs de 20-120 HP.",
            ar: "آلة التعشيب 3ZS مصممة للحراثة الأولية والثانوية. مع أسنان زنبركية عالية القوة، تتميز بتكسير الكتل وإزالة الأعشاب. عروض عمل من 1500 ملم إلى 4000 ملم، متوافقة مع جرارات 20-120 حصان.",
            ru: "Пружинный культиватор 3ZS предназначен для основной и предпосевной обработки. Высокопрочные пружинные стойки отлично рыхлят почву и удаляют сорняки. Ширина от 1500 до 4000 мм, совместим с тракторами 20-120 л.с.",
            pt: "O cultivador de hastes 3ZS é projetado para preparo primário e secundário do solo. Com hastes de mola de alta resistência, é excelente para quebrar torrões e remover ervas daninhas. Larguras de 1500mm a 4000mm, compatível com tratores de 20-120 HP."
        },
        features: {
            en: [
                "Available in 4 models: 3ZS-1.5, 3ZS-1.8, 3ZS-2.1, 3ZS-4.0",
                "Working width options from 1500mm up to 4000mm for large-scale farming",
                "Consistent working depth of 100-120mm for effective weed control",
                "High-strength spring tines (32x10mm / 45x12mm) for durability",
                "9 to 30 tines configuration to suit different soil conditions",
                "Three-point mounted linkage for quick and easy tractor attachment",
                "Excellent clod breaking and seedbed preparation performance",
                "Matched power from 20 HP to 120 HP tractors"
            ],
            es: [
                "Disponible en 4 modelos: 3ZS-1.5, 3ZS-1.8, 3ZS-2.1, 3ZS-4.0",
                "Ancho de trabajo desde 1500mm hasta 4000mm",
                "Profundidad de trabajo constante de 100-120mm",
                "Púas de resorte de alta resistencia (32x10mm / 45x12mm)",
                "Configuración de 9 a 30 púas",
                "Enganche de tres puntos",
                "Excelente rendimiento para romper terrones",
                "Potencia compatible de 20 HP a 120 HP"
            ],
            fr: [
                "Disponible en 4 modèles : 3ZS-1.5, 3ZS-1.8, 3ZS-2.1, 3ZS-4.0",
                "Largeur de travail de 1500mm à 4000mm",
                "Profondeur de travail constante de 100-120mm",
                "Dents à ressort haute résistance (32x10mm / 45x12mm)",
                "Configuration de 9 à 30 dents",
                "Attelage trois points",
                "Excellentes performances de fragmentation des mottes",
                "Puissance compatible de 20 HP à 120 HP"
            ],
            ar: [
                "متوفر بـ 4 موديلات: 3ZS-1.5، 3ZS-1.8، 3ZS-2.1، 3ZS-4.0",
                "خيارات عرض العمل من 1500 ملم إلى 4000 ملم",
                "عمق عمل ثابت 100-120 ملم لمكافحة فعالة للأعشاب",
                "أسنان زنبركية عالية القوة (32x10 ملم / 45x12 ملم)",
                "تكوين من 9 إلى 30 سناً",
                "توصيل ثلاثي النقاط",
                "أداء ممتاز في تكسير الكتل وتحضير أحواض البذور",
                "قوة مطابقة من 20 حصان إلى 120 حصان"
            ],
            ru: [
                "Доступно 4 модели: 3ZS-1.5, 3ZS-1.8, 3ZS-2.1, 3ZS-4.0",
                "Рабочая ширина от 1500 до 4000 мм",
                "Постоянная глубина обработки 100-120 мм",
                "Высокопрочные пружинные стойки (32x10мм / 45x12мм)",
                "Конфигурация от 9 до 30 стоек",
                "Трехточечная навеска",
                "Отличное качество рыхления и подготовки семенного ложа",
                "Совместимая мощность от 20 до 120 л.с."
            ],
            pt: [
                "Disponível em 4 modelos: 3ZS-1.5, 3ZS-1.8, 3ZS-2.1, 3ZS-4.0",
                "Largura de trabalho de 1500mm a 4000mm",
                "Profundidade de trabalho constante de 100-120mm",
                "Hastes de mola de alta resistência (32x10mm / 45x12mm)",
                "Configuração de 9 a 30 hastes",
                "Engate de três pontos",
                "Excelente desempenho na quebra de torrões",
                "Potência compatível de 20 HP a 120 HP"
            ]
        },
        specs: {
            en: {
                "Models": "3ZS-1.5 / 3ZS-1.8 / 3ZS-2.1 / 3ZS-4.0",
                "Working Width": "1500mm / 1800mm / 2100mm / 4000mm",
                "Working Depth": "100-120mm (all models)",
                "No. of Plough Body (Tines)": "9 / 11 / 13 / 30",
                "Spring Size": "32x10mm / 32x10mm / 32x10mm / 45x12mm",
                "Spring Space": "130-170mm (all models)",
                "Weight": "80kg / 90kg / 105kg / 650kg",
                "Linkage": "Three-Point Mounted",
                "Matched Power": "20-35 HP / 30-45 HP / 50-70 HP / 90-120 HP",
                "Dimension Size (L×W×H)": "1550×900×1100mm / 1950×900×1100mm / 2200×900×1100mm / 2500×4000×1300mm"
            },
            es: {
                "Modelos": "3ZS-1.5 / 3ZS-1.8 / 3ZS-2.1 / 3ZS-4.0",
                "Ancho de trabajo": "1500mm / 1800mm / 2100mm / 4000mm",
                "Profundidad de trabajo": "100-120mm",
                "Número de púas": "9 / 11 / 13 / 30",
                "Tamaño del resorte": "32x10mm / 32x10mm / 32x10mm / 45x12mm",
                "Espacio del resorte": "130-170mm",
                "Peso": "80kg / 90kg / 105kg / 650kg",
                "Enganche": "Tres Puntos",
                "Potencia": "20-35 HP / 30-45 HP / 50-70 HP / 90-120 HP",
                "Dimensiones": "1550×900×1100mm / 1950×900×1100mm / 2200×900×1100mm / 2500×4000×1300mm"
            },
            fr: {
                "Modèles": "3ZS-1.5 / 3ZS-1.8 / 3ZS-2.1 / 3ZS-4.0",
                "Largeur de travail": "1500mm / 1800mm / 2100mm / 4000mm",
                "Profondeur de travail": "100-120mm",
                "Nombre de dents": "9 / 11 / 13 / 30",
                "Taille du ressort": "32x10mm / 32x10mm / 32x10mm / 45x12mm",
                "Espace du ressort": "130-170mm",
                "Poids": "80kg / 90kg / 105kg / 650kg",
                "Attelage": "Trois Points",
                "Puissance": "20-35 HP / 30-45 HP / 50-70 HP / 90-120 HP",
                "Dimensions": "1550×900×1100mm / 1950×900×1100mm / 2200×900×1100mm / 2500×4000×1300mm"
            },
            ar: {
                "الموديلات": "3ZS-1.5 / 3ZS-1.8 / 3ZS-2.1 / 3ZS-4.0",
                "عرض العمل": "1500 ملم / 1800 ملم / 2100 ملم / 4000 ملم",
                "عمق العمل": "100-120 ملم",
                "عدد الأسنان": "9 / 11 / 13 / 30",
                "حجم الزنبرك": "32x10 ملم / 32x10 ملم / 32x10 ملم / 45x12 ملم",
                "تباعد الزنبرك": "130-170 ملم",
                "الوزن": "80 كجم / 90 كجم / 105 كجم / 650 كجم",
                "التوصيل": "ثلاث نقاط",
                "القوة": "20-35 حصان / 30-45 حصان / 50-70 حصان / 90-120 حصان",
                "الأبعاد": "1550×900×1100 ملم / 1950×900×1100 ملم / 2200×900×1100 ملم / 2500×4000×1300 ملم"
            },
            ru: {
                "Модели": "3ZS-1.5 / 3ZS-1.8 / 3ZS-2.1 / 3ZS-4.0",
                "Рабочая ширина": "1500мм / 1800мм / 2100мм / 4000мм",
                "Глубина обработки": "100-120мм",
                "Количество стоек": "9 / 11 / 13 / 30",
                "Размер пружины": "32x10мм / 32x10мм / 32x10мм / 45x12мм",
                "Шаг пружины": "130-170мм",
                "Вес": "80кг / 90кг / 105кг / 650кг",
                "Навеска": "Трехточечная",
                "Мощность": "20-35 л.с. / 30-45 л.с. / 50-70 л.с. / 90-120 л.с.",
                "Размеры": "1550×900×1100мм / 1950×900×1100мм / 2200×900×1100мм / 2500×4000×1300мм"
            },
            pt: {
                "Modelos": "3ZS-1.5 / 3ZS-1.8 / 3ZS-2.1 / 3ZS-4.0",
                "Largura de trabalho": "1500mm / 1800mm / 2100mm / 4000mm",
                "Profundidade de trabalho": "100-120mm",
                "Número de hastes": "9 / 11 / 13 / 30",
                "Tamanho da mola": "32x10mm / 32x10mm / 32x10mm / 45x12mm",
                "Espaço da mola": "130-170mm",
                "Peso": "80kg / 90kg / 105kg / 650kg",
                "Engate": "Três Pontos",
                "Potência": "20-35 HP / 30-45 HP / 50-70 HP / 90-120 HP",
                "Dimensões": "1550×900×1100mm / 1950×900×1100mm / 2200×900×1100mm / 2500×4000×1300mm"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Weed control, seedbed preparation, soil loosening, row crop cultivation, orchard management"
        }
    },
        // ============================================================
    //  🌾 农机具 → 耕整地机械 → 激光平地机 (Laser Land Leveler)
    // ============================================================
    {
        id: "TL-014",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/laser-land-leveler.jpg", // 请替换为您的真实产品图片路径
        name: {
            en: "12PW Series Laser Land Leveler - Precision Agricultural Grading Machine",
            es: "Niveladora Láser de Suelos Serie 12PW - Máquina Agrícola de Precisión",
            fr: "Niveleuse Laser Série 12PW - Machine Agricole de Précision",
            ar: "مستوى أرضي ليزر سلسلة 12PW - آلة تسوية زراعية دقيقة",
            ru: "Лазерный планировщик серии 12PW - Прецизионная сельскохозяйственная машина",
            pt: "Niveladora a Laser Série 12PW - Máquina Agrícola de Precisão"
        },
        desc: {
            en: "The 12PW Series Laser Land Leveler is a high-precision agricultural implement designed for large-scale field leveling, water conservation, and improving crop yields. Featuring advanced laser control technology with a horizontal error of ±20mm, it ensures perfectly flat fields for uniform irrigation. Available in working widths from 1500mm to 4000mm with trailed linkage for large tractors (80-180 HP). Ideal for farms, agricultural contractors, and land development projects.",
            es: "La niveladora láser 12PW está diseñada para la nivelación precisa de campos a gran escala y la conservación del agua. Con un error horizontal de ±20mm, garantiza campos perfectamente planos. Anchos de trabajo de 1500mm a 4000mm, remolcada, compatible con tractores de 80-180 HP.",
            fr: "La niveleuse laser 12PW est conçue pour le nivellement de précision des champs à grande échelle et la conservation de l'eau. Avec une erreur horizontale de ±20mm, elle garantit des champs parfaitement plats. Largeurs de 1500mm à 4000mm, remorquée, compatible avec tracteurs de 80-180 HP.",
            ar: "مستوى الأرض بالليزر 12PW مصمم لتسوية الحقول الدقيقة على نطاق واسع والحفاظ على المياه. مع خطأ أفقي ±20 ملم، يضمن حقولاً مستوية تماماً. عروض عمل من 1500 ملم إلى 4000 ملم، مقطور، متوافق مع جرارات 80-180 حصان.",
            ru: "Лазерный планировщик 12PW предназначен для высокоточной планировки полей и экономии воды. Горизонтальная погрешность ±20 мм гарантирует идеально ровные поля. Ширина от 1500 до 4000 мм, прицепной, совместим с тракторами 80-180 л.с.",
            pt: "A niveladora a laser 12PW é projetada para nivelamento de precisão de campos em grande escala e conservação de água. Com erro horizontal de ±20mm, garante campos perfeitamente planos. Larguras de 1500mm a 4000mm, rebocada, compatível com tratores de 80-180 HP."
        },
        features: {
            en: [
                "High-precision laser control system with ±20mm horizontal error",
                "Available in 5 models: 12PW-250, 300, 400S, 230S, 300",
                "Working width options from 1500mm to 4000mm",
                "Trailed linkage system for efficient large-field operation",
                "Heavy-duty tires for various field conditions",
                "300mm ground clearance for smooth movement over rough terrain",
                "Matched power from 80 HP to 180 HP tractors",
                "Improves irrigation efficiency and saves up to 30% water"
            ],
            es: [
                "Sistema de control láser de alta precisión con error horizontal de ±20mm",
                "Disponible en 5 modelos: 12PW-250, 300, 400S, 230S, 300",
                "Ancho de trabajo de 1500mm a 4000mm",
                "Sistema de enganche de remolque para operación eficiente",
                "Neumáticos de alta resistencia",
                "Distancia al suelo de 300mm",
                "Potencia compatible de 80 HP a 180 HP",
                "Mejora la eficiencia del riego y ahorra hasta un 30% de agua"
            ],
            fr: [
                "Système de contrôle laser haute précision avec erreur horizontale de ±20mm",
                "Disponible en 5 modèles : 12PW-250, 300, 400S, 230S, 300",
                "Largeur de travail de 1500mm à 4000mm",
                "Système d'attelage remorqué pour une opération efficace",
                "Pneus haute résistance",
                "Garde au sol de 300mm",
                "Puissance compatible de 80 HP à 180 HP",
                "Améliore l'efficacité de l'irrigation et économise jusqu'à 30% d'eau"
            ],
            ar: [
                "نظام تحكم ليزر عالي الدقة مع خطأ أفقي ±20 ملم",
                "متوفر بـ 5 موديلات: 12PW-250، 300، 400S، 230S، 300",
                "خيارات عرض العمل من 1500 ملم إلى 4000 ملم",
                "نظام توصيل مقطور للتشغيل الفعال في الحقول الكبيرة",
                "إطارات ثقيلة لظروف الحقول المختلفة",
                "خلوص أرضي 300 ملم للحركة السلسة",
                "قوة مطابقة من 80 حصان إلى 180 حصان",
                "يحسن كفاءة الري ويوفر حتى 30% من المياه"
            ],
            ru: [
                "Высокоточная лазерная система управления с погрешностью ±20мм",
                "Доступно 5 моделей: 12PW-250, 300, 400S, 230S, 300",
                "Рабочая ширина от 1500 до 4000 мм",
                "Прицепная навесная система для эффективной работы",
                "Прочные шины для различных условий",
                "Дорожный просвет 300 мм для плавного движения",
                "Совместимая мощность от 80 до 180 л.с.",
                "Повышает эффективность орошения и экономит до 30% воды"
            ],
            pt: [
                "Sistema de controle a laser de alta precisão com erro horizontal de ±20mm",
                "Disponível em 5 modelos: 12PW-250, 300, 400S, 230S, 300",
                "Largura de trabalho de 1500mm a 4000mm",
                "Sistema de engate rebocado para operação eficiente",
                "Pneus de alta resistência",
                "Distância do solo de 300mm",
                "Potência compatível de 80 HP a 180 HP",
                "Melhora a eficiência da irrigação e economiza até 30% de água"
            ]
        },
        specs: {
            en: {
                "Models": "12PW-250 / 12PW-300 / 12PW-400S / 12PW-230S / 12PW-300",
                "Working Width": "2500mm / 3000mm / 2500-4000mm / 1500-2300mm / 2000-3000mm",
                "Horizontal Error": "±20mm (all models)",
                "Working Speed": "4-7 km/h (all models)",
                "Ground Clearance": "300mm (all models)",
                "Tires Type": "10.0/75-15.3 / 10.0/75-15.3 / 31*15.50-15 / 26*12.00-12ss / 26*12.00-12ss",
                "Weight": "1090kg / 1180kg / 2300kg / 1000kg / 1180kg",
                "Linkage": "Trailed (all models)",
                "Matched Power": "≥120 HP / ≥130 HP / 150 HP / ≥80 HP / 100-180 HP",
                "Dimension Size (L×W×H)": "3400×2530×2850mm / 3400×3000×2850mm / 4000×(2600-4100)×1200mm / 3200×(1520-2320)×1750mm / 3200×(2040-3040)×1750mm"
            },
            es: {
                "Modelos": "12PW-250 / 12PW-300 / 12PW-400S / 12PW-230S / 12PW-300",
                "Ancho de trabajo": "2500mm / 3000mm / 2500-4000mm / 1500-2300mm / 2000-3000mm",
                "Error horizontal": "±20mm",
                "Velocidad": "4-7 km/h",
                "Distancia al suelo": "300mm",
                "Neumáticos": "10.0/75-15.3 / 10.0/75-15.3 / 31*15.50-15 / 26*12.00-12ss / 26*12.00-12ss",
                "Peso": "1090kg / 1180kg / 2300kg / 1000kg / 1180kg",
                "Enganche": "Remolcado",
                "Potencia": "≥120 HP / ≥130 HP / 150 HP / ≥80 HP / 100-180 HP",
                "Dimensiones": "3400×2530×2850mm / 3400×3000×2850mm / 4000×(2600-4100)×1200mm / 3200×(1520-2320)×1750mm / 3200×(2040-3040)×1750mm"
            },
            fr: {
                "Modèles": "12PW-250 / 12PW-300 / 12PW-400S / 12PW-230S / 12PW-300",
                "Largeur de travail": "2500mm / 3000mm / 2500-4000mm / 1500-2300mm / 2000-3000mm",
                "Erreur horizontale": "±20mm",
                "Vitesse": "4-7 km/h",
                "Garde au sol": "300mm",
                "Pneus": "10.0/75-15.3 / 10.0/75-15.3 / 31*15.50-15 / 26*12.00-12ss / 26*12.00-12ss",
                "Poids": "1090kg / 1180kg / 2300kg / 1000kg / 1180kg",
                "Attelage": "Remorqué",
                "Puissance": "≥120 HP / ≥130 HP / 150 HP / ≥80 HP / 100-180 HP",
                "Dimensions": "3400×2530×2850mm / 3400×3000×2850mm / 4000×(2600-4100)×1200mm / 3200×(1520-2320)×1750mm / 3200×(2040-3040)×1750mm"
            },
            ar: {
                "الموديلات": "12PW-250 / 12PW-300 / 12PW-400S / 12PW-230S / 12PW-300",
                "عرض العمل": "2500 ملم / 3000 ملم / 2500-4000 ملم / 1500-2300 ملم / 2000-3000 ملم",
                "الخطأ الأفقي": "±20 ملم",
                "سرعة العمل": "4-7 كم/ساعة",
                "الخلوص الأرضي": "300 ملم",
                "الإطارات": "10.0/75-15.3 / 10.0/75-15.3 / 31*15.50-15 / 26*12.00-12ss / 26*12.00-12ss",
                "الوزن": "1090 كجم / 1180 كجم / 2300 كجم / 1000 كجم / 1180 كجم",
                "التوصيل": "مقطور",
                "القوة": "≥120 حصان / ≥130 حصان / 150 حصان / ≥80 حصان / 100-180 حصان",
                "الأبعاد": "3400×2530×2850 ملم / 3400×3000×2850 ملم / 4000×(2600-4100)×1200 ملم / 3200×(1520-2320)×1750 ملم / 3200×(2040-3040)×1750 ملم"
            },
            ru: {
                "Модели": "12PW-250 / 12PW-300 / 12PW-400S / 12PW-230S / 12PW-300",
                "Рабочая ширина": "2500мм / 3000мм / 2500-4000мм / 1500-2300мм / 2000-3000мм",
                "Горизонтальная погрешность": "±20мм",
                "Рабочая скорость": "4-7 км/ч",
                "Дорожный просвет": "300мм",
                "Шины": "10.0/75-15.3 / 10.0/75-15.3 / 31*15.50-15 / 26*12.00-12ss / 26*12.00-12ss",
                "Вес": "1090кг / 1180кг / 2300кг / 1000кг / 1180кг",
                "Навеска": "Прицепная",
                "Мощность": "≥120 л.с. / ≥130 л.с. / 150 л.с. / ≥80 л.с. / 100-180 л.с.",
                "Размеры": "3400×2530×2850мм / 3400×3000×2850мм / 4000×(2600-4100)×1200мм / 3200×(1520-2320)×1750мм / 3200×(2040-3040)×1750мм"
            },
            pt: {
                "Modelos": "12PW-250 / 12PW-300 / 12PW-400S / 12PW-230S / 12PW-300",
                "Largura de trabalho": "2500mm / 3000mm / 2500-4000mm / 1500-2300mm / 2000-3000mm",
                "Erro horizontal": "±20mm",
                "Velocidade de trabalho": "4-7 km/h",
                "Distância do solo": "300mm",
                "Pneus": "10.0/75-15.3 / 10.0/75-15.3 / 31*15.50-15 / 26*12.00-12ss / 26*12.00-12ss",
                "Peso": "1090kg / 1180kg / 2300kg / 1000kg / 1180kg",
                "Engate": "Rebocado",
                "Potência": "≥120 HP / ≥130 HP / 150 HP / ≥80 HP / 100-180 HP",
                "Dimensões": "3400×2530×2850mm / 3400×3000×2850mm / 4000×(2600-4100)×1200mm / 3200×(1520-2320)×1750mm / 3200×(2040-3040)×1750mm"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-35 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Large-scale field leveling, water conservation, land development, precision agriculture"
        }
    },
        // ============================================================
    //  🌾 农机具 → 播种机械 → 马铃薯种植机 (Potato Planter)
    // ============================================================
    {
        id: "PL-003",
        category: "farm-machinery",
        subCategory: "planting",
        image: "/image/potato-planter.jpg", // 请替换为您的真实产品图片路径
        name: {
            en: "2CM Series Potato Planter - Precision Tuber Planting Machine",
            es: "Sembradora de Patatas Serie 2CM - Máquina de Plantación de Precisión",
            fr: "Planteuse de Pommes de Terre Série 2CM - Machine de Plantation de Précision",
            ar: "آلة زراعة البطاطس سلسلة 2CM - آلة زراعة دقيقة",
            ru: "Картофелесажалка серии 2CM - Прецизионная машина для посадки",
            pt: "Plantadeira de Batata Série 2CM - Máquina de Plantio de Precisão"
        },
        desc: {
            en: "The 2CM Series Potato Planter is a professional agricultural implement designed for efficient and precise potato planting. Available in single-row (2CM-1), double-ridge (2CM-2), and double-ridge four-line (2CM-2A) configurations. It features adjustable row spacing (500-1000mm) and planting distance (180-350mm) to meet various agronomic requirements. With large seed and manure tanks, it significantly improves planting efficiency (up to 1 hm²/h) and is perfectly matched with 20-90 HP tractors.",
            es: "La sembradora de patatas 2CM está diseñada para una plantación eficiente y precisa. Disponible en configuraciones de una hilera (2CM-1), doble caballón (2CM-2) y doble caballón de cuatro líneas (2CM-2A). Espaciado ajustable y grandes tolvas de semillas y fertilizante.",
            fr: "La planteuse de pommes de terre 2CM est conçue pour une plantation efficace et précise. Disponible en configurations mono-rang (2CM-1), double billon (2CM-2) et double billon quatre rangs (2CM-2A). Espacement réglable et grands réservoirs de semences et d'engrais.",
            ar: "آلة زراعة البطاطس 2CM مصممة لزراعة فعالة ودقيقة. متوفرة بتكوينات صف واحد (2CM-1)، خط مزدوج (2CM-2)، وخط مزدوج بأربعة صفوف (2CM-2A). تباعد قابل للتعديل وخزانات بذور وأسمدة كبيرة.",
            ru: "Картофелесажалка 2CM предназначена для эффективной и точной посадки. Доступна в однорядном (2CM-1), двухрядном (2CM-2) и четырехрядном (2CM-2A) исполнении. Регулируемое расстояние и большие бункеры для семян и удобрений.",
            pt: "A plantadeira de batata 2CM é projetada para plantio eficiente e preciso. Disponível em configurações de uma linha (2CM-1), duas linhas (2CM-2) e duas linhas com quatro fileiras (2CM-2A). Espaçamento ajustável e grandes tanques de sementes e fertilizantes."
        },
        features: {
            en: [
                "Available in 3 models: 2CM-1, 2CM-2, 2CM-2A for different farm scales",
                "Adjustable row spacing (500-1000mm) and planting distance (180-350mm)",
                "Large seed tank capacity (0.24m³ per row) and manure tank (0.08m³)",
                "High working efficiency up to 1 hm²/h (2CM-2A model)",
                "Precision planting mechanism ensures uniform tuber placement",
                "Heavy-duty frame and rear press wheels for optimal soil contact",
                "Compatible with a wide range of tractors (20-90 HP)",
                "Ideal for commercial potato farming and large-scale agriculture"
            ],
            es: [
                "Disponible en 3 modelos: 2CM-1, 2CM-2, 2CM-2A",
                "Espaciado entre hileras (500-1000mm) y de plantación (180-350mm) ajustables",
                "Gran capacidad de tolva de semillas (0.24m³) y fertilizante (0.08m³)",
                "Alta eficiencia de trabajo de hasta 1 hm²/h",
                "Mecanismo de plantación de precisión",
                "Chasis resistente y ruedas traseras prensadoras",
                "Compatible con tractores de 20-90 HP",
                "Ideal para el cultivo comercial de patatas"
            ],
            fr: [
                "Disponible en 3 modèles : 2CM-1, 2CM-2, 2CM-2A",
                "Espacement des rangs (500-1000mm) et de plantation (180-350mm) réglables",
                "Grande capacité de réservoir de semences (0.24m³) et d'engrais (0.08m³)",
                "Haute efficacité de travail jusqu'à 1 hm²/h",
                "Mécanisme de plantation de précision",
                "Châssis robuste et roues arrière presseuses",
                "Compatible avec tracteurs de 20-90 HP",
                "Idéal pour la culture commerciale de pommes de terre"
            ],
            ar: [
                "متوفر بـ 3 موديلات: 2CM-1، 2CM-2، 2CM-2A",
                "تباعد الصفوف (500-1000 ملم) ومسافة الزراعة (180-350 ملم) قابلة للتعديل",
                "سعة خزان بذور كبيرة (0.24 م³) وخزان أسمدة (0.08 م³)",
                "كفاءة عمل عالية تصل إلى 1 هكتار/ساعة",
                "آلية زراعة دقيقة",
                "إطار ثقيل وعجلات ضغط خلفية",
                "متوافق مع جرارات 20-90 حصان",
                "مثالي لزراعة البطاطس التجارية"
            ],
            ru: [
                "Доступно 3 модели: 2CM-1, 2CM-2, 2CM-2A",
                "Регулируемое расстояние между рядами (500-1000мм) и посадки (180-350мм)",
                "Большой бункер для семян (0.24м³) и удобрений (0.08м³)",
                "Высокая производительность до 1 га/ч",
                "Прецизионный механизм посадки",
                "Прочная рама и задние прикатывающие колеса",
                "Совместимость с тракторами 20-90 л.с.",
                "Идеально для коммерческого выращивания картофеля"
            ],
            pt: [
                "Disponível em 3 modelos: 2CM-1, 2CM-2, 2CM-2A",
                "Espaçamento entre linhas (500-1000mm) e plantio (180-350mm) ajustáveis",
                "Grande capacidade de tanque de sementes (0.24m³) e fertilizante (0.08m³)",
                "Alta eficiência de trabalho de até 1 hm²/h",
                "Mecanismo de plantio de precisão",
                "Chassi resistente e rodas compactadoras traseiras",
                "Compatível com tratores de 20-90 HP",
                "Ideal para cultivo comercial de batata"
            ]
        },
        specs: {
            en: {
                "Models": "2CM-1 (Single Ridge) / 2CM-2 (Double Ridge) / 2CM-2A (Double Ridge Four Lines)",
                "Weight": "180kg / 200kg / 380kg",
                "Row Spacing": "N/A / 500-800mm / 500-1000mm",
                "Planting Distance": "180-350mm (all models)",
                "Working Efficiency": "0.1-0.3 hm²/h / 0.4-0.6 hm²/h / 0.6-1 hm²/h",
                "Seed Tank Capacity": "0.24m³ x 1 / 0.24m³ x 2 / 0.24m³ x 2",
                "Manure Tank Capacity": "0.08m³ x 1 / 0.08m³ x 1 / 0.08m³ x 2",
                "Matched Power": "20-35 HP / 20-35 HP / 50-90 HP"
            },
            es: {
                "Modelos": "2CM-1 (Caballón Único) / 2CM-2 (Doble Caballón) / 2CM-2A (Doble Caballón Cuatro Líneas)",
                "Peso": "180kg / 200kg / 380kg",
                "Espaciado entre hileras": "N/A / 500-800mm / 500-1000mm",
                "Distancia de plantación": "180-350mm",
                "Eficiencia de trabajo": "0.1-0.3 hm²/h / 0.4-0.6 hm²/h / 0.6-1 hm²/h",
                "Capacidad de tolva de semillas": "0.24m³ x 1 / 0.24m³ x 2 / 0.24m³ x 2",
                "Capacidad de tolva de fertilizante": "0.08m³ x 1 / 0.08m³ x 1 / 0.08m³ x 2",
                "Potencia compatible": "20-35 HP / 20-35 HP / 50-90 HP"
            },
            fr: {
                "Modèles": "2CM-1 (Simple Rang) / 2CM-2 (Double Rang) / 2CM-2A (Double Rang Quatre Lignes)",
                "Poids": "180kg / 200kg / 380kg",
                "Espacement des rangs": "N/A / 500-800mm / 500-1000mm",
                "Distance de plantation": "180-350mm",
                "Efficacité de travail": "0.1-0.3 hm²/h / 0.4-0.6 hm²/h / 0.6-1 hm²/h",
                "Capacité réservoir de semences": "0.24m³ x 1 / 0.24m³ x 2 / 0.24m³ x 2",
                "Capacité réservoir d'engrais": "0.08m³ x 1 / 0.08m³ x 1 / 0.08m³ x 2",
                "Puissance compatible": "20-35 HP / 20-35 HP / 50-90 HP"
            },
            ar: {
                "الموديلات": "2CM-1 (خط واحد) / 2CM-2 (خط مزدوج) / 2CM-2A (خط مزدوج أربعة صفوف)",
                "الوزن": "180 كجم / 200 كجم / 380 كجم",
                "تباعد الصفوف": "لا ينطبق / 500-800 ملم / 500-1000 ملم",
                "مسافة الزراعة": "180-350 ملم",
                "كفاءة العمل": "0.1-0.3 هكتار/ساعة / 0.4-0.6 هكتار/ساعة / 0.6-1 هكتار/ساعة",
                "سعة خزان البذور": "0.24 م³ × 1 / 0.24 م³ × 2 / 0.24 م³ × 2",
                "سعة خزان الأسمدة": "0.08 م³ × 1 / 0.08 م³ × 1 / 0.08 م³ × 2",
                "القوة المطابقة": "20-35 حصان / 20-35 حصان / 50-90 حصان"
            },
            ru: {
                "Модели": "2CM-1 (Однорядная) / 2CM-2 (Двухрядная) / 2CM-2A (Двухрядная четыре линии)",
                "Вес": "180кг / 200кг / 380кг",
                "Расстояние между рядами": "Н/Д / 500-800мм / 500-1000мм",
                "Расстояние посадки": "180-350мм",
                "Производительность": "0.1-0.3 га/ч / 0.4-0.6 га/ч / 0.6-1 га/ч",
                "Бункер для семян": "0.24м³ x 1 / 0.24м³ x 2 / 0.24м³ x 2",
                "Бункер для удобрений": "0.08м³ x 1 / 0.08м³ x 1 / 0.08м³ x 2",
                "Совместимая мощность": "20-35 л.с. / 20-35 л.с. / 50-90 л.с."
            },
            pt: {
                "Modelos": "2CM-1 (Fileira Única) / 2CM-2 (Fileira Dupla) / 2CM-2A (Fileira Dupla Quatro Linhas)",
                "Peso": "180kg / 200kg / 380kg",
                "Espaçamento entre linhas": "N/A / 500-800mm / 500-1000mm",
                "Distância de plantio": "180-350mm",
                "Eficiência de trabalho": "0.1-0.3 hm²/h / 0.4-0.6 hm²/h / 0.6-1 hm²/h",
                "Capacidade do tanque de sementes": "0.24m³ x 1 / 0.24m³ x 2 / 0.24m³ x 2",
                "Capacidade do tanque de fertilizante": "0.08m³ x 1 / 0.08m³ x 1 / 0.08m³ x 2",
                "Potência compatível": "20-35 HP / 20-35 HP / 50-90 HP"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Commercial potato farming, large-scale agriculture, precision planting"
        }
    },
        // ============================================================
    //  🌾 农机具 → 收获机械 → 马铃薯收获机 (Potato Harvester)
    // ============================================================
    {
        id: "HV-001",
        category: "farm-machinery",
        subCategory: "harvesting",
        image: "/image/potato-harvester.jpg", // 请替换为您的真实产品图片路径
        name: {
            en: "4U Series Potato Harvester - Tractor Mounted Digger & Collector",
            es: "Cosechadora de Patatas Serie 4U - Excavadora y Recolectora Montada en Tractor",
            fr: "Arracheuse de Pommes de Terre Série 4U - Déterreuse et Collecteuse Portée",
            ar: "آلة حصاد البطاطس سلسلة 4U - حفارة وجامعة مثبتة على الجرار",
            ru: "Картофелеуборочный комбайн серии 4U - Навесной копатель и собиратель",
            pt: "Colhedora de Batata Série 4U - Escavadora e Coletora Montada em Trator"
        },
        desc: {
            en: "The 4U Series Potato Harvester is a versatile and efficient tractor-mounted implement designed for harvesting potatoes and other root crops. Available in single-row (scattering or bunched dumping) and double-row configurations. Featuring high productivity (3-8 ha/h), a consistent working depth of 250mm, and compatibility with 8-80 HP tractors. It effectively separates soil from tubers, minimizing crop damage and labor costs for commercial farms.",
            es: "La cosechadora de patatas 4U es un implemento versátil montado en tractor, diseñado para cosechar patatas y tubérculos. Disponible en configuraciones de una y dos hileras. Alta productividad (3-8 ha/h), profundidad de 250mm y compatibilidad con tractores de 8-80 HP.",
            fr: "L'arracheuse de pommes de terre 4U est un outil polyvalent porté sur tracteur, conçu pour la récolte des pommes de terre et des racines. Disponible en configurations mono-rang et double-rang. Haute productivité (3-8 ha/h), profondeur de 250mm et compatibilité avec tracteurs de 8-80 HP.",
            ar: "آلة حصاد البطاطس 4U هي أداة متعددة الاستخدامات مثبتة على الجرار، مصممة لحصاد البطاطس والمحاصيل الجذرية. متوفرة بتكوينات صف واحد وصفين. إنتاجية عالية (3-8 هكتار/ساعة)، عمق 250 ملم، وتوافق مع جرارات 8-80 حصان.",
            ru: "Картофелеуборочный комбайн 4U - универсальное навесное орудие для уборки картофеля и корнеплодов. Доступен в однорядном и двухрядном исполнении. Высокая производительность (3-8 га/ч), глубина 250 мм, совместимость с тракторами 8-80 л.с.",
            pt: "A colhedora de batata 4U é um implemento versátil montado em trator, projetado para colher batatas e tubérculos. Disponível em configurações de uma e duas linhas. Alta produtividade (3-8 ha/h), profundidade de 250mm e compatibilidade com tratores de 8-80 HP."
        },
        features: {
            en: [
                "Available in 4 models: 4U-1 (scattering), 4U-1A (hand tractor), 4U-1B (bunched dumping), 4U-2/2B (double-row)",
                "Efficient separation of soil and tubers to minimize crop damage",
                "High productivity up to 8 ha/h for large-scale harvesting",
                "Consistent working depth of 200-250mm for optimal extraction",
                "Adjustable row spacing (500-800mm) to suit various planting patterns",
                "Robust heavy-duty chain and shaker system",
                "Matched power from 8 HP to 80 HP tractors",
                "Ideal for commercial potato farming and root crop harvesting"
            ],
            es: [
                "Disponible en 4 modelos: 4U-1 (esparcimiento), 4U-1A (tractor de mano), 4U-1B (descarga agrupada), 4U-2/2B (doble hilera)",
                "Separación eficiente de suelo y tubérculos para minimizar daños",
                "Alta productividad de hasta 8 ha/h",
                "Profundidad de trabajo constante de 200-250mm",
                "Espaciado entre hileras ajustable (500-800mm)",
                "Sistema robusto de cadena y sacudidor",
                "Potencia compatible de 8 HP a 80 HP",
                "Ideal para la agricultura comercial de patatas"
            ],
            fr: [
                "Disponible en 4 modèles : 4U-1 (épandage), 4U-1A (tracteur manuel), 4U-1B (déchargement groupé), 4U-2/2B (double rang)",
                "Séparation efficace du sol et des tubercules pour minimiser les dommages",
                "Haute productivité jusqu'à 8 ha/h",
                "Profondeur de travail constante de 200-250mm",
                "Espacement des rangs réglable (500-800mm)",
                "Système robuste de chaîne et de secoueur",
                "Puissance compatible de 8 HP à 80 HP",
                "Idéal pour l'agriculture commerciale de pommes de terre"
            ],
            ar: [
                "متوفر بـ 4 موديلات: 4U-1 (نثر)، 4U-1A (جرار يدوي)، 4U-1B (تفريغ مكدس)، 4U-2/2B (صف مزدوج)",
                "فصل فعال للتربة والدرنات لتقليل تلف المحاصيل",
                "إنتاجية عالية تصل إلى 8 هكتار/ساعة",
                "عمق عمل ثابت 200-250 ملم",
                "تباعد صفوف قابل للتعديل (500-800 ملم)",
                "نظام سلسلة وهزاز قوي",
                "قوة مطابقة من 8 حصان إلى 80 حصان",
                "مثالي للزراعة التجارية للبطاطس"
            ],
            ru: [
                "Доступно 4 модели: 4U-1 (разбрасывание), 4U-1A (мотоблок), 4U-1B (кучная выгрузка), 4U-2/2B (двухрядная)",
                "Эффективное отделение почвы от клубней для минимизации повреждений",
                "Высокая производительность до 8 га/ч",
                "Постоянная глубина обработки 200-250 мм",
                "Регулируемое расстояние между рядами (500-800 мм)",
                "Прочная цепная и трясущая система",
                "Совместимая мощность от 8 до 80 л.с.",
                "Идеально для коммерческого выращивания картофеля"
            ],
            pt: [
                "Disponível em 4 modelos: 4U-1 (espalhamento), 4U-1A (trator manual), 4U-1B (descarga agrupada), 4U-2/2B (fileira dupla)",
                "Separação eficiente de solo e tubérculos para minimizar danos",
                "Alta produtividade de até 8 ha/h",
                "Profundidade de trabalho consistente de 200-250mm",
                "Espaçamento entre linhas ajustável (500-800mm)",
                "Sistema robusto de corrente e agitador",
                "Potência compatível de 8 HP a 80 HP",
                "Ideal para agricultura comercial de batata"
            ]
        },
        specs: {
            en: {
                "Models": "4U-1 / 4U-1A / 4U-1B / 4U-2/2B",
                "Line No.": "Single / Single / Single / Double",
                "Function": "Scattering / Match hand tractor / Bunched dumping / Bunched dumping",
                "Row Spacing": "550-800mm / 500-650mm / 550-800mm / 550-800mm",
                "Productivity": "3-5 ha/h / 3-5 ha/h / 3-5 ha/h / 5-8 ha/h",
                "Weight": "180kg / 100kg / 120kg / 400-500kg",
                "Matched Power": "22-35 HP / 8-15 HP / 22-35 HP / 50-80 HP",
                "Working Depth": "250mm / 200mm / 250mm / 250mm",
                "Working Width": "650mm / 560mm / 650mm / 1300mm"
            },
            es: {
                "Modelos": "4U-1 / 4U-1A / 4U-1B / 4U-2/2B",
                "Hileras": "Una / Una / Una / Doble",
                "Función": "Esparcimiento / Tractor de mano / Descarga agrupada / Descarga agrupada",
                "Espaciado": "550-800mm / 500-650mm / 550-800mm / 550-800mm",
                "Productividad": "3-5 ha/h / 3-5 ha/h / 3-5 ha/h / 5-8 ha/h",
                "Peso": "180kg / 100kg / 120kg / 400-500kg",
                "Potencia": "22-35 HP / 8-15 HP / 22-35 HP / 50-80 HP",
                "Profundidad": "250mm / 200mm / 250mm / 250mm",
                "Ancho": "650mm / 560mm / 650mm / 1300mm"
            },
            fr: {
                "Modèles": "4U-1 / 4U-1A / 4U-1B / 4U-2/2B",
                "Rangs": "Un / Un / Un / Double",
                "Fonction": "Épandage / Tracteur manuel / Déchargement groupé / Déchargement groupé",
                "Espacement": "550-800mm / 500-650mm / 550-800mm / 550-800mm",
                "Productivité": "3-5 ha/h / 3-5 ha/h / 3-5 ha/h / 5-8 ha/h",
                "Poids": "180kg / 100kg / 120kg / 400-500kg",
                "Puissance": "22-35 HP / 8-15 HP / 22-35 HP / 50-80 HP",
                "Profondeur": "250mm / 200mm / 250mm / 250mm",
                "Largeur": "650mm / 560mm / 650mm / 1300mm"
            },
            ar: {
                "الموديلات": "4U-1 / 4U-1A / 4U-1B / 4U-2/2B",
                "الصفوف": "واحد / واحد / واحد / مزدوج",
                "الوظيفة": "نثر / جرار يدوي / تفريغ مكدس / تفريغ مكدس",
                "تباعد الصفوف": "550-800 ملم / 500-650 ملم / 550-800 ملم / 550-800 ملم",
                "الإنتاجية": "3-5 هكتار/ساعة / 3-5 هكتار/ساعة / 3-5 هكتار/ساعة / 5-8 هكتار/ساعة",
                "الوزن": "180 كجم / 100 كجم / 120 كجم / 400-500 كجم",
                "القوة": "22-35 حصان / 8-15 حصان / 22-35 حصان / 50-80 حصان",
                "عمق العمل": "250 ملم / 200 ملم / 250 ملم / 250 ملم",
                "عرض العمل": "650 ملم / 560 ملم / 650 ملم / 1300 ملم"
            },
            ru: {
                "Модели": "4U-1 / 4U-1A / 4U-1B / 4U-2/2B",
                "Ряды": "Один / Один / Один / Двойной",
                "Функция": "Разбрасывание / Мотоблок / Кучная выгрузка / Кучная выгрузка",
                "Расстояние": "550-800мм / 500-650мм / 550-800мм / 550-800мм",
                "Производительность": "3-5 га/ч / 3-5 га/ч / 3-5 га/ч / 5-8 га/ч",
                "Вес": "180кг / 100кг / 120кг / 400-500кг",
                "Мощность": "22-35 л.с. / 8-15 л.с. / 22-35 л.с. / 50-80 л.с.",
                "Глубина": "250мм / 200мм / 250мм / 250мм",
                "Ширина": "650мм / 560мм / 650мм / 1300мм"
            },
            pt: {
                "Modelos": "4U-1 / 4U-1A / 4U-1B / 4U-2/2B",
                "Fileiras": "Uma / Uma / Uma / Dupla",
                "Função": "Espalhamento / Trator manual / Descarga agrupada / Descarga agrupada",
                "Espaçamento": "550-800mm / 500-650mm / 550-800mm / 550-800mm",
                "Produtividade": "3-5 ha/h / 3-5 ha/h / 3-5 ha/h / 5-8 ha/h",
                "Peso": "180kg / 100kg / 120kg / 400-500kg",
                "Potência": "22-35 HP / 8-15 HP / 22-35 HP / 50-80 HP",
                "Profundidade": "250mm / 200mm / 250mm / 250mm",
                "Largura": "650mm / 560mm / 650mm / 1300mm"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Potato harvesting, root crop harvesting, commercial farming, agricultural contracting"
        }
    },
        // ============================================================
    //  🌾 农机具 → 其他农机具 → 拖拉机挖坑机 (Hole Digger)
    // ============================================================
    {
        id: "OT-010",
        category: "farm-machinery",
        subCategory: "other-farm",
        image: "/image/hole-digger.jpg", // 请替换为您的真实产品图片路径
        name: {
            en: "1WX Series Tractor Post Hole Digger - 11 Drill Sizes Available",
            es: "Excavadora de Agujeros para Tractor Serie 1WX - 11 Tamaños Disponibles",
            fr: "Tarière pour Tracteur Série 1WX - 11 Tailles de Forets Disponibles",
            ar: "حفارة ثقوب للجرار سلسلة 1WX - 11 حجم مثقاب متاح",
            ru: "Ямобур для трактора серии 1WX - 11 размеров буров",
            pt: "Perfurador de Buracos para Trator Série 1WX - 11 Tamanhos Disponíveis"
        },
        desc: {
            en: "The 1WX Series Tractor Post Hole Digger is a versatile and heavy-duty implement designed for digging holes for orchards, fencing, and landscaping. Available in 11 drill diameter sizes (from 200mm to 1200mm) to meet various project requirements. Featuring a standard three-point mounted linkage and a robust PTO shaft (540/248 rpm), it is perfectly matched with 25-50 HP tractors. Its efficient design can dig 3-5 holes per minute, making it an essential tool for agricultural and construction contractors.",
            es: "La excavadora de agujeros 1WX está diseñada para cavar hoyos para huertos y cercas. Disponible en 11 tamaños de broca (200mm a 1200mm). Con enganche de tres puntos y eje PTO (540/248 rpm), es compatible con tractores de 25-50 HP. Puede cavar 3-5 hoyos por minuto.",
            fr: "La tarière 1WX est conçue pour creuser des trous pour les vergers et les clôtures. Disponible en 11 tailles de forets (200mm à 1200mm). Avec attelage trois points et arbre PTO (540/248 tr/min), compatible avec tracteurs de 25-50 HP. Peut creuser 3 à 5 trous par minute.",
            ar: "حفارة الثقوب 1WX مصممة لحفر ثقوب للبساتين والأسوار. متوفرة بـ 11 حجم مثقاب (من 200 ملم إلى 1200 ملم). مع توصيل ثلاثي النقاط وعمود PTO (540/248 دورة/دقيقة)، متوافقة مع جرارات 25-50 حصان. تحفر 3-5 ثقوب في الدقيقة.",
            ru: "Ямобур 1WX предназначен для копания ям для садов и заборов. Доступен в 11 размерах буров (от 200 до 1200 мм). Оснащен трехточечной навеской и валом отбора мощности (540/248 об/мин), совместим с тракторами 25-50 л.с. Копает 3-5 ям в минуту.",
            pt: "O perfurador 1WX é projetado para cavar buracos para pomares e cercas. Disponível em 11 tamanhos de broca (200mm a 1200mm). Com engate de três pontos e eixo PTO (540/248 rpm), é compatível com tratores de 25-50 HP. Pode cavar 3-5 buracos por minuto."
        },
        features: {
            en: [
                "11 Drill Diameters available: 200mm, 300mm, 400mm, 500mm, 600mm, 700mm, 800mm, 900mm, 1000mm, 1150mm, 1200mm",
                "High productivity: digs 3 to 5 holes per minute",
                "Working depth ranges from 600-800mm (for 200-600mm drills) to <1200mm (for 700-1200mm drills)",
                "Standard three-point mounted linkage for quick tractor attachment",
                "PTO shaft speed: 536/246 rpm or 540/248 rpm",
                "Heavy-duty auger and gearbox for tough soil conditions",
                "Matched power from 25 HP to 50 HP tractors",
                "Ideal for orchard planting, fence post installation, and tree planting"
            ],
            es: [
                "11 diámetros de broca disponibles: 200mm a 1200mm",
                "Alta productividad: cava de 3 a 5 hoyos por minuto",
                "Profundidad de trabajo de 600-800mm a <1200mm",
                "Enganche estándar de tres puntos",
                "Velocidad del eje PTO: 536/246 rpm o 540/248 rpm",
                "Caja de engranajes y barrena de alta resistencia",
                "Potencia compatible de 25 HP a 50 HP",
                "Ideal para plantar huertos y postes de cercas"
            ],
            fr: [
                "11 diamètres de foret disponibles : 200mm à 1200mm",
                "Haute productivité : creuse 3 à 5 trous par minute",
                "Profondeur de travail de 600-800mm à <1200mm",
                "Attelage standard trois points",
                "Vitesse de l'arbre PTO : 536/246 tr/min ou 540/248 tr/min",
                "Boîte de vitesses et tarière robustes",
                "Puissance compatible de 25 HP à 50 HP",
                "Idéal pour la plantation de vergers et de poteaux de clôture"
            ],
            ar: [
                "11 قطر مثقاب متاح: من 200 ملم إلى 1200 ملم",
                "إنتاجية عالية: تحفر 3 إلى 5 ثقوب في الدقيقة",
                "عمق العمل من 600-800 ملم إلى <1200 ملم",
                "توصيل قياسي ثلاثي النقاط",
                "سرعة عمود PTO: 536/246 دورة/دقيقة أو 540/248 دورة/دقيقة",
                "علبة تروس ومثقاب ثقيل لظروف التربة الصعبة",
                "قوة مطابقة من 25 حصان إلى 50 حصان",
                "مثالي لزراعة البساتين وأعمدة الأسوار"
            ],
            ru: [
                "Доступно 11 диаметров бура: от 200 до 1200 мм",
                "Высокая производительность: 3-5 ям в минуту",
                "Глубина копания от 600-800мм до <1200мм",
                "Стандартная трехточечная навеска",
                "Скорость ВОМ: 536/246 об/мин или 540/248 об/мин",
                "Прочный редуктор и бур для сложных почв",
                "Совместимая мощность от 25 до 50 л.с.",
                "Идеально для посадки садов и установки столбов"
            ],
            pt: [
                "11 diâmetros de broca disponíveis: 200mm a 1200mm",
                "Alta produtividade: cava 3 a 5 buracos por minuto",
                "Profundidade de trabalho de 600-800mm a <1200mm",
                "Engate padrão de três pontos",
                "Velocidade do eixo PTO: 536/246 rpm ou 540/248 rpm",
                "Caixa de engrenagens e broca de alta resistência",
                "Potência compatível de 25 HP a 50 HP",
                "Ideal para plantar pomares e postes de cerca"
            ]
        },
        specs: {
            en: {
                "Models": "1WX-200 to 1WX-1200 (11 models)",
                "Matched Power": "25-35 HP (200-600mm) / 50 HP (700-1200mm)",
                "Drill Dia.": "Ø200 / 300 / 400 / 500 / 600 / 700 / 800 / 900 / 1000 / 1150 / 1200mm",
                "Working Depth": "600-800mm (up to 600mm drill) / <1200mm (700-1200mm drill)",
                "Rotate Speed (PTO)": "536/246 rpm / 540/248 rpm",
                "Productivity": "3-5 holes/min (all models)",
                "Linkage": "Standard Three-Point Mounted",
                "Weight": "235kg to 310kg (varies by drill size)"
            },
            es: {
                "Modelos": "1WX-200 a 1WX-1200 (11 modelos)",
                "Potencia": "25-35 HP (200-600mm) / 50 HP (700-1200mm)",
                "Diámetro de broca": "Ø200 / 300 / 400 / 500 / 600 / 700 / 800 / 900 / 1000 / 1150 / 1200mm",
                "Profundidad": "600-800mm / <1200mm",
                "Velocidad PTO": "536/246 rpm / 540/248 rpm",
                "Productividad": "3-5 hoyos/min",
                "Enganche": "Tres Puntos Estándar",
                "Peso": "235kg a 310kg"
            },
            fr: {
                "Modèles": "1WX-200 à 1WX-1200 (11 modèles)",
                "Puissance": "25-35 HP (200-600mm) / 50 HP (700-1200mm)",
                "Diamètre du foret": "Ø200 / 300 / 400 / 500 / 600 / 700 / 800 / 900 / 1000 / 1150 / 1200mm",
                "Profondeur": "600-800mm / <1200mm",
                "Vitesse PTO": "536/246 tr/min / 540/248 tr/min",
                "Productivité": "3-5 trous/min",
                "Attelage": "Trois Points Standard",
                "Poids": "235kg à 310kg"
            },
            ar: {
                "الموديلات": "1WX-200 إلى 1WX-1200 (11 موديلاً)",
                "القوة": "25-35 حصان (200-600 ملم) / 50 حصان (700-1200 ملم)",
                "قطر المثقاب": "Ø200 / 300 / 400 / 500 / 600 / 700 / 800 / 900 / 1000 / 1150 / 1200 ملم",
                "عمق العمل": "600-800 ملم / <1200 ملم",
                "سرعة PTO": "536/246 دورة/دقيقة / 540/248 دورة/دقيقة",
                "الإنتاجية": "3-5 ثقوب/دقيقة",
                "التوصيل": "ثلاث نقاط قياسي",
                "الوزن": "235 كجم إلى 310 كجم"
            },
            ru: {
                "Модели": "1WX-200 до 1WX-1200 (11 моделей)",
                "Мощность": "25-35 л.с. (200-600мм) / 50 л.с. (700-1200мм)",
                "Диаметр бура": "Ø200 / 300 / 400 / 500 / 600 / 700 / 800 / 900 / 1000 / 1150 / 1200мм",
                "Глубина": "600-800мм / <1200мм",
                "Скорость ВОМ": "536/246 об/мин / 540/248 об/мин",
                "Производительность": "3-5 ям/мин",
                "Навеска": "Стандартная трехточечная",
                "Вес": "235кг - 310кг"
            },
            pt: {
                "Modelos": "1WX-200 a 1WX-1200 (11 modelos)",
                "Potência": "25-35 HP (200-600mm) / 50 HP (700-1200mm)",
                "Diâmetro da broca": "Ø200 / 300 / 400 / 500 / 600 / 700 / 800 / 900 / 1000 / 1150 / 1200mm",
                "Profundidade": "600-800mm / <1200mm",
                "Velocidade PTO": "536/246 rpm / 540/248 rpm",
                "Produtividade": "3-5 buracos/min",
                "Engate": "Três Pontos Padrão",
                "Peso": "235kg a 310kg"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "15-30 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Orchard planting, fence post installation, tree planting, landscaping, agricultural contracting"
        }
    },
        // ============================================================
    //  🌾 农机具 → 耕整地机械 → 牵引式捡石机 (Stone Picker)
    // ============================================================
    {
        id: "TL-015",
        category: "farm-machinery",
        subCategory: "tillage",
        image: "/image/stone-picker.jpg", // 请替换为您的真实产品图片路径
        name: {
            en: "4JS Series Trailed Stone Picker - Heavy-Duty Rock Removal Machine",
            es: "Recogedora de Piedras Remolcada Serie 4JS - Máquina de Eliminación de Rocas",
            fr: "Ramassage de Pierres Remorqué Série 4JS - Machine d'Élimination des Roches",
            ar: "آلة جمع الحجارة المقطورة سلسلة 4JS - آلة إزالة الصخور الثقيلة",
            ru: "Прицепной камнеуборочный комбайн серии 4JS - Тяжелая машина для удаления камней",
            pt: "Recolhedor de Pedras Rebocado Série 4JS - Máquina Pesada de Remoção de Rochas"
        },
        desc: {
            en: "The 4JS Series Trailed Stone Picker is a high-capacity agricultural machine designed to efficiently collect surface stones and rocks from fields. Featuring a robust picking mechanism and heavy-duty construction (up to 5600kg), it clears fields to prevent damage to harvesters and improve soil quality. Available in 5 models with working widths from 1200mm to 2000mm. It requires high-horsepower tractors (100 to >200 HP) and is the ultimate solution for rocky farmland and land reclamation projects.",
            es: "La recogedora de piedras 4JS está diseñada para recoger eficientemente piedras de los campos. Con una construcción robusta (hasta 5600kg), protege las cosechadoras y mejora el suelo. Disponible en 5 modelos (1200mm a 2000mm). Requiere tractores de 100 a >200 HP.",
            fr: "Le ramassage de pierres 4JS est conçu pour collecter efficacement les pierres des champs. Avec une construction robuste (jusqu'à 5600kg), il protège les moissonneuses et améliore le sol. Disponible en 5 modèles (1200mm à 2000mm). Nécessite des tracteurs de 100 à >200 HP.",
            ar: "آلة جمع الحجارة 4JS مصممة لجمع الحجارة بكفاءة من الحقول. مع بناء قوي (حتى 5600 كجم)، يحمي الحصادات ويحسن جودة التربة. متوفرة بـ 5 موديلات (1200 ملم إلى 2000 ملم). تتطلب جرارات من 100 إلى أكثر من 200 حصان.",
            ru: "Камнеуборочная машина 4JS предназначена для эффективного сбора камней с полей. Прочная конструкция (до 5600 кг) защищает комбайны и улучшает качество почвы. Доступно 5 моделей (от 1200 до 2000 мм). Требуются тракторы мощностью от 100 до >200 л.с.",
            pt: "O recolhedor de pedras 4JS é projetado para coletar eficientemente pedras dos campos. Com construção robusta (até 5600kg), protege as colheitadeiras e melhora a qualidade do solo. Disponível em 5 modelos (1200mm a 2000mm). Requer tratores de 100 a >200 HP."
        },
        features: {
            en: [
                "Available in 5 models: 4JS-1.2, 4JS-1.5, 4JS-1.6, 4JS-1.9, 4JS-2.0",
                "Working width options from 1200mm to 2000mm for high-efficiency field clearing",
                "Consistent working depth of 20-35mm for surface rock collection",
                "Heavy-duty construction (1450kg to 5600kg) for durability in harsh conditions",
                "Trailed linkage system for stable operation and large field coverage",
                "High transport clearance (≥200mm) for safe road travel",
                "Matched power from 100 HP to over 200 HP tractors",
                "Protects farm machinery (mowers, combines) from stone damage"
            ],
            es: [
                "Disponible en 5 modelos: 4JS-1.2, 4JS-1.5, 4JS-1.6, 4JS-1.9, 4JS-2.0",
                "Ancho de trabajo de 1200mm a 2000mm",
                "Profundidad de trabajo constante de 20-35mm",
                "Construcción resistente (1450kg a 5600kg)",
                "Sistema de enganche remolcado",
                "Gran distancia al suelo para el transporte (≥200mm)",
                "Potencia compatible de 100 HP a más de 200 HP",
                "Protege la maquinaria agrícola de daños por piedras"
            ],
            fr: [
                "Disponible en 5 modèles : 4JS-1.2, 4JS-1.5, 4JS-1.6, 4JS-1.9, 4JS-2.0",
                "Largeur de travail de 1200mm à 2000mm",
                "Profondeur de travail constante de 20-35mm",
                "Construction robuste (1450kg à 5600kg)",
                "Système d'attelage remorqué",
                "Grande garde au sol pour le transport (≥200mm)",
                "Puissance compatible de 100 HP à plus de 200 HP",
                "Protège les machines agricoles des dommages causés par les pierres"
            ],
            ar: [
                "متوفر بـ 5 موديلات: 4JS-1.2، 4JS-1.5، 4JS-1.6، 4JS-1.9، 4JS-2.0",
                "خيارات عرض العمل من 1200 ملم إلى 2000 ملم",
                "عمق عمل ثابت 20-35 ملم لجمع الصخور السطحية",
                "بناء ثقيل (1450 كجم إلى 5600 كجم)",
                "نظام توصيل مقطور",
                "خلوص نقل عالي (≥200 ملم) للسفر الآمن",
                "قوة مطابقة من 100 حصان إلى أكثر من 200 حصان",
                "يحمي الآلات الزراعية من أضرار الحجارة"
            ],
            ru: [
                "Доступно 5 моделей: 4JS-1.2, 4JS-1.5, 4JS-1.6, 4JS-1.9, 4JS-2.0",
                "Рабочая ширина от 1200 до 2000 мм",
                "Постоянная глубина обработки 20-35 мм",
                "Тяжелая конструкция (от 1450 до 5600 кг)",
                "Прицепная навесная система",
                "Высокий дорожный просвет (≥200 мм)",
                "Совместимая мощность от 100 до >200 л.с.",
                "Защищает сельхозтехнику от повреждений камнями"
            ],
            pt: [
                "Disponível em 5 modelos: 4JS-1.2, 4JS-1.5, 4JS-1.6, 4JS-1.9, 4JS-2.0",
                "Largura de trabalho de 1200mm a 2000mm",
                "Profundidade de trabalho consistente de 20-35mm",
                "Construção pesada (1450kg a 5600kg)",
                "Sistema de engate rebocado",
                "Alta distância do solo para transporte (≥200mm)",
                "Potência compatível de 100 HP a mais de 200 HP",
                "Protege máquinas agrícolas de danos por pedras"
            ]
        },
        specs: {
            en: {
                "Models": "4JS-1.2 / 4JS-1.5 / 4JS-1.6 / 4JS-1.9 / 4JS-2.0",
                "Working Width": "1200mm / 1500mm / 1600mm / 1900mm / 2000mm",
                "Working Depth": "20-35mm (all models)",
                "Weight": "1450kg / 1590kg / 4800kg / 5300kg / 5600kg",
                "Transport Clearance": "≥200mm (all models)",
                "Matched Power": "100 HP / 120-140 HP / >180 HP / >200 HP / >200 HP",
                "Linkage": "Trailed (all models)",
                "Dimension Size (L×W×H)": "4700×2060×1700mm / 4800×2300×1800mm / 7800×2200×2150mm / 7800×2500×2150mm / 7800×2600×2150mm"
            },
            es: {
                "Modelos": "4JS-1.2 / 4JS-1.5 / 4JS-1.6 / 4JS-1.9 / 4JS-2.0",
                "Ancho de trabajo": "1200mm / 1500mm / 1600mm / 1900mm / 2000mm",
                "Profundidad de trabajo": "20-35mm",
                "Peso": "1450kg / 1590kg / 4800kg / 5300kg / 5600kg",
                "Distancia al suelo": "≥200mm",
                "Potencia compatible": "100 HP / 120-140 HP / >180 HP / >200 HP / >200 HP",
                "Enganche": "Remolcado",
                "Dimensiones": "4700×2060×1700mm / 4800×2300×1800mm / 7800×2200×2150mm / 7800×2500×2150mm / 7800×2600×2150mm"
            },
            fr: {
                "Modèles": "4JS-1.2 / 4JS-1.5 / 4JS-1.6 / 4JS-1.9 / 4JS-2.0",
                "Largeur de travail": "1200mm / 1500mm / 1600mm / 1900mm / 2000mm",
                "Profondeur de travail": "20-35mm",
                "Poids": "1450kg / 1590kg / 4800kg / 5300kg / 5600kg",
                "Garde au sol": "≥200mm",
                "Puissance compatible": "100 HP / 120-140 HP / >180 HP / >200 HP / >200 HP",
                "Attelage": "Remorqué",
                "Dimensions": "4700×2060×1700mm / 4800×2300×1800mm / 7800×2200×2150mm / 7800×2500×2150mm / 7800×2600×2150mm"
            },
            ar: {
                "الموديلات": "4JS-1.2 / 4JS-1.5 / 4JS-1.6 / 4JS-1.9 / 4JS-2.0",
                "عرض العمل": "1200 ملم / 1500 ملم / 1600 ملم / 1900 ملم / 2000 ملم",
                "عمق العمل": "20-35 ملم",
                "الوزن": "1450 كجم / 1590 كجم / 4800 كجم / 5300 كجم / 5600 كجم",
                "خلوص النقل": "≥200 ملم",
                "القوة المطابقة": "100 حصان / 120-140 حصان / >180 حصان / >200 حصان / >200 حصان",
                "التوصيل": "مقطور",
                "الأبعاد": "4700×2060×1700 ملم / 4800×2300×1800 ملم / 7800×2200×2150 ملم / 7800×2500×2150 ملم / 7800×2600×2150 ملم"
            },
            ru: {
                "Модели": "4JS-1.2 / 4JS-1.5 / 4JS-1.6 / 4JS-1.9 / 4JS-2.0",
                "Рабочая ширина": "1200мм / 1500мм / 1600мм / 1900мм / 2000мм",
                "Глубина обработки": "20-35мм",
                "Вес": "1450кг / 1590кг / 4800кг / 5300кг / 5600кг",
                "Дорожный просвет": "≥200мм",
                "Совместимая мощность": "100 л.с. / 120-140 л.с. / >180 л.с. / >200 л.с. / >200 л.с.",
                "Навеска": "Прицепная",
                "Размеры": "4700×2060×1700мм / 4800×2300×1800мм / 7800×2200×2150мм / 7800×2500×2150мм / 7800×2600×2150мм"
            },
            pt: {
                "Modelos": "4JS-1.2 / 4JS-1.5 / 4JS-1.6 / 4JS-1.9 / 4JS-2.0",
                "Largura de trabalho": "1200mm / 1500mm / 1600mm / 1900mm / 2000mm",
                "Profundidade de trabalho": "20-35mm",
                "Peso": "1450kg / 1590kg / 4800kg / 5300kg / 5600kg",
                "Distância do solo": "≥200mm",
                "Potência compatível": "100 HP / 120-140 HP / >180 HP / >200 HP / >200 HP",
                "Engate": "Rebocado",
                "Dimensões": "4700×2060×1700mm / 4800×2300×1800mm / 7800×2200×2150mm / 7800×2500×2150mm / 7800×2600×2150mm"
            }
        },
        inquiry: {
            minOrder: "1 unit",
            leadTime: "20-35 days",
            warranty: "12 months",
            moq: "1 unit",
            shipping: "FOB Qingdao / CIF available",
            application: "Rocky farmland clearing, land reclamation, pasture maintenance, agricultural machinery protection"
        }
    },
    // ============================================================
//  🌾 农机具 → 畜牧机械 → 固定式青贮打捆机 (Fixed Silage Baler)
// ============================================================
{
    id: "YK-5552",
    category: "farm-machinery",
    subCategory: "livestock", // 根据你的子分类调整，或新增
    image: "/image/yk5552-baler.jpg", // 请替换为你的真实图片路径
    name: {
        en: "YK5552 Fixed Chamber Silage Round Baler - PLC Automatic Control",
        es: "Empacadora de Silo de Cámara Fija YK5552 - Control Automático PLC",
        fr: "Presse à Balles Rondes d'Ensilagé à Chambre Fixe YK5552 - Contrôle Automatique PLC",
        ar: "مكبس السيلاج الدائري ذو الغرفة الثابتة YK5552 - تحكم آلي PLC",
        ru: "Круглый пресс-подборщик для силоса с фиксированной камерой YK5552 - Автоматическое управление ПЛК",
        pt: "Enfardadora de Silagem de Câmara Fixa YK5552 - Controle Automático PLC"
    },
    desc: {
        en: "The YK5552 Fixed Chamber Silage Round Baler is a high-density baling solution engineered for small to medium livestock farms. Equipped with a 5.5kW motor and a PLC automatic control system, it delivers consistent bales (Φ550×520mm) at a rate of ≥100 bales per hour. The integration of automatic netting, film binding, and unloading ensures a ≥95% package rate and ≥700kg/m³ bale density, perfect for corn stalk, alfalfa, and hay silage fermentation. Requires 380V power supply.",
        es: "La empacadora YK5552 es una solución de alta densidad para pequeñas y medianas granjas. Equipada con un motor de 5.5kW y control PLC, produce pacas de Φ550×520mm a una velocidad de ≥100 pacas/hora. La red automática, el film y la descarga garantizan una tasa de empaque ≥95% y una densidad ≥700kg/m³, ideal para ensilaje de maíz y alfalfa. Requiere alimentación de 380V.",
        fr: "La presse YK5552 est une solution de haute densité pour les petites et moyennes fermes. Équipée d'un moteur de 5,5 kW et d'un contrôle PLC, elle produit des balles de Φ550×520 mm à raison de ≥100 balles/heure. Le filet automatique, le film et le déchargement garantissent un taux d'emballage ≥95 % et une densité ≥700 kg/m³, idéal pour l'ensilage de maïs et de luzerne. Nécessite une alimentation 380V.",
        ar: "مكبس السيلاج YK5552 هو حل عالي الكثافة للمزارع الصغيرة والمتوسطة. مجهز بمحرك 5.5 كيلو واط ونظام تحكم PLC، ينتج بالات بحجم Φ550×520 ملم بمعدل ≥100 بالة/ساعة. تضمن الشبكة الآلية والفيلم والتفريغ معدل تغليف ≥95% وكثافة ≥700 كجم/م³، مثالي لتخمير سيلاج الذرة والبرسيم. يتطلب طاقة 380 فولت.",
        ru: "Пресс-подборщик YK5552 — это решение высокой плотности для малых и средних животноводческих ферм. Оснащенный двигателем 5,5 кВт и системой автоматического управления ПЛК, он производит тюки (Φ550×520 мм) со скоростью ≥100 тюков в час. Автоматическая сетка, пленка и разгрузка обеспечивают степень упаковки ≥95% и плотность ≥700 кг/м³, идеально подходит для силосования кукурузы и люцерны. Требует питания 380В.",
        pt: "A enfardadora YK5552 é uma solução de alta densidade para pequenas e médias fazendas. Equipada com motor de 5,5kW e controle PLC, produz fardos de Φ550×520mm a uma taxa de ≥100 fardos/hora. A rede automática, filme e descarga garantem uma taxa de embalagem ≥95% e densidade ≥700kg/m³, ideal para silagem de milho e alfafa. Requer alimentação de 380V."
    },
    features: {
        en: [
            "Fixed chamber design for high-density bales (≥700 kg/m³)",
            "PLC control system with closed hydraulic operation",
            "Automatic netting, film binding, breaking, and unloading",
            "Productivity of ≥100 packages per hour",
            "Bale size: Φ550×520mm, weight: 108kg per package",
            "Power: 5.5kW main motor, 0.75kW hydraulic unit, 1.5kW air power",
            "30 rolling rollers with 350 r/min roller speed",
            "Alarm system for blockage and malfunction detection"
        ],
        es: [
            "Diseño de cámara fija para pacas de alta densidad (≥700 kg/m³)",
            "Sistema de control PLC con operación hidráulica cerrada",
            "Red automática, envoltura de film, corte y descarga",
            "Productividad de ≥100 paquetes por hora",
            "Tamaño de paca: Φ550×520mm, peso: 108kg por paquete",
            "Potencia: motor principal 5.5kW, unidad hidráulica 0.75kW",
            "30 rodillos con velocidad de 350 r/min",
            "Sistema de alarma para detección de bloqueos y fallas"
        ],
        fr: [
            "Conception à chambre fixe pour des balles de haute densité (≥700 kg/m³)",
            "Système de contrôle PLC avec fonctionnement hydraulique fermé",
            "Filet automatique, enveloppement de film, coupe et déchargement",
            "Productivité de ≥100 balles par heure",
            "Taille de balle : Φ550×520mm, poids : 108kg par balle",
            "Puissance : moteur principal 5,5kW, unité hydraulique 0,75kW",
            "30 rouleaux avec vitesse de 350 tr/min",
            "Système d'alarme pour la détection des blocages et des pannes"
        ],
        ar: [
            "تصميم غرفة ثابتة لبالات عالية الكثافة (≥700 كجم/م³)",
            "نظام تحكم PLC مع تشغيل هيدروليكي مغلق",
            "شبكة آلية، تغليف بالفيلم، قطع، وتفريغ",
            "إنتاجية ≥100 بالة في الساعة",
            "حجم البالة: Φ550×520 ملم، الوزن: 108 كجم لكل بالة",
            "الطاقة: محرك رئيسي 5.5 كيلو واط، وحدة هيدروليكية 0.75 كيلو واط",
            "30 أسطوانة بسرعة 350 دورة/دقيقة",
            "نظام إنذار للكشف عن الانسداد والأعطال"
        ],
        ru: [
            "Конструкция с фиксированной камерой для тюков высокой плотности (≥700 кг/м³)",
            "Система управления ПЛК с закрытой гидравликой",
            "Автоматическая сетка, обмотка пленкой, резка и разгрузка",
            "Производительность ≥100 тюков в час",
            "Размер тюка: Φ550×520 мм, вес: 108 кг за тюк",
            "Мощность: основной двигатель 5,5 кВт, гидравлический блок 0,75 кВт",
            "30 прессующих роликов со скоростью 350 об/мин",
            "Система сигнализации для обнаружения засоров и неисправностей"
        ],
        pt: [
            "Design de câmara fixa para fardos de alta densidade (≥700 kg/m³)",
            "Sistema de controle PLC com operação hidráulica fechada",
            "Rede automática, envoltório de filme, corte e descarga",
            "Produtividade de ≥100 fardos por hora",
            "Tamanho do fardo: Φ550×520mm, peso: 108kg por fardo",
            "Potência: motor principal 5.5kW, unidade hidráulica 0.75kW",
            "30 rolos com velocidade de 350 r/min",
            "Sistema de alarme para detecção de bloqueios e falhas"
        ]
    },
    specs: {
        en: {
            "Model": "YK5552",
            "Structure": "Fixed Chamber",
            "Overall Dimension (L×W×H)": "3700×1555×1600mm",
            "Total Weight": "600kg",
            "Feed Inlet Width": "520mm",
            "Voltage": "380V (3-Phase)",
            "Main Motor Power": "5.5kW",
            "Coated Machine Power": "0.55kW",
            "Hydraulic Power Unit": "0.75kW",
            "Air Power": "1.5kW",
            "Bundle Size (D×H)": "Φ550×520mm",
            "Roller Speed": "350 r/min",
            "Number of Rolling Rollers": "30 pcs",
            "Weight per Bundle": "108kg",
            "Productivity": "≥100 Packages/h",
            "Rotary Radius of Membrane Frame": "≤590mm",
            "Package Rate": "≥95%",
            "Bale Density": "≥700 kg/m³"
        },
        es: {
            "Modelo": "YK5552",
            "Estructura": "Cámara Fija",
            "Dimensiones (L×A×H)": "3700×1555×1600mm",
            "Peso Total": "600kg",
            "Ancho de Entrada": "520mm",
            "Voltaje": "380V (Trifásico)",
            "Potencia Motor Principal": "5.5kW",
            "Potencia Máquina Revestida": "0.55kW",
            "Unidad Hidráulica": "0.75kW",
            "Potencia de Aire": "1.5kW",
            "Tamaño del Paquete": "Φ550×520mm",
            "Velocidad del Rodillo": "350 r/min",
            "Número de Rodillos": "30 uds",
            "Peso por Paquete": "108kg",
            "Productividad": "≥100 Paquetes/h",
            "Radio de Giro del Marco": "≤590mm",
            "Tasa de Empaque": "≥95%",
            "Densidad de la Paca": "≥700 kg/m³"
        },
        fr: {
            "Modèle": "YK5552",
            "Structure": "Chambre Fixe",
            "Dimensions (L×l×H)": "3700×1555×1600mm",
            "Poids Total": "600kg",
            "Largeur d'Entrée": "520mm",
            "Tension": "380V (Triphasé)",
            "Puissance Moteur Principal": "5,5kW",
            "Puissance Machine Enrobée": "0,55kW",
            "Unité Hydraulique": "0,75kW",
            "Puissance Pneumatique": "1,5kW",
            "Taille de la Balle": "Φ550×520mm",
            "Vitesse des Rouleaux": "350 tr/min",
            "Nombre de Rouleaux": "30 pcs",
            "Poids par Balle": "108kg",
            "Productivité": "≥100 Balles/h",
            "Rayon de Rotation du Cadre": "≤590mm",
            "Taux d'Emballage": "≥95%",
            "Densité de la Balle": "≥700 kg/m³"
        },
        ar: {
            "الموديل": "YK5552",
            "الهيكل": "غرفة ثابتة",
            "الأبعاد (طول×عرض×ارتفاع)": "3700×1555×1600 ملم",
            "الوزن الإجمالي": "600 كجم",
            "عرض مدخل التغذية": "520 ملم",
            "الجهد": "380 فولت (ثلاثي الطور)",
            "قوة المحرك الرئيسي": "5.5 كيلو واط",
            "قوة آلة التغليف": "0.55 كيلو واط",
            "الوحدة الهيدروليكية": "0.75 كيلو واط",
            "طاقة الهواء": "1.5 كيلو واط",
            "حجم البالة": "Φ550×520 ملم",
            "سرعة الأسطوانة": "350 دورة/دقيقة",
            "عدد الأسطوانات": "30 قطعة",
            "وزن البالة": "108 كجم",
            "الإنتاجية": "≥100 بالة/ساعة",
            "نصف قطر دوران الإطار": "≤590 ملم",
            "معدل التغليف": "≥95%",
            "كثافة البالة": "≥700 كجم/م³"
        },
        ru: {
            "Модель": "YK5552",
            "Конструкция": "Фиксированная камера",
            "Габариты (Д×Ш×В)": "3700×1555×1600мм",
            "Общий вес": "600кг",
            "Ширина входа": "520мм",
            "Напряжение": "380В (3 фазы)",
            "Мощность основного двигателя": "5,5кВт",
            "Мощность упаковочной машины": "0,55кВт",
            "Гидравлический блок": "0,75кВт",
            "Пневматическая мощность": "1,5кВт",
            "Размер тюка": "Φ550×520мм",
            "Скорость роликов": "350 об/мин",
            "Количество роликов": "30 шт",
            "Вес тюка": "108кг",
            "Производительность": "≥100 тюков/ч",
            "Радиус вращения рамы": "≤590мм",
            "Степень упаковки": "≥95%",
            "Плотность тюка": "≥700 кг/м³"
        },
        pt: {
            "Modelo": "YK5552",
            "Estrutura": "Câmara Fixa",
            "Dimensões (C×L×A)": "3700×1555×1600mm",
            "Peso Total": "600kg",
            "Largura de Entrada": "520mm",
            "Voltagem": "380V (Trifásico)",
            "Potência Motor Principal": "5.5kW",
            "Potência Máquina Revestida": "0.55kW",
            "Unidade Hidráulica": "0.75kW",
            "Potência de Ar": "1.5kW",
            "Tamanho do Fardo": "Φ550×520mm",
            "Velocidade do Rolo": "350 r/min",
            "Número de Rolos": "30 pcs",
            "Peso por Fardo": "108kg",
            "Produtividade": "≥100 Fardos/h",
            "Raio de Giro da Estrutura": "≤590mm",
            "Taxa de Embalagem": "≥95%",
            "Densidade do Fardo": "≥700 kg/m³"
        }
    },
    inquiry: {
        minOrder: "1 unit",
        leadTime: "25-40 days",
        warranty: "12 months",
        moq: "1 unit",
        shipping: "FOB Qingdao / CIF available",
        application: "Corn stalk silage, alfalfa hay, fresh grass, dry straw baling and fermentation"
    }
},
 // ============================================================
//  🔧 配件 → 235mm油浴轴承组合 (PT-013)
// ============================================================
{
    id: "PT-013",
    category: "parts",
    subCategory: null,
    image: "/image/oil-bath-bearing-assembly.jpg", // 请替换为你的真实图片路径
    name: {
        en: "235mm Heavy-Duty Oil Bath Bearing Assembly for Disc Harrows - Duo-Cone Sealed",
        es: "Conjunto de Rodamiento de Baño de Aceite Pesado de 235mm para Gradas - Sellado Duo-Cone",
        fr: "Ensemble de Roulement à Bain d'Huile Renforcé 235mm pour Pulvérisateurs - Étanchéité Duo-Cone",
        ar: "مجموعة محمل حمام الزيت للخدمة الشاقة 235 ملم للمحاريث القرصية - محكم الإغلاق Duo-Cone",
        ru: "Тяжелый узел масляной ванны подшипника 235 мм для дисковых борон - Уплотнение Duo-Cone",
        pt: "Conjunto de Rolamento de Banho de Óleo Pesado 235mm para Grades - Vedação Duo-Cone"
    },
    desc: {
        en: "Put an end to your bearing woes with the PT-013 235mm Heavy-Duty Oil Bath Bearing Assembly. Specifically designed to retrofit to European-style disc harrows, it features dual Duo-Cone mechanical seals—ensuring 'nothing goes in, nothing goes out.' Equipped with taper roller bearings to absorb both axial and radial loads, it provides superior durability in the harshest field conditions. Matched with round axles and offering a low-maintenance, long-life solution backed by a 1-year warranty.",
        es: "Ponga fin a sus problemas de rodamientos con el conjunto PT-013 de 235mm. Diseñado para adaptarse a gradas de estilo europeo, cuenta con sellos mecánicos Duo-Cone (nada entra, nada sale) y rodamientos de rodillos cónicos para cargas axiales y radiales. Compatible con ejes redondos y de bajo mantenimiento, con 1 año de garantía.",
        fr: "Mettez fin à vos problèmes de roulements avec l'ensemble PT-013 de 235 mm. Conçu pour s'adapter aux pulvérisateurs de style européen, il dispose de doubles joints mécaniques Duo-Cone (rien n'entre, rien ne sort) et de roulements à rouleaux coniques pour les charges axiales et radiales. Compatible avec les essieux ronds et à faible maintenance, garanti 1 an.",
        ar: "ضع حداً لمشاكل المحامل الخاصة بك مع مجموعة PT-013 مقاس 235 ملم. مصممة خصيصاً لتتناسب مع المحاريث القرصية الأوروبية، وتتميز بأختام ميكانيكية مزدوجة Duo-Cone (لا شيء يدخل، لا شيء يخرج) ومحامل أسطوانية مخروطية لتحمل الأحمال المحورية والشعاعية. متوافقة مع المحاور المستديرة، صيانة منخفضة، مع ضمان لمدة عام واحد.",
        ru: "Покончите с проблемами подшипников с узлом PT-013 235 мм. Разработанный для модернизации дисковых борон европейского стиля, он оснащен двойными механическими уплотнениями Duo-Cone (ничего не проникает внутрь, ничего не выходит) и коническими роликоподшипниками для осевых и радиальных нагрузок. Совместим с круглыми осями, низкое обслуживание, гарантия 1 год.",
        pt: "Acabe com os problemas de rolamentos com o conjunto PT-013 de 235mm. Projetado para adaptar-se a grades de estilo europeu, possui vedações mecânicas duplas Duo-Cone (nada entra, nada sai) e rolamentos de rolos cônicos para cargas axiais e radiais. Compatível com eixos redondos e de baixa manutenção, com 1 ano de garantia."
    },
    features: {
        en: [
            "235mm size specifically designed to retrofit European-style disc harrows",
            "Sealed with 2x Duo-Cone mechanical seals - 'Nothing goes in, nothing goes out'",
            "Taper roller bearings to absorb heavy loads in two ways: axial & radial",
            "Matched with round axles for perfect fitment (Protection cover optional)",
            "Low maintenance design significantly reduces downtime and repair costs",
            "Heavy-duty cast housing for extreme field conditions",
            "Backed by a 1-year warranty for peace of mind",
            "The ultimate answer to your frequent bearing failure woes"
        ],
        es: [
            "Tamaño de 235mm diseñado para adaptarse a gradas de estilo europeo",
            "Sellado con 2 sellos mecánicos Duo-Cone - 'Nada entra, nada sale'",
            "Rodamientos de rodillos cónicos para cargas axiales y radiales",
            "Compatible con ejes redondos (Cubierta de protección opcional)",
            "Diseño de bajo mantenimiento que reduce el tiempo de inactividad",
            "Carcasa de fundición resistente para condiciones extremas",
            "Garantía de 1 año",
            "La solución definitiva a los fallos frecuentes de rodamientos"
        ],
        fr: [
            "Taille de 235 mm conçue pour s'adapter aux pulvérisateurs de style européen",
            "Étanchéifié avec 2 joints mécaniques Duo-Cone - 'Rien n'entre, rien ne sort'",
            "Roulements à rouleaux coniques pour absorber les charges axiales et radiales",
            "Compatible avec les essieux ronds (Capot de protection en option)",
            "Conception à faible maintenance réduisant les temps d'arrêt",
            "Boîtier en fonte robuste pour conditions extrêmes",
            "Garanti 1 an",
            "La solution ultime à vos pannes fréquentes de roulements"
        ],
        ar: [
            "مقاس 235 ملم مصمم خصيصاً ليتناسب مع المحاريث القرصية الأوروبية",
            "محكم الإغلاق بـ 2 من أختام Duo-Cone الميكانيكية - 'لا شيء يدخل، لا شيء يخرج'",
            "محامل أسطوانية مخروطية لتحمل الأحمال المحورية والشعاعية",
            "متوافق مع المحاور المستديرة (غطاء حماية اختياري)",
            "تصميم منخفض الصيانة يقلل بشكل كبير من وقت التوقف",
            "مبيت مصبوب للخدمة الشاقة للظروف الميدانية القاسية",
            "مدعوم بضمان لمدة عام واحد",
            "الحل النهائي لمشاكل تعطل المحامل المتكررة"
        ],
        ru: [
            "Размер 235 мм специально разработан для модернизации дисковых борон европейского типа",
            "Герметизирован 2 механическими уплотнениями Duo-Cone - «Ничего не проникает внутрь, ничего не выходит»",
            "Конические роликоподшипники для восприятия осевых и радиальных нагрузок",
            "Совместим с круглыми осями (Защитный кожух опционально)",
            "Конструкция с низким уровнем обслуживания снижает простои",
            "Прочный литой корпус для экстремальных условий",
            "Гарантия 1 год",
            "Окончательное решение проблем с частым выходом подшипников из строя"
        ],
        pt: [
            "Tamanho de 235mm projetado para adaptar-se a grades de estilo europeu",
            "Vedado com 2 vedações mecânicas Duo-Cone - 'Nada entra, nada sai'",
            "Rolamentos de rolos cônicos para absorver cargas axiais e radiais",
            "Compatível com eixos redondos (Cobertura de proteção opcional)",
            "Design de baixa manutenção que reduz o tempo de inatividade",
            "Carcaça de ferro fundido resistente para condições extremas",
            "Garantia de 1 ano",
            "A solução definitiva para falhas frequentes de rolamentos"
        ]
    },
    specs: {
        en: {
            "Model": "235mm Assembly",
            "Application": "European-style Disc Harrows",
            "Seal Type": "2x Duo-Cone Mechanical Seals",
            "Bearing Type": "Taper Roller Bearings",
            "Load Capacity": "Axial & Radial",
            "Axle Compatibility": "Round Axles",
            "Protection Cover": "Optional",
            "Maintenance": "Low Maintenance",
            "Warranty": "1 Year"
        },
        es: {
            "Modelo": "Conjunto de 235mm",
            "Aplicación": "Gradas de estilo europeo",
            "Tipo de Sello": "2 Sellos Mecánicos Duo-Cone",
            "Tipo de Rodamiento": "Rodamientos de Rodillos Cónicos",
            "Capacidad de Carga": "Axial y Radial",
            "Compatibilidad de Eje": "Ejes Redondos",
            "Cubierta de Protección": "Opcional",
            "Mantenimiento": "Bajo Mantenimiento",
            "Garantía": "1 Año"
        },
        fr: {
            "Modèle": "Ensemble 235mm",
            "Application": "Pulvérisateurs de style européen",
            "Type de Joint": "2 Joints Mécaniques Duo-Cone",
            "Type de Roulement": "Roulements à Rouleaux Coniques",
            "Capacité de Charge": "Axiale et Radiale",
            "Compatibilité Essieu": "Essieux Ronds",
            "Capot de Protection": "En Option",
            "Maintenance": "Faible Maintenance",
            "Garantie": "1 An"
        },
        ar: {
            "الموديل": "مجموعة 235 ملم",
            "التطبيق": "المحاريث القرصية الأوروبية",
            "نوع الختم": "2 أختام ميكانيكية Duo-Cone",
            "نوع المحمل": "محامل أسطوانية مخروطية",
            "سعة التحميل": "محوري وشعاعي",
            "توافق المحور": "محاور مستديرة",
            "غطاء الحماية": "اختياري",
            "الصيانة": "صيانة منخفضة",
            "الضمان": "سنة واحدة"
        },
        ru: {
            "Модель": "Узел 235 мм",
            "Применение": "Дисковые бороны европейского типа",
            "Тип уплотнения": "2 механических уплотнения Duo-Cone",
            "Тип подшипника": "Конические роликоподшипники",
            "Нагрузочная способность": "Осевая и радиальная",
            "Совместимость с осью": "Круглые оси",
            "Защитный кожух": "Опционально",
            "Обслуживание": "Низкое обслуживание",
            "Гарантия": "1 год"
        },
        pt: {
            "Modelo": "Conjunto de 235mm",
            "Aplicação": "Grades de estilo europeu",
            "Tipo de Vedação": "2 Vedações Mecânicas Duo-Cone",
            "Tipo de Rolamento": "Rolamentos de Rolos Cônicos",
            "Capacidade de Carga": "Axial e Radial",
            "Compatibilidade do Eixo": "Eixos Redondos",
            "Cobertura de Proteção": "Opcional",
            "Manutenção": "Baixa Manutenção",
            "Garantia": "1 Ano"
        }
    },
    inquiry: {
        minOrder: "10 units",
        leadTime: "15-30 days",
        warranty: "12 months",
        moq: "5 units", // 配件 MOQ 通常比整机灵活，建议设为 5
        shipping: "FOB Qingdao / CIF available",
        application: "Replacement parts for heavy-duty disc harrows, tillage equipment maintenance",
        customization: "Protection cover optional, custom packaging available for bulk orders"
    }
},
// ============================================================
//  🔧 配件 → LEMKEN 645mm 波浪形圆盘耙片 (Wavy Disc Blade)
// ============================================================
{
    id: "PT-014", 
    category: "parts",
    subCategory: null,
    image: "/image/lemken-disc-blade.jpg", // 请替换为你的真实图片路径
    name: {
        en: "645x6mm Wavy Disc Blade for LEMKEN Harrows - 5-Hole Boron Steel Blade",
        es: "Disco Ondulado de 645x6mm para Gradas LEMKEN - Disco de Acero al Boro de 5 Agujeros",
        fr: "Disque Ondulé 645x6mm pour Pulvérisateurs LEMKEN - Disque en Acier au Bore à 5 Trous",
        ar: "قرص مموج 645×6 ملم لمحاريث LEMKEN - قرص من الفولاذ البوروني بـ 5 ثقوب",
        ru: "Волнистый диск 645x6 мм для борон LEMKEN - 5-отверстный диск из борированной стали",
        pt: "Disco Ondulado 645x6mm para Grades LEMKEN - Disco de Aço Boro com 5 Furos"
    },
    desc: {
        en: "Upgrade your tillage equipment with this premium 645x6mm wavy disc blade, engineered as a direct fitment for LEMKEN agricultural machinery. Manufactured from high-grade boron steel, this heavy-duty disc offers exceptional wear resistance and structural integrity in the most demanding soil conditions. Featuring a 5-hole flange design for stable and secure mounting, it serves as a reliable aftermarket replacement for OEM part numbers 34910029-SP, 34910030, and 34910031. Deliver original quality performance and extend the lifespan of your harrow at a competitive price.",
        es: "Mejore su equipo de labranza con este disco ondulado de 645x6mm, diseñado para adaptarse directamente a la maquinaria agrícola LEMKEN. Fabricado en acero al boro de alta calidad, ofrece una resistencia al desgaste excepcional. Con diseño de 5 agujeros, es un reemplazo confiable para los números de pieza originales 34910029-SP, 34910030 y 34910031.",
        fr: "Améliorez votre matériel de travail du sol avec ce disque ondulé de 645x6mm, conçu pour s'adapter directement aux machines agricoles LEMKEN. Fabriqué en acier au bore de haute qualité, il offre une résistance à l'usure exceptionnelle. Avec une conception à 5 trous, c'est un remplacement fiable pour les numéros de pièces d'origine 34910029-SP, 34910030 et 34910031.",
        ar: "قم بترقية معدات الحراثة الخاصة بك مع هذا القرص المموج 645×6 ملم، المصمم ليتناسب مباشرة مع آلات LEMKEN الزراعية. مصنوع من فولاذ البورون عالي الجودة، ويوفر مقاومة استثنائية للتآكل. يتميز بتصميم 5 ثقوب، وهو بديل موثوق لأرقام القطع الأصلية 34910029-SP و34910030 و34910031.",
        ru: "Модернизируйте свою почвообрабатывающую технику с этим волнистым диском 645x6 мм, разработанным для прямой установки на сельхозтехнику LEMKEN. Изготовленный из высококачественной борированной стали, он обеспечивает исключительную износостойкость. Благодаря 5-отверстному креплению он является надежной заменой оригинальным артикулам 34910029-SP, 34910030 и 34910031.",
        pt: "Atualize seu equipamento de preparo do solo com este disco ondulado de 645x6mm, projetado para encaixe direto em máquinas agrícolas LEMKEN. Fabricado em aço boro de alta qualidade, oferece resistência excepcional ao desgaste. Com design de 5 furos, é uma substituição confiável para os números de peça originais 34910029-SP, 34910030 e 34910031."
    },
    features: {
        en: [
            "Direct aftermarket replacement for LEMKEN OEM part numbers: 34910029-SP, 34910030, 34910031",
            "Manufactured from high-grade boron steel for superior wear resistance and longevity",
            "6mm thickness ensures high impact strength and resistance to bending",
            "5-hole flange design for stable, secure, and easy mounting",
            "645mm (25.4 inch) outer diameter for optimal soil penetration",
            "Precision-engineered wavy shape for effective soil mixing and residue management",
            "Weight: 13.8 kg per disc for optimal ground pressure and stability",
            "Strict quality control for reliable field performance"
        ],
        es: [
            "Reemplazo directo para números OEM de LEMKEN: 34910029-SP, 34910030, 34910031",
            "Fabricado en acero al boro de alta calidad para una resistencia superior",
            "Grosor de 6mm para alta resistencia al impacto y prevención de doblado",
            "Diseño de brida de 5 agujeros para un montaje estable y seguro",
            "Diámetro exterior de 645mm para una penetración óptima",
            "Forma ondulada diseñada con precisión para mezclar el suelo",
            "Peso: 13.8 kg por disco para una presión óptima",
            "Estricto control de calidad para un rendimiento fiable en el campo"
        ],
        fr: [
            "Remplacement direct pour les numéros OEM LEMKEN : 34910029-SP, 34910030, 34910031",
            "Fabriqué en acier au bore de haute qualité pour une résistance supérieure",
            "Épaisseur de 6 mm pour une résistance aux chocs et une prévention contre la flexion",
            "Conception à bride 5 trous pour un montage stable et sécurisé",
            "Diamètre extérieur de 645 mm pour une pénétration optimale",
            "Forme ondulée conçue avec précision pour le mélange du sol",
            "Poids : 13,8 kg par disque pour une pression au sol optimale",
            "Contrôle qualité strict pour des performances fiables sur le terrain"
        ],
        ar: [
            "بديل مباشر لأرقام قطع LEMKEN الأصلية: 34910029-SP، 34910030، 34910031",
            "مصنوع من فولاذ البورون عالي الجودة لمقاومة تآكل فائقة",
            "سمك 6 ملم يضمن قوة صدمة عالية ومقاومة للانحناء",
            "تصميم شفة 5 ثقوب لتركيب مستقر وآمن وسهل",
            "قطر خارجي 645 ملم لاختراق التربة الأمثل",
            "شكل مموج مصمم بدقة لخلط التربة وإدارة المخلفات بفعالية",
            "الوزن: 13.8 كجم لكل قرص لضغط أرضي مثالي واستقرار",
            "رقابة صارمة على الجودة لأداء موثوق في الميدان"
        ],
        ru: [
            "Прямая замена оригинальным артикулам LEMKEN: 34910029-SP, 34910030, 34910031",
            "Изготовлен из высококачественной борированной стали для превосходной износостойкости",
            "Толщина 6 мм обеспечивает высокую ударопрочность и устойчивость к деформации",
            "Конструкция с 5 отверстиями для стабильного и надежного крепления",
            "Наружный диаметр 645 мм для оптимального проникновения в почву",
            "Точная волнистая форма для эффективного перемешивания почвы",
            "Вес: 13,8 кг на диск для оптимального давления на грунт",
            "Строгий контроль качества для надежной работы в поле"
        ],
        pt: [
            "Substituição direta para números de peça OEM LEMKEN: 34910029-SP, 34910030, 34910031",
            "Fabricado em aço boro de alta qualidade para resistência superior ao desgaste",
            "Espessura de 6mm garante alta resistência ao impacto e prevenção de dobras",
            "Design de flange de 5 furos para montagem estável e segura",
            "Diâmetro externo de 645mm para penetração ideal no solo",
            "Forma ondulada projetada com precisão para mistura eficaz do solo",
            "Peso: 13,8 kg por disco para pressão ideal no solo",
            "Controle de qualidade rigoroso para desempenho confiável no campo"
        ]
    },
    specs: {
        en: {
            "Product Type": "Wavy Disc Blade",
            "Machine Compatibility": "LEMKEN Harrows",
            "OEM Reference Numbers": "34910029-SP, 34910030, 34910031",
            "Diameter": "645 mm (25.4 inch)",
            "Thickness": "6 mm",
            "Mounting": "5-Hole Flange",
            "Material": "Boron Steel",
            "Weight": "13.8 kg"
        },
        es: {
            "Tipo de Producto": "Disco Ondulado",
            "Compatibilidad": "Gradas LEMKEN",
            "Números OEM": "34910029-SP, 34910030, 34910031",
            "Diámetro": "645 mm",
            "Grosor": "6 mm",
            "Montaje": "Brida de 5 Agujeros",
            "Material": "Acero al Boro",
            "Peso": "13.8 kg"
        },
        fr: {
            "Type de Produit": "Disque Ondulé",
            "Compatibilité": "Pulvérisateurs LEMKEN",
            "Numéros OEM": "34910029-SP, 34910030, 34910031",
            "Diamètre": "645 mm",
            "Épaisseur": "6 mm",
            "Montage": "Bride à 5 Trous",
            "Matériau": "Acier au Bore",
            "Poids": "13.8 kg"
        },
        ar: {
            "نوع المنتج": "قرص مموج",
            "التوافق": "محاريث LEMKEN",
            "أرقام OEM": "34910029-SP، 34910030، 34910031",
            "القطر": "645 ملم",
            "السمك": "6 ملم",
            "التركيب": "شفة 5 ثقوب",
            "المادة": "فولاذ البورون",
            "الوزن": "13.8 كجم"
        },
        ru: {
            "Тип товара": "Волнистый диск",
            "Совместимость": "Бороны LEMKEN",
            "Оригинальные номера": "34910029-SP, 34910030, 34910031",
            "Диаметр": "645 мм",
            "Толщина": "6 мм",
            "Крепление": "5 отверстий",
            "Материал": "Борированная сталь",
            "Вес": "13.8 кг"
        },
        pt: {
            "Tipo de Produto": "Disco Ondulado",
            "Compatibilidade": "Grades LEMKEN",
            "Números OEM": "34910029-SP, 34910030, 34910031",
            "Diâmetro": "645 mm",
            "Espessura": "6 mm",
            "Montagem": "Flange de 5 Furos",
            "Material": "Aço Boro",
            "Peso": "13,8 kg"
        }
    },
    inquiry: {
        minOrder: "10 units",
        leadTime: "15-20 days",
        warranty: "12 months",
        moq: "10 units",
        shipping: "FOB Qingdao / CIF available",
        application: "Soil preparation, tillage for LEMKEN disc harrows",
        customization: "Bulk packaging options available. Please verify your machine model and hub type before ordering."
    }
},
// ============================================================
//  🔧 配件 → FARMET SOFTER 510mm 通用耙片 (Disc Blade)
// ============================================================
{
    id: "PT-015", 
    category: "parts",
    subCategory: null,
    image: "/image/farmet-softer-disc-blade-510.jpg", // 请替换为你的真实图片路径
    name: {
        en: "510x6mm Disc Blade for FARMET SOFTER - 4-Hole Boron Steel Harrow Disc",
        es: "Disco de Grada de 510x6mm para FARMET SOFTER - Disco de Acero al Boro de 4 Agujeros",
        fr: "Disque de Pulvérisateur 510x6mm pour FARMET SOFTER - Disque en Acier au Bore à 4 Trous",
        ar: "قرص محراث 510×6 ملم لـ FARMET SOFTER - قرص من الفولاذ البوروني بـ 4 ثقوب",
        ru: "Диск бороны 510x6 мм для FARMET SOFTER - 4-отверстный диск из борированной стали",
        pt: "Disco de Grade 510x6mm para FARMET SOFTER - Disco de Aço Boro com 4 Furos"
    },
    desc: {
        en: "Ensure reliable soil cultivation with this premium 510x6mm disc blade, designed as a universal fitment for FARMET SOFTER agricultural machinery. Manufactured by JINAN HECOTH, this heavy-duty disc is crafted from high-grade boron steel, offering exceptional wear resistance and structural integrity in the most demanding field conditions. Featuring a 4-hole mounting design, it provides stable and secure fastening. It serves as a reliable aftermarket replacement for OEM part numbers 9002598-SP, 3007653, 910964, and M65400214R FUL, delivering original quality performance at a competitive price.",
        es: "Asegure una labranza fiable con este disco de 510x6mm, diseñado para adaptarse a maquinaria FARMET SOFTER. Fabricado por JINAN HECOTH en acero al boro de alta calidad, ofrece una resistencia al desgaste excepcional. Con diseño de 4 agujeros, es un reemplazo confiable para los números OEM 9002598-SP, 3007653, 910964 y M65400214R FUL.",
        fr: "Assurez un travail du sol fiable avec ce disque de 510x6mm, conçu pour s'adapter aux machines FARMET SOFTER. Fabriqué par JINAN HECOTH en acier au bore de haute qualité, il offre une résistance à l'usure exceptionnelle. Avec une conception à 4 trous, c'est un remplacement fiable pour les numéros OEM 9002598-SP, 3007653, 910964 et M65400214R FUL.",
        ar: "اضمن حراثة موثوقة للتربة مع قرص 510×6 ملم، المصمم ليتناسب مع آلات FARMET SOFTER. مصنوع من قبل JINAN HECOTH من فولاذ البورون عالي الجودة، ويوفر مقاومة استثنائية للتآكل. يتميز بتصميم 4 ثقوب، وهو بديل موثوق لأرقام OEM 9002598-SP و3007653 و910964 وM65400214R FUL.",
        ru: "Обеспечьте надежную обработку почвы с этим диском 510x6 мм, разработанным для техники FARMET SOFTER. Произведенный компанией JINAN HECOTH из высококачественной борированной стали, он обеспечивает исключительную износостойкость. Благодаря 4-отверстному креплению он является надежной заменой оригинальным артикулам 9002598-SP, 3007653, 910964 и M65400214R FUL.",
        pt: "Garanta um preparo do solo confiável com este disco de 510x6mm, projetado para adaptar-se a máquinas FARMET SOFTER. Fabricado pela JINAN HECOTH em aço boro de alta qualidade, oferece resistência excepcional ao desgaste. Com design de 4 furos, é uma substituição confiável para os números OEM 9002598-SP, 3007653, 910964 e M65400214R FUL."
    },
    features: {
        en: [
            "Direct aftermarket replacement for FARMET SOFTER OEM part numbers: 9002598-SP, 3007653, 910964, M65400214R FUL",
            "Manufactured from high-grade boron steel for superior wear resistance and longevity",
            "6mm thickness ensures high impact strength and durability",
            "510mm (20.1 inch) ideal diameter for efficient field operations",
            "4-hole mounting design for stable and secure fastening",
            "Reliable structural integrity for consistent soil cultivation",
            "Weight: 8.72 kg per disc for optimal ground pressure",
            "Manufactured by JINAN HECOTH with strict quality control"
        ],
        es: [
            "Reemplazo directo para números OEM de FARMET SOFTER: 9002598-SP, 3007653, 910964, M65400214R FUL",
            "Fabricado en acero al boro de alta calidad para una resistencia superior",
            "Grosor de 6mm para alta resistencia al impacto y durabilidad",
            "Diámetro ideal de 510mm para operaciones de campo eficientes",
            "Diseño de montaje de 4 agujeros para una fijación estable",
            "Integridad estructural confiable para una labranza constante",
            "Peso: 8.72 kg por disco para una presión óptima",
            "Fabricado por JINAN HECOTH con estricto control de calidad"
        ],
        fr: [
            "Remplacement direct pour les numéros OEM FARMET SOFTER : 9002598-SP, 3007653, 910964, M65400214R FUL",
            "Fabriqué en acier au bore de haute qualité pour une résistance supérieure",
            "Épaisseur de 6 mm pour une résistance aux chocs et une durabilité élevées",
            "Diamètre idéal de 510 mm pour des opérations sur le terrain efficaces",
            "Conception de montage à 4 trous pour une fixation stable et sécurisée",
            "Intégrité structurelle fiable pour un travail du sol constant",
            "Poids : 8,72 kg par disque pour une pression au sol optimale",
            "Fabriqué par JINAN HECOTH avec un contrôle qualité strict"
        ],
        ar: [
            "بديل مباشر لأرقام قطع FARMET SOFTER الأصلية: 9002598-SP، 3007653، 910964، M65400214R FUL",
            "مصنوع من فولاذ البورون عالي الجودة لمقاومة تآكل فائقة",
            "سمك 6 ملم يضمن قوة صدمة عالية ومتانة",
            "قطر مثالي 510 ملم لعمليات ميدانية فعالة",
            "تصميم تركيب بـ 4 ثقوب لتثبيت مستقر وآمن",
            "سلامة هيكلية موثوقة لحراثة تربة متسقة",
            "الوزن: 8.72 كجم لكل قرص لضغط أرضي مثالي",
            "مصنوع من قبل JINAN HECOTH مع رقابة صارمة على الجودة"
        ],
        ru: [
            "Прямая замена оригинальным артикулам FARMET SOFTER: 9002598-SP, 3007653, 910964, M65400214R FUL",
            "Изготовлен из высококачественной борированной стали для превосходной износостойкости",
            "Толщина 6 мм обеспечивает высокую ударопрочность и долговечность",
            "Идеальный диаметр 510 мм для эффективной работы в поле",
            "Конструкция с 4 отверстиями для стабильного и надежного крепления",
            "Надежная структурная целостность для стабильной обработки почвы",
            "Вес: 8,72 кг на диск для оптимального давления на грунт",
            "Произведено JINAN HECOTH со строгим контролем качества"
        ],
        pt: [
            "Substituição direta para números de peça OEM FARMET SOFTER: 9002598-SP, 3007653, 910964, M65400214R FUL",
            "Fabricado em aço boro de alta qualidade para resistência superior ao desgaste",
            "Espessura de 6mm garante alta resistência ao impacto e durabilidade",
            "Diâmetro ideal de 510mm para operações de campo eficientes",
            "Design de montagem de 4 furos para fixação estável e segura",
            "Integridade estrutural confiável para cultivo consistente do solo",
            "Peso: 8,72 kg por disco para pressão ideal no solo",
            "Fabricado pela JINAN HECOTH com rigoroso controle de qualidade"
        ]
    },
    specs: {
        en: {
            "Product Type": "Harrow Disc Blade",
            "Manufacturer": "JINAN HECOTH",
            "Machine Compatibility": "FARMET SOFTER",
            "OEM Reference Numbers": "9002598-SP / 3007653 / 910964 / M65400214R FUL",
            "Diameter": "510 mm (20.1 inch)",
            "Thickness": "6 mm",
            "Mounting": "4-Hole",
            "Material": "Boron Steel",
            "Weight": "8.72 kg"
        },
        es: {
            "Tipo de Producto": "Disco de Grada",
            "Fabricante": "JINAN HECOTH",
            "Compatibilidad": "FARMET SOFTER",
            "Números OEM": "9002598-SP / 3007653 / 910964 / M65400214R FUL",
            "Diámetro": "510 mm",
            "Grosor": "6 mm",
            "Montaje": "4 Agujeros",
            "Material": "Acero al Boro",
            "Peso": "8.72 kg"
        },
        fr: {
            "Type de Produit": "Disque de Pulvérisateur",
            "Fabricant": "JINAN HECOTH",
            "Compatibilité": "FARMET SOFTER",
            "Numéros OEM": "9002598-SP / 3007653 / 910964 / M65400214R FUL",
            "Diamètre": "510 mm",
            "Épaisseur": "6 mm",
            "Montage": "4 Trous",
            "Matériau": "Acier au Bore",
            "Poids": "8.72 kg"
        },
        ar: {
            "نوع المنتج": "قرص محراث",
            "الشركة المصنعة": "JINAN HECOTH",
            "التوافق": "FARMET SOFTER",
            "أرقام OEM": "9002598-SP / 3007653 / 910964 / M65400214R FUL",
            "القطر": "510 ملم",
            "السمك": "6 ملم",
            "التركيب": "4 ثقوب",
            "المادة": "فولاذ البورون",
            "الوزن": "8.72 كجم"
        },
        ru: {
            "Тип товара": "Диск бороны",
            "Производитель": "JINAN HECOTH",
            "Совместимость": "FARMET SOFTER",
            "Оригинальные номера": "9002598-SP / 3007653 / 910964 / M65400214R FUL",
            "Диаметр": "510 мм",
            "Толщина": "6 мм",
            "Крепление": "4 отверстия",
            "Материал": "Борированная сталь",
            "Вес": "8.72 кг"
        },
        pt: {
            "Tipo de Produto": "Disco de Grade",
            "Fabricante": "JINAN HECOTH",
            "Compatibilidade": "FARMET SOFTER",
            "Números OEM": "9002598-SP / 3007653 / 910964 / M65400214R FUL",
            "Diâmetro": "510 mm",
            "Espessura": "6 mm",
            "Montagem": "4 Furos",
            "Material": "Aço Boro",
            "Peso": "8,72 kg"
        }
    },
    inquiry: {
        minOrder: "10 units",
        leadTime: "15-20 days",
        warranty: "12 months",
        moq: "10 units",
        shipping: "FOB Qingdao / CIF available",
        application: "Soil preparation, tillage for FARMET SOFTER disc harrows",
        customization: "Bulk packaging options available. Please confirm your machine model and hub type before ordering."
    }
},
// ============================================================
//  🔧 配件 → BDT-7 660mm 重型圆盘耙片 (Disc Blade)
// ============================================================
{
    id: "PT-016", 
    category: "parts",
    subCategory: null,
    image: "/image/bdt-7-disc-blade-660.jpg", // 请替换为你的真实图片路径
    name: {
        en: "660x6mm Disc Blade for BDT-7 Harrow - 46mm Round Hole Boron Steel Blade",
        es: "Disco de Grada de 660x6mm para Grada BDT-7 - Disco de Acero al Boro con Agujero Redondo de 46mm",
        fr: "Disque de Pulvérisateur 660x6mm pour Herse BDT-7 - Disque en Acier au Bore à Trou Rond de 46mm",
        ar: "قرص محراث 660×6 ملم لمحراث BDT-7 - قرص من الفولاذ البوروني بفتحة مستديرة 46 ملم",
        ru: "Диск бороны 660x6 мм для бороны БДТ-7 - Диск из борированной стали с круглым отверстием 46 мм",
        pt: "Disco de Grade 660x6mm para Grade BDT-7 - Disco de Aço Boro com Furo Redondo de 46mm"
    },
    desc: {
        en: "Maximize your tillage efficiency with this premium 660x6mm disc blade, specifically engineered for BDT-7 heavy-duty disc harrows. Manufactured from high-grade boron steel, this disc offers exceptional wear resistance and a long service life, making it ideal for efficiently working various soil types. It features a precision 46mm round center hole for secure mounting. It serves as a reliable aftermarket replacement for OEM part numbers 660466-N-SP, 2011968, GM6-1905-26MR46, and PA300026, delivering original quality performance at a competitive price.",
        es: "Maximice su eficiencia de labranza con este disco de 660x6mm, diseñado específicamente para gradas pesadas BDT-7. Fabricado en acero al boro de alta calidad, ofrece una resistencia al desgaste excepcional. Cuenta con un agujero central redondo de 46mm para un montaje seguro. Es un reemplazo confiable para los números OEM 660466-N-SP, 2011968, GM6-1905-26MR46 y PA300026.",
        fr: "Maximisez votre efficacité de travail du sol avec ce disque de 660x6mm, conçu spécifiquement pour les pulvérisateurs lourds BDT-7. Fabriqué en acier au bore de haute qualité, il offre une résistance à l'usure exceptionnelle. Il dispose d'un trou central rond de 46 mm pour un montage sécurisé. C'est un remplacement fiable pour les numéros OEM 660466-N-SP, 2011968, GM6-1905-26MR46 et PA300026.",
        ar: "قم بزيادة كفاءة الحراثة إلى أقصى حد مع قرص 660×6 ملم، المصمم خصيصاً للمحاريث القرصية الثقيلة BDT-7. مصنوع من فولاذ البورون عالي الجودة، ويوفر مقاومة استثنائية للتآكل. يتميز بفتحة مركزية مستديرة 46 ملم لتركيب آمن. وهو بديل موثوق لأرقام OEM 660466-N-SP و2011968 وGM6-1905-26MR46 وPA300026.",
        ru: "Максимизируйте эффективность обработки почвы с этим диском 660x6 мм, специально разработанным для тяжелых дисковых борон БДТ-7. Изготовленный из высококачественной борированной стали, он обеспечивает исключительную износостойкость и долгий срок службы. Оснащен центральным круглым отверстием 46 мм для надежного крепления. Является надежной заменой оригинальным артикулам 660466-N-SP, 2011968, GM6-1905-26MR46 и PA300026.",
        pt: "Maximize sua eficiência de preparo do solo com este disco de 660x6mm, projetado especificamente para grades pesadas BDT-7. Fabricado em aço boro de alta qualidade, oferece resistência excepcional ao desgaste. Possui um furo central redondo de 46mm para montagem segura. É uma substituição confiável para os números OEM 660466-N-SP, 2011968, GM6-1905-26MR46 e PA300026."
    },
    features: {
        en: [
            "Direct aftermarket replacement for BDT-7 OEM part numbers: 660466-N-SP, 2011968, GM6-1905-26MR46, PA300026",
            "Manufactured from high-grade boron steel for superior wear resistance and extended lifespan",
            "6mm thickness provides enhanced strength and durability for heavy-duty applications",
            "Optimal 660mm (26 inch) diameter for efficient tillage across various soil types",
            "46mm round center hole for secure and stable mounting",
            "Compatible with BDT-7 heavy-duty disc harrows",
            "Precision-engineered for consistent soil penetration and mixing"
        ],
        es: [
            "Reemplazo directo para números OEM de BDT-7: 660466-N-SP, 2011968, GM6-1905-26MR46, PA300026",
            "Fabricado en acero al boro de alta calidad para una resistencia superior",
            "Grosor de 6mm para mayor fuerza y durabilidad en aplicaciones pesadas",
            "Diámetro óptimo de 660mm para labranza eficiente en varios suelos",
            "Agujero central redondo de 46mm para un montaje seguro y estable",
            "Compatible con gradas pesadas BDT-7",
            "Diseñado con precisión para una penetración y mezcla consistentes"
        ],
        fr: [
            "Remplacement direct pour les numéros OEM BDT-7 : 660466-N-SP, 2011968, GM6-1905-26MR46, PA300026",
            "Fabriqué en acier au bore de haute qualité pour une résistance supérieure",
            "Épaisseur de 6 mm pour une force et une durabilité accrues",
            "Diamètre optimal de 660 mm pour un travail du sol efficace",
            "Trou central rond de 46 mm pour un montage sécurisé et stable",
            "Compatible avec les pulvérisateurs lourds BDT-7",
            "Conçu avec précision pour une pénétration et un mélange constants"
        ],
        ar: [
            "بديل مباشر لأرقام قطع BDT-7 الأصلية: 660466-N-SP، 2011968، GM6-1905-26MR46، PA300026",
            "مصنوع من فولاذ البورون عالي الجودة لمقاومة تآكل فائقة وعمر أطول",
            "سمك 6 ملم يوفر قوة ومتانة معززة للتطبيقات الشاقة",
            "قطر مثالي 660 ملم لحراثة فعالة عبر أنواع التربة المختلفة",
            "فتحة مركزية مستديرة 46 ملم لتركيب آمن ومستقر",
            "متوافق مع المحاريث القرصية الثقيلة BDT-7",
            "مصمم بدقة لاختراق وخلط متسق للتربة"
        ],
        ru: [
            "Прямая замена оригинальным артикулам БДТ-7: 660466-N-SP, 2011968, GM6-1905-26MR46, PA300026",
            "Изготовлен из высококачественной борированной стали для превосходной износостойкости и долговечности",
            "Толщина 6 мм обеспечивает повышенную прочность для тяжелых условий работы",
            "Оптимальный диаметр 660 мм для эффективной обработки различных типов почв",
            "Круглое центральное отверстие 46 мм для надежного и стабильного крепления",
            "Совместим с тяжелыми дисковыми боронами БДТ-7",
            "Точная конструкция для стабильного проникновения и перемешивания почвы"
        ],
        pt: [
            "Substituição direta para números de peça OEM BDT-7: 660466-N-SP, 2011968, GM6-1905-26MR46, PA300026",
            "Fabricado em aço boro de alta qualidade para resistência superior ao desgaste e vida útil prolongada",
            "Espessura de 6mm proporciona força e durabilidade aprimoradas para aplicações pesadas",
            "Diâmetro ideal de 660mm para preparo eficiente em vários tipos de solo",
            "Furo central redondo de 46mm para montagem segura e estável",
            "Compatível com grades pesadas BDT-7",
            "Projetado com precisão para penetração e mistura consistentes do solo"
        ]
    },
    specs: {
        en: {
            "Product Type": "Disc Harrow Accessory / Disc Blade",
            "Machine Compatibility": "BDT-7 Heavy-Duty Disc Harrow",
            "OEM Reference Numbers": "660466-N-SP / 2011968 / GM6-1905-26MR46 / PA300026",
            "Diameter": "660 mm (26 inch)",
            "Thickness": "6 mm",
            "Mounting Hole": "Round, 46 mm",
            "Material": "Boron Steel",
            "Application": "Various soil types tillage"
        },
        es: {
            "Tipo de Producto": "Accesorio de Grada / Disco",
            "Compatibilidad": "Grada Pesada BDT-7",
            "Números OEM": "660466-N-SP / 2011968 / GM6-1905-26MR46 / PA300026",
            "Diámetro": "660 mm",
            "Grosor": "6 mm",
            "Agujero de Montaje": "Redondo, 46 mm",
            "Material": "Acero al Boro",
            "Aplicación": "Labranza de varios tipos de suelo"
        },
        fr: {
            "Type de Produit": "Accessoire de Pulvérisateur / Disque",
            "Compatibilité": "Pulvérisateur Lourd BDT-7",
            "Numéros OEM": "660466-N-SP / 2011968 / GM6-1905-26MR46 / PA300026",
            "Diamètre": "660 mm",
            "Épaisseur": "6 mm",
            "Trou de Montage": "Rond, 46 mm",
            "Matériau": "Acier au Bore",
            "Application": "Travail du sol de divers types"
        },
        ar: {
            "نوع المنتج": "ملحق محراث / قرص",
            "التوافق": "محراث قرصي ثقيل BDT-7",
            "أرقام OEM": "660466-N-SP / 2011968 / GM6-1905-26MR46 / PA300026",
            "القطر": "660 ملم",
            "السمك": "6 ملم",
            "فتحة التركيب": "مستديرة، 46 ملم",
            "المادة": "فولاذ البورون",
            "التطبيق": "حراثة أنواع التربة المختلفة"
        },
        ru: {
            "Тип товара": "Принадлежность бороны / Диск",
            "Совместимость": "Тяжелая дисковая борона БДТ-7",
            "Оригинальные номера": "660466-N-SP / 2011968 / GM6-1905-26MR46 / PA300026",
            "Диаметр": "660 мм",
            "Толщина": "6 мм",
            "Крепежное отверстие": "Круглое, 46 мм",
            "Материал": "Борированная сталь",
            "Применение": "Обработка различных типов почв"
        },
        pt: {
            "Tipo de Produto": "Acessório de Grade / Disco",
            "Compatibilidade": "Grade Pesada BDT-7",
            "Números OEM": "660466-N-SP / 2011968 / GM6-1905-26MR46 / PA300026",
            "Diâmetro": "660 mm",
            "Espessura": "6 mm",
            "Furo de Montagem": "Redondo, 46 mm",
            "Material": "Aço Boro",
            "Aplicação": "Preparo de vários tipos de solo"
        }
    },
    inquiry: {
        minOrder: "10 units",
        leadTime: "15-20 days",
        warranty: "12 months",
        moq: "10 units",
        shipping: "FOB Qingdao / CIF available",
        application: "Heavy-duty soil preparation, tillage for BDT-7 disc harrows",
        customization: "Bulk packaging options available. Please confirm your machine model and hole diameter before ordering."
    }
},
// ============================================================
//  🔧 配件 → Amazone/Lemken 轮毂总成 (Hub Assembly)
// ============================================================
{
    id: "PT-017", 
    category: "parts",
    subCategory: null,
    image: "/image/amazone-lemken-hub-assembly.jpg", // 请替换为你的真实图片路径
    name: {
        en: "Disc Harrow Hub Assembly for Amazone & Lemken - OEM 78201997-SP / 78107325",
        es: "Conjunto de Cubo para Grada de Discos Amazone y Lemken - OEM 78201997-SP / 78107325",
        fr: "Ensemble de Moyeu de Pulvérisateur pour Amazone & Lemken - OEM 78201997-SP / 78107325",
        ar: "مجموعة محور (Hub) للمحاريث القرصية Amazone و Lemken - OEM 78201997-SP / 78107325",
        ru: "Ступица диска для борон Amazone и Lemken - OEM 78201997-SP / 78107325",
        pt: "Conjunto de Cubo para Grade de Discos Amazone e Lemken - OEM 78201997-SP / 78107325"
    },
    desc: {
        en: "Ensure smooth and stable rotation for your tillage equipment with this high-quality Hub Assembly, manufactured by JINAN HECOTH. Engineered as a reliable replacement for Amazone and Lemken disc harrows and cultivators, this hub is made from high-strength steel to withstand rigorous field conditions. It guarantees a long service life and precise fitment. Directly replaces OEM part numbers 78201997-SP and 78107325, offering original performance and durability at an aftermarket price.",
        es: "Asegure una rotación suave y estable para su equipo con este conjunto de cubo de alta calidad, fabricado por JINAN HECOTH. Diseñado como un reemplazo confiable para gradas y cultivadores Amazone y Lemken, está hecho de acero de alta resistencia. Reemplaza directamente los números OEM 78201997-SP y 78107325.",
        fr: "Assurez une rotation fluide et stable de votre matériel avec cet ensemble de moyeu de haute qualité, fabriqué par JINAN HECOTH. Conçu comme un remplacement fiable pour les pulvérisateurs et cultivateurs Amazone et Lemken, il est fabriqué en acier à haute résistance. Remplace directement les numéros OEM 78201997-SP et 78107325.",
        ar: "اضمن دورانًا سلسًا ومستقرًا لمعداتك مع مجموعة المحور عالية الجودة هذه، المصنعة من قبل JINAN HECOTH. مصممة كبديل موثوق للمحاريث القرصية والمحاريث Amazone و Lemken، وهي مصنوعة من الفولاذ عالي القوة. تستبدل مباشرة أرقام OEM 78201997-SP و78107325.",
        ru: "Обеспечьте плавное и стабильное вращение вашей техники с этой высококачественной ступицей, произведенной JINAN HECOTH. Разработанная как надежная замена для дисковых борон и культиваторов Amazone и Lemken, она изготовлена из высокопрочной стали. Прямая замена оригинальным артикулам 78201997-SP и 78107325.",
        pt: "Garanta uma rotação suave e estável para seu equipamento com este conjunto de cubo de alta qualidade, fabricado pela JINAN HECOTH. Projetado como uma substituição confiável para grades e cultivadores Amazone e Lemken, é feito de aço de alta resistência. Substitui diretamente os números OEM 78201997-SP e 78107325."
    },
    features: {
        en: [
            "Direct aftermarket replacement for OEM part numbers: 78201997-SP / 78107325",
            "Compatible with Amazone and Lemken disc harrows and cultivators",
            "Manufactured from high-strength steel for maximum durability",
            "Ensures smooth and stable rotation of the disc blade",
            "Precision engineering for a perfect fit and long service life",
            "Weight: 4.31 kg for optimal structural integrity",
            "Designed by JINAN HECOTH to meet rigorous agricultural standards"
        ],
        es: [
            "Reemplazo directo para números OEM: 78201997-SP / 78107325",
            "Compatible con gradas y cultivadores Amazone y Lemken",
            "Fabricado en acero de alta resistencia para máxima durabilidad",
            "Asegura una rotación suave y estable del disco",
            "Ingeniería de precisión para un ajuste perfecto y larga vida útil",
            "Peso: 4.31 kg para una integridad estructural óptima",
            "Diseñado por JINAN HECOTH para cumplir con estrictos estándares agrícolas"
        ],
        fr: [
            "Remplacement direct pour les numéros OEM : 78201997-SP / 78107325",
            "Compatible avec les pulvérisateurs et cultivateurs Amazone et Lemken",
            "Fabriqué en acier à haute résistance pour une durabilité maximale",
            "Assure une rotation fluide et stable de la lame du disque",
            "Ingénierie de précision pour un ajustement parfait et une longue durée de vie",
            "Poids : 4,31 kg pour une intégrité structurelle optimale",
            "Conçu par JINAN HECOTH pour répondre aux normes agricoles rigoureuses"
        ],
        ar: [
            "بديل مباشر لأرقام OEM: 78201997-SP / 78107325",
            "متوافق مع المحاريث القرصية والمحاريث Amazone و Lemken",
            "مصنوع من الفولاذ عالي القوة لأقصى قدر من المتانة",
            "يضمن دورانًا سلسًا ومستقرًا لشفرة القرص",
            "هندسة دقيقة لملاءمة مثالية وعمر خدمة طويل",
            "الوزن: 4.31 كجم لسلامة هيكلية مثالية",
            "مصمم من قبل JINAN HECOTH لتلبية المعايير الزراعية الصارمة"
        ],
        ru: [
            "Прямая замена оригинальным артикулам: 78201997-SP / 78107325",
            "Совместимость с дисковыми боронами и культиваторами Amazone и Lemken",
            "Изготовлена из высокопрочной стали для максимальной долговечности",
            "Обеспечивает плавное и стабильное вращение диска",
            "Точная инженерия для идеальной посадки и долгого срока службы",
            "Вес: 4,31 кг для оптимальной структурной целостности",
            "Разработана JINAN HECOTH в соответствии со строгими сельскохозяйственными стандартами"
        ],
        pt: [
            "Substituição direta para números OEM: 78201997-SP / 78107325",
            "Compatível com grades e cultivadores Amazone e Lemken",
            "Fabricado em aço de alta resistência para durabilidade máxima",
            "Garante rotação suave e estável da lâmina do disco",
            "Engenharia de precisão para um ajuste perfeito e longa vida útil",
            "Peso: 4,31 kg para integridade estrutural ideal",
            "Projetado pela JINAN HECOTH para atender aos rigorosos padrões agrícolas"
        ]
    },
    specs: {
        en: {
            "Product Type": "Hub Assembly",
            "Manufacturer": "JINAN HECOTH",
            "Machine Compatibility": "Amazone & Lemken Disc Harrows and Cultivators",
            "OEM Reference Numbers": "78201997-SP / 78107325",
            "Material": "High-Strength Steel",
            "Weight": "4.31 kg"
        },
        es: {
            "Tipo de Producto": "Conjunto de Cubo",
            "Fabricante": "JINAN HECOTH",
            "Compatibilidad": "Gradas y Cultivadores Amazone y Lemken",
            "Números OEM": "78201997-SP / 78107325",
            "Material": "Acero de Alta Resistencia",
            "Peso": "4.31 kg"
        },
        fr: {
            "Type de Produit": "Ensemble de Moyeu",
            "Fabricant": "JINAN HECOTH",
            "Compatibilité": "Pulvérisateurs et Cultivateurs Amazone & Lemken",
            "Numéros OEM": "78201997-SP / 78107325",
            "Matériau": "Acier à Haute Résistance",
            "Poids": "4.31 kg"
        },
        ar: {
            "نوع المنتج": "مجموعة محور",
            "الشركة المصنعة": "JINAN HECOTH",
            "التوافق": "المحاريث القرصية والمحاريث Amazone و Lemken",
            "أرقام OEM": "78201997-SP / 78107325",
            "المادة": "فولاذ عالي القوة",
            "الوزن": "4.31 كجم"
        },
        ru: {
            "Тип товара": "Ступица в сборе",
            "Производитель": "JINAN HECOTH",
            "Совместимость": "Дисковые бороны и культиваторы Amazone и Lemken",
            "Оригинальные номера": "78201997-SP / 78107325",
            "Материал": "Высокопрочная сталь",
            "Вес": "4.31 кг"
        },
        pt: {
            "Tipo de Produto": "Conjunto de Cubo",
            "Fabricante": "JINAN HECOTH",
            "Compatibilidade": "Grades e Cultivadores Amazone e Lemken",
            "Números OEM": "78201997-SP / 78107325",
            "Material": "Aço de Alta Resistência",
            "Peso": "4,31 kg"
        }
    },
    inquiry: {
        minOrder: "10 units",
        leadTime: "15-20 days",
        warranty: "12 months",
        moq: "10 units",
        shipping: "FOB Qingdao / CIF available",
        application: "Replacement hub for Amazone and Lemken disc harrows and cultivators",
        customization: "Bulk packaging options available. Please verify your machine model and OEM number before ordering."
    }
},
// ============================================================
//  🚜 灌溉设备 → 195 风冷柴油机水泵组 (IR-005)
// ============================================================
{
    id: "IR-005", 
    category: "irrigation", // 请根据你的分类调整
    subCategory: null,
    image: "/image/irrigation-pump-195-aircooled.jpg", // 请替换为你的真实图片路径
    name: {
        en: "195 Air-Cooled Diesel Engine Water Pump - Portable River Water Irrigation for Small Farms",
        es: "Bomba de Agua con Motor Diésel Refrigerado por Aire 195 - Riego Portátil de Agua de Río para Pequeñas Granjas",
        fr: "Pompe à Eau à Moteur Diesel Refroidi par Air 195 - Irrigation Portative d'Eau de Rivière pour Petites Fermes",
        ar: "مضخة مياه بمحرك ديزل مبرد بالهواء 195 - ري محمول لمياه الأنهار للمزارع الصغيرة",
        ru: "Водяной насос с воздушным охлаждением 195 - Портативный полив из реки для небольших ферм",
        pt: "Bomba de Água com Motor Diesel Refrigerado a Ar 195 - Irrigação Portátil de Água de Rio para Pequenas Fazendas"
    },
    desc: {
        en: "Designed specifically for small-scale farms and cost-conscious buyers, this 195 Air-Cooled Diesel Engine Water Pump is the ultimate solution for drawing water from rivers and wells. Lightweight, highly portable, and incredibly easy to maintain, it is perfect for the African climate—no need to worry about freezing or adding coolant. While air-cooled engines are ideal for intermittent, short-burst operations, they provide highly cost-effective and reliable performance for small fields and daily irrigation tasks.",
        es: "Diseñada para granjas pequeñas, esta bomba de agua diésel 195 refrigerada por aire es la solución definitiva para extraer agua de ríos. Ligera, portátil y muy fácil de mantener, es perfecta para el clima africano. Ideal para operaciones intermitentes y altamente rentable para campos pequeños.",
        fr: "Conçue pour les petites fermes, cette pompe à eau diesel 195 refroidie par air est la solution ultime pour puiser l'eau des rivières. Légère, portable et très facile à entretenir, elle est parfaite pour le climat africain. Idéale pour les opérations intermittentes et très rentable pour les petits champs.",
        ar: "صُممت خصيصًا للمزارع الصغيرة، مضخة المياه بمحرك الديزل 195 المبرد بالهواء هي الحل الأمثل لسحب المياه من الأنهار والآبار. خفيفة الوزن وسهلة الصيانة للغاية، وهي مثالية للمناخ الأفريقي. توفر أداءً موثوقًا وفعالاً من حيث التكلفة للحقول الصغيرة.",
        ru: "Этот водяной насос с дизельным двигателем воздушного охлаждения 195, разработанный для небольших ферм, является идеальным решением для забора воды из рек. Легкий, портативный и очень простой в обслуживании, он идеально подходит для африканского климата. Обеспечивает экономичную и надежную работу для небольших полей.",
        pt: "Projetada para pequenas fazendas, esta bomba de água a diesel 195 refrigerada a ar é a solução definitiva para extrair água de rios. Leve, portátil e incrivelmente fácil de manter, é perfeita para o clima africano. Ideal para operações intermitentes e altamente econômica para pequenos campos."
    },
    features: {
        en: [
            "195 Air-Cooled Diesel Engine: Lightweight and highly portable, perfect for small plots of land.",
            "Cost-Effective Solution: Affordable price point without compromising on daily pumping needs.",
            "No Coolant Required: Perfect for hot climates and water-scarce areas; no risk of freezing or coolant leaks.",
            "Ideal for River Water: Powerful suction designed to efficiently draw water from rivers, streams, and shallow wells.",
            "Easy Maintenance: Simple structure makes it easy to repair and maintain locally.",
            "Intermittent Operation Ready: Heats up quickly and delivers strong short-burst power for daily irrigation tasks."
        ],
        es: [
            "Motor Diésel Refrigerado por Aire 195: Ligero y portátil, perfecto para pequeños terrenos.",
            "Solución Rentable: Precio asequible sin comprometer las necesidades diarias de bombeo.",
            "No Requiere Refrigerante: Perfecto para climas cálidos; sin riesgo de congelación o fugas.",
            "Ideal para Agua de Río: Succión potente diseñada para extraer agua de ríos y pozos poco profundos.",
            "Fácil Mantenimiento: Estructura simple que facilita la reparación local.",
            "Listo para Operación Intermitente: Se calienta rápidamente y ofrece una fuerte potencia para tareas diarias."
        ],
        fr: [
            "Moteur Diesel Refroidi par Air 195 : Léger et portable, parfait pour les petites parcelles.",
            "Solution Rentable : Prix abordable sans compromettre les besoins quotidiens de pompage.",
            "Aucun Liquide de Refroidissement Requis : Parfait pour les climats chauds ; pas de risque de fuite.",
            "Idéal pour l'Eau de Rivière : Aspiration puissante pour puiser l'eau des rivières et des puits.",
            "Entretien Facile : Structure simple pour une réparation locale facile.",
            "Prêt pour l'Opération Intermittente : Chauffe rapidement et offre une puissance puissante pour les tâches quotidiennes."
        ],
        ar: [
            "محرك ديزل مبرد بالهواء 195: خفيف الوزن ومحمول للغاية، مثالي للمساحات الصغيرة.",
            "حل فعال من حيث التكلفة: سعر مناسب دون المساس باحتياجات الضخ اليومية.",
            "لا يتطلب مبردًا: مثالي للمناخات الحارة والمناطق التي تعاني من ندرة المياه.",
            "مثالي لمياه الأنهار: شفط قوي مصمم لسحب المياه من الأنهار والآبار الضحلة.",
            "سهولة الصيانة: هيكل بسيط يسهل إصلاحه محليًا.",
            "جاهز للتشغيل المتقطع: يسخن بسرعة ويوفر طاقة قوية لمهام الري اليومية."
        ],
        ru: [
            "Дизельный двигатель воздушного охлаждения 195: Легкий и портативный, идеально подходит для небольших участков.",
            "Экономичное решение: Доступная цена без ущерба для ежедневных потребностей в перекачке.",
            "Не требует охлаждающей жидкости: Идеально подходит для жаркого климата.",
            "Идеально для речной воды: Мощное всасывание для забора воды из рек и неглубоких колодцев.",
            "Простое обслуживание: Простая конструкция облегчает местный ремонт.",
            "Готов к прерывистой работе: Быстро нагревается и выдает мощную кратковременную мощность."
        ],
        pt: [
            "Motor Diesel Refrigerado a Ar 195: Leve e altamente portátil, perfeito para pequenos terrenos.",
            "Solução Econômica: Preço acessível sem comprometer as necessidades diárias de bombeamento.",
            "Não Requer Refrigerante: Perfeito para climas quentes; sem risco de congelamento ou vazamentos.",
            "Ideal para Água de Rio: Sucção potente projetada para extrair água de rios e poços rasos.",
            "Fácil Manutenção: Estrutura simples facilita o reparo local.",
            "Pronto para Operação Intermitente: Aquece rapidamente e oferece potência forte para tarefas diárias."
        ]
    },
    specs: {
        en: {
            "Product Type": "Portable Water Pump",
            "Engine Type": "195 Air-Cooled Diesel Engine",
            "Best Use Case": "Intermittent pumping from rivers and shallow wells",
            "Target Market": "Small-scale farms, cost-sensitive buyers",
            "Advantage": "Lightweight, no coolant needed, low maintenance",
            "Operation Style": "Short-duration, high-efficiency tasks"
        },
        es: {
            "Tipo de Producto": "Bomba de Agua Portátil",
            "Tipo de Motor": "Motor Diésel Refrigerado por Aire 195",
            "Mejor Uso": "Bombeo intermitente de ríos y pozos",
            "Mercado Objetivo": "Pequeñas granjas, compradores sensibles al precio",
            "Ventaja": "Ligera, sin refrigerante, bajo mantenimiento",
            "Estilo de Operación": "Tareas de corta duración y alta eficiencia"
        },
        fr: {
            "Type de Produit": "Pompe à Eau Portative",
            "Type de Moteur": "Moteur Diesel Refroidi par Air 195",
            "Meilleure Utilisation": "Pompage intermittent des rivières et puits",
            "Marché Cible": "Petites fermes, acheteurs sensibles au prix",
            "Avantage": "Léger, sans liquide de refroidissement, faible entretien",
            "Style d'Opération": "Tâches de courte durée et à haute efficacité"
        },
        ar: {
            "نوع المنتج": "مضخة مياه محمولة",
            "نوع المحرك": "محرك ديزل مبرد بالهواء 195",
            "أفضل استخدام": "الضخ المتقطع من الأنهار والآبار",
            "السوق المستهدف": "المزارع الصغيرة، المشترون الحساسون للسعر",
            "الميزة": "خفيفة الوزن، لا تحتاج إلى مبرد، صيانة منخفضة",
            "نمط التشغيل": "مهام قصيرة المدة وعالية الكفاءة"
        },
        ru: {
            "Тип продукта": "Портативный водяной насос",
            "Тип двигателя": "Дизельный двигатель воздушного охлаждения 195",
            "Лучшее применение": "Прерывистая перекачка из рек и неглубоких колодцев",
            "Целевой рынок": "Небольшие фермы, покупатели, чувствительные к цене",
            "Преимущество": "Легкий, не требует охлаждающей жидкости, простое обслуживание",
            "Стиль работы": "Кратковременные высокоэффективные задачи"
        },
        pt: {
            "Tipo de Produto": "Bomba de Água Portátil",
            "Tipo de Motor": "Motor Diesel Refrigerado a Ar 195",
            "Melhor Uso": "Bombeamento intermitente de rios e poços",
            "Mercado Alvo": "Pequenas fazendas, compradores sensíveis ao preço",
            "Vantagem": "Leve, sem refrigerante, baixa manutenção",
            "Estilo de Operação": "Tarefas de curta duração e alta eficiência"
        }
    },
    inquiry: {
        minOrder: "1 unit",
        leadTime: "15-25 days",
        warranty: "12 months",
        moq: "1 unit",
        shipping: "FOB Qingdao / CIF available",
        application: "River water pumping, small field irrigation, water transfer",
        customization: "Customized pipe fittings and hose lengths available."
    }
},
// ============================================================
//  🔧 配件 → 拖拉机农机传动轴 / 万向节 (PTO Drive Shaft)
// ============================================================
{
    id: "PT-018", 
    category: "parts",
    subCategory: null,
    image: "/image/pto-drive-shaft-cardan.jpg", // 请替换为你的真实图片路径（建议用你发的实物图）
    name: {
        en: "Heavy-Duty PTO Drive Shaft (T1-T10 Series) - Agricultural Cardan Shaft for Tractor Implements",
        es: "Eje Cardán de Transmisión PTO para Tractores (Serie T1-T10) - Eje Agrícola de Alta Resistencia",
        fr: "Arbre de Transmission à Cardan PTO Renforcé (Série T1-T10) - Arbre Agricole pour Tracteur",
        ar: "عمود نقل الحركة (PTO) للخدمة الشاقة (سلسلة T1-T10) - عمود كردان زراعي للجرارات",
        ru: "Карданный вал отбора мощности (PTO) (Серия T1-T10) - Сельскохозяйственный вал для тракторов",
        pt: "Eixo Cardan de Transmissão PTO Pesado (Série T1-T10) - Eixo Agrícola para Trator"
    },
    desc: {
        en: "Connect your tractor's Power Take-Off (PTO) to various agricultural implements with our premium T1-T10 Series Agricultural Cardan Shafts. Engineered for maximum durability and power transmission efficiency, these drive shafts feature high-quality universal joints and precision-machined splined yokes (including lemon, triangle, and star profiles) to ensure a perfect fit. Available in multiple cross sizes (from 22*54 to 41*118) to handle operating torques ranging from 12 kW to 106 kW at 540 rpm. Built to withstand harsh field conditions, ensuring your rotary tillers, balers, and mowers run smoothly and safely.",
        es: "Conecte la Toma de Fuerza (PTO) de su tractor a varios implementos agrícolas con nuestros ejes cardán de la Serie T1-T10. Diseñados para máxima durabilidad, cuentan con cruces de alta calidad y horquillas estriadas de precisión (perfiles de limón, triángulo y estrella). Disponibles en múltiples tamaños para soportar pares de 12 kW a 106 kW a 540 rpm.",
        fr: "Connectez la prise de force (PTO) de votre tracteur à divers outils agricoles avec nos arbres à cardan agricoles de la série T1-T10. Conçus pour une durabilité maximale, ils disposent de croisillons de haute qualité et de chapes cannelées de précision (profils citron, triangle et étoile). Disponibles en plusieurs tailles pour supporter des couples de 12 kW à 106 kW à 540 tr/min.",
        ar: "قم بتوصيل مأخذ الطاقة (PTO) في جرارك بمختلف الأدوات الزراعية باستخدام أعمدة الكردان الزراعية من سلسلة T1-T10. مصممة لأقصى قدر من المتانة، وتتميز بمفاصل عالمية عالية الجودة ومحاور مشققة دقيقة. متوفرة بأحجام متعددة لتحمل عزم دوران يتراوح من 12 كيلوواط إلى 106 كيلوواط عند 540 دورة في الدقيقة.",
        ru: "Соедините вал отбора мощности (PTO) вашего трактора с различными сельскохозяйственными орудиями с помощью наших карданных валов серии T1-T10. Разработанные для максимальной долговечности, они оснащены высококачественными крестовинами и шлицевыми вилками (профили лимон, треугольник, звезда). Доступны различные размеры для передачи крутящего момента от 12 кВт до 106 кВт при 540 об/мин.",
        pt: "Conecte a Tomada de Força (PTO) do seu trator a vários implementos agrícolas com nossos eixos cardan agrícolas da Série T1-T10. Projetados para durabilidade máxima, possuem juntas universais de alta qualidade e garfos estriados de precisão (perfis limão, triângulo e estrela). Disponíveis em vários tamanhos para suportar torques de 12 kW a 106 kW a 540 rpm."
    },
    features: {
        en: [
            "Complete Series Available: T1, T2, T3, T4, T5, T6, T7, T7N, T8, T38, T9, T10 to fit various tractor horsepower.",
            "Multiple Cross Sizes: Ranging from 22*54mm (T1) up to 41*118mm (T10) for heavy-duty applications.",
            "Versatile Splined Yokes: Available in various profiles (lemon, triangle, star, etc.) to perfectly match your implement's gearbox.",
            "High Torque Capacity: Withstands operating torque up to 1905 Nm at 540 rpm (T10 series).",
            "Precision Engineering: Manufactured with high-grade steel for maximum wear resistance and long service life.",
            "Safety & Reliability: Designed to transmit power smoothly while absorbing shocks and misalignment.",
            "Easy Replacement: Standard dimension interfaces (2, 3, 4, 5, 6, 7, 8) for quick installation."
        ],
        es: [
            "Serie completa disponible: T1 a T10 para adaptarse a varios caballos de fuerza.",
            "Múltiples tamaños de cruz: Desde 22*54mm (T1) hasta 41*118mm (T10).",
            "Horquillas estriadas versátiles: Perfiles de limón, triángulo, estrella, etc.",
            "Alta capacidad de par: Soporta hasta 1905 Nm a 540 rpm (serie T10).",
            "Ingeniería de precisión: Acero de alta calidad para máxima resistencia al desgaste.",
            "Seguridad y fiabilidad: Transmisión suave de potencia y absorción de impactos.",
            "Reemplazo fácil: Interfaces de dimensiones estándar para una instalación rápida."
        ],
        fr: [
            "Série complète disponible : T1 à T10 pour s'adapter à divers chevaux.",
            "Plusieurs tailles de croisillons : De 22*54mm (T1) à 41*118mm (T10).",
            "Chapes cannelées polyvalentes : Profils citron, triangle, étoile, etc.",
            "Haute capacité de couple : Résiste jusqu'à 1905 Nm à 540 tr/min (série T10).",
            "Ingénierie de précision : Acier de haute qualité pour une résistance maximale à l'usure.",
            "Sécurité et fiabilité : Transmission de puissance fluide et absorption des chocs.",
            "Remplacement facile : Interfaces aux dimensions standard pour une installation rapide."
        ],
        ar: [
            "السلسلة الكاملة متوفرة: T1 إلى T10 لتناسب قوى الجرارات المختلفة.",
            "أحجام مفاصل متعددة: من 22*54 ملم (T1) إلى 41*118 ملم (T10).",
            "محاور مشققة متعددة الاستخدامات: ملفات تعريف الليمون والمثلث والنجمة.",
            "سعة عزم دوران عالية: تتحمل حتى 1905 نيوتن متر عند 540 دورة في الدقيقة.",
            "هندسة دقيقة: فولاذ عالي الجودة لأقصى مقاومة للتآكل.",
            "الأمان والموثوقية: نقل سلس للطاقة وامتصاص الصدمات.",
            "استبدال سهل: واجهات بأبعاد قياسية لتركيب سريع."
        ],
        ru: [
            "Доступна полная серия: от T1 до T10 для различной мощности тракторов.",
            "Различные размеры крестовин: от 22*54 мм (T1) до 41*118 мм (T10).",
            "Универсальные шлицевые вилки: профили лимон, треугольник, звезда и др.",
            "Высокий крутящий момент: выдерживает до 1905 Нм при 540 об/мин (серия T10).",
            "Точная инженерия: высококачественная сталь для максимальной износостойкости.",
            "Безопасность и надежность: плавная передача мощности и поглощение ударов.",
            "Простая замена: стандартные размеры для быстрой установки."
        ],
        pt: [
            "Série completa disponível: T1 a T10 para adaptar-se a vários cavalos de potência.",
            "Vários tamanhos de cruzeta: De 22*54mm (T1) a 41*118mm (T10).",
            "Garfos estriados versáteis: Perfis limão, triângulo, estrela, etc.",
            "Alta capacidade de torque: Suporta até 1905 Nm a 540 rpm (série T10).",
            "Engenharia de precisão: Aço de alta qualidade para máxima resistência ao desgaste.",
            "Segurança e confiabilidade: Transmissão suave de potência e absorção de choques.",
            "Substituição fácil: Interfaces de dimensões padrão para instalação rápida."
        ]
    },
    specs: {
        en: {
            "Product Type": "PTO Drive Shaft (Agricultural Cardan Shaft)",
            "Available Series": "T1, T2, T3, T4, T5, T6, T7, T7N, T8, T38, T9, T10",
            "Cross Sizes Range": "22*54mm to 41*118mm",
            "Splined Yoke Options": "Lemon, Triangle, Star, and custom profiles",
            "Operating Torque (540rpm)": "12 kW to 106 kW (16 HP to 145 HP)",
            "Operating Torque (1000rpm)": "18 kW to 170 kW (25 HP to 230 HP)",
            "Max Torque (Nm)": "210 Nm (T1) to 1905 Nm (T10)",
            "Max Power (MP)": "320 Nm to 3500 Nm",
            "Application": "Rotary tillers, balers, mowers, spreaders, and other PTO-driven implements"
        },
        es: {
            "Tipo de Producto": "Eje Cardán Agrícola (PTO)",
            "Series Disponibles": "T1 a T10",
            "Tamaños de Cruz": "22*54mm a 41*118mm",
            "Opciones de Horquilla": "Limón, Triángulo, Estrella",
            "Par de Operación (540rpm)": "12 kW a 106 kW",
            "Par de Operación (1000rpm)": "18 kW a 170 kW",
            "Par Máximo (Nm)": "210 Nm a 1905 Nm",
            "Aplicación": "Fresadoras, empacadoras, segadoras y otros implementos PTO"
        },
        fr: {
            "Type de Produit": "Arbre à Cardan Agricole (PTO)",
            "Séries Disponibles": "T1 à T10",
            "Tailles de Croisillons": "22*54mm à 41*118mm",
            "Options de Chape": "Citron, Triangle, Étoile",
            "Couple de Fonctionnement (540tr/min)": "12 kW à 106 kW",
            "Couple de Fonctionnement (1000tr/min)": "18 kW à 170 kW",
            "Couple Max (Nm)": "210 Nm à 1905 Nm",
            "Application": "Fraiseuses, presse-ballles, faucheuses et autres outils PTO"
        },
        ar: {
            "نوع المنتج": "عمود كردان زراعي (PTO)",
            "السلاسل المتوفرة": "T1 إلى T10",
            "أحجام المفاصل": "22*54 ملم إلى 41*118 ملم",
            "خيارات المحور المشقوق": "ليمون، مثلث، نجمة",
            "عزم التشغيل (540 دورة)": "12 كيلوواط إلى 106 كيلوواط",
            "عزم التشغيل (1000 دورة)": "18 كيلوواط إلى 170 كيلوواط",
            "أقصى عزم (نيوتن متر)": "210 إلى 1905 نيوتن متر",
            "التطبيق": "آلات الحراثة، المكابس، الجزازات، والمعدات الأخرى"
        },
        ru: {
            "Тип продукта": "Карданный вал (PTO)",
            "Доступные серии": "T1 - T10",
            "Размеры крестовин": "22*54мм - 41*118мм",
            "Типы вилок": "Лимон, Треугольник, Звезда",
            "Крутящий момент (540 об/мин)": "12 кВт - 106 кВт",
            "Крутящий момент (1000 об/мин)": "18 кВт - 170 кВт",
            "Макс. момент (Нм)": "210 Нм - 1905 Нм",
            "Применение": "Фрезы, пресс-подборщики, косилки и др. орудия"
        },
        pt: {
            "Tipo de Produto": "Eixo Cardan Agrícola (PTO)",
            "Séries Disponíveis": "T1 a T10",
            "Tamanhos de Cruzeta": "22*54mm a 41*118mm",
            "Opções de Garfo": "Limão, Triângulo, Estrela",
            "Torque de Operação (540rpm)": "12 kW a 106 kW",
            "Torque de Operação (1000rpm)": "18 kW a 170 kW",
            "Torque Máximo (Nm)": "210 Nm a 1905 Nm",
            "Aplicação": "Fresadoras, enfardadeiras, ceifeiras e outros implementos"
        }
    },
    inquiry: {
        minOrder: "10 units",
        leadTime: "15-25 days",
        warranty: "12 months",
        moq: "5 units",
        shipping: "FOB Qingdao / CIF available",
        application: "Agricultural machinery power transmission",
        customization: "Please provide your tractor's PTO power (HP) and the implement's spline type (e.g., 6-spline, 8-spline) for precise matching. Custom lengths are available."
    }
},// ============================================================
//  🔧 配件 → 耙齿 / 贝尔矛 (Cultivator Tines & Points)
// ============================================================
{
    id: "PT-019", 
    category: "parts",
    subCategory: null,
    image: "/image/cultivator-tines-bellota.jpg", // 请替换为你的真实图片路径（建议拼图展示几种热门型号）
    name: {
        en: "Premium Cultivator Tines & Sweep Points - Bellota Style Forged Tines (HTDZ Series)",
        es: "Púas y Puntas de Cultivador Premium - Púas Forjadas Estilo Bellota (Serie HTDZ)",
        fr: "Dents et Pointes de Cultivateur Premium - Dents Forgées Style Bellota (Série HTDZ)",
        ar: "أسنان ونقاط محاريث متميزة - أسنان مزورة بنمط بيلوتا (سلسلة HTDZ)",
        ru: "Высококачественные лапы и наконечники культиватора - Кованые лапы Bellota (Серия HTDZ)",
        pt: "Hastes e Pontas de Cultivador Premium - Hastes Forjadas Estilo Bellota (Série HTDZ)"
    },
    desc: {
        en: "Upgrade your tillage equipment with our comprehensive HTDZ series of high-wear cultivator tines and sweep points (commonly known as Bellota points). Manufactured from forged high-carbon steel and subjected to strict heat treatment, these tines offer exceptional wear resistance, structural toughness, and a precise fit. Available in a wide variety of configurations—including Z-type, straight, curved, and V-shaped—as well as various tip designs (straight, conical, diamond). Whether you need exact OEM replacements or custom sizes for your cultivators and subsoilers, our extensive catalog ensures you find the perfect match for your soil conditions.",
        es: "Mejore su equipo de labranza con nuestra serie HTDZ de púas y puntas de cultivador de alto desgaste (conocidas como puntas Bellota). Fabricadas en acero al carbono forjado con estricto tratamiento térmico, ofrecen una resistencia excepcional. Disponibles en varios diseños: tipo Z, rectas, curvas y en V.",
        fr: "Améliorez votre matériel avec notre série HTDZ de dents et pointes de cultivateur (communément appelées pointes Bellota). Fabriquées en acier au carbone forgé et soumises à un traitement thermique strict, elles offrent une résistance à l'usure exceptionnelle. Disponibles en modèles Z, droits, courbés et en V.",
        ar: "قم بترقية معدات الحراثة الخاصة بك مع سلسلة HTDZ الشاملة من أسنان ونقاط المحاريث عالية التآكل (المعروفة باسم نقاط بيلوتا). مصنوعة من الفولاذ الكربوني المزور وخاضعة لمعالجة حرارية صارمة، وتوفر مقاومة استثنائية للتآكل. متوفرة بتكوينات متعددة: نوع Z، مستقيم، منحني، وعلى شكل V.",
        ru: "Модернизируйте свою технику с помощью нашей обширной серии HTDZ высокоизносостойких лап и наконечников культиватора (известных как наконечники Bellota). Изготовленные из кованой высокоуглеродистой стали и прошедшие строгую термообработку, они обеспечивают исключительную износостойкость. Доступны Z-образные, прямые, изогнутые и V-образные модели.",
        pt: "Atualize seu equipamento com nossa série HTDZ de hastes e pontas de cultivador de alto desgaste (conhecidas como pontas Bellota). Fabricadas em aço carbono forjado e submetidas a rigoroso tratamento térmico, oferecem resistência excepcional. Disponíveis em modelos Z, retos, curvos e em V."
    },
    features: {
        en: [
            "Comprehensive HTDZ Series: Over 30 standard models (HTDZ001 to HTDZ030) to fit various brands of cultivators and tillers.",
            "Superior Material: Forged from high-carbon steel for maximum strength and impact resistance.",
            "Extended Service Life: Strict heat treatment ensures optimal hardness and wear resistance in abrasive soils.",
            "Multiple Shapes Available: Z-type, Straight (直耙齿), Curved (弯耙齿), and V-type to meet different tillage requirements.",
            "Varied Tip Designs: Straight, Conical, Diamond, and specialized '打捆针' (Baler Needle) shapes.",
            "Precision Fit: Strict dimensional tolerances (Φ, L, F, D) ensure easy installation and secure locking.",
            "OEM & Aftermarket Compatibility: Perfect replacement for standard European and global cultivator implements."
        ],
        es: [
            "Serie HTDZ completa: Más de 30 modelos estándar (HTDZ001 a HTDZ030).",
            "Material superior: Acero al carbono forjado para máxima resistencia al impacto.",
            "Vida útil prolongada: Tratamiento térmico estricto para una dureza óptima.",
            "Múltiples formas: Tipo Z, Recta, Curva y Tipo V.",
            "Diseños de punta variados: Recta, Cónica, Diamante.",
            "Ajuste de precisión: Tolerancias dimensionales estrictas.",
            "Compatibilidad OEM: Reemplazo perfecto para implementos globales."
        ],
        fr: [
            "Série HTDZ complète : Plus de 30 modèles standard (HTDZ001 à HTDZ030).",
            "Matériau supérieur : Acier au carbone forgé pour une résistance maximale aux chocs.",
            "Durée de vie prolongée : Traitement thermique strict pour une dureté optimale.",
            "Formes multiples : Type Z, Droite, Courbée et Type V.",
            "Conceptions de pointe variées : Droite, Conique, Diamant.",
            "Ajustement de précision : Tolérances dimensionnelles strictes.",
            "Compatibilité OEM : Remplacement parfait pour les outils mondiaux."
        ],
        ar: [
            "سلسلة HTDZ الشاملة: أكثر من 30 نموذجًا قياسيًا (HTDZ001 إلى HTDZ030).",
            "مادة فائقة: فولاذ كربوني مزور لأقصى قدر من القوة ومقاومة الصدمات.",
            "عمر خدمة أطول: معالجة حرارية صارمة تضمن الصلابة المثلى.",
            "أشكال متعددة متاحة: نوع Z، مستقيم، منحني، ونوع V.",
            "تصاميم طرف متنوعة: مستقيم، مخروطي، ماسي.",
            "ملاءمة دقيقة: تفاوتات أبعاد صارمة.",
            "توافق OEM: بديل مثالي للمعدات العالمية."
        ],
        ru: [
            "Обширная серия HTDZ: Более 30 стандартных моделей (от HTDZ001 до HTDZ030).",
            "Превосходный материал: Кованая высокоуглеродистая сталь для максимальной прочности.",
            "Увеличенный срок службы: Строгая термообработка обеспечивает оптимальную твердость.",
            "Различные формы: Z-образные, прямые, изогнутые и V-образные.",
            "Разнообразные конструкции наконечников: прямые, конические, ромбовидные.",
            "Точная посадка: Строгие допуски размеров.",
            "Совместимость с OEM: Идеальная замена для глобальных орудий."
        ],
        pt: [
            "Série HTDZ abrangente: Mais de 30 modelos padrão (HTDZ001 a HTDZ030).",
            "Material superior: Aço carbono forjado para resistência máxima ao impacto.",
            "Vida útil prolongada: Tratamento térmico rigoroso para dureza ideal.",
            "Várias formas disponíveis: Tipo Z, Reta, Curva e Tipo V.",
            "Designs de ponta variados: Reta, Cônica, Diamante.",
            "Ajuste de precisão: Tolerâncias dimensionais rigorosas.",
            "Compatibilidade OEM: Substituição perfeita para implementos globais."
        ]
    },
    specs: {
        en: {
            "Product Type": "Cultivator Tines / Sweep Points / Bellota Points",
            "Material": "Forged High-Carbon Steel",
            "Available Models": "HTDZ001 to HTDZ030",
            "Shape Types": "Z-type, Straight, Curved, V-type",
            "Tip Types": "Straight, Conical, Diamond, Baler Needle",
            "Dimensions Key": "Φ (Thickness/Shaft Dia), L (Length), F (Width), D (Mounting Hole)",
            "Application": "Cultivators, chisel plows, subsoilers, tillage equipment"
        },
        es: {
            "Tipo de Producto": "Púas / Puntas de Cultivador",
            "Material": "Acero al Carbono Forjado",
            "Modelos Disponibles": "HTDZ001 a HTDZ030",
            "Tipos de Forma": "Tipo Z, Recta, Curva, Tipo V",
            "Tipos de Punta": "Recta, Cónica, Diamante",
            "Dimensiones Clave": "Φ (Espesor), L (Longitud), F (Ancho), D (Agujero)",
            "Aplicación": "Cultivadores, cinceles, subsoladores"
        },
        fr: {
            "Type de Produit": "Dents / Pointes de Cultivateur",
            "Matériau": "Acier au Carbone Forgé",
            "Modèles Disponibles": "HTDZ001 à HTDZ030",
            "Types de Forme": "Type Z, Droite, Courbée, Type V",
            "Types de Pointe": "Droite, Conique, Diamant",
            "Dimensions Clés": "Φ (Épaisseur), L (Longueur), F (Largeur), D (Trou)",
            "Application": "Cultivateurs, socs, sous-soleuses"
        },
        ar: {
            "نوع المنتج": "أسنان / نقاط محاريث",
            "المادة": "فولاذ كربوني مزور",
            "الموديلات المتوفرة": "HTDZ001 إلى HTDZ030",
            "أنواع الشكل": "نوع Z، مستقيم، منحني، نوع V",
            "أنواع الطرف": "مستقيم، مخروطي، ماسي",
            "الأبعاد الرئيسية": "Φ (السمك)، L (الطول)، F (العرض)، D (فتحة التركيب)",
            "التطبيق": "المحاريث، المحاريث الحفارة، آلات الحراثة"
        },
        ru: {
            "Тип продукта": "Лапы / Наконечники культиватора",
            "Материал": "Кованая высокоуглеродистая сталь",
            "Доступные модели": "HTDZ001 - HTDZ030",
            "Типы форм": "Z-образные, прямые, изогнутые, V-образные",
            "Типы наконечников": "Прямые, конические, ромбовидные",
            "Ключевые размеры": "Φ (Толщина), L (Длина), F (Ширина), D (Отверстие)",
            "Применение": "Культиваторы, чизельные плуги, глубокорыхлители"
        },
        pt: {
            "Tipo de Produto": "Hastes / Pontas de Cultivador",
            "Material": "Aço Carbono Forjado",
            "Modelos Disponíveis": "HTDZ001 a HTDZ030",
            "Tipos de Forma": "Tipo Z, Reta, Curva, Tipo V",
            "Tipos de Ponta": "Reta, Cônica, Diamante",
            "Dimensões Chave": "Φ (Espessura), L (Comprimento), F (Largura), D (Furo)",
            "Aplicação": "Cultivadores, escarificadores, subsoladores"
        }
    },
    inquiry: {
        minOrder: "50 units",
        leadTime: "15-25 days",
        warranty: "6 months (wear parts)",
        moq: "50 units",
        shipping: "FOB Qingdao / CIF available",
        application: "Soil preparation, weeding, subsoiling",
        customization: "We offer over 30 standard HTDZ models. Please provide the model number (e.g., HTDZ001) or the exact dimensions (Φ, L, F, D) from your old tine for accurate quotation."
    }
},
// ============================================================
//  🌾 农机具 → 微耕机 (Gasoline Mini Tiller)
// ============================================================
{
    id: "FM-001", 
    category: "farm-machinery",
    subCategory: "tillage", // 或者你可以新建一个 "garden-tools" 分类
    image: "/image/gasoline-mini-tiller-series.jpg", // 请替换为你的真实图片路径（建议用拼图）
    name: {
        en: "Gasoline Mini Tiller Series - Chain Drive Rotary Tiller for Garden & Farm",
        es: "Serie de Motocultores a Gasolina - Fresadora Rotativa de Transmisión por Cadena para Jardín y Granja",
        fr: "Série de Motoculteurs à Essence - Fraise Rotative à Entraînement par Chaîne pour Jardin et Ferme",
        ar: "سلسلة آلات الحراثة الصغيرة بالبنزين - محراث دوار بناقل حركة سلسلي للحدائق والمزارع",
        ru: "Серия бензиновых мотоблоков - Ротационная фреза с цепным приводом для сада и фермы",
        pt: "Série de Motocultivadores a Gasolina - Enxada Rotativa com Transmissão por Corrente para Jardim e Fazenda"
    },
    desc: {
        en: "Take the hard work out of gardening and small-scale farming with our versatile Gasoline Mini Tiller Series. Featuring a robust chain drive transmission and powerful 150F/170F gasoline engines, these tillers are designed for durability and high performance. With an adjustable handle and a tilling width of up to 920mm, they easily break up hard soil, preparing perfect seedbeds for your crops. Choose from 5 distinct models (Standard, Sloping Column, Aluminum Gearbox, Bee King, and Heavy-Duty) to match your specific soil conditions and budget.",
        es: "Facilite el trabajo en su jardín con nuestra Serie de Motocultores a Gasolina. Con transmisión por cadena y motores de 150F/170F, están diseñados para alto rendimiento. Ancho de labranza de hasta 920mm, ideal para preparar camas de siembra perfectas. Elija entre 5 modelos distintos según sus necesidades.",
        fr: "Facilitez le travail de votre jardin avec notre Série de Motoculteurs à Essence. Dotés d'une transmission par chaîne et de moteurs 150F/170F, ils sont conçus pour la performance. Largeur de travail jusqu'à 920mm, idéal pour préparer des lits de semences parfaits. Choisissez parmi 5 modèles distincts selon vos besoins.",
        ar: "سهل العمل الشاق في البستنة مع سلسلة آلات الحراثة الصغيرة بالبنزين. تتميز بناقل حركة سلسلي قوي ومحركات بنزين 150F/170F، وهي مصممة للأداء العالي. عرض حراثة يصل إلى 920 ملم، مثالي لإعداد أحواض البذور المثالية. اختر من بين 5 موديلات مختلفة لتناسب احتياجاتك.",
        ru: "Облегчите тяжелую работу в саду с нашей серией бензиновых мотоблоков. Оснащенные надежным цепным приводом и мощными двигателями 150F/170F, они обеспечивают высокую производительность. Ширина обработки до 920 мм идеальна для подготовки идеальных грядок. Выберите одну из 5 моделей в соответствии с вашими потребностями.",
        pt: "Facilite o trabalho duro na jardinagem com nossa Série de Motocultivadores a Gasolina. Com transmissão por corrente e motores 150F/170F, são projetados para alto desempenho. Largura de cultivo de até 920mm, ideal para preparar canteiros perfeitos. Escolha entre 5 modelos distintos de acordo com suas necessidades."
    },
    features: {
        en: [
            "Robust Chain Drive System: Ensures reliable power transmission and durability in tough soil.",
            "Powerful Engine Options: Equipped with 150F (4.1kW) or 170F (5.3kW) gasoline engines for efficient tilling.",
            "Adjustable Tilling Width: Standard models offer 920mm width; compact model offers 480mm for narrow spaces.",
            "Deep Tilling Capability: Achieves a tilling depth of ≥100mm, perfect for breaking hard soil.",
            "5 Customizable Models: Choose from Gasoline Standard, Sloping Column, Aluminum Gearbox, Bee King, or Premium models based on your terrain.",
            "User-Friendly Design: Hand start mechanism with adjustable horizontal and vertical handles for operator comfort.",
            "Heavy-Duty Tires: Solid tires (350-6) or Pneumatic tires (400-8) for excellent traction on various terrains."
        ],
        es: [
            "Sistema de transmisión por cadena robusto para suelos duros.",
            "Opciones de motor: 150F (4.1kW) o 170F (5.3kW) a gasolina.",
            "Ancho de labranza ajustable: 920mm estándar, 480mm para espacios estrechos.",
            "Profundidad de labranza ≥100mm.",
            "5 modelos personalizables: Estándar, Columna Inclinada, Caja de Aluminio, Bee King, Premium.",
            "Arranque manual con manillar ajustable horizontal y verticalmente.",
            "Neumáticos sólidos (350-6) o neumáticos (400-8) para various terrenos."
        ],
        fr: [
            "Système d'entraînement par chaîne robuste pour les sols durs.",
            "Options de moteur : 150F (4.1kW) ou 170F (5.3kW) à essence.",
            "Largeur de travail réglable : 920mm standard, 480mm pour les espaces étroits.",
            "Profondeur de travail ≥100mm.",
            "5 modèles personnalisables : Standard, Colonne Inclinée, Boîte en Aluminium, Bee King, Premium.",
            "Démarrage manuel avec guidon réglable horizontalement et verticalement.",
            "Pneus pleins (350-6) ou pneumatiques (400-8) pour divers terrains."
        ],
        ar: [
            "نظام نقل حركة سلسلي قوي للتربة الصلبة.",
            "خيارات المحرك: 150F (4.1 كيلوواط) أو 170F (5.3 كيلوواط) بنزين.",
            "عرض حراثة قابل للتعديل: 920 ملم قياسي، 480 ملم للمساحات الضيقة.",
            "عمق الحراثة ≥100 ملم.",
            "5 موديلات قابلة للتخصيص: قياسي، عمود مائل، علبة تروس ألومنيوم، بي كينج، بريميوم.",
            "بدء يدوي مع مقبض قابل للتعديل أفقيًا وعموديًا.",
            "إطارات صلبة (350-6) أو هوائية (400-8) لمختلف التضاريس."
        ],
        ru: [
            "Надежная цепная трансмиссия для твердых почв.",
            "Варианты двигателей: бензиновые 150F (4,1 кВт) или 170F (5,3 кВт).",
            "Регулируемая ширина обработки: 920 мм стандарт, 480 мм для узких мест.",
            "Глубина обработки ≥100 мм.",
            "5 настраиваемых моделей: Стандарт, Наклонная стойка, Алюминиевый редуктор, Bee King, Премиум.",
            "Ручной запуск с регулируемой горизонтально и вертикально рукояткой.",
            "Литые (350-6) или пневматические (400-8) шины для различных условий."
        ],
        pt: [
            "Sistema de transmissão por corrente robusto para solos duros.",
            "Opções de motor: 150F (4.1kW) ou 170F (5.3kW) a gasolina.",
            "Largura de cultivo ajustável: 920mm padrão, 480mm para espaços estreitos.",
            "Profundidade de cultivo ≥100mm.",
            "5 modelos personalizáveis: Padrão, Coluna Inclinada, Caixa de Alumínio, Bee King, Premium.",
            "Partida manual com guidão ajustável horizontal e verticalmente.",
            "Pneus sólidos (350-6) ou pneumáticos (400-8) para vários terrenos."
        ]
    },
    specs: {
        en: {
            "Product Series": "Gasoline Mini Tiller (Chain Drive)",
            "Available Models": "170 Standard, 177 Standard, 170 Sloping Column, 170 Aluminum Gearbox, 170 Bee King",
            "Engine Type": "150F Gasoline (4.1kW) / 170F Gasoline (5.3kW)",
            "Structure": "Front-mounted",
            "Tilling Width": "920mm (Standard Models) / 480mm (Bee King)",
            "Tilling Depth": "≥100mm",
            "Transmission Mode": "Chain Drive / Belt Drive (depending on model)",
            "Starting Mode": "Hand Start",
            "Weight Range": "50kg - 80kg",
            "Tire Options": "350-6 Solid Tire / 400-8 Pneumatic Tire"
        },
        es: {
            "Serie de Producto": "Motocultor a Gasolina (Transmisión por Cadena)",
            "Modelos Disponibles": "170 Estándar, 177 Estándar, 170 Columna Inclinada, 170 Caja de Aluminio, 170 Bee King",
            "Tipo de Motor": "Gasolina 150F (4.1kW) / 170F (5.3kW)",
            "Estructura": "Montaje frontal",
            "Ancho de Labranza": "920mm (Estándar) / 480mm (Bee King)",
            "Profundidad de Labranza": "≥100mm",
            "Transmisión": "Por cadena / Por correa",
            "Arranque": "Manual",
            "Peso": "50kg - 80kg",
            "Neumáticos": "Sólidos 350-6 / Neumáticos 400-8"
        },
        fr: {
            "Série de Produit": "Motoculteur à Essence (Entraînement par Chaîne)",
            "Modèles Disponibles": "170 Standard, 177 Standard, 170 Colonne Inclinée, 170 Boîte Alu, 170 Bee King",
            "Type de Moteur": "Essence 150F (4.1kW) / 170F (5.3kW)",
            "Structure": "Montage avant",
            "Largeur de Travail": "920mm (Standard) / 480mm (Bee King)",
            "Profondeur de Travail": "≥100mm",
            "Transmission": "Par chaîne / Par courroie",
            "Démarrage": "Manuel",
            "Poids": "50kg - 80kg",
            "Pneus": "Pleins 350-6 / Pneumatiques 400-8"
        },
        ar: {
            "سلسلة المنتج": "آلة حراثة صغيرة بالبنزين (ناقل حركة سلسلي)",
            "الموديلات المتاحة": "170 قياسي، 177 قياسي، 170 عمود مائل، 170 علبة ألومنيوم، 170 بي كينج",
            "نوع المحرك": "بنزين 150F (4.1 كيلوواط) / 170F (5.3 كيلوواط)",
            "الهيكل": "مثبت في الأمام",
            "عرض الحراثة": "920 ملم (قياسي) / 480 ملم (بي كينج)",
            "عمق الحراثة": "≥100 ملم",
            "ناقل الحركة": "سلسلة / حزام",
            "بدء التشغيل": "يدوي",
            "الوزن": "50 كجم - 80 كجم",
            "الإطارات": "صلبة 350-6 / هوائية 400-8"
        },
        ru: {
            "Серия продукта": "Бензиновый мотоблок (Цепной привод)",
            "Доступные модели": "170 Стандарт, 177 Стандарт, 170 Наклонная, 170 Алюминий, 170 Bee King",
            "Тип двигателя": "Бензиновый 150F (4,1 кВт) / 170F (5,3 кВт)",
            "Конструкция": "Переднее расположение",
            "Ширина обработки": "920 мм (стандарт) / 480 мм (Bee King)",
            "Глубина обработки": "≥100 мм",
            "Трансмиссия": "Цепная / Ременная",
            "Запуск": "Ручной",
            "Вес": "50 кг - 80 кг",
            "Шины": "Литые 350-6 / Пневматические 400-8"
        },
        pt: {
            "Série do Produto": "Motocultivador a Gasolina (Transmissão por Corrente)",
            "Modelos Disponíveis": "170 Padrão, 177 Padrão, 170 Coluna Inclinada, 170 Caixa de Alumínio, 170 Bee King",
            "Tipo de Motor": "Gasolina 150F (4.1kW) / 170F (5.3kW)",
            "Estrutura": "Montagem frontal",
            "Largura de Cultivo": "920mm (Padrão) / 480mm (Bee King)",
            "Profundidade de Cultivo": "≥100mm",
            "Transmissão": "Por corrente / Por correia",
            "Partida": "Manual",
            "Peso": "50kg - 80kg",
            "Pneus": "Sólidos 350-6 / Pneumáticos 400-8"
        }
    },
    inquiry: {
        minOrder: "5 units",
        leadTime: "15-25 days",
        warranty: "12 months",
        moq: "5 units",
        shipping: "FOB Qingdao / CIF available",
        application: "Garden tilling, greenhouse soil preparation, small farm cultivation, orchard weeding",
        customization: "Please specify which of the 5 models you require (e.g., 170 Standard or 170 Bee King) and your preferred tire type (Solid or Pneumatic) when inquiring."
    }
},
// ============================================================
//  🔧 配件/动力 → YD 系列发电机用柴油发动机 (Diesel Engines for Generators)
// ============================================================
{
    id: "PT-020", 
    category: "parts",
    subCategory: null,
    image: "/image/diesel-engine-ynd-series.jpg", // 请替换为你的真实图片路径
    name: {
        en: "YD Series Diesel Engines for Generators (10kW-100kW) - Naturally Aspirated & Turbocharged",
        es: "Motores Diésel Serie YD para Generadores (10kW-100kW) - Aspiración Natural y Turboalimentados",
        fr: "Moteurs Diesel Série YD pour Groupes Électrogènes (10kW-100kW) - Atmosphériques et Turbocompressés",
        ar: "محركات ديزل سلسلة YD للمولدات (10 كيلوواط - 100 كيلوواط) - شفط طبيعي وشاحن توربيني",
        ru: "Дизельные двигатели серии YD для генераторов (10кВт-100кВт) - Атмосферные и с турбонаддувом",
        pt: "Motores Diesel Série YD para Geradores (10kW-100kW) - Aspirados Naturalmente e Turboalimentados"
    },
    desc: {
        en: "Power your generator sets with our high-performance YD Series Diesel Engines, available in 3- and 4-cylinder configurations ranging from 10kW to 100kW. Engineered for reliability and efficiency, these engines feature low fuel consumption (oil/fuel ratio <0.2%), low vibration, and a convenient dismountable cylinder liner. Meeting strict emission standards including China Non-road, U.S. EPA, Europe E-mark, and India CPCB, they are the ideal choice for global generator manufacturers and distributors. Available in Naturally Aspirated and Turbocharged with Intercooler options.",
        es: "Impulse sus generadores con nuestros motores diésel Serie YD de alto rendimiento, disponibles en configuraciones de 3 y 4 cilindros. Diseñados para ofrecer fiabilidad y eficiencia, cuentan con bajo consumo de combustible, baja vibración y cumplen con estrictas normas de emisiones como EPA, E-mark y CPCB.",
        fr: "Alimentez vos groupes électrogènes avec nos moteurs diesel Série YD haute performance, disponibles en 3 et 4 cylindres. Conçus pour la fiabilité et l'efficacité, ils offrent une faible consommation de carburant, de faibles vibrations et respectent les normes d'émission strictes telles que l'EPA, l'E-mark et le CPCB.",
        ar: "قم بتزويد مجموعات المولدات الخاصة بك بمحركات الديزل عالية الأداء من سلسلة YD، والمتوفرة بتكوينات 3 و 4 أسطوانات. مصممة للموثوقية والكفاءة، وتتميز باستهلاك منخفض للوقود، واهتزاز منخفض، وتلبي معايير الانبعاثات الصارمة بما في ذلك EPA و E-mark و CPCB.",
        ru: "Обеспечьте свои генераторные установки высокопроизводительными дизельными двигателями серии YD, доступными в 3- и 4-цилиндровых конфигурациях. Разработанные для надежности и эффективности, они отличаются низким расходом топлива, низкой вибрацией и соответствуют строгим стандартам выбросов, включая EPA, E-mark и CPCB.",
        pt: "Alimente seus grupos geradores com nossos motores diesel Série YD de alto desempenho, disponíveis em configurações de 3 e 4 cilindros. Projetados para confiabilidade e eficiência, eles apresentam baixo consumo de combustível, baixa vibração e atendem a rigorosos padrões de emissão, incluindo EPA, E-mark e CPCB."
    },
    features: {
        en: [
            "Power Range: Available from 10kW to 100kW (50Hz/60Hz) to match various generator sizes.",
            "Multiple Models: Includes YD380D, YD480D, YND485D, YSD490D, Y4100D, Y4105ZLD, YD4EZLD, Y4110ZLD, and YD4GZLD.",
            "Low Fuel Consumption: Specific oil consumption and fuel consumption ratio is less than 0.2% in bench tests.",
            "Advanced Cooling System: Improved cooling system reduces heat load and ensures long-term reliability.",
            "Tested Durability: Passed 720 hours accelerated load test and 2000 hours durability test.",
            "Easy Maintenance: Finished cylinder liner is dismountable for convenient servicing.",
            "Global Emission Compliance: Meets China Non-road, U.S. EPA, Europe E-mark, and India CPCB standards.",
            "Air Intake Methods: Naturally Aspirated (for 10-48kW) and Turbocharged with Intercooler (for 48-100kW) available."
        ],
        es: [
            "Rango de Potencia: Disponible de 10kW a 100kW (50Hz/60Hz).",
            "Múltiples Modelos: Incluye YD380D, YD480D, Y4100D, Y4105ZLD, YD4EZLD, entre otros.",
            "Bajo Consumo de Combustible: La relación aceite/combustible es inferior al 0.2%.",
            "Sistema de Enfriamiento Avanzado: Reduce la carga térmica y asegura confiabilidad.",
            "Durabilidad Probada: Superó 720 horas de prueba de carga y 2000 horas de durabilidad.",
            "Fácil Mantenimiento: La camisa del cilindro es desmontable.",
            "Cumplimiento de Emisiones: Cumple con EPA, E-mark y CPCB.",
            "Métodos de Admisión: Aspiración Natural y Turboalimentado con Intercooler."
        ],
        fr: [
            "Plage de Puissance : Disponible de 10kW à 100kW (50Hz/60Hz).",
            "Modèles Multiples : Comprend YD380D, YD480D, Y4100D, Y4105ZLD, YD4EZLD, entre autres.",
            "Faible Consommation : Le rapport huile/carburant est inférieur à 0,2 %.",
            "Système de Refroidissement Avancé : Réduit la charge thermique.",
            "Durabilité Testée : A passé 720 heures de test de charge et 2000 heures de durabilité.",
            "Entretien Facile : La chemise de cylindre est démontable.",
            "Conformité aux Émissions : Conforme EPA, E-mark et CPCB.",
            "Méthodes d'Admission : Atmosphérique et Turbocompressé avec Refroidisseur."
        ],
        ar: [
            "نطاق الطاقة: متوفر من 10 كيلوواط إلى 100 كيلوواط (50 هرتز/60 هرتز).",
            "موديلات متعددة: تشمل YD380D و YD480D و Y4100D و Y4105ZLD وغيرها.",
            "استهلاك منخفض للوقود: نسبة الزيت إلى الوقود أقل من 0.2%.",
            "نظام تبريد متقدم: يقلل من الحمل الحراري ويضمن الموثوقية.",
            "متانة مختبرة: اجتاز 720 ساعة من اختبار الحمل و 2000 ساعة من اختبار المتانة.",
            "سهولة الصيانة: جلبة الأسطوانة قابلة للفك.",
            "الامتثال للانبعاثات: يلبي معايير EPA و E-mark و CPCB.",
            "طرق سحب الهواء: شفط طبيعي وشاحن توربيني مع مبرد."
        ],
        ru: [
            "Диапазон мощности: от 10 кВт до 100 кВт (50 Гц/60 Гц).",
            "Множество моделей: включая YD380D, YD480D, Y4100D, Y4105ZLD, YD4EZLD и другие.",
            "Низкий расход топлива: соотношение масла и топлива менее 0,2%.",
            "Передовая система охлаждения: снижает тепловую нагрузку.",
            "Проверенная долговечность: пройдены 720 часов ускоренных испытаний и 2000 часов испытаний на долговечность.",
            "Простое обслуживание: гильза цилиндра съемная.",
            "Соответствие нормам выбросов: EPA, E-mark и CPCB.",
            "Типы впуска: атмосферный и с турбонаддувом и интеркулером."
        ],
        pt: [
            "Faixa de Potência: Disponível de 10kW a 100kW (50Hz/60Hz).",
            "Múltiplos Modelos: Inclui YD380D, YD480D, Y4100D, Y4105ZLD, YD4EZLD, entre outros.",
            "Baixo Consumo de Combustível: A relação óleo/combustível é inferior a 0,2%.",
            "Sistema de Arrefecimento Avançado: Reduz a carga térmica.",
            "Durabilidade Testada: Passou por 720 horas de teste de carga e 2000 horas de durabilidade.",
            "Fácil Manutenção: A camisa do cilindro é removível.",
            "Conformidade de Emissões: Atende EPA, E-mark e CPCB.",
            "Métodos de Admissão: Aspirado Naturalmente e Turboalimentado com Intercooler."
        ]
    },
    specs: {
        en: {
            "Product Type": "Diesel Engine for Generator",
            "Cylinder Configuration": "3-Cylinder / 4-Cylinder",
            "Displacement Range": "1.357 L to 4.483 L",
            "Power Range (1500/1800 RPM)": "10kW - 100kW",
            "Air Intake Method": "Naturally Aspirated / Turbocharged with Intercooler",
            "Fuel Pump Type": "M/E (Mechanical / Electronic)",
            "Min Specific Fuel Consumption": "210 - 260 g/kW·h",
            "Emission Standards": "China Non-road, U.S. EPA, Europe E-mark, India CPCB",
            "Recommended Generator Power (50Hz)": "10 KVA to 100 KVA",
            "Recommended Generator Power (60Hz)": "12 KVA to 110 KVA"
        },
        es: {
            "Tipo de Producto": "Motor Diésel para Generador",
            "Configuración de Cilindros": "3 Cilindros / 4 Cilindros",
            "Rango de Desplazamiento": "1.357 L a 4.483 L",
            "Rango de Potencia (1500/1800 RPM)": "10kW - 100kW",
            "Método de Admisión": "Aspiración Natural / Turboalimentado con Intercooler",
            "Tipo de Bomba de Combustible": "M/E",
            "Consumo Específico Mínimo": "210 - 260 g/kW·h",
            "Normas de Emisiones": "EPA, E-mark, CPCB",
            "Potencia Recomendada (50Hz)": "10 KVA a 100 KVA",
            "Potencia Recomendada (60Hz)": "12 KVA a 110 KVA"
        },
        fr: {
            "Type de Produit": "Moteur Diesel pour Groupe Électrogène",
            "Configuration des Cylindres": "3 Cylindres / 4 Cylindres",
            "Plage de Cylindrée": "1.357 L à 4.483 L",
            "Plage de Puissance (1500/1800 RPM)": "10kW - 100kW",
            "Méthode d'Admission": "Atmosphérique / Turbocompressé avec Refroidisseur",
            "Type de Pompe à Carburant": "M/E",
            "Consommation Spécifique Minimale": "210 - 260 g/kW·h",
            "Normes d'Émissions": "EPA, E-mark, CPCB",
            "Puissance Recommandée (50Hz)": "10 KVA à 100 KVA",
            "Puissance Recommandée (60Hz)": "12 KVA à 110 KVA"
        },
        ar: {
            "نوع المنتج": "محرك ديزل للمولد",
            "تكوين الأسطوانات": "3 أسطوانات / 4 أسطوانات",
            "نطاق الإزاحة": "1.357 لتر إلى 4.483 لتر",
            "نطاق الطاقة (1500/1800 دورة)": "10 كيلوواط - 100 كيلوواط",
            "طريقة سحب الهواء": "شفط طبيعي / شاحن توربيني مع مبرد",
            "نوع مضخة الوقود": "M/E",
            "الحد الأدنى للاستهلاك النوعي": "210 - 260 جم/كيلوواط·ساعة",
            "معايير الانبعاثات": "EPA، E-mark، CPCB",
            "طاقة المولد الموصى بها (50 هرتز)": "10 كيلو فولت أمبير إلى 100 كيلو فولت أمبير",
            "طاقة المولد الموصى بها (60 هرتز)": "12 كيلو فولت أمبير إلى 110 كيلو فولت أمبير"
        },
        ru: {
            "Тип продукта": "Дизельный двигатель для генератора",
            "Конфигурация цилиндров": "3-цилиндровый / 4-цилиндровый",
            "Диапазон рабочего объема": "от 1,357 л до 4,483 л",
            "Диапазон мощности (1500/1800 об/мин)": "10кВт - 100кВт",
            "Тип впуска": "Атмосферный / Турбонаддув с интеркулером",
            "Тип топливного насоса": "M/E",
            "Минимальный удельный расход": "210 - 260 г/кВт·ч",
            "Нормы выбросов": "EPA, E-mark, CPCB",
            "Рекомендуемая мощность (50 Гц)": "от 10 кВА до 100 кВА",
            "Рекомендуемая мощность (60 Гц)": "от 12 кВА до 110 кВА"
        },
        pt: {
            "Tipo de Produto": "Motor Diesel para Gerador",
            "Configuração de Cilindros": "3 Cilindros / 4 Cilindros",
            "Faixa de Deslocamento": "1.357 L a 4.483 L",
            "Faixa de Potência (1500/1800 RPM)": "10kW - 100kW",
            "Método de Admissão": "Aspirado Naturalmente / Turboalimentado com Intercooler",
            "Tipo de Bomba de Combustível": "M/E",
            "Consumo Específico Mínimo": "210 - 260 g/kW·h",
            "Normas de Emissões": "EPA, E-mark, CPCB",
            "Potência Recomendada (50Hz)": "10 KVA a 100 KVA",
            "Potência Recomendada (60Hz)": "12 KVA a 110 KVA"
        }
    },
    inquiry: {
        minOrder: "5 units",
        leadTime: "20-30 days",
        warranty: "12 months / 2000 hours",
        moq: "5 units",
        shipping: "FOB Qingdao / CIF available",
        application: "Generator set manufacturing, prime power and standby power, construction sites, mining, agricultural irrigation backup power",
        customization: "Please specify your required power (kW/KVA), speed (1500 or 1800 RPM), and target emission standard (EPA, E-mark, or CPCB) when ordering."
    }
},
// ============================================================
//  🔧 配件/动力 → 农业机械柴油发动机 (Agricultural Diesel Engines)
// ============================================================
{
    id: "PT-021", 
    category: "parts",
    subCategory: null,
    image: "/image/agricultural-diesel-engine.jpg", // 请替换为你的真实图片路径
    name: {
        en: "20-150 HP Agricultural Diesel Engines for Tractors & Harvesters - EPA & E-MARK Certified",
        es: "Motores Diésel Agrícolas de 20-150 HP para Tractores y Cosechadoras - Certificados EPA y E-MARK",
        fr: "Moteurs Diesel Agricoles de 20 à 150 CV pour Tracteurs et Moissonneuses - Certifiés EPA et E-MARK",
        ar: "محركات ديزل زراعية 20-150 حصان للجرارات والحصادات - معتمدة من EPA و E-MARK",
        ru: "Сельскохозяйственные дизельные двигатели 20-150 л.с. для тракторов и комбайнов - Сертификаты EPA и E-MARK",
        pt: "Motores Diesel Agrícolas de 20-150 HP para Tratores e Colheitadeiras - Certificados EPA e E-MARK"
    },
    desc: {
        en: "Power your agricultural machinery with our comprehensive range of over 30 diesel engine models, delivering 20 HP to 150 HP for small and medium-sized wheel tractors, crawler tractors, and harvesters. To meet diverse global emission requirements, we offer multiple fuel systems including Mechanical Pumps, Electronic Pumps, and Common Rail systems. Our agricultural engines are engineered for heavy-duty performance, featuring 10% more power output than competitors, passed 2000-hour durability tests, and certified with ISO9001, TS16949, EPA, E-MARK, CPCB, and CE.",
        es: "Impulse su maquinaria agrícola con nuestra gama de más de 30 modelos de motores diésel, que ofrecen de 20 HP a 150 HP para tractores de ruedas, tractores de orugas y cosechadoras. Ofrecemos sistemas de combustible mecánicos, electrónicos y Common Rail para cumplir con los requisitos de emisiones globales. Certificados con ISO9001, EPA, E-MARK y CE.",
        fr: "Propulsez vos machines agricoles avec notre gamme de plus de 30 modèles de moteurs diesel, offrant de 20 à 150 CV pour tracteurs à roues, tracteurs à chenilles et moissonneuses. Nous proposons des systèmes de carburant mécaniques, électroniques et Common Rail pour répondre aux exigences mondiales en matière d'émissions. Certifiés ISO9001, EPA, E-MARK et CE.",
        ar: "قم بتشغيل آلاتك الزراعية مع مجموعتنا التي تضم أكثر من 30 طرازًا من محركات الديزل، والتي توفر من 20 إلى 150 حصانًا للجرارات ذات العجلات والجرارات الزاحفة والحصادات. نقدم أنظمة وقود ميكانيكية وإلكترونية ومشتركة لتلبية متطلبات الانبعاثات العالمية. معتمدة من ISO9001 و EPA و E-MARK و CE.",
        ru: "Обеспечьте энергией свою сельхозтехнику с нашей линейкой из более чем 30 моделей дизельных двигателей мощностью от 20 до 150 л.с. для колесных и гусеничных тракторов, а также комбайнов. Мы предлагаем механические, электронные и топливные системы Common Rail для соответствия мировым нормам выбросов. Сертифицированы по ISO9001, EPA, E-MARK и CE.",
        pt: "Alimente suas máquinas agrícolas com nossa linha de mais de 30 modelos de motores diesel, oferecendo de 20 HP a 150 HP para tratores de rodas, tratores de esteira e colheitadeiras. Oferecemos sistemas de combustível mecânicos, eletrônicos e Common Rail para atender aos requisitos globais de emissões. Certificados com ISO9001, EPA, E-MARK e CE."
    },
    features: {
        en: [
            "Broad Power Range: 30+ engine models covering 20 HP to 150 HP for various agricultural applications.",
            "Versatile Compatibility: Perfect for small to medium wheel tractors, crawler tractors, and combine harvesters.",
            "Global Emission Options: Available with Mechanical Pump, Electronic Pump, or Common Rail fuel systems to meet your local standards.",
            "10% More Power Output: Engineered to deliver superior performance compared to competitor engines.",
            "2000-Hour Durability: All series engines have passed rigorous 2000-hour durability tests for ultimate reliability.",
            "Low Vibration & Noise: Designed for operator comfort during long working hours.",
            "Fuel & Oil Efficiency: Low specific fuel and oil consumption reduces operating costs.",
            "Global Certifications: Compliant with China Non-road emissions and certified with ISO9001-2000, TS-16949, EPA, E-MARK, CPCB, and CE."
        ],
        es: [
            "Rango de Potencia Amplio: Más de 30 modelos que cubren de 20 HP a 150 HP.",
            "Compatibilidad Versátil: Perfecto para tractores de ruedas, orugas y cosechadoras.",
            "Opciones de Emisiones Globales: Sistemas de bomba mecánica, electrónica o Common Rail.",
            "10% Más de Potencia: Diseñado para un rendimiento superior.",
            "Durabilidad de 2000 Horas: Todos los motores han pasado pruebas de durabilidad rigurosas.",
            "Baja Vibración y Ruido: Diseñado para la comodidad del operador.",
            "Eficiencia de Combustible y Aceite: Bajos consumos específicos.",
            "Certificaciones Globales: ISO9001-2000, TS-16949, EPA, E-MARK, CPCB y CE."
        ],
        fr: [
            "Large Plage de Puissance : Plus de 30 modèles couvrant de 20 à 150 CV.",
            "Compatibilité Polyvalente : Parfait pour les tracteurs à roues, à chenilles et les moissonneuses.",
            "Options d'Émissions Globales : Systèmes à pompe mécanique, électronique ou Common Rail.",
            "10 % de Puissance en Plus : Conçu pour des performances supérieures.",
            "Durabilité de 2000 Heures : Tous les moteurs ont passé des tests de durabilité rigoureux.",
            "Faibles Vibrations et Bruit : Conçu pour le confort de l'opérateur.",
            "Efficacité Carburant et Huile : Faibles consommations spécifiques.",
            "Certifications Globales : ISO9001-2000, TS-16949, EPA, E-MARK, CPCB et CE."
        ],
        ar: [
            "نطاق طاقة واسع: أكثر من 30 موديلاً تغطي من 20 إلى 150 حصاناً.",
            "توافق متعدد الاستخدامات: مثالي للجرارات ذات العجلات والزاحفة والحصادات.",
            "خيارات الانبعاثات العالمية: أنظمة مضخة ميكانيكية أو إلكترونية أو مشتركة.",
            "قوة إضافية بنسبة 10%: مصمم لأداء فائق.",
            "متانة 2000 ساعة: اجتازت جميع المحركات اختبارات متانة صارمة.",
            "اهتزاز وضوضاء منخفضة: مصمم لراحة المشغل.",
            "كفاءة الوقود والزيت: استهلاك نوعي منخفض.",
            "شهادات عالمية: ISO9001-2000، TS-16949، EPA، E-MARK، CPCB، CE."
        ],
        ru: [
            "Широкий диапазон мощности: Более 30 моделей от 20 до 150 л.с.",
            "Универсальная совместимость: Идеально подходит для колесных, гусеничных тракторов и комбайнов.",
            "Глобальные варианты выбросов: Механические, электронные или топливные системы Common Rail.",
            "На 10% больше мощности: Разработан для превосходной производительности.",
            "Долговечность 2000 часов: Все двигатели прошли строгие испытания на долговечность.",
            "Низкая вибрация и шум: Разработан для комфорта оператора.",
            "Экономия топлива и масла: Низкий удельный расход.",
            "Глобальные сертификаты: ISO9001-2000, TS-16949, EPA, E-MARK, CPCB и CE."
        ],
        pt: [
            "Ampla Faixa de Potência: Mais de 30 modelos cobrindo de 20 HP a 150 HP.",
            "Compatibilidade Versátil: Perfeito para tratores de rodas, esteiras e colheitadeiras.",
            "Opções de Emissões Globais: Sistemas de bomba mecânica, eletrônica ou Common Rail.",
            "10% Mais Potência: Projetado para desempenho superior.",
            "Durabilidade de 2000 Horas: Todos os motores passaram por testes rigorosos.",
            "Baixa Vibração e Ruído: Projetado para o conforto do operador.",
            "Eficiência de Combustível e Óleo: Baixos consumos específicos.",
            "Certificações Globais: ISO9001-2000, TS-16949, EPA, E-MARK, CPCB e CE."
        ]
    },
    specs: {
        en: {
            "Product Type": "Agricultural Diesel Engine",
            "Power Range": "20 HP - 150 HP",
            "Available Models": "30+ configurations",
            "Application": "Small & medium wheel tractors, crawler tractors, harvesters",
            "Fuel System Options": "Mechanical Pump / Electronic Pump / Common Rail",
            "Durability Test": "Passed 2000 hours",
            "Power Advantage": "10% higher than competitor brands",
            "Emissions & Certifications": "China Non-road, ISO9001-2000, TS-16949, EPA, E-MARK, CPCB, CE"
        },
        es: {
            "Tipo de Producto": "Motor Diésel Agrícola",
            "Rango de Potencia": "20 HP - 150 HP",
            "Modelos Disponibles": "Más de 30 configuraciones",
            "Aplicación": "Tractores de ruedas, orugas y cosechadoras",
            "Opciones de Combustible": "Bomba Mecánica / Electrónica / Common Rail",
            "Prueba de Durabilidad": "Superó 2000 horas",
            "Ventaja de Potencia": "10% más que las marcas competidoras",
            "Certificaciones": "ISO9001-2000, TS-16949, EPA, E-MARK, CPCB, CE"
        },
        fr: {
            "Type de Produit": "Moteur Diesel Agricole",
            "Plage de Puissance": "20 CV - 150 CV",
            "Modèles Disponibles": "Plus de 30 configurations",
            "Application": "Tracteurs à roues, à chenilles et moissonneuses",
            "Options de Carburant": "Pompe Mécanique / Électronique / Common Rail",
            "Test de Durabilité": "A passé 2000 heures",
            "Avantage de Puissance": "10 % de plus que les marques concurrentes",
            "Certifications": "ISO9001-2000, TS-16949, EPA, E-MARK, CPCB, CE"
        },
        ar: {
            "نوع المنتج": "محرك ديزل زراعي",
            "نطاق الطاقة": "20 حصان - 150 حصان",
            "الموديلات المتاحة": "أكثر من 30 تكوينًا",
            "التطبيق": "جرارات ذات عجلات، جرارات زاحفة، حصادات",
            "خيارات الوقود": "مضخة ميكانيكية / إلكترونية / مشتركة",
            "اختبار المتانة": "اجتاز 2000 ساعة",
            "ميزة الطاقة": "أعلى بنسبة 10% من العلامات التجارية المنافسة",
            "الشهادات": "ISO9001-2000، TS-16949، EPA، E-MARK، CPCB، CE"
        },
        ru: {
            "Тип продукта": "Сельскохозяйственный дизельный двигатель",
            "Диапазон мощности": "20 л.с. - 150 л.с.",
            "Доступные модели": "Более 30 конфигураций",
            "Применение": "Колесные, гусеничные тракторы и комбайны",
            "Варианты топливной системы": "Механический насос / Электронный / Common Rail",
            "Испытание на долговечность": "Пройдено 2000 часов",
            "Преимущество мощности": "На 10% выше, чем у конкурентов",
            "Сертификаты": "ISO9001-2000, TS-16949, EPA, E-MARK, CPCB, CE"
        },
        pt: {
            "Tipo de Produto": "Motor Diesel Agrícola",
            "Faixa de Potência": "20 HP - 150 HP",
            "Modelos Disponíveis": "Mais de 30 configurações",
            "Aplicação": "Tratores de rodas, esteiras e colheitadeiras",
            "Opções de Combustível": "Bomba Mecânica / Eletrônica / Common Rail",
            "Teste de Durabilidade": "Passou 2000 horas",
            "Vantagem de Potência": "10% maior que as marcas concorrentes",
            "Certificações": "ISO9001-2000, TS-16949, EPA, E-MARK, CPCB, CE"
        }
    },
    inquiry: {
        minOrder: "5 units",
        leadTime: "20-30 days",
        warranty: "12 months / 2000 hours",
        moq: "5 units",
        shipping: "FOB Qingdao / CIF available",
        application: "Small and medium tractors, harvesters, agricultural machinery power",
        customization: "Please specify your required horsepower (HP), fuel system preference (Mechanical/Electronic/Common Rail), and target emission standard (EPA, E-MARK, etc.) when ordering."
    }
},
// ============================================================
//  🌾 农机具 → 割草机械 → 零转向割草机 (Zero Turn Mower)
// ============================================================
{
    id: "MW-002", 
    category: "farm-machinery",
    subCategory: "mowing",
    image: "/image/zero-turn-mower-he54.jpg", // 请替换为你的真实图片路径
    name: {
        en: "HE-54 Commercial Zero Turn Mower - 26HP Twin-Cylinder Riding Lawn Mower",
        es: "Cortacésped de Radio de Giro Cero HE-54 - Cortacésped Comercial de 26HP",
        fr: "Tondeuse à Rayon de Braquage Zéro HE-54 - Tondeuse Commerciale 26CV",
        ar: "جزازة عشب ذات دوران صفري HE-54 - جزازة تجارية 26 حصان",
        ru: "Коммерческая газонокосилка с нулевым радиусом поворота HE-54 - 26 л.с.",
        pt: "Cortador de Grama Zero Turn HE-54 - Cortador Comercial de 26HP"
    },
    desc: {
        en: "Transform your lawn care efficiency with the HE-54 Commercial Zero Turn Mower. Powered by a robust 26HP twin-cylinder OHV engine (803cc) and equipped with a massive 54-inch, 3-blade cutting deck, it delivers professional-grade performance for large estates, parks, and commercial landscaping. Featuring an electronic PTO clutch, 15-gear knob control for cutting height (25-114mm), and a luxury 4-way adjustable seat, it ensures maximum comfort and precision. With a top speed of 11.2 km/h, this belt-driven mower significantly reduces mowing time while providing a perfectly manicured finish.",
        es: "Transforme la eficiencia de su césped con la cortacésped HE-54. Equipada con un motor OHV de 26HP y una plataforma de corte de 54 pulgadas, ofrece un rendimiento de nivel profesional. Cuenta con embrague PTO electrónico, control de altura de 15 marchas y un asiento de lujo ajustable en cuatro direcciones.",
        fr: "Transformez l'efficacité de l'entretien de votre pelouse avec la tondeuse HE-54. Équipée d'un moteur OHV de 26CV et d'un plateau de coupe de 54 pouces, elle offre des performances de niveau professionnel. Elle dispose d'un embrayage PTO électronique, d'un réglage de hauteur à 15 vitesses et d'un siège de luxe réglable dans quatre directions.",
        ar: "قم بتحويل كفاءة العناية بحديقتك مع جزازة HE-54. مزودة بمحرك OHV بقوة 26 حصانًا ومنصة قص بحجم 54 بوصة، وتوفر أداءً احترافيًا. تتميز بقابض PTO إلكتروني وتحكم بـ 15 تروسًا في ارتفاع القص ومقعد فاخر قابل للتعديل بأربع طرق.",
        ru: "Преобразите эффективность ухода за газоном с помощью коммерческой газонокосилки HE-54. Оснащенная мощным двигателем OHV 26 л.с. и 54-дюймовой 3-ножевой декой, она обеспечивает профессиональную производительность. Имеет электронную муфту PTO, 15-ступенчатую регулировку высоты и роскошное сиденье с 4-сторонней регулировкой.",
        pt: "Transforme a eficiência do cuidado com o seu gramado com o cortador HE-54. Equipado com um motor OHV de 26HP e uma plataforma de corte de 54 polegadas, oferece desempenho de nível profissional. Possui embreagem PTO eletrônica, controle de altura de 15 marchas e assento de luxo ajustável em quatro direções."
    },
    features: {
        en: [
            "Powerful 26HP/3600rpm Twin-Cylinder OHV Engine (803cc) for tackling thick grass effortlessly.",
            "54-Inch Cutting Width with 3 Heavy-Duty Blades for maximum mowing efficiency.",
            "Electronic PTO Clutch: Allows for easy engagement and disengagement of the blades.",
            "Luxury 4-Way Adjustable Seat: Meets different operator needs for extended comfort.",
            "15-Gear Knob Control for Chassis Lift: Easily adjust cutting height from 25mm to 114mm.",
            "Professional Lawn Tires: Larger tires (Front 13x6.5, Rear 20x12) provide superior stability and traction.",
            "Fast Travel Speed: 11.2 km/h forward and 5.6 km/h astern to reduce job time.",
            "Belt Drive System: Reliable and easy to maintain.",
            "Large 13.2L Fuel Tank for extended operating hours without frequent refueling.",
            "Heavy-Duty Build: Weighs 318 kg, ensuring stability on uneven terrain."
        ],
        es: [
            "Potente motor OHV de 26HP/3600rpm (803cc) de dos cilindros.",
            "Ancho de corte de 54 pulgadas con 3 cuchillas de servicio pesado.",
            "Embrague PTO electrónico para un acoplamiento fácil.",
            "Asiento de lujo ajustable en 4 direcciones.",
            "Control de perilla de 15 marchas para elevación del chasis (25-114mm).",
            "Neumáticos profesionales para césped para mayor estabilidad.",
            "Velocidad de avance de 11.2 km/h y marcha atrás de 5.6 km/h.",
            "Sistema de transmisión por correa confiable.",
            "Tanque de combustible de 13.2L.",
            "Construcción resistente (318 kg)."
        ],
        fr: [
            "Moteur OHV bicylindre puissant de 26CV/3600tr/min (803cc).",
            "Largeur de coupe de 54 pouces avec 3 lames robustes.",
            "Embrayage PTO électronique.",
            "Siège de luxe réglable dans 4 directions.",
            "Contrôle par bouton à 15 vitesses pour le levage du châssis (25-114mm).",
            "Pneus de pelouse professionnels pour une meilleure stabilité.",
            "Vitesse avant de 11,2 km/h et arrière de 5,6 km/h.",
            "Système d'entraînement par courroie fiable.",
            "Réservoir de carburant de 13,2 L.",
            "Construction robuste (318 kg)."
        ],
        ar: [
            "محرك OHV قوي ثنائي الأسطوانات بقوة 26 حصانًا (803 سم مكعب).",
            "عرض قطع 54 بوصة مع 3 شفرات للخدمة الشاقة.",
            "قابض PTO إلكتروني.",
            "مقعد فاخر قابل للتعديل بأربع طرق.",
            "تحكم بـ 15 تروسًا لرفع الهيكل (25-114 ملم).",
            "إطارات عشب احترافية لثبات أفضل.",
            "سرعة أمامية 11.2 كم/ساعة وخلفية 5.6 كم/ساعة.",
            "نظام نقل حركة بالحزام موثوق.",
            "خزان وقود بسعة 13.2 لتر.",
            "بناء متين (318 كجم)."
        ],
        ru: [
            "Мощный двухцилиндровый двигатель OHV 26 л.с. (803 куб. см).",
            "Ширина скашивания 54 дюйма с 3 усиленными ножами.",
            "Электронная муфта PTO.",
            "Роскошное сиденье с регулировкой в 4 направлениях.",
            "15-ступенчатая регулировка высоты шасси (25-114 мм).",
            "Профессиональные газонные шины для лучшей устойчивости.",
            "Скорость вперед 11,2 км/ч и назад 5,6 км/ч.",
            "Надежный ременной привод.",
            "Топливный бак на 13,2 л.",
            "Прочная конструкция (318 кг)."
        ],
        pt: [
            "Motor OHV bicilíndrico potente de 26HP/3600rpm (803cc).",
            "Largura de corte de 54 polegadas com 3 lâminas reforçadas.",
            "Embreagem PTO eletrônica.",
            "Assento de luxo ajustável em 4 direções.",
            "Controle de botão de 15 marchas para elevação do chassi (25-114mm).",
            "Pneus profissionais para gramado para maior estabilidade.",
            "Velocidade à frente de 11,2 km/h e à ré de 5,6 km/h.",
            "Sistema de transmissão por correia confiável.",
            "Tanque de combustível de 13,2L.",
            "Construção resistente (318 kg)."
        ]
    },
    specs: {
        en: {
            "Model": "HE-54",
            "Cutting Width": "54\" (1371 mm), 3 Blades",
            "Cutting Height": "25-114 mm",
            "Engine Type": "4-Stroke, Twin-Cylinder, OHV",
            "Power": "26 HP / 3600 rpm",
            "Displacement": "803 cc",
            "Chassis Lift": "15 Gear / Knob Control",
            "Drive Mode": "Belt Drive",
            "Tank Capacity": "13.2 L",
            "Forward Speed": "11.2 km/h",
            "Astern Speed": "5.6 km/h",
            "Front Wheel Size": "13 x 6.5 inches",
            "Rear Wheel Size": "20 x 12 inches",
            "PTO Clutch": "Electronic Clutch",
            "Packaging Dimensions": "2100 × 1500 × 1300 mm",
            "Machine Weight": "318 kg"
        },
        es: {
            "Modelo": "HE-54",
            "Ancho de Corte": "54\" (1371 mm), 3 Cuchillas",
            "Altura de Corte": "25-114 mm",
            "Tipo de Motor": "4 Tiempos, Bicilíndrico, OHV",
            "Potencia": "26 HP / 3600 rpm",
            "Cilindrada": "803 cc",
            "Elevación de Chasis": "15 Marchas / Control de Perilla",
            "Modo de Transmisión": "Correa",
            "Capacidad del Tanque": "13.2 L",
            "Velocidad de Avance": "11.2 km/h",
            "Velocidad de Retroceso": "5.6 km/h",
            "Tamaño Rueda Delantera": "13 x 6.5 pulgadas",
            "Tamaño Rueda Trasera": "20 x 12 pulgadas",
            "Embrague PTO": "Embrague Electrónico",
            "Dimensiones de Embalaje": "2100 × 1500 × 1300 mm",
            "Peso de la Máquina": "318 kg"
        },
        fr: {
            "Modèle": "HE-54",
            "Largeur de Coupe": "54\" (1371 mm), 3 Lames",
            "Hauteur de Coupe": "25-114 mm",
            "Type de Moteur": "4 Temps, Bicylindre, OHV",
            "Puissance": "26 CV / 3600 tr/min",
            "Cylindrée": "803 cc",
            "Levage du Châssis": "15 Vitesses / Contrôle par Bouton",
            "Mode d'Entraînement": "Courroie",
            "Capacité du Réservoir": "13.2 L",
            "Vitesse Avant": "11.2 km/h",
            "Vitesse Arrière": "5.6 km/h",
            "Taille des Roues Avant": "13 x 6.5 pouces",
            "Taille des Roues Arrière": "20 x 12 pouces",
            "Embrayage PTO": "Embrayage Électronique",
            "Dimensions d'Emballage": "2100 × 1500 × 1300 mm",
            "Poids de la Machine": "318 kg"
        },
        ar: {
            "الموديل": "HE-54",
            "عرض القص": "54 بوصة (1371 ملم)، 3 شفرات",
            "ارتفاع القص": "25-114 ملم",
            "نوع المحرك": "رباعي الأشواط، ثنائي الأسطوانات، OHV",
            "القوة": "26 حصان / 3600 دورة في الدقيقة",
            "الإزاحة": "803 سم مكعب",
            "رفع الهيكل": "15 تروس / تحكم بمقبض",
            "وضع الدفع": "حزام",
            "سعة الخزان": "13.2 لتر",
            "السرعة الأمامية": "11.2 كم/ساعة",
            "السرعة الخلفية": "5.6 كم/ساعة",
            "حجم العجلة الأمامية": "13 × 6.5 بوصة",
            "حجم العجلة الخلفية": "20 × 12 بوصة",
            "قابض PTO": "قابض إلكتروني",
            "أبعاد التغليف": "2100 × 1500 × 1300 ملم",
            "وزن الماكينة": "318 كجم"
        },
        ru: {
            "Модель": "HE-54",
            "Ширина Скашивания": "54\" (1371 мм), 3 ножа",
            "Высота Скашивания": "25-114 мм",
            "Тип Двигателя": "4-тактный, двухцилиндровый, OHV",
            "Мощность": "26 л.с. / 3600 об/мин",
            "Рабочий Объем": "803 куб. см",
            "Подъем Шасси": "15 передач / регулировка ручкой",
            "Тип Привода": "Ременной",
            "Объем Бака": "13,2 л",
            "Скорость Вперед": "11,2 км/ч",
            "Скорость Назад": "5,6 км/ч",
            "Размер Передних Колес": "13 x 6,5 дюймов",
            "Размер Задних Колес": "20 x 12 дюймов",
            "Муфта PTO": "Электронная муфта",
            "Габариты Упаковки": "2100 × 1500 × 1300 мм",
            "Вес Машины": "318 кг"
        },
        pt: {
            "Modelo": "HE-54",
            "Largura de Corte": "54\" (1371 mm), 3 Lâminas",
            "Altura de Corte": "25-114 mm",
            "Tipo de Motor": "4 Tempos, Bicilíndrico, OHV",
            "Potência": "26 HP / 3600 rpm",
            "Cilindrada": "803 cc",
            "Elevação do Chassi": "15 Marchas / Controle de Botão",
            "Modo de Transmissão": "Correia",
            "Capacidade do Tanque": "13,2 L",
            "Velocidade à Frente": "11,2 km/h",
            "Velocidade à Ré": "5,6 km/h",
            "Tamanho do Pneu Dianteiro": "13 x 6,5 polegadas",
            "Tamanho do Pneu Traseiro": "20 x 12 polegadas",
            "Embreagem PTO": "Embreagem Eletrônica",
            "Dimensões da Embalagem": "2100 × 1500 × 1300 mm",
            "Peso da Máquina": "318 kg"
        }
    },
    inquiry: {
        minOrder: "1 unit",
        leadTime: "20-35 days",
        warranty: "12 months",
        moq: "1 unit",
        shipping: "FOB Qingdao / CIF available",
        application: "Large estates, commercial landscaping, parks, golf courses, sports fields",
        customization: "Please specify if you need specific tire treads or grass collection accessories for your local market."
    }
},
];
// ============================================================
//  导出数据供其他页面使用
// ============================================================
window.ProductsData = {
    categories: Categories,
    subCategories: SubCategories,
    products: Products,
    categoryIcons: CategoryIcons,
    subCategoryIcons: SubCategoryIcons,
    
    // 获取一级分类名称
    getCategoryName: function(categoryKey, lang) {
        if (this.categories[categoryKey] && this.categories[categoryKey][lang]) {
            return this.categories[categoryKey][lang];
        }
        return this.categories[categoryKey]?.en || categoryKey;
    },
    
    // 获取二级分类名称
    getSubCategoryName: function(subKey, lang) {
        if (this.subCategories[subKey] && this.subCategories[subKey][lang]) {
            return this.subCategories[subKey][lang];
        }
        return this.subCategories[subKey]?.en || subKey;
    },
    
    // 获取产品多语言字段
    getLocalized: function(product, field, lang) {
        if (product[field] && product[field][lang]) {
            return product[field][lang];
        }
        return product[field]?.en || '';
    },
    
    // 按一级分类获取产品
    getProductsByCategory: function(categoryKey) {
        if (categoryKey === 'all') return this.products;
        return this.products.filter(p => p.category === categoryKey);
    },
    
    // 按二级分类获取产品
    getProductsBySubCategory: function(subKey) {
        if (subKey === 'all') return this.products;
        return this.products.filter(p => p.subCategory === subKey);
    },
    
    // 根据ID获取产品
    getProductById: function(id) {
        return this.products.find(p => p.id === id);
    },
    
    // 获取所有一级分类
    getAllCategories: function() {
        return Object.keys(this.categories);
    },
    
    // 获取所有二级分类
    getAllSubCategories: function() {
        return Object.keys(this.subCategories);
    },
    
    // 获取某个一级分类下的所有二级分类
    getSubCategoriesForCategory: function(categoryKey) {
        const subs = new Set();
        this.products
            .filter(p => p.category === categoryKey && p.subCategory)
            .forEach(p => subs.add(p.subCategory));
        return Array.from(subs);
    }
};