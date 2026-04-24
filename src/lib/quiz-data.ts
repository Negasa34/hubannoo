// ═══════════════════════════════════════════════════════════════════
// Dandeettii-Hubannoo — Quiz Engine & Data Layer
// RIASEC Model: Realistic, Investigative, Artistic, Social, Enterprising, Conventional
// ═══════════════════════════════════════════════════════════════════

export type Language = "or" | "en" | "am";
export type RIASEC = "R" | "I" | "A" | "S" | "E" | "C";
export type AppView = "landing" | "quiz" | "results";

export interface Question {
  id: number;
  category: RIASEC;
  text: Record<Language, string>;
}

export interface Department {
  name: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
  universities: number;
  salaryRange: Record<Language, string>;
  growth: string;
  whereToWork: Record<Language, string[]>;
}

export interface TraitScore {
  trait: RIASEC;
  score: number;
  percentage: number;
}

export interface RIASECInfo {
  name: Record<Language, string>;
  color: string;
  bgColor: string;
  description: Record<Language, string>;
  icon: string;
}

// ─── Likert Scale Labels ─────────────────────────────────────────
export const likertLabels: Record<Language, string[]> = {
  en: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
  or: ["Haqaan Hin Gudhu", "Hin Gudhu", "Dhugaa", "Gudhu", "Haqaan Gudhu"],
  am: ["በኃላ ፊት አልስማም", "አልስማምም", "ገለልተኛ", "ስማማት", "በኃላ ፊት እስማማለሁ"],
};

