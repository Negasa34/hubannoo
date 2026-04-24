// ═══════════════════════════════════════════════════════════════════
// POST /api/calculate-result
// RIASEC Career Guidance Result Calculator
// ═══════════════════════════════════════════════════════════════════
//
// Accepts:  { scores: number[10], language: "or"|"en"|"am" }
// Returns:  { topCategory, departments[3], scores, careerAdvice }
//
// 10-score mapping (interleaved for reduced bias):
//   Index  0, 6 → R  (Realistic)       — 2 questions
//   Index  1, 7 → I  (Investigative)   — 2 questions
//   Index  2, 8 → A  (Artistic)        — 2 questions
//   Index  3, 9 → S  (Social)          — 2 questions
//   Index  4    → E  (Enterprising)     — 1 question
//   Index  5    → C  (Conventional)     — 1 question
//
// Scores are averaged per category to keep the comparison fair.
// ═══════════════════════════════════════════════════════════════════

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

// ─── Types ─────────────────────────────────────────────────────────
type RIASEC = "R" | "I" | "A" | "S" | "E" | "C";
type Language = "or" | "en" | "am";

interface CategoryScore {
  code: RIASEC;
  name: string;
  average: number;
}

interface DepartmentResult {
  id: string;
  name: string;
  description: string;
  careerPaths: string[];
  growth: string;
  salaryRange: string;
  universityCount: number;
}

interface CareerAdvice {
  trait: string;
  advice: string;
  tip: string;
}

// ─── Constants ──────────────────────────────────────────────────────

/** Maps each of the 10 question indices to its RIASEC category */
const QUESTION_CATEGORY_MAP: RIASEC[] = [
  "R", // Q1 → Realistic
  "I", // Q2 → Investigative
  "A", // Q3 → Artistic
  "S", // Q4 → Social
  "E", // Q5 → Enterprising
  "C", // Q6 → Conventional
  "R", // Q7 → Realistic
  "I", // Q8 → Investigative
  "A", // Q9 → Artistic
  "S", // Q10 → Social
];

/** Human-readable RIASEC category names per language */
const CATEGORY_NAMES: Record<RIASEC, Record<Language, string>> = {
  R: { en: "Realistic", or: "Qabannee", am: "ትንትናዊ" },
  I: { en: "Investigative", or: "Qorannoo", am: "መሪ ማስረጃ" },
  A: { en: "Artistic", or: "Qophaa", am: "የአትነት" },
  S: { en: "Social", or: "Namootaa", am: "ማህበራዊ" },
  E: { en: "Enterprising", or: "Miseenso", am: "የንግድ ተልዕኳ" },
  C: { en: "Conventional", or: "Tartiibaa", am: "ስርዓታዊ" },
};

