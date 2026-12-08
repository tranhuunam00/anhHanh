// Constants for the AI Vocabulary Import modal (paste-text extraction only).

export const MAX_WORD_LIMIT = 5000;

export const DEFAULT_LANG = "en";
export const DEFAULT_VOCAB_LEVEL = "intermediate";
export const DEFAULT_CONFLICT_STRATEGY = "skip_existing";

// Strategies accepted by batchImportVocab when duplicates exist
export const CONFLICT_STRATEGIES = ["skip_existing", "overwrite", "keep_both"];

// 6 Supported Languages
export const EXTRACT_LANGUAGES = [
  { id: "en", label: "Tiếng Anh", native: "English", flag: "🇬🇧" },
  { id: "ja", label: "Tiếng Nhật", native: "日本語", flag: "🇯🇵" },
  { id: "zh", label: "Tiếng Trung", native: "中文", flag: "🇨🇳" },
  { id: "ko", label: "Tiếng Hàn", native: "한국어", flag: "🇰🇷" },
  { id: "fr", label: "Tiếng Pháp", native: "Français", flag: "🇫🇷" },
  { id: "de", label: "Tiếng Đức", native: "Deutsch", flag: "🇩🇪" },
];

// Vocabulary Filtering Levels
export const VOCAB_LEVELS = [
  {
    id: "intermediate",
    label: "Trung cấp (B1 – C2)",
    badge: "Khuyên dùng",
    desc: "Tự động lọc bỏ các từ vựng quá dễ (say, note, tell, good, bad...)",
  },
  {
    id: "advanced",
    label: "Nâng cao & Học thuật (B2 – C2)",
    badge: "IELTS 6.5+",
    desc: "Chỉ chọn lọc từ vựng học thuật, collocations hay, idioms",
  },
  {
    id: "expert",
    label: "Chuyên sâu (C1 – C2)",
    badge: "IELTS 8.0+",
    desc: "Thuật ngữ chuyên ngành tinh tế, lối diễn đạt cao cấp",
  },
  {
    id: "all",
    label: "Tất cả (A1 – C2)",
    badge: "Mọi cấp độ",
    desc: "Lấy đầy đủ từ vựng từ cơ bản đến nâng cao",
  },
];