// ─── 30 RIASEC Questions (5 per category) ────────────────────────
export const questions: Question[] = [
  // ── Realistic (R) ──
  { id: 1, category: "R", text: { en: "I enjoy working with tools, machines, or equipment", or: "Macaasha, meeshaalee ykn qajeelfama waliin hojii hojjachuun naaf galata", am: "በመሳሪያ፣ ማሽን ወይም አነስተኛ ጋር መስራት እወዳለሁ" } },
  { id: 2, category: "R", text: { en: "I prefer hands-on activities over theoretical discussions", or: "Yaada qajeelfamaa irraa hojii qabannee naaf dhinqaa", am: "የተግባር ተግባራትን ከተመንታዊ ውይይቶች ይልቃለኛል" } },
  { id: 3, category: "R", text: { en: "I like building, fixing, or repairing things", or: "Meeshaa oomisha, qoricha ykn sirriitti deebi'e naaf galata", am: "ማሰራት፣ ማጠጣት ወይም ማስተካከል እወዳለሁ" } },
  { id: 4, category: "R", text: { en: "I enjoy outdoor activities and physical work", or: "Hojiwwan bira dachii keessatti fi hojii qaamaa naaf galata", am: "ከቤት ውጭ እንቅስቃሴዎችን እና የአካል ስራን እወዳለሁ" } },
  { id: 5, category: "R", text: { en: "I am good at understanding how mechanical things work", or: "Haalli meeshaalee maashinii ta'e sirriitti hubachuuf nan danda'a", am: "የማሽን ነገሮች እንዴት እንደሚሰሩ ማረጋገጥ ይቻለኛል" } },

  // ── Investigative (I) ──
  { id: 6, category: "I", text: { en: "I am curious about how and why things work", or: "Meeeshoonni akkamitti fi sababumaan hojjatan haala gaarii hubachuu nan jaalat", am: "ነገሮች እንዴት እና ለምን እንደሚሰሩ ጠንቅሜ ነው" } },
  { id: 7, category: "I", text: { en: "I enjoy solving complex problems and puzzles", or: "Gaaffiwwan dinqisiisoo fi golgii sirriitti hafaachuu nan jaalat", am: "ውስብስብ ችግሮችን እና ጥያቄዎችን መፍታት እወዳለሁ" } },
  { id: 8, category: "I", text: { en: "I like conducting scientific experiments or research", or: "Qorannoo saayinsii ykn gorsa qorichaa raawwachuun nan jaalat", am: "ሳይንሳዊ ሙከራዎችን ወይም ጥናትን መስራት እወዳለሁ" } },
  { id: 9, category: "I", text: { en: "I prefer analyzing data to find patterns and solutions", or: "Daataa seensii fi fuula hafaachuu nan jaalat", am: "ስርዓቶችን እና መፍትሄዎችን ለመፈለግ ዳታ ማተኮር እወዳለሁ" } },
  { id: 10, category: "I", text: { en: "I am interested in learning about new discoveries and technologies", or: "Beekumsi haaraa fi teeknoolojii haaraatiin barachuun na dinqa", am: "አዳዲስ ግምገማዎችን እና ቴክኖሎጂዎችን ማስተማር እወዳለሁ" } },

  // ── Artistic (A) ──
  { id: 11, category: "A", text: { en: "I enjoy creative activities like drawing, writing, or music", or: "Galma qopheessuu kan akka fiigee, barreessuu ykn muuziqaa nan jaalat", am: "እንደ መስረቅ፣ መጻፍ ወይም ሙዚቃ ያሉ ፈጠራዊ እንቅስቃሴዎችን እወዳለሁ" } },
  { id: 12, category: "A", text: { en: "I like expressing my ideas through art or design", or: "Yaada koo fi artii ykn designin ibsachuun nan jaalat", am: "አስተሳሰቦቼን በስነ-ጥበብ ወይም ዲዛይን ማሳየት እወዳለሁ" } },
  { id: 13, category: "A", text: { en: "I prefer work that allows me to be creative and original", or: "Hojii kan nan haqaachu qophaa fi haaraa ta'e nan jaalat", am: "ፈጠራ እና ልዩ ነገር መሆንን የሚፍቀደኝን ስራ እወዳለሁ" } },
  { id: 14, category: "A", text: { en: "I enjoy activities that involve self-expression", or: "Waa'ee tokkoon ibsachuun hojii qabachuun nan jaalat", am: "ራስን ማሳየትን የሚያካትት እንቅስቃሴዎችን እወዳለሁ" } },
  { id: 15, category: "A", text: { en: "I appreciate beauty and aesthetics in everyday life", or: "Dhangaa fi bareedaan jireenyaa har'aattii na gaarii agarsiisa", am: "ውበትን እና የእንቅስቃሴ ጥራት በእያንዳንዱ ቀን እመለከታለሁ" } },

  // ── Social (S) ──
  { id: 16, category: "S", text: { en: "I enjoy helping others learn and grow", or: "Namoota biroo barachuu fi dadaalaan isaan gargaachuun nan jaalat", am: "ሌሎችን ማስተማር እና ማሳደግ እወዳለሁ" } },
  { id: 17, category: "S", text: { en: "I am a good listener and people often confide in me", or: "Faca'aachuu gaarii nan danda'a fi namoonni mara dhihaatu", am: "ጥሩ አዳሪ ነኝ እና ሰዎች በተቻለ መጠን ያስታውቃኛል" } },
  { id: 18, category: "S", text: { en: "I prefer working with people rather than alone", or: "Namoota waliin hojii hojjachuun takka takkaa irra naaf dhinqaa", am: "ብቻዬን ከመስራት ከሰዎች ጋር መስራት እወዳለሁ" } },
  { id: 19, category: "S", text: { en: "I am interested in teaching, counseling, or mentoring", or: "Barsiisa, gargaarsa ykn daldala hojii qabachuun na dinqa", am: "ትምህርት፣ ምክር ወይም ምራቅ መስጠት እወዳለሁ" } },
  { id: 20, category: "S", text: { en: "I feel fulfilled when I can make a positive impact on others", or: "Yoo namoota biroo irratti tasaa gaarii kennuu nan danda'e haasawa", am: "በሌሎች ላይ አዎንታዊ ተጽዕኖ ሲፈጥርም ስሜት እሰማለሁ" } },

  // ── Enterprising (E) ──
  { id: 21, category: "E", text: { en: "I am comfortable taking charge and leading a group", or: "Hogganaachuun fi shoora kabajuun nan danda'a", am: "መሪነትን መውሰድ እና ቡድንን መመራት ስለሚቻልኝ እመክራለሁ" } },
  { id: 22, category: "E", text: { en: "I enjoy persuading others to support my ideas", or: "Namoota biroo yaada koo gahuuf oofuu nan jaalat", am: "ሌሎችን ሃሳቦቼን እንዲደግፉ ማስተናገድ እወዳለሁ" } },
  { id: 23, category: "E", text: { en: "I am interested in business, management, or entrepreneurship", or: "Biznesii, manaajaaraa ykn abbaa biznesa taachuu na dinqa", am: "ንግድ፣ አስተዳደር ወይም የንግድ ማቋረጫ ይገባኛል" } },
  { id: 24, category: "E", text: { en: "I like organizing events and managing projects", or: "Tajaajila qopheessuu fi piroojektiin halluu nan jaalat", am: "ዝግጅቶችን ማደራጀት እና ፕሮጀክቶችን መቆጣጠር እወዳለሁ" } },
  { id: 25, category: "E", text: { en: "I am willing to take calculated risks to achieve goals", or: "Galma gaarii argachuuf riiskii qajeelfamaa fudhuun nan danda'a", am: "ግቦችን ለማሳካት ስላስተማር አደጊ ስጋቶችን መውሰድ እቻለለሁ" } },

  // ── Conventional (C) ──
  { id: 26, category: "C", text: { en: "I enjoy organizing information and keeping detailed records", or: "Odeeffannoo qindeessuu fi gabaabsoo to'achuun nan jaalat", am: "መረጃን ማደራጀት እና ዝርዝር መዝገብ ማስቀመጥ እወዳለሁ" } },
  { id: 27, category: "C", text: { en: "I am good at following instructions and procedures precisely", or: "Hordoffii fi tartiiba sirriitti hordofuu nan danda'a", am: "መመሪያዎችን እና ሂደቶችን በትክክል መከተል ይቻለኛል" } },
  { id: 28, category: "C", text: { en: "I prefer work that has clear rules and expectations", or: "Hojii kan haala murteessaa qaba ta'e nan jaalat", am: "ግልጽ ህጎች እና ትርጉሞች ያሉትን ስራ እወዳለሁ" } },
  { id: 29, category: "C", text: { en: "I am detail-oriented and careful in my work", or: "Qajeelfamaan nan qunnamtii fi hojii keessatti cabsoo ta'a", am: "በስራዬ ውስጥ ዝርዝር ትኩረት እና ጥንቃቂ ነኝ" } },
  { id: 30, category: "C", text: { en: "I enjoy working with numbers, data, and spreadsheets", or: "Lakkoofsa, daataa fi spreadsheet waliin hojii hojjachuun nan jaalat", am: "ቁጥር፣ ዳታ እና ስፕረድሺት ጋር መስራት እወዳለሁ" } },
];