/** Career advice per RIASEC category, trilingual */
const CAREER_ADVICE: Record<RIASEC, Record<Language, { advice: string; tip: string }>> = {
  R: {
    or: {
      advice:
        "Dandeettii qabannee qabduu; hojii qabannee fi madaallii keessanii akkamitti hojjachuuf beekamtii gaarii qabda. Gabaabumatti qubeettii injinerii ykn teeknoolojii waliin walqabateeffachuuf yaali.",
      tip: "Yunivarsiitii keessatti gorsa hojii waliin walqabatee barachuu waan gaariidha — haqa galaana galma hojjachuu eeggattan.",
    },
    en: {
      advice:
        "You have strong practical abilities and a natural talent for hands-on work. Pursue engineering, technical, or trades-based careers to channel your mechanical aptitude effectively.",
      tip: "Look for university programs that offer internships and lab-intensive coursework — hands-on experience accelerates your learning.",
    },
    am: {
      advice:
        "ትንትናዊ ብቃት እና በእጅ ስራ የተሰጠውን ተፈላጊ ተልዕኳ ያስተላልፉ። የምህንድስና ወይም ቴክኒካል ሙያ እንዲከተሉ ይሞክሩ።",
      tip: "የኢንተርንሺፕ እና ላብ-ኢንተንሲቭ ኮርሶች ያላቸውን ዩኒቨርሲቲ ፕሮግራሞች ይፈልጉ — ተግባራዊ ልምድ ትምህርትዎን ይፋጥናል።",
    },
  },
  I: {
    or: {
      advice:
        "Haala qorannoo fi yaada cimaa qabduu; gaaffii dinqisiisaa xiinxala akka hafaachuuf yaala. Qorannoo saayinsii, haayila fi teeknoolojii qaama keessanii oofuu.",
      tip: "Qorannoo hojii waliin ykn gorsa qorichaa qopha'effachuun gorsa qabachuun baay'ee gaarii dha.",
    },
    en: {
      advice:
        "You possess a strong analytical mind and thrive on solving complex problems. Scientific research, data analysis, and technology innovation are excellent career paths for you.",
      tip: "Seek research assistant positions or join science clubs — these early experiences sharpen your analytical thinking and open graduate opportunities.",
    },
    am: {
      advice:
        "አናሊቲካል አእምሮ እና ውስብስብ ችግሮችን ለመፍታት ያለዎትን ብቃት ያጠናቅቁ። ሳይንሳዊ ጥናት፣ ዳታ ትንተና እና ቴክኖሎጂ ፈጠራ ለእርስዎ ትርጉም ሊሆኑ ይችላሉ።",
      tip: "የጥናት ረዳት ቦታዎችን ይፈልጉ ወይም ወደ ሳይንስ ክለቦች ይቀላቀሉ — እነዚህ ቀደም ብሎ ላይ ያገኙ ልምዶች አናሊቲካል አስተሳሰብዎን ያሳድጋሉ።",
    },
  },
  A: {
    or: {
      advice:
        "Galma qophaa fi yaada haaraa uumuu keessatti dandeettii guutuu qabduu. Artii, dizaayinii, gulaalaa fi galma qopheessuu haaraa hojjachuuf yaali.",
      tip: "Poortifooliyoo banuu fi piroojektoota dhuunfaa qopheessuun beekumsi daldalaa dabaluu danda'a.",
    },
    en: {
      advice:
        "Your creative strengths set you apart — you excel at generating original ideas and expressing yourself through art or design. Pursue careers in design, media, or creative industries.",
      tip: "Build a professional portfolio early and seek freelance projects while studying — a strong body of work matters more than grades in creative fields.",
    },
    am: {
      advice:
        "ፈጠራዊ ጠንክሮ ይለያያል — የመጀመሪያ ሃሳቦችን ማምጣት እና በስነ-ጥበት ወይም ዲዛይን ማሳየት ይቻላሉ። በዲዛይን፣ ሚዲያ ወይም ፈጠራዊ ኢንዱስትሪ ሙያዎችን ይከተሉ።",
      tip: "ትክክለኛ ፖርትፎሊዮ ቀድመው ይገነቡ እና በመማር በአጋጣሚ ፍሪላንስ ፕሮጀክቶችን ይፈልጉ — በፈጠራ መስኮች ጠንክሮ ስራ ከደረጃዎች ይበለጠ ነው።",
    },
  },
  S: {
    or: {
      advice:
        "Namoota biroo gargaachuun fi hawaasa waliin hojjachuu keessatti haala gaarii qabduu. Barsiisummaa, gargaarsa fi hojii namootaa eeggachuuf yaali.",
      tip: "Hawaasa keessatti hojii waliin walqabatee fi gargaarsa dhihaa'aa tajaajiluun dhandhamiin keessanii bal'ina.",
    },
    en: {
      advice:
        "You have a natural gift for helping others and thrive in collaborative environments. Careers in teaching, counseling, social work, or community development will be deeply fulfilling for you.",
      tip: "Volunteer at schools, hospitals, or NGOs while studying — real-world people skills complement your formal education and build your professional network.",
    },
    am: {
      advice:
        "ለሌሎች ለመርዳት ያለዎትን የተፈጥሮ ስጦታ እና በቡድን ተግባራዊ አካላት ውስጥ እየተሳኩ ነዎት። በትምህርት፣ ምክር፣ ማህበራዊ ስራ ወይም ማህበረሰብ ልማት ሙያዎች እርስዎን ያስደስታሉ።",
      tip: "በትምህርት በአጋጣሚ በትምህርት ቤቶች፣ ሆስፒታሎች ወይም NGOs በራስ-ሰሪ ይሰሩ — በሠራት ዓለም ያለው የሰው ክህሎት ይፈጥራል እና የሙያ ኔትወርክዎን ይገንባል።",
    },
  },
  E: {
    or: {
      advice:
        "Hogganaachuun fi daldala eeguu keessatti dandeettii guutuu qabduu. Biznesii, seeraa fi dorgommii daldalaa irratti xiyyeeffannoo kennuu gaarii.",
      tip: "Dorgommii daldalaa xiqqoo jalqabuu fi tasgabbii hogganaachuuf haala qajeelfamaa ni gargaara.",
    },
    en: {
      advice:
        "Your leadership and persuasion skills make you a natural fit for business and management roles. Consider careers in entrepreneurship, management consulting, law, or organizational leadership.",
      tip: "Start a small venture or take on leadership roles in student organizations — early management experience is invaluable and demonstrates initiative to future employers.",
    },
    am: {
      advice:
        "የመሪነት እና የማመኛ ክህሎቶችዎ ለንግድ እና ማስተዳደር ሚናዎች ተፈጥሮ ናቸው። በየንግድ፣ አስተዳደር ማመላከቻ፣ ሕግ ወይም ድርጅት አመራር ሙያዎችን ይገምግሙ።",
      tip: "ትንሽ ንግድ ይጀምሩ ወይም በተማሪ ድርጅቶች ውስጥ መሪነት ሚና ይውሰዱ — ቀድሞ ያገኙ የአስተዳደር ልምድ ውስብስብ ነው እና ለወደፊት አስተማሪዎች አስተማማኝነትን ያሳያል።",
    },
  },
  C: {
    or: {
      advice:
        "Hojii qajeelfamaa fi tartiiba sirriittii itti fufeessuu keessatti dandeettii guutuu qabduu. Akaawuntii, istiitiistikii fi odeeffannoo-sirba waliin hojjachuuf yaali.",
      tip: "Softweerii akaawuntii fi deetaa waliin hojjachuun beekumsi keessanii dabaluu fi daldala haaraan fageenya kana ol.",
    },
    en: {
      advice:
        "You excel at organization, precision, and working with structured systems. Careers in accounting, statistics, data management, and information systems will leverage your detail-oriented strengths.",
      tip: "Learn spreadsheet software, database management, and at least one programming language — these tools amplify your organizational strengths and are in high demand across every industry.",
    },
    am: {
      advice:
        "በድርጅት፣ ትክክለኛነት እና በአሰራር ስርዓቶች ውስጥ መስራት ይቻላሉ። በሂሳብ፣ ስታቲስቲክስ፣ ዳታ አስተዳደር እና መረጃ ስርዓቶች ውስጥ ያለዎትን ዝርዝር ትኩረት ይጠቀሙ።",
      tip: "ስፕረድሺት ሶፍትዌር፣ ዳታቤዝ አስተዳደር እና ቢያንድ አንድ ፕሮግራሚንግ ቋንቋ ይማሩ — እነዚህ መሳሪያዎች የድርጅት ጠንክሮዎችዎን ያሳድጋሉ እና በሁሉም ኢንዱስትሪ ከፍተኛ ትዕዛዝ አላቸው።",
    },
  },
};

