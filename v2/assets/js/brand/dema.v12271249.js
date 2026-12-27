// ============================================================
//  BRAND FILE — ديما فرنتشر (Dema Furniture)
//  كل حاجة عن البراند هنا: الاسم، اللوجو، الألوان، الخطوط،
//  الصور، النصوص، الأرقام، العملة، الأوض، المنتجات.
//  لتغيير البراند: عدّل ملف brand/index.v12271249.js (سطر واحد).
// ============================================================
export default {
  id: 'dema',

  name: { ar: 'ديما فرنتشر', en: 'DEMA FURNITURE' },
  shortName: { ar: 'ديما', en: 'DEMA' },
  tagline: { ar: 'أثاث يُقاس على بيتك، لا على الرف', en: 'Furniture measured to your home' },
  descriptor: { ar: 'معرض ومصنع أثاث — دمياط', en: 'Furniture showroom & workshop — Damietta' },

  logo: {
    mark: 'assets/img/logo-dema.svg',
    // اللوجو بياخد لونه من currentColor، فالتبديل بين الفاتح والغامق تلقائي
    showWordmark: false
  },

  theme: {
    paper: '#F7F2E9',
    paper2: '#EFE7DA',
    ink: '#0C0B0A',
    ink2: '#1A1815',
    gold: '#C9A44C',
    goldSoft: '#E4CE97',
    accent: '#E6007E',
    walnut: '#3E2A1E',
    warn: '#B4482F',
    line: 'rgba(12,11,10,.14)',
    onDark: '#F7F2E9',
    radius: '26px',
    radiusSm: '16px',
    fontDisplay: "'Noto Kufi Arabic', system-ui, sans-serif",
    fontBody: "'IBM Plex Sans Arabic', system-ui, sans-serif",
    fontLatin: "'Cormorant Garamond', serif",
    fontsHref: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&display=swap'
  },

  contact: {
    phone: '01097787680',
    phone2: '01155461161',
    whatsapp: '201097787680',
    whatsapp2: '201155461161',
    address: 'دمياط — طريق بورسعيد — أرض أبو هندية',
    mapUrl: 'https://maps.app.goo.gl/GnXoqj1jZpgjM2868',
    hours: 'يوميًا من ١٠ صباحًا حتى ١٠ مساءً — بدون إجازات',
    instagram: 'https://www.instagram.com/dema_furniture1',
    instagramHandle: '@dema_furniture1'
  },

  currency: { code: 'EGP', label: 'ج.م' },

  // نصوص الواجهة — كلها من هنا
  ui: {
    nav: { home: 'الرئيسية', rooms: 'الأوض', measure: 'بالمقاس', visit: 'زيارة المعرض', about: 'المعرض', cart: 'السلة' },
    browseRooms: 'تصفح بالأوضة',
    viewRoom: 'شوف الأوضة',
    addToCart: 'أضف للسلة',
    added: 'اتضاف للسلة',
    addRoomBundle: 'اطلب الأوضة كاملة',
    customCta: 'اطلب على مقاسك',
    dimensions: 'المقاسات',
    materials: 'الخامات',
    finishes: 'التشطيبات',
    preview: 'شوفها في أوضتك',
    previewKicker: 'معاينة بمقاس حقيقي',
    previewHint: 'اسحب القطعة في مكانها — المقاس بيتحسب من عرض أوضتك',
    previewUpload: 'صوّر أوضتك',
    previewRoom: 'عرض الأوضة (سم)',
    previewPriv: 'الصورة بتفضل على جهازك، مش بتترفع لأي مكان.',
    previewSave: 'نزّل الصورة',
    piecesForms: { one: 'قطعة', two: 'قطعتين', few: 'قطع', many: 'قطعة' },
    removed: 'اتشال من السلة',
    undo: 'رجّعه',
    instKicker: 'تقسيط بدون فوايد',
    instTitle: 'قسّط أوضتك بالسحب',
    instLead: 'اسحب لتختار عدد الشهور، وشوف القسط الشهري على طول.',
    instPer: 'في الشهر',
    instTotal: 'إجمالي القطعة',
    instMonths: 'شهر',
    rrKicker: 'من أوض ناس حقيقية',
    rrTitle: 'القطعة دي في أوض ناس حقيقية',
    rrLead: 'صور من تنفيذنا في بيوت العملاء وفي المعرض — من غير رتوش.',
    szKicker: 'بالمقاس — مش بالمتر المربع',
    szTitle: 'اسحب العرض، وشوف السعر بيتحرك',
    szLead: 'الركنة بتتقص على حيطة أوضتك. اسحب وشوف الشكل والسعر مع كل ١٠ سم.',
    szPrice: 'السعر التقديري',
    szWidth: 'العرض',
    szCm: 'سم',
    szScale: 'العرض على الحيطة',
    szCta: 'اطلب المقاس ده على واتساب',
    cmpKicker: 'قبل ما تقرر',
    cmpTitle: 'قارن قطعتين في شاشة واحدة',
    cmpIntro: 'اختار قطعتين وشوف الفرق في السعر والمقاس والخامة على طول.',
    cmpChange: 'تغيير',
    cmpPick: 'اختار القطعة',
    cmpVs: 'ضد',
    cmpVerdict: '{cheaper} أوفر بـ {diff} — و{wider} بياخد مساحة أكبر بـ {gap} سم في العرض.',
    cmpPrice: 'السعر',
    cmpSize: 'المقاس (عرض×عمق×ارتفاع)',
    cmpMaterials: 'الخامات',
    cmpFinishes: 'عدد التشطيبات',
    cmpLeadTime: 'مدة التنفيذ',
    cmpDays: 'يوم',
    cmpWarranty: 'الضمان',
    cmpYears: 'سنين',
    betaTag: 'v2',
    buildKicker: 'قطعة قطعة',
    buildTitle: 'شوف الأوضة وهي بتتبنى',
    buildHint: 'كمّل سكرول — كل قطعة بتدخل مكانها والإجمالي بيتحسب',
    buildCta: 'اطلب الأوضة كاملة',
    buildTotal: 'إجمالي الأوضة',
    buildSave: 'توفير ٧٪ لما تاخدها كاملة',
    buildAdded: 'الأوضة اتضافت — ٧٪ خصم',
    previewAdd: 'أضف قطعة',
    previewRotate: 'لف القطعة',
    previewRemove: 'شيل القطعة',
    previewSum: 'إجمالي القطع',
    previewAddAll: 'أضف القطع للسلة',
    previewOverlap: 'في تداخل بين القطع — باعد بينهم أو زوّد عرض الأوضة',
    closeLabel: 'قفل',
    width: 'العرض',
    depth: 'العمق',
    height: 'الارتفاع',
    cm: 'سم',
    fromShowroom: 'من تنفيذنا في المعرض',
    checkout: 'إتمام الطلب',
    cartEmpty: 'السلة فاضية',
    cartEmptyHint: 'ابدأ من الأوض أو جرّب حاسبة المقاس.',
    orderSummary: 'ملخص الطلب',
    total: 'الإجمالي',
    delivery: 'التوصيل والتركيب',
    payment: 'طريقة الدفع',
    cod: 'الدفع عند الاستلام',
    whatsappOrder: 'إرسال الطلب على واتساب',
    orderSent: 'وصل طلبك',
    orderNote: 'هنتواصل معاك لتأكيد المقاسات والموعد.',
    continueShopping: 'كمل تصفح',
    filters: 'الترتيب والفلترة',
    sortDefault: 'الافتراضي',
    sortName: 'بالاسم',
    sheetClose: 'إغلاق',
    qty: 'الكمية',
    remove: 'حذف',
    customPiece: 'قطعة على المقاس',
    measureIntro: 'اكتب مقاس أوضتك، وشوف القطعة بتناسب مكانها ولا لأ — قبل ما تطلب.',
    roomWidth: 'عرض الأوضة',
    roomDepth: 'عمق الأوضة',
    pieceType: 'نوع القطعة',
    pieceSize: 'مقاس القطعة',
    verdictFits: 'مناسب — فيه مساحة حركة مريحة',
    verdictTight: 'مناسب بالعافية — محتاج تقلل المقاس شوية',
    verdictNo: 'مش هيناسب — قلل المقاس أو غيّر اتجاه القطعة',
    clearance: 'مساحة الحركة',
    addCustom: 'أضف القطعة على المقاس للسلة',
    visitCta: 'احجز زيارة للمعرض',
    visitTitle: 'احجز ميعادك في المعرض',
    visitSubmit: 'أكّد الحجز',
    visitDone: 'الحجز اتسجّل',
    bundleTitle: 'الأوضة كاملة بسعر واحد',
    bundleSave: 'توفير',
    bundleCta: 'اطلب الأوضة كاملة',
    shareWa: 'شارك القطعة على واتساب',
    estLabel: 'تقدير مبدئي على المقاس',
    estNote: 'يتأكد بعد القياس — السعر النهائي حسب التشطيب',
    recommended: 'مقاسات مقترحة لأوضتك',
    customRoomsTitle: 'أوض بتتعمل من الصفر',
    customRoomsBody: 'كل قطعة في الأوض دي بتترسم على مقاس المكان، فمفيش مقاسات جاهزة نعرضها. ابدأ بمقاس أوضتك.',
    seeAll: 'شوف الكل',
    backToRooms: 'كل الأوض',
    pieces: 'قطعة',
    disclaimer: 'نموذج عرض تصميمي — ليس الموقع الرسمي للبراند، ولا يتم تنفيذ طلبات حقيقية من هنا.',
    madeIn: 'صناعة دمياط',
    warranty: 'ضمان ١٠ سنوات',
    deliveryNote: 'شحن وتركيب لجميع المحافظات',
    trust1: 'قياس وتركيب داخل بيتك',
    trust2: 'ضمان ١٠ سنوات على الخشب',
    trust3: 'تشطيب على ذوقك',
    trust4: 'متابعة بعد التسليم'
  },

  hero: {
    eyebrow: 'دمياط — أرض أبو هندية',
    title: ['أثاث', 'يتقاس', 'على بيتك'],
    lead: 'بنبدأ من مقاس الأوضة، مش من كتالوج. اختار الأوضة، شوف القطع اللي بتدخل فيها، واطلب القطعة على مقاسك بالظبط.',
    stats: [
      { k: '١٣٧', v: 'تصميم منفَّذ' },
      { k: '١٠', v: 'سنوات ضمان' },
      { k: '٢٧', v: 'محافظة بنوصّلها' }
    ]
  },

  sections: {
    roomsKicker: 'ابدأ من الأوضة',
    roomsTitle: 'كل أوضة بتتحكّى لوحدها',
    roomsLead: 'غرفة النوم غير الأنتريه غير السفرة. اختار الأوضة الأول، وبعدها القطعة.',
    measureKicker: 'الفرق الحقيقي',
    measureTitle: 'القطعة بتتقاس على أوضتك، مش على الرف',
    measureLead: 'حاسبة المقاس بترسم أوضتك بمقياس رسم، وتقولك القطعة بتناسب مكانها ولا محتاجة تعديل — قبل ما تطلب.',
    bestKicker: 'من تنفيذنا',
    bestTitle: 'قطع من المعرض',
    bestLead: 'صور حقيقية من شغلنا في المعرض وفي بيوت العملاء.',
    storyKicker: 'عن الورشة',
    storyTitle: 'من الخشب لحد بيتك',
    storyLead: 'بنشتغل من المصنع في دمياط على طول: النجار، التشطيب، القياس في البيت، والتركيب. من غير وسيط بينك وبين الورشة.',
    storyPoints: [
      { t: 'خشب موسكي وزنك', d: 'خامات مختارة، ومفيش بدائل أرخص بتتخبى ورا التشطيب.' },
      { t: 'قياس في البيت', d: 'منجي بنقيس الأوضة قبل الرسم، عشان القطعة تدخل من الباب وتقف صح.' },
      { t: 'تشطيب على ذوقك', d: 'قشرة خشب طبيعي، دهانات، أو لامينو — تختارها في المعرض.' },
      { t: 'تركيب وتسليم', d: 'فريق التركيب بيجمّع ويظبط، وبنرجع بعد التسليم لو محتاج.' }
    ]
  },

  // الأوض
  rooms: [
    { id: 'bedrooms', title: 'غرف نوم', sub: 'سرير · دولاب · تسريحة · كومودينو', image: 'img/master-bedroom.webp', line: 'من أول السرير لحد آخر درفة في الدولاب.' },
    { id: 'living', title: 'أنتريه', sub: 'ركنة · كنب · فاترينة', image: 'img/corner-sofa.webp', line: 'الأوضة اللي البيت كله بيقعد فيها.' },
    { id: 'dining', title: 'سفرة', sub: 'سفرة · كونسول · بوفيه', image: 'img/dining-console.webp', line: 'طاولة بتكبر مع العيلة.' },
    { id: 'dressing', title: 'دريسنج', sub: 'تسريحة · مرآة · وحدة تخزين', image: 'img/vanity-lumi.webp', line: 'أول حاجة بتشوفها الصبح.' },
    { id: 'kids', title: 'أطفال', sub: 'بالمقاس فقط', image: 'assets/img/plan-kids.svg', line: 'بتكبر مع الطفل، وبالمقاس.', customOnly: true },
    { id: 'kitchens', title: 'مطابخ', sub: 'بالمقاس فقط', image: 'assets/img/plan-kitchen.svg', line: 'المطبخ بيتصمم على مساحة المطبخ.', customOnly: true }
  ],

  realRooms: [
    { img: 'img/clients.webp', t: 'أوضة عميل — دمياط', d: 'ركنة «ألماز» + كونسول «أورا»' },
    { img: 'img/master-bedroom.webp', t: 'غرفة نوم — المنصورة', d: 'غرفة «إليجنت» بالتشطيب البيج' },
    { img: 'img/showroom-wall.webp', t: 'المعرض — طريق رأس أبو هندية', d: 'الدولاب «شفيرون» على الطبيعة' },
    { img: 'img/cabinet-crystal.webp', t: 'فاترينة «كريستال»', d: 'تنفيذ في بيوت العملاء' }
  ],
  buildRoom: {
    room: 'living',
    spots: [{x:30,y:60},{x:74,y:33},{x:52,y:80}]
  },
  sizeSlider: {
    productId: 'n-corner-almas',
    wallCm: 340,
    sizes: [{ w: 200, price: 19500 }, { w: 240, price: 22000 }, { w: 280, price: 24500 }, { w: 320, price: 27500 }],
    note: 'السعر تقديري وبيفرق حسب القماش والتشطيب — المقاس النهائي بيتأكد على الأرض.'
  },
  compare: { picks: ['n-room-elegant', 'n-room-canada'] },

  products: [
    {
      id: 'n-room-elegant', slug: 'bedroom-elegant', room: 'bedrooms',
      name: 'غرفة نوم «إليجنت»', badge: 'الأكثر طلبًا',
      summary: 'غرفة كاملة بلمسة مودرن على كلاسيك: سرير ١٨٠، دولاب ٣ درف، تسريحة بمرآة، وكومودينو. التشطيب في الصور لامينو بيج مع حواف دهبي.',
      price: 78000, priceNote: 'غرفة كاملة — سرير ١٨٠ + دولاب + تسريحة + ٢ كومودينو',
      specs: { width: 320, depth: 260, height: 220 },
      materials: ['خشب موسكي', 'لامينو مقاوم للرطوبة', 'مفصلات هيدروليك'],
      finishes: ['بيج دهبي', 'أبيض مطفي', 'جوزي'],
      images: ['img/master-bedroom.webp', 'img/master-bedroom-d1.webp', 'img/master-bedroom-d2.webp'],
      includes: ['سرير ١٨٠×٢٠٠', 'دولاب ٣ درف', 'تسريحة + مرآة', '٢ كومودينو']
    },
    {
      id: 'n-room-canada', slug: 'bedroom-canada', room: 'bedrooms',
      name: 'غرفة نوم «كندا»',
      summary: 'سرير بظهر مبطّن وقاعدة عالية، مع دولاب وشيش. الخشب ظاهر في الحواف، والتشطيب خفيف عشان الأوضة تبان أوسع.',
      price: 52000, priceNote: 'سرير + شيش + ٢ كومودينو',
      specs: { width: 180, depth: 200, height: 120 },
      materials: ['خشب موسكي', 'قماش مبطّن للظهر', 'دهان بولي يوريثان'],
      finishes: ['بيج فاتح', 'رمادي دخاني', 'أوف وايت'],
      images: ['img/bed-canada.webp', 'img/bed-canada-d1.webp', 'img/bed-canada-d2.webp'],
      includes: ['سرير ١٨٠×٢٠٠', 'شيش + ٢ كومودينو']
    },
    {
      id: 'n-wardrobe-chevron', slug: 'wardrobe-chevron', room: 'bedrooms',
      name: 'دولاب «شفيرون»',
      badge: 'شغل يد',
      summary: 'دولاب ٤ درف بقشرة خشب طبيعي بنقشة شيفيرون، وجوانب زجاج بإضاءة داخلية. أعمق من المعتاد عشان الشماعات تتشال وتتحط براحتها.',
      price: 32000, priceNote: 'دولاب ٤ درف بقشرة طبيعية',
      specs: { width: 220, depth: 62, height: 240 },
      materials: ['قشرة خشب طبيعي', 'زجاج سيكوريت', 'إضاءة LED داخلية'],
      finishes: ['جوزي طبيعي', 'أبنوس', 'عسلي'],
      images: ['img/wardrobe-chevron.webp', 'img/wardrobe-inside.webp', 'img/wardrobe-chevron-d1.webp'],
      includes: ['دولاب ٤ درف', '٢ درج داخلي', 'إضاءة']
    },
    {
      id: 'n-bed-solid', slug: 'bed-solid', room: 'bedrooms',
      name: 'سرير «سوليد»',
      summary: 'قاعدة سرير بظهر مستقيم، تصميم هادي بيقبل أي طراز حواليه. متاح بمقاسات ١٦٠ و١٨٠ و٢٠٠.',
      price: 14500, priceNote: 'قاعدة سرير ١٨٠×٢٠٠',
      specs: { width: 180, depth: 200, height: 110 },
      materials: ['خشب موسكي', 'قشرة بلوط'],
      finishes: ['بلوط فاتح', 'بني محروق'],
      images: ['img/bed-frame.webp', 'img/bed-frame-d1.webp', 'img/bed-frame-d2.webp'],
      includes: ['قاعدة سرير ١٨٠×٢٠٠']
    },
    {
      id: 'n-living-royal', slug: 'living-royal', room: 'living',
      name: 'أنتريه «ملك روحي»', badge: 'من المعرض',
      summary: 'طقم أنتريه كامل: كنبة ٣، كنبتين فردي، وترابيزة. القماش بيختار العميل عيّنته من المعرض، والقاعدة خشب موسكي مش MDF.',
      price: 42000, priceNote: 'طقم كامل: كنبة ٣ + ٢ فردي + ترابيزة',
      specs: { width: 320, depth: 200, height: 90 },
      materials: ['خشب موسكي', 'قماش مقاوم للبقع', 'إسفنج عالي الكثافة'],
      finishes: ['بيج', 'رمادي فاتح', 'أخضر زيتي'],
      images: ['img/living-set.webp', 'img/living-set-d1.webp', 'img/living-set-d2.webp'],
      includes: ['كنبة ٣', '٢ كنبة فردي', 'ترابيزة وسط']
    },
    {
      id: 'n-corner-almas', slug: 'corner-almas', room: 'living',
      name: 'ركنة «ألماز»',
      summary: 'ركنة L بتخزين تحت المقعد. بتتفك وتتركب حسب اتجاه الأوضة، فاليمين والشمال بيتبدلوا من غير ما تغيّر القطعة.',
      price: 24500, priceNote: 'ركنة L بتخزين',
      specs: { width: 280, depth: 180, height: 85 },
      materials: ['خشب موسكي', 'قماش قابل للفك والغسيل'],
      finishes: ['رمادي دخاني', 'بيج رملي', 'أزرق ليلي'],
      images: ['img/corner-sofa.webp', 'img/corner-sofa-d1.webp', 'img/corner-sofa-d2.webp'],
      includes: ['ركنة L', '٢ مسند', 'تخزين داخلي']
    },
    {
      id: 'n-cabinet-crystal', slug: 'cabinet-crystal', room: 'living',
      name: 'فاترينة «كريستال»',
      summary: 'فاترينة بإضاءة داخلية ورفوف زجاج، للأنتريه أو للسفرة. الباب بيتفتح بضغطة.',
      price: 9800, priceNote: 'فاترينة بإضاءة داخلية',
      specs: { width: 120, depth: 45, height: 200 },
      materials: ['خشب موسكي', 'زجاج سيكوريت', 'إضاءة LED'],
      finishes: ['جوزي', 'بيج'],
      images: ['img/cabinet-crystal.webp', 'img/cabinet-crystal-d1.webp', 'img/cabinet-crystal-d2.webp'],
      includes: ['فاترينة باب ضغطة', '٣ رفوف زجاج']
    },
    {
      id: 'n-dining-riviera', slug: 'dining-riviera', room: 'dining',
      name: 'سفرة «ريفييرا»',
      summary: 'طاولة سفرة مع ٦ كراسي، الطاولة بتتفتح لـ٨. الكراسي مبطّنة بقماش قابل للتنظيف.',
      price: 27500, priceNote: 'طاولة + ٦ كراسي',
      specs: { width: 180, depth: 100, height: 76 },
      materials: ['خشب موسكي', 'قشرة طبيعي', 'قماش مبطّن'],
      finishes: ['بيج دهبي', 'جوزي'],
      images: ['img/dining-console.webp', 'img/showroom-wall.webp', 'img/dining-console-d1.webp'],
      includes: ['طاولة ١٨٠ (تتفتح ٢٣٠)', '٦ كراسي']
    },
    {
      id: 'n-console-aura', slug: 'console-aura', room: 'dining',
      name: 'كونسول «أورا»', badge: 'عرض الشهر',
      summary: 'كونسول بمرآة كبيرة ورفّين، بيتحط في مدخل الشقة أو ورا السفرة. العرض المنشور في صفحتنا: ١١٬٠٠٠ ج.م للقطعة الواحدة.',
      price: 11000, priceNote: 'عرض الشهر — قطعة واحدة (من منشور البراند)',
      specs: { width: 160, depth: 40, height: 90 },
      materials: ['خشب موسكي', 'مرآة', 'قشرة طبيعي'],
      finishes: ['بيج/جوزي'],
      images: ['img/console-aura.webp', 'img/console-aura-d1.webp', 'img/console-aura-d2.webp'],
      includes: ['كونسول + مرآة']
    },
    {
      id: 'n-vanity-lumi', slug: 'vanity-lumi', room: 'dressing',
      name: 'تسريحة «لومي»',
      summary: 'تسريحة بمرآة بيضاوية وإضاءة، مع درجين وأرفف جانبية. بتتقفل وتفتح على رفوف تخزين.',
      price: 9800, priceNote: 'تسريحة + مرآة + كرسي',
      specs: { width: 110, depth: 45, height: 160 },
      materials: ['خشب موسكي', 'دهان مطفي', 'مرآة'],
      finishes: ['أوف وايت دهبي', 'أبيض'],
      images: ['img/vanity-lumi.webp', 'img/vanity-lumi-d1.webp', 'img/vanity-lumi-d2.webp'],
      includes: ['تسريحة + مرآة', 'كرسي']
    },
    {
      id: 'n-vanity-rose', slug: 'vanity-rose', room: 'dressing',
      name: 'تسريحة «روز»',
      summary: 'تسريحة بمرآة مقوّسة و٣ أدراج، بتفاصيل دهبي. بتتعمل بنفس المقاس بأي عرض من ٩٠ لـ١٦٠ سم.',
      price: 8900, priceNote: 'تسريحة + مرآة + ٢ درج',
      specs: { width: 120, depth: 45, height: 170 },
      materials: ['خشب موسكي', 'دهان بولي يوريثان'],
      finishes: ['أوف وايت', 'بيج وردي'],
      images: ['img/vanity-rose.webp', 'img/vanity-rose-d1.webp', 'img/vanity-rose-d2.webp'],
      includes: ['تسريحة + مرآة', '٢ درج']
    },
    {
      id: 'n-vanity-pearl', slug: 'vanity-pearl', room: 'dressing',
      name: 'تسريحة «بيرل»',
      summary: 'تسريحة صغيرة للمساحات الضيقة: مرآة بيضاوية، رفّ، ودرج. مناسبة لغرف النوم الصغيرة أو غرف البنات.',
      price: 6400, priceNote: 'تسريحة صغيرة + مرآة',
      specs: { width: 90, depth: 40, height: 165 },
      materials: ['خشب موسكي', 'مرآة', 'دهان مطفي'],
      finishes: ['أوف وايت', 'رمادي فاتح'],
      images: ['img/vanity-pearl.webp', 'img/vanity-pearl-d1.webp', 'img/vanity-pearl-d2.webp'],
      includes: ['تسريحة + مرآة']
    }
  ],

  // حاسبة المقاس: حدود المقاسات المنطقية لكل نوع قطعة
  measurePrep: {
    kicker: 'قبل ما تقيس',
    title: 'أربع خطوات تجهّز أوضتك للمقاس',
    items: [
      'افضي مكان القطعة أو علّم على الأرض بالشريط اللاصق.',
      'اقيس من الحيطة للحيطة عند الأرض — مش عند الكرانيش.',
      'سيب ٦٠ سم على الأقل ممر حركة قدام القطعة.',
      'صوّر الأوضة من الباب، وابعت الصورة مع المقاسات.'
    ],
    cta: 'ابعت المقاسات والصور على واتساب',
    note: 'لو المقاس مش مظبوط، بنجي نقيس في دمياط مجانًا.'
  },

  measure: {
    clearance: 60,

  // التقسيط — بيتحسب منه السطر اللي تحت السعر في كل صفحة منتج
    customImage: 'img/workshop.webp', // سم مساحة حركة مطلوبة قدام القطعة
    types: [
      { id: 'bed', name: 'سرير', w: [100, 180, 200], d: [190, 200, 220], price: 14500 },
      { id: 'wardrobe', name: 'دولاب', w: [80, 200, 320], d: [55, 60, 70], price: 26000 },
      { id: 'dining', name: 'سفرة', w: [90, 160, 260], d: [80, 100, 120], price: 24000 },
      { id: 'corner', name: 'ركنة', w: [160, 280, 360], d: [90, 180, 220], price: 22000 },
      { id: 'vanity', name: 'تسريحة', w: [70, 110, 160], d: [35, 45, 60], price: 8000 },
      { id: 'kitchen', name: 'مطبخ', w: [120, 240, 400], d: [55, 60, 70], price: 34000 }
    ]
  },

  // حجز زيارة للمعرض + التقسيط
  // حجز زيارة للمعرض — أيام وساعات بتتولد في صفحة الزيارة
  visit: { days: 8, slots: ['١٢ — ٤ عصرًا', '٤ — ٨ مساءً', '٨ — ١٠ مساءً'],
  lead: 'الأثاث بيتشترى بالعين واللمس. احجز ميعاد، ونجهّزلك الأوض اللي تناسب مقاسك قبل ما تيجي.',
  note: 'الزيارة مجانية بدون أي التزام — بنقيس ونفهم احتياجك، والقرار قرارك.' },
  installments: { months: 12, label: 'أو قسّطها على', unit: 'شهر', per: 'في الشهر', note: 'تقسيط بدون فوايد من المعرض — بيتأكد وقت الزيارة' },
  builder: {
    kicker: 'بالأوضة مش بالقطعة',
    title: 'جهّز الأوضة كاملة',
    lead: 'اختار اللي محتاجه، والإجمالي بيتحسب فورًا. ٣ قطع أو أكتر بياخدوا خصم ٧٪ تلقائي.',
    total: 'الإجمالي',
    save: 'بتوفر',
    cta: 'ضيف المختار للسلة'
  },

  craft: {
    kicker: 'الخامات والتصنيع',
    title: 'الفرق بين قطعة تعيش ٢٥ سنة وقطعة تعيش موسمين',
    lead: 'بنقولك كل خامة فين بالظبط، وفين بنصرف، وفين مش بنصرف. القطعة اللي مش هتشوفها بعد التركيب هي اللي بتحدد عمرها.',
    rows: [
      { name: 'خشب زان طبيعي', where: 'الهياكل والأدراج والظهر', life: '٢٥ سنة وأكتر', note: 'بيتحمل الفك والتركيب أكتر من مرة، ومقاوم للرطوبة.', clean: 'مسحة قطن شبه ناشفة — ممنوع مية كتير', best: 'غرف نوم وأوض كبيرة بتتفك وتتركب' },
      { name: 'كونتر ميلامين', where: 'الأرفف والوحدات الداخلية', life: '١٢–١٥ سنة', note: 'سطح مقاوم للخدش — مناسب للأرفف اللي مش بتشيل أوزان.', clean: 'مسحة مبللة عادية', best: 'الأرفف والوحدات الداخلية' },
      { name: 'MDF مضغوط', where: 'الأبواب المشغولة والحليات', life: '٨–١٠ سنين', note: 'بيدي تشطيب ناعم ومنحنيات، بنستخدمه في الحليات بس.', clean: 'مسحة ناشفة بس — بيتأثر بالمياه', best: 'الأبواب المشغولة والحليات' },
      { name: 'أقمشة وقطيفة', where: 'الكنب والكراسي', life: 'حسب الاستخدام', note: 'بنبعت عيّنة قبل التنفيذ تلمسها وتشوفها في نور أوضتك.', clean: 'تنظيف جاف أو بخار بحرص', best: 'صالونات بعيدة عن الشمس المباشرة' }
    ]
  },

  delivery: {
    kicker: 'التصنيع والتسليم',
    title: 'قطعتك بتوصل إمتى؟',
    lead: 'المدة بتبدأ من يوم تأكيد المقاس والتشطيب، مش من يوم الحجز.',
    productionDays: 21,
    note: 'المدد تقديرية وبنأكدها معاك على واتساب قبل التنفيذ. التركيب جوه دمياط مجاني.',
    governorates: [
      { name: 'دمياط', days: 2, fee: 0 }, { name: 'الدقهلية', days: 3, fee: 350 },
      { name: 'كفر الشيخ', days: 4, fee: 450 }, { name: 'الغربية', days: 4, fee: 500 },
      { name: 'المنوفية', days: 4, fee: 500 }, { name: 'الشرقية', days: 4, fee: 500 },
      { name: 'القاهرة', days: 3, fee: 450 }, { name: 'الجيزة', days: 3, fee: 450 },
      { name: 'الإسكندرية', days: 4, fee: 550 }, { name: 'البحيرة', days: 5, fee: 550 },
      { name: 'بورسعيد', days: 4, fee: 550 }, { name: 'الإسماعيلية', days: 5, fee: 600 },
      { name: 'السويس', days: 5, fee: 600 }, { name: 'الفيوم', days: 5, fee: 650 },
      { name: 'بني سويف', days: 5, fee: 650 }, { name: 'المنيا', days: 6, fee: 700 },
      { name: 'أسيوط', days: 6, fee: 750 }, { name: 'سوهاج', days: 7, fee: 800 },
      { name: 'قنا', days: 7, fee: 850 }, { name: 'الأقصر', days: 8, fee: 900 },
      { name: 'أسوان', days: 8, fee: 950 }, { name: 'البحر الأحمر', days: 8, fee: 950 },
      { name: 'مطروح', days: 8, fee: 950 }, { name: 'شمال سيناء', days: 9, fee: 1000 },
      { name: 'جنوب سيناء', days: 9, fee: 1000 }, { name: 'الوادي الجديد', days: 9, fee: 1000 }
    ]
  },

  warranty: {
    years: 5,
    title: 'ضمان ٥ سنين على الهيكل',
    body: 'ضمان مكتوب على الهيكل والدهان، وسنة على الميكانيزم والإكسسوار. الصيانة جوه دمياط مجانية.'
  },

  sample: {
    title: 'مش متأكد من لون القماش؟',
    body: 'بنبعتلك عيّنة قماش أو عيّنة دهان لحد باب البيت قبل ما تدفع أي حاجة.',
    cta: 'اطلب عيّنة على واتساب'
  },

  about: {
    kicker: 'عن المعرض',
    title: 'معرض ومصنع في مكان واحد',
    body: [
      'ديما فرنتشر معرض ومصنع أثاث في دمياط، في أرض أبو هندية على طريق بورسعيد. بنصمم وننفّذ غرف نوم وأنتريهات وسفرات وتسريحات، وبنشتغل على المقاس.',
      'الشغل كله بيتنفّذ في ورشتنا، وبنقيس الأوضة في البيت قبل التنفيذ، وبنوصّل ونركّب في كل المحافظات.'
    ],
    points: [
      { t: '١٠ سنوات ضمان', d: 'على الخشب والتجميع، مع خدمة بعد البيع.' },
      { t: 'شحن وتركيب', d: 'لجميع المحافظات، بفريق تركيب من عندنا.' },
      { t: 'قياس قبل التنفيذ', d: 'منعملش قطعة قبل ما نقيس مكانها.' },
      { t: 'تشطيب في المعرض', d: 'بتشوف العيّنة وتلمس الخامة قبل ما تدفع.' }
    ],
    gallery: ['img/master-bedroom.webp', 'img/workshop.webp', 'img/cabinet-crystal.webp', 'img/dining-console.webp', 'img/clients.webp', 'img/showroom-wall.webp']
  },

  footer: {
    columns: [
      { t: 'المعرض', l: [{ t: 'الأوض', h: '#/rooms' }, { t: 'بالمقاس', h: '#/measure' }, { t: 'عن المعرض', h: '#/about' }] },
      { t: 'التواصل', l: [{ t: 'واتساب', h: 'wa' }, { t: 'اتصال', h: 'tel' }, { t: 'الموقع', h: 'map' }] }
    ]
  }
};