// Diverse samples by language for quick testing
export const SAMPLES_BY_LANG = {
  en: [
    {
      label: "📰 Báo chí / Tech",
      text: `Artificial intelligence is rapidly revolutionizing the global healthcare landscape. Cutting-edge diagnostic algorithms and predictive models now assist clinicians in detecting anomalies earlier than ever before. However, regulatory frameworks must keep pace with these groundbreaking innovations to safeguard data privacy and patient autonomy.`,
    },
    {
      label: "🎓 Đọc hiểu IELTS",
      text: `Biodiversity loss poses an existential threat to ecological resilience. Habitat fragmentation and rampant deforestation have driven countless indigenous species to the brink of extinction. Conservationists advocate for sustainable reforestation initiatives and stricter environmental legislation to mitigate catastrophic biodiversity decline.`,
    },
    {
      label: "📜 Song ngữ / Unit 1",
      text: `Unit 1
1. Điện mừng: message of congratulations
2. Đồng chí: comrade
3. Bí thư thứ nhất: First Secretary of the Central Committee
4. Tổng Bí thư: General Secretary
5. Đại hội toàn quốc: National Congress
6. Dưới sự lãnh đạo: under the leadership
7. Hiệp định miễn thị thực: Agreement on Visa Exemption
8. Hộ chiếu phổ thông: ordinary passport
9. Có hiệu lực: enter into force
10. Nhân dịp trọng đại này: On this momentous occasion`,
    },
  ],
  ja: [
    {
      label: "📰 Tin tức Nhật (NHK)",
      text: `人工知能（AI）の急速な普及に伴い、医療分野における診断支援システムの導入が進んでいます。最新の画像認識技術を活用することで、医師が病気の早期兆候を見逃すリスクを減らすことが期待されています。しかし、患者の個人情報保護やアルゴリズムの透明性確保など、解決すべき倫理的課題も多く残されています。`,
    },
    {
      label: "📜 Song ngữ Nhật - Việt",
      text: `1. 人工知能: trí tuệ nhân tạo
2. 早期発見: phát hiện sớm
3. 個人情報保護: bảo vệ thông tin cá nhân
4. 透明性: tính minh bạch
5. 持続可能な開発: phát triển bền vững
6. 画像認識技術: công nghệ nhận dạng hình ảnh`,
    },
  ],
  zh: [
    {
      label: "📰 Tin tức / Khoa học",
      text: `随着人工智能技术的飞速发展，现代医疗领域正在经历前所未有的深刻变革。先进的算法模型不仅能够辅助临床医生进行精准诊断，还能大幅提高疾病筛查的效率。然而，数据安全与隐私保护依然是亟待解决的关键问题。`,
    },
    {
      label: "📜 Song ngữ Trung - Việt",
      text: `1. 人工智能: trí tuệ nhân tạo
2. 临床诊断: chẩn đoán lâm sàng
3. 隐私保护: bảo vệ quyền riêng tư
4. 可持续发展: phát triển bền vững
5. 深刻变革: sự chuyển biến sâu sắc`,
    },
  ],
  ko: [
    {
      label: "📰 Tin tức / Đọc hiểu",
      text: `인공지능 기술의 눈부신 발전으로 의료 분야에 커다란 혁신이 일어나고 있습니다. 첨단 딥러닝 알고리즘은 의사들의 정밀 진단을 보조하여 질병의 조기 발견 가능성을 획기적으로 높이고 있습니다.`,
    },
    {
      label: "📜 Song ngữ Hàn - Việt",
      text: `1. 인공지능: trí tuệ nhân tạo
2. 정밀 진단: chẩn đoán chính xác
3. 조기 발견: phát hiện sớm
4. 개인정보 보호: bảo vệ thông tin cá nhân`,
    },
  ],
  fr: [
    {
      label: "📰 Tin tức Pháp (Le Monde)",
      text: `L'intelligence artificielle transforme profondément les systèmes de santé mondiaux. Les algorithmes d'apprentissage automatique permettent désormais d'assister les praticiens dans le dépistage précoce des maladies.`,
    },
    {
      label: "📜 Song ngữ Pháp - Việt",
      text: `1. l'intelligence artificielle: trí tuệ nhân tạo
2. le dépistage précoce: sự tầm soát sớm
3. le développement durable: phát triển bền vững`,
    },
  ],
  de: [
    {
      label: "📰 Tin tức Đức (Spiegel)",
      text: `Die künstliche Intelligenz revolutioniert derzeit das moderne Gesundheitswesen weltweit. Leistungsstarke Algorithmen unterstützen Ärztinnen und Ärzte bei der frühzeitigen Erkennung von Krankheiten.`,
    },
    {
      label: "📜 Song ngữ Đức - Việt",
      text: `1. die künstliche Intelligenz: trí tuệ nhân tạo
2. das Gesundheitswesen: hệ thống y tế
3. die nachhaltige Entwicklung: phát triển bền vững`,
    },
  ],
};

export const PLACEHOLDERS = {
  en: "Dán bất kỳ đoạn văn bản tiếng Anh nào bạn muốn học từ vựng (bài báo, truyện ngắn, email công việc, bài đọc thi, danh sách song ngữ... tối đa 5.000 từ)...",
  ja: "Dán bất kỳ đoạn văn bản tiếng Nhật nào (bài báo NHK, truyện, tài liệu JLPT, danh sách từ vựng song ngữ Nhật - Việt... tối đa 5.000 từ)...",
  zh: "Dán bất kỳ đoạn văn bản tiếng Trung nào (tin tức, tài liệu HSK, bài đọc, danh sách từ vựng song ngữ Trung - Việt... tối đa 5.000 từ)...",
  ko: "Dán bất kỳ đoạn văn bản tiếng Hàn nào (tin tức, tài liệu TOPIK, danh sách từ vựng song ngữ Hàn - Việt... tối đa 5.000 từ)...",
  fr: "Dán bất kỳ đoạn văn bản tiếng Pháp nào (bài báo, tài liệu DELF/DALF, danh sách từ vựng song ngữ Pháp - Việt... tối đa 5.000 từ)...",
  de: "Dán bất kỳ đoạn văn bản tiếng Đức nào (bài báo, tài liệu Goethe, danh sách từ vựng song ngữ Đức - Việt... tối đa 5.000 từ)...",
};