// ─── RIASEC Trait Information ────────────────────────────────────
export const riasecInfo: Record<RIASEC, RIASECInfo> = {
  R: {
    name: { en: "Realistic", or: "Qabannee", am: "ትንትናዊ" },
    color: "#16A34A",
    bgColor: "bg-green-500",
    icon: "Wrench",
    description: {
      en: "You are practical, hands-on, and enjoy working with tools, machines, and the physical world.",
      or: "Qabannee dha, hojii qabannee fi macaasha waliin hojjachuun jaalatuu dha.",
      am: "ትንትናዊ፣ ትግባራዊ እና መሳሪያዎች እና ማሽን ጋር መስራት ይወዳሉ።",
    },
  },
  I: {
    name: { en: "Investigative", or: "Qorannoo", am: "መሪ ማስረጃ" },
    color: "#2563EB",
    bgColor: "bg-blue-600",
    icon: "Microscope",
    description: {
      en: "You are analytical, intellectual, and enjoy research, science, and solving complex problems.",
      or: "Qorannoo, yaada cimaa fi gaaffii dinqisiisaa hafaachuun nan jaalat.",
      am: "ተንቀሳቀስ፣ አስተሳሰባዊ እና ጥናትን ይወዳሉ።",
    },
  },
  A: {
    name: { en: "Artistic", or: "Qophaa", am: "የአትነት" },
    color: "#9333EA",
    bgColor: "bg-purple-600",
    icon: "Palette",
    description: {
      en: "You are creative, imaginative, and enjoy original self-expression through art, music, or writing.",
      or: "Qophaa, yaada haaraa qopheessuu fi ibsa dibaa ta'e nan jaalat.",
      am: "ፈጠራዊ፣ ጥልቅ አስተማማኝ እና በስነ-ጥበብ፣ ሙዚቃ ወይም ጽሑፍ ይወዳሉ።",
    },
  },
  S: {
    name: { en: "Social", or: "Namootaa", am: "ማህበራዊ" },
    color: "#DC2626",
    bgColor: "bg-red-600",
    icon: "Users",
    description: {
      en: "You are helpful, empathetic, and enjoy teaching, counseling, and working with people.",
      or: "Gargaarsa, nama feelings of empathy qabuu fi namoota waliin hojjachuun nan jaalat.",
      am: "እርዳታዊ፣ አሳባዊ እና ትምህርትን ይወዳሉ።",
    },
  },
  E: {
    name: { en: "Enterprising", or: "Miseenso", am: "የንግድ ተልዕኳ" },
    color: "#F59E0B",
    bgColor: "bg-amber-500",
    icon: "TrendingUp",
    description: {
      en: "You are persuasive, confident, and enjoy leading, selling, and managing projects.",
      or: "Yoo namoota oofuu nan danda'a, namootiif hogganaa fi piroojekti halluu nan jaalat.",
      am: "ማመኛ፣ ተጠንቀቅና መሪነትን ይወዳሉ።",
    },
  },
  C: {
    name: { en: "Conventional", or: "Tartiibaa", am: "ስርዓታዊ" },
    color: "#0D9488",
    bgColor: "bg-teal-600",
    icon: "ClipboardList",
    description: {
      en: "You are organized, detail-oriented, and enjoy working with data, records, and systems.",
      or: "Qophaa, qajeelfamaan fi daataa, gabaabsoo fi sirba waliin hojjachuun nan jaalat.",
      am: "የተደራጀ፣ ዝርዝር ትኩረት ያለው እና ዳታ ጋር መስራትን ይወዳሉ።",
    },
  },
};