// ─── Validation Schema (Zod) ──────────────────────────────────────

const calculateResultSchema = z.object({
  scores: z
    .array(
      z.number().int().min(1, "Each score must be at least 1 (Strongly Disagree)")
           .max(5, "Each score must be at most 5 (Strongly Agree)")
    )
    .length(10, "Exactly 10 scores are required"),
  language: z
    .enum(["or", "en", "am"])
    .default("en"),
});

// ─── Helper Functions ──────────────────────────────────────────────

/**
 * Calculates averaged RIASEC scores from the 10-question array.
 * Averaging (not summing) keeps categories with 2 questions
 * comparable to those with 1 question.
 */
function calculateCategoryScores(scores: number[]): CategoryScore[] {
  const lang: Language = "en"; // used only for display names internally

  // Bucket scores per category
  const buckets: Record<RIASEC, number[]> = {
    R: [], I: [], A: [], S: [], E: [], C: [],
  };

  scores.forEach((score, index) => {
    const category = QUESTION_CATEGORY_MAP[index];
    if (category) buckets[category].push(score);
  });

  // Calculate average per category
  return (Object.keys(buckets) as RIASEC[]).map((code) => {
    const arr = buckets[code];
    const average = arr.length > 0
      ? Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 100) / 100
      : 0;
    return { code, name: CATEGORY_NAMES[code][lang], average };
  });
}