// ─── Ethiopian Department Recommendations ─────────────────────────
export const departmentsByTrait: Record<RIASEC, Department[]> = {
  R: [
    {
      name: { en: "Civil Engineering", or: "Injinerii Qonnaa", am: "የሲቪል ምህንድስና" },
      description: { en: "Design and build infrastructure like roads, bridges, and buildings", or: "Qonnaa, bishaan fi bilaashaa qopheessuu", am: "መንገዶች፣ ግቢያት እና ህንፃዎችን ዲዛይን ማድረግ" },
      icon: "HardHat", universities: 32, growth: "+18%",
      salaryRange: { en: "ETB 15,000 - 45,000/mo", or: "ETB 15,000 - 45,000/w", am: "ETB 15,000 - 45,000/ወር" },
      whereToWork: {
        en: ["Construction Companies", "Government Infrastructure", "Consulting Firms", "Mining Sector"],
        or: ["Makinaa Qonnaa", "Mootummaa Qonnaa", "Firmaa Gargaarsa", "Mana Maashinaa"],
        am: ["የግንባታ ኩባንያዎች", "የመንግስት አዝራር", "የማመላክቻ ኩባንያዎች", "ማዕድን ዘርፍ"],
      },
    },
    {
      name: { en: "Mechanical Engineering", or: "Injinerii Maashinaa", am: "የሜካኒካል ምህንድስና" },
      description: { en: "Design, develop, and maintain mechanical systems and machinery", or: "Sirba maashinaa fi meeshaalee qopheessuu fi eeguu", am: "የሜካኒካል ስርዓቶችን እና ማሽኖችን ዲዛይን ማድረግ" },
      icon: "Cog", universities: 28, growth: "+15%",
      salaryRange: { en: "ETB 18,000 - 50,000/mo", or: "ETB 18,000 - 50,000/w", am: "ETB 18,000 - 50,000/ወር" },
      whereToWork: {
        en: ["Manufacturing Plants", "Automotive Industry", "Energy Sector", "Aerospace"],
        or: ["Manufakcharing", "Manchaalee Bira", "Qilleensa Energii", "Eeroospees"],
        am: ["የፋብሪካ ተቋማት", "የመኪና ኢንዱስትሪ", "የኃይል ዘርፍ", "ኤሮስፔስ"],
      },
    },
    {
      name: { en: "Architecture", or: "Arkiteekchara", am: "አርክቴክቸር" },
      description: { en: "Design functional and aesthetic buildings and spaces", or: "Bilaasha fi bareeda qabu qopheessuu", am: "ተግባራዊ እና ውበት ያለውን ህንፃ ዲዛይን ማድረግ" },
      icon: "Building2", universities: 18, growth: "+12%",
      salaryRange: { en: "ETB 14,000 - 42,000/mo", or: "ETB 14,000 - 42,000/w", am: "ETB 14,000 - 42,000/ወር" },
      whereToWork: {
        en: ["Architecture Firms", "Real Estate", "Urban Planning", "Interior Design"],
        or: ["Firmaa Arkiteekcharaa", "Ganama Dhugaa", "Qophiiffannoo Magaalaa", "Dizaayinii Keessaa"],
        am: ["የአርክቴክቸር ቡድኖች", "ኤስቴት", "የከተማ አቅጣጫ", "የውስጥ ዲዛይን"],
      },
    },
  ],
  I: [
    {
      name: { en: "Medicine (MD)", or: "Haayiluugaa (MD)", am: "መድኃኒት (MD)" },
      description: { en: "Diagnose, treat, and prevent diseases as a medical doctor", or: "Fayyaa adda addaa argachuun fi haayiluu ta'e", am: "ሐኪም ሆኖ የበሽታ ምርመራ፣ ህክምና እና መከላከል" },
      icon: "Stethoscope", universities: 15, growth: "+22%",
      salaryRange: { en: "ETB 20,000 - 80,000/mo", or: "ETB 20,000 - 80,000/w", am: "ETB 20,000 - 80,000/ወር" },
      whereToWork: {
        en: ["Hospitals", "Clinics", "Research Institutes", "Public Health"],
        or: ["Hospitaala", "Kliniikii", "Gorsa Qorannoo", "Fayyumaa Naannoo"],
        am: ["ሆስፒታሎች", "ክሊኒኮች", "የጥናት ተቋማት", "የህዝና ጤና"],
      },
    },
    {
      name: { en: "Pharmacy", or: "Faarmasii", am: "አያያዝ" },
      description: { en: "Study drugs, develop medications, and ensure safe pharmaceutical practices", or: "Qoricha saayinsii barachuun fi faarmasii sagalee ta'e", am: "መድኃኒቶችን ማጥናት እና ደህንነት ማረጋገጥ" },
      icon: "Pill", universities: 20, growth: "+20%",
      salaryRange: { en: "ETB 16,000 - 55,000/mo", or: "ETB 16,000 - 55,000/w", am: "ETB 16,000 - 55,000/ወር" },
      whereToWork: {
        en: ["Pharmacies", "Hospitals", "Pharmaceutical Companies", "Research"],
        or: ["Faarmasii", "Hospitaala", "Kompainii Faarmasii", "Gorsa"],
        am: ["አያያዝ ቤቶች", "ሆስፒታሎች", "የመድኃኒት ኩባንያዎች", "ጥናት"],
      },
    },
    {
      name: { en: "Computer Science", or: "Kompiutaraa Saayinsii", am: "ኮምፒውተር ሳይንስ" },
      description: { en: "Develop software, algorithms, and technology solutions", or: "Softweerii, algoritmii fi teeknoolojii qopheessuu", am: "ሶፍትዌር፣ አልጎሪዝም እና ቴክኖሎጂ ማቋረጥ" },
      icon: "Code", universities: 45, growth: "+30%",
      salaryRange: { en: "ETB 15,000 - 70,000/mo", or: "ETB 15,000 - 70,000/w", am: "ETB 15,000 - 70,000/ወር" },
      whereToWork: {
        en: ["Tech Companies", "Banks", "Startups", "Freelance/Remote"],
        or: ["Kompainii Teeknoolojii", "Baanikii", "Ijoollee", "Freeelans"],
        am: ["ቴክ ኩባንያዎች", "ባንኮች", "ስታርትአፖች", "ፍሪላንስ/ሪሞት"],
      },
    },
  ],
  A: [
    {
      name: { en: "Fine Arts & Design", or: "Artii fi Dizaayinii", am: "የጥበብና ዲዛይን" },
      description: { en: "Create visual art, graphic design, and creative content", or: "Artii, dizaayinii guraawaa fi galma qophaa qopheessuu", am: "ምስሎታዊ ጥበብ፣ ግራፊክ ዲዛይን እና ፈጠራዊ ይዘት መፍጠር" },
      icon: "Paintbrush", universities: 12, growth: "+14%",
      salaryRange: { en: "ETB 10,000 - 35,000/mo", or: "ETB 10,000 - 35,000/w", am: "ETB 10,000 - 35,000/ወር" },
      whereToWork: {
        en: ["Design Agencies", "Media Companies", "Freelance", "Advertising"],
        or: ["Ajensi Dizaayinii", "Midya Kompainii", "Freeelans", "Adwertaayiziing"],
        am: ["የዲዛይን ኤጀንሲዎች", "የሚዲያ ኩባንያዎች", "ፍሪላንስ", "ማስታወቂያ"],
      },
    },
    {
      name: { en: "Journalism & Communication", or: "Gulaalaa fi Qunnamtii", am: "ጋዜጣ እና ግንኙነት" },
      description: { en: "Report news, create content, and manage public communications", or: "Oduu gulaaluu, galma qopheessuu fi qunnamtii addunyaa", am: "ዜና ማስተላለፍ፣ ይዘት መፍጠር እና ግንኙነት መቆጣጠር" },
      icon: "Newspaper", universities: 14, growth: "+16%",
      salaryRange: { en: "ETB 10,000 - 38,000/mo", or: "ETB 10,000 - 38,000/w", am: "ETB 10,000 - 38,000/ወር" },
      whereToWork: {
        en: ["Media Houses", "NGOs", "Government", "Digital Marketing"],
        or: ["Giddugala Midyaa", "NGO", "Mootummaa", "Digiitaalii Maarket"],
        am: ["የሚዲያ ተቋማት", "NGOs", "መንግስት", "ዲጂታል ማስታወቂያ"],
      },
    },
    {
      name: { en: "Theatre Arts & Film", or: "Artii Saffisaa fi Fiilmii", am: "ቴያትር እና ፊልም" },
      description: { en: "Perform, direct, or produce theatre plays and films", or: "Saffisa akka barreeffama isaatiin ykn fiilmii qopheessuu", am: "ተወዳይም፣ ዳይሬክተር ወይም ፕሮዲዩሰር መሆን" },
      icon: "Clapperboard", universities: 6, growth: "+19%",
      salaryRange: { en: "ETB 8,000 - 40,000/mo", or: "ETB 8,000 - 40,000/w", am: "ETB 8,000 - 40,000/ወር" },
      whereToWork: {
        en: ["Film Industry", "TV Stations", "Theatre Groups", "Content Creation"],
        or: ["Indastirii Fiilmii", "TV", "Garee Saffisaa", "Galma Qophaa"],
        am: ["የፊልም ኢንዱስትሪ", "የቴሌቪዥን ተቋማት", "ቴያትር ቡድኖች", "ይዘት ፈጠራ"],
      },
    },
  ],
  S: [
    {
      name: { en: "Social Work", or: "Hojii Namootaa", am: "ማህበራዊ ስራ" },
      description: { en: "Support individuals and communities to improve their well-being", or: "Hawaasa fi namoota fayyumaa isaanii dabaluu gargaaruu", am: "ተበዳች ሰዎችን እና ማህበረሰቦችን ድጋፍ መስጠት" },
      icon: "HeartHandshake", universities: 20, growth: "+17%",
      salaryRange: { en: "ETB 10,000 - 32,000/mo", or: "ETB 10,000 - 32,000/w", am: "ETB 10,000 - 32,000/ወር" },
      whereToWork: {
        en: ["NGOs", "Government Social Services", "Hospitals", "Community Orgs"],
        or: ["NGO", "Mootummaa Fayyumaa", "Hospitaala", "Garee Hawaasa"],
        am: ["NGOs", "የመንግስት አገልግሎት", "ሆስፒታሎች", "ማህበረሰባዊ ድርጅቶች"],
      },
    },
    {
      name: { en: "Education", or: "Barachisa", am: "ትምህርት" },
      description: { en: "Teach and shape the minds of the next generation", or: "Barreeffamtoota dorgommii hordofii fi haaraa barsiisuu", am: "የሚቀጥለውን ትውልቅ መማር እና መምረጥ" },
      icon: "GraduationCap", universities: 40, growth: "+14%",
      salaryRange: { en: "ETB 8,000 - 30,000/mo", or: "ETB 8,000 - 30,000/w", am: "ETB 8,000 - 30,000/ወር" },
      whereToWork: {
        en: ["Schools", "Universities", "Training Centers", "EdTech Companies"],
        or: ["Mana Barachisaa", "Yunivarsiitii", "Giddugala Qopheessuu", "Kompainii EdTech"],
        am: ["ትምህርት ቤቶች", "ዩኒቨርሲቲዎች", "የስልጠና ማዕከሎች", "EdTech ኩባንያዎች"],
      },
    },
    {
      name: { en: "Psychology", or: "Saayikoloogii", am: "ሳይኮሎጂ" },
      description: { en: "Study human behavior and mental processes to help individuals", or: "Hawaasa fi saayikoloogii namootaa barachuu fi gargaaruu", am: "የሰው ባህሪ እና የአእምሮ ሂደቶችን መጠናከር" },
      icon: "Brain", universities: 15, growth: "+21%",
      salaryRange: { en: "ETB 12,000 - 40,000/mo", or: "ETB 12,000 - 40,000/w", am: "ETB 12,000 - 40,000/ወር" },
      whereToWork: {
        en: ["Hospitals", "Clinics", "Schools", "Corporate HR"],
        or: ["Hospitaala", "Kliniikii", "Mana Barachisaa", "HR Korporeetii"],
        am: ["ሆስፒታሎች", "ክሊኒኮች", "ትምህርት ቤቶች", "የድርጅት HR"],
      },
    },
  ],
  E: [
    {
      name: { en: "Business Administration", or: "Buleti Biznesii", am: "የንግድ አስተዳደር" },
      description: { en: "Manage organizations, lead teams, and drive business strategy", or: "Organizaashinii halluu, teamii hogganaa fi straatejii biznesii", am: "ድርጅቶችን መቆጣጠር፣ ቡድኖችን መመራት እና የንግድ ስትራቴጂ" },
      icon: "Briefcase", universities: 48, growth: "+16%",
      salaryRange: { en: "ETB 14,000 - 65,000/mo", or: "ETB 14,000 - 65,000/w", am: "ETB 14,000 - 65,000/ወር" },
      whereToWork: {
        en: ["Corporations", "Banks", "Startups", "Consulting Firms"],
        or: ["Korporeeshin", "Baanikii", "Ijoollee", "Firmaa Gargaarsa"],
        am: ["ኮርፖሬሽኖች", "ባንኮች", "ስታርትአፖች", "የማመላክቻ ኩባንያዎች"],
      },
    },
    {
      name: { en: "Economics", or: "Ekoonomiksii", am: "ኢኮኖሚክስ" },
      description: { en: "Analyze economic trends, policies, and financial systems", or: "Trendii ekoonomiksii, polisiyyii fi sirba finansaanii qorachuun", am: "የኢኮኖሚ ግብሮች፣ ፖሊሲዎች እና የፋይናንስ ስርዓቶች ማተኮር" },
      icon: "BarChart3", universities: 30, growth: "+15%",
      salaryRange: { en: "ETB 14,000 - 55,000/mo", or: "ETB 14,000 - 55,000/w", am: "ETB 14,000 - 55,000/ወር" },
      whereToWork: {
        en: ["National Bank", "World Bank", "Think Tanks", "Corporate Finance"],
        or: ["Baankii Naannoo", "Baankii Addunyaa", "Think Taankii", "Finansa Korporeetii"],
        am: ["ብሔራዊ ባንክ", "የዓለም ባንክ", "ድርጅቶች", "የኮርፖሬት ፋይናንስ"],
      },
    },
    {
      name: { en: "Law (LLB)", or: "Seeraa (LLB)", am: "ሕግ (LLB)" },
      description: { en: "Uphold justice, practice law, and provide legal counsel", or: "Mirkanaa eegu, seeraa hojii hojjachuu fi gorsa seeraa", am: "ፍትህን ማስጠበቅ፣ ሕግን መስራት እና ህጋዊ ምክር መስጠት" },
      icon: "Scale", universities: 25, growth: "+13%",
      salaryRange: { en: "ETB 12,000 - 55,000/mo", or: "ETB 12,000 - 55,000/w", am: "ETB 12,000 - 55,000/ወር" },
      whereToWork: {
        en: ["Law Firms", "Courts", "Government", "Corporate Legal"],
        or: ["Firmaa Seeraa", "Mataa Mirkanaa", "Mootummaa", "Seeraa Korporeetii"],
        am: ["የሕጅ ቢሮዎች", "ፍርዶች", "መንግስት", "የኮርፖሬት ሕጅ"],
      },
    },
  ],
  C: [
    {
      name: { en: "Accounting & Finance", or: "Akaawuntii fi Finansa", am: "ሂሳብ እና ፋይናንስ" },
      description: { en: "Manage financial records, audits, and financial planning", or: "Gabaabsoo finansa, aadiitii fi qophiiffannoo finansaa", am: "የፋይናንስ መዝገብ፣ ኦዲት እና የፋይናንስ እቅድ" },
      icon: "Calculator", universities: 35, growth: "+14%",
      salaryRange: { en: "ETB 12,000 - 50,000/mo", or: "ETB 12,000 - 50,000/w", am: "ETB 12,000 - 50,000/ወር" },
      whereToWork: {
        en: ["Accounting Firms", "Banks", "Government", "Corporate Finance"],
        or: ["Firmaa Akaawuntii", "Baanikii", "Mootummaa", "Finansa Korporeetii"],
        am: ["የሂሳብ ቢሮዎች", "ባንኮች", "መንግስት", "የኮርፖሬት ፋይናንስ"],
      },
    },
    {
      name: { en: "Statistics", or: "Tiriiqqee", am: "ስታቲስቲክስ" },
      description: { en: "Analyze data using statistical methods and mathematical models", or: "Daataa kaayyoo istiitiistikii fi moodeela meetimaatiksiin seensii", am: "በስታቲስቲክ ዘዴዎች እና ሂሳባዊ ሞዴሎች ዳታ ማተኮር" },
      icon: "BarChart3", universities: 18, growth: "+24%",
      salaryRange: { en: "ETB 13,000 - 45,000/mo", or: "ETB 13,000 - 45,000/w", am: "ETB 13,000 - 45,000/ወር" },
      whereToWork: {
        en: ["Research Institutes", "Government Agencies", "Banks", "Tech Companies"],
        or: ["Gorsa Qorannoo", "Ageensii Mootummaa", "Baanikii", "Kompainii Teeknoolojii"],
        am: ["የጥናት ተቋማት", "የመንግስት ድርጅቶች", "ባንኮች", "ቴክ ኩባንያዎች"],
      },
    },
    {
      name: { en: "Information Systems", or: "Mataa Odeeffannoo", am: "የመረጃ ስርዓቶች" },
      description: { en: "Bridge technology and business by managing IT systems and data", or: "Teeknoolojii fi biznesii gidduutti kan daataa fi sirba IT", am: "ቴክኖሎጂ እና ንግድን ማገናኘት እና IT ስርዓቶችን መቆጣጠር" },
      icon: "Database", universities: 22, growth: "+26%",
      salaryRange: { en: "ETB 14,000 - 55,000/mo", or: "ETB 14,000 - 55,000/w", am: "ETB 14,000 - 55,000/ወር" },
      whereToWork: {
        en: ["IT Departments", "Tech Companies", "Banks", "Telecom"],
        or: ["Mataa IT", "Kompainii Teeknoolojii", "Baanikii", "Tileeekom"],
        am: ["IT መምሪያዎች", "ቴክ ኩባንያዎች", "ባንኮች", "ቴሌኮም"],
      },
    },
  ],
};

// ─── Scoring Engine ──────────────────────────────────────────────
const QUESTIONS_PER_CATEGORY = 5;
const MAX_LIKERT = 5;
const MAX_SCORE = QUESTIONS_PER_CATEGORY * MAX_LIKERT; // 25

export function calculateScores(answers: Record<number, number>): TraitScore[] {
  const raw: Record<RIASEC, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  questions.forEach((q) => {
    const val = answers[q.id];
    if (val !== undefined && val >= 1 && val <= 5) {
      raw[q.category] += val;
    }
  });

  return (Object.keys(raw) as RIASEC[])
    .map((trait) => ({
      trait,
      score: raw[trait],
      percentage: Math.round((raw[trait] / MAX_SCORE) * 100),
    }))
    .sort((a, b) => b.score - a.score);
}

export function getTopTrait(scores: TraitScore[]): RIASEC | null {
  if (scores.length === 0 || scores[0].score === 0) return null;
  return scores[0].trait;
}

export function getTopTwoTraits(scores: TraitScore[]): RIASEC[] {
  return scores.filter((s) => s.score > 0).slice(0, 2).map((s) => s.trait);
}

export function getRecommendedDepartments(traits: RIASEC[]): Department[] {
  const seen = new Set<string>();
  const result: Department[] = [];
  for (const trait of traits) {
    for (const dept of departmentsByTrait[trait]) {
      if (!seen.has(dept.name.en)) {
        seen.add(dept.name.en);
        result.push(dept);
      }
    }
  }
  return result;
}