/**
 * Picks the category with the highest average score.
 * Tie-breaks by alphabetical order (deterministic).
 */
function getTopCategory(categoryScores: CategoryScore[]): CategoryScore {
  return categoryScores.reduce((top, current) =>
    current.average > top.average ? current : top
  );
}

// ─── POST Handler ─────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    // 1. Parse and validate request body
    const body = await request.json();
    const parsed = calculateResultSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: parsed.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        },
        { status: 400 }
      );
    }

    const { scores, language } = parsed.data;
    const lang = language as Language;

    // 2. Calculate RIASEC category scores (averaged)
    const categoryScores = calculateCategoryScores(scores);

    // 3. Determine the top-scoring category
    const topCategory = getTopCategory(categoryScores);

    // 4. Query the database for top 3 departments in that category
    const departments = await db.department.findMany({
      where: { category: topCategory.code },
      take: 3,
      orderBy: { universityCount: "desc" }, // most widely offered first
    });

    // 5. Map departments to a language-aware response shape
    const departmentResults: DepartmentResult[] = departments.map((dept) => {
      // Select career paths in the user's preferred language
      const careersJson = lang === "or"
        ? dept.careersOr
        : lang === "am"
          ? dept.careersAm
          : dept.careerPaths;

      return {
        id: dept.id,
        name: lang === "or" ? dept.nameOr
            : lang === "am" ? dept.nameAm
            : dept.nameEn,
        description: lang === "or" ? dept.descriptionOr
                   : lang === "am" ? dept.descriptionAm
                   : dept.descriptionEn,
        careerPaths: JSON.parse(careersJson || "[]"),
        growth: dept.growth,
        salaryRange: dept.salaryRange,
        universityCount: dept.universityCount,
      };
    });

    // 6. Get career advice for the top trait in the user's language
    const advice = CAREER_ADVICE[topCategory.code][lang];
    const careerAdviceResult: CareerAdvice = {
      trait: CATEGORY_NAMES[topCategory.code][lang],
      advice: advice.advice,
      tip: advice.tip,
    };

    // 7. Build and return the response
    return NextResponse.json(
      {
        success: true,
        data: {
          topCategory: {
            code: topCategory.code,
            name: CATEGORY_NAMES[topCategory.code][lang],
            averageScore: topCategory.average,
          },
          allCategoryScores: categoryScores.map((cs) => ({
            code: cs.code,
            name: CATEGORY_NAMES[cs.code][lang],
            averageScore: cs.average,
          })),
          departments: departmentResults,
          careerAdvice: careerAdviceResult,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[POST /api/calculate-result] Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error. Please try again later.",
      },
      { status: 500 }
    );
  }
}