// ─── Quiz UI Translations ────────────────────────────────────────
export const quizT: Record<Language, {
  quizTitle: string;
  quizSubtitle: string;
  questionOf: string;
  previous: string;
  next: string;
  seeResults: string;
  startQuiz: string;
  resultsTitle: string;
  resultsSubtitle: string;
  yourTopTrait: string;
  recommendedDepartments: string;
  whereToWork: string;
  futureGrowth: string;
  salaryRange: string;
  universitiesOffering: string;
  retakeQuiz: string;
  backHome: string;
  careerPath: string;
  traitScores: string;
}> = {
  en: {
    quizTitle: "Psychometric Assessment",
    quizSubtitle: "Answer honestly — there are no right or wrong answers. This helps us understand your unique strengths.",
    questionOf: "of",
    previous: "Previous",
    next: "Next",
    seeResults: "See My Results",
    startQuiz: "Start Quiz",
    resultsTitle: "Your Career Profile",
    resultsSubtitle: "Based on your responses, here's your personalized career guidance.",
    yourTopTrait: "Your Top Personality Trait",
    recommendedDepartments: "Recommended Departments",
    whereToWork: "Where to Work",
    futureGrowth: "Future Job Growth",
    salaryRange: "Salary Range",
    universitiesOffering: "Universities Offering",
    retakeQuiz: "Retake Quiz",
    backHome: "Back to Home",
    careerPath: "Career Path Insights",
    traitScores: "Your Trait Scores",
  },
  or: {
    quizTitle: "Qorannoo Saiyyentistii",
    quizSubtitle: "Sirriitti deebii — gaaffii sirrii ykn dogoggoraa hin jiru. Kun si dandaessisa dandeettii keessanii adda baasu.",
    questionOf: "irraa",
    previous: "Dura",
    next: "Booda",
    seeResults: "Bu'aa Argachu",
    startQuiz: "Ajajaa Jalqabi",
    resultsTitle: "Laalammii Siirraa",
    resultsSubtitle: "Waa'ee deebii keessan, sirriitti laalammii dhuunfaa keenya.",
    yourTopTrait: "Dandeettii Guutuu Keessan",
    recommendedDepartments: "Qubeettii Gargaarsa",
    whereToWork: "Jiraachuuf",
    futureGrowth: "Dabaluu Haaraa",
    salaryRange: "Qabeenyaa Sa'aatii",
    universitiesOffering: "Yunivarsiitiin Kennan",
    retakeQuiz: "Ajajaa Ijoo",
    backHome: "Fuula Deebi'uu",
    careerPath: "Ibsa Laaqana",
    traitScores: "Qabxii Keessan",
  },
  am: {
    quizTitle: "የሳይኮሜትሪክ ግምገማ",
    quizSubtitle: "በእውነት ይመልሱ — ትክክለኛ ወይም ስህተት መልስ የለም።",
    questionOf: "ከ",
    previous: "ቀዳሚ",
    next: "ቀጣይ",
    seeResults: "ውጤቴን ይመልከቱ",
    startQuiz: "ፈተና ጀምር",
    resultsTitle: "የስራ መስልበትዎ",
    resultsSubtitle: "ከመልሶችዎ ጋር የተዛመደ የግል መመሪያ።",
    yourTopTrait: "የራስዎ ቀንበል ባህሪ",
    recommendedDepartments: "የሚመከሩ መምሪያ ክፍሎች",
    whereToWork: "የስራ ቦታዎች",
    futureGrowth: "የወደፊት እድገት",
    salaryRange: "የደመወዝ ሰንሰለት",
    universitiesOffering: "የሚሰጡ ዩኒቨርሲቲዎች",
    retakeQuiz: "ፈተናውን ይድገሙ",
    backHome: "ወደ መነሻ",
    careerPath: "የስራ መንገድ እይታ",
    traitScores: "የባህሪ ውጤቶች",
  },
};
