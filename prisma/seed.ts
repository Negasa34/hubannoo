// ═══════════════════════════════════════════════════════════════════
// Dandeettii-Hubannoo — Database Seed Script
// Populates the departments table with Ethiopian university data
// Run: bun run prisma/seed.ts
// ═══════════════════════════════════════════════════════════════════

import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const departments = [
  // ── Realistic (R) ──
  {
    nameOr: "Injinerii Qonnaa",
    nameEn: "Civil Engineering",
    nameAm: "የሲቪል ምህንድስና",
    category: "R",
    descriptionOr: "Qonnaa, bishaan fi bilaashaa qopheessuu",
    descriptionEn: "Design and build infrastructure like roads, bridges, and buildings",
    descriptionAm: "መንገዶች፣ ግቢያት እና ህንፃዎችን ዲዛይን ማድረግ",
    careerPaths: JSON.stringify(["Site Engineer", "Structural Engineer", "Project Manager", "Urban Planner", "Construction Consultant"]),
    growthRate: "+18%",
    salaryRange: "ETB 15,000 - 45,000/mo",
    universityCount: 32,
  },
  {
    nameOr: "Injinerii Maashinaa",
    nameEn: "Mechanical Engineering",
    nameAm: "የሜካኒካል ምህንድስና",
    category: "R",
    descriptionOr: "Sirba maashinaa fi meeshaalee qopheessuu fi eeguu",
    descriptionEn: "Design, develop, and maintain mechanical systems and machinery",
    descriptionAm: "የሜካኒካል ስርዓቶችን እና ማሽኖችን ዲዛይን ማድረግ",
    careerPaths: JSON.stringify(["Mechanical Engineer", "Maintenance Engineer", "Manufacturing Specialist", "Automotive Engineer", "HVAC Technician"]),
    growthRate: "+15%",
    salaryRange: "ETB 18,000 - 50,000/mo",
    universityCount: 28,
  },
  {
    nameOr: "Arkiteekchara",
    nameEn: "Architecture",
    nameAm: "አርክቴክቸር",
    category: "R",
    descriptionOr: "Bilaasha fi bareeda qabu qopheessuu",
    descriptionEn: "Design functional and aesthetic buildings and spaces",
    descriptionAm: "ተግባራዊ እና ውበት ያለውን ህንፃ ዲዛይን ማድረግ",
    careerPaths: JSON.stringify(["Architect", "Urban Designer", "Interior Designer", "Landscape Architect", "Project Architect"]),
    growthRate: "+12%",
    salaryRange: "ETB 14,000 - 42,000/mo",
    universityCount: 18,
  },

  // ── Investigative (I) ──
  {
    nameOr: "Haayiluugaa (MD)",
    nameEn: "Medicine (MD)",
    nameAm: "መድኃኒት (MD)",
    category: "I",
    descriptionOr: "Fayyaa adda addaa argachuun fi haayiluu ta'e",
    descriptionEn: "Diagnose, treat, and prevent diseases as a medical doctor",
    descriptionAm: "ሐኪም ሆኖ የበሽታ ምርመራ፣ ህክምና እና መከላከል",
    careerPaths: JSON.stringify(["Medical Doctor", "Surgeon", "Pediatrician", "Public Health Officer", "Medical Researcher"]),
    growthRate: "+22%",
    salaryRange: "ETB 20,000 - 80,000/mo",
    universityCount: 15,
  },
  {
    nameOr: "Faarmasii",
    nameEn: "Pharmacy",
    nameAm: "አያያዝ",
    category: "I",
    descriptionOr: "Qoricha saayinsii barachuun fi faarmasii sagalee ta'e",
    descriptionEn: "Study drugs, develop medications, and ensure safe pharmaceutical practices",
    descriptionAm: "መድኃኒቶችን ማጥናት እና ደህንነት ማረጋገጥ",
    careerPaths: JSON.stringify(["Pharmacist", "Clinical Pharmacist", "Pharmaceutical Researcher", "Regulatory Affairs Specialist", "Drug Safety Officer"]),
    growthRate: "+20%",
    salaryRange: "ETB 16,000 - 55,000/mo",
    universityCount: 20,
  },
  {
    nameOr: "Kompiutaraa Saayinsii",
    nameEn: "Computer Science",
    nameAm: "ኮምፒውተር ሳይንስ",
    category: "I",
    descriptionOr: "Softweerii, algoritmii fi teeknoolojii qopheessuu",
    descriptionEn: "Develop software, algorithms, and technology solutions",
    descriptionAm: "ሶፍትዌር፣ አልጎሪዝም እና ቴክኖሎጂ ማቋረጥ",
    careerPaths: JSON.stringify(["Software Engineer", "Data Scientist", "AI/ML Engineer", "DevOps Engineer", "Cybersecurity Analyst"]),
    growthRate: "+30%",
    salaryRange: "ETB 15,000 - 70,000/mo",
    universityCount: 45,
  },

  // ── Artistic (A) ──
  {
    nameOr: "Artii fi Dizaayinii",
    nameEn: "Fine Arts & Design",
    nameAm: "የጥበብና ዲዛይን",
    category: "A",
    descriptionOr: "Artii, dizaayinii guraawaa fi galma qophaa qopheessuu",
    descriptionEn: "Create visual art, graphic design, and creative content",
    descriptionAm: "ምስሎታዊ ጥበብ፣ ግራፊክ ዲዛይን እና ፈጠራዊ ይዘት መፍጠር",
    careerPaths: JSON.stringify(["Graphic Designer", "UI/UX Designer", "Creative Director", "Illustrator", "Art Director"]),
    growthRate: "+14%",
    salaryRange: "ETB 10,000 - 35,000/mo",
    universityCount: 12,
  },
  {
    nameOr: "Gulaalaa fi Qunnamtii",
    nameEn: "Journalism & Communication",
    nameAm: "ጋዜጣ እና ግንኙነት",
    category: "A",
    descriptionOr: "Oduu gulaaluu, galma qopheessuu fi qunnamtii addunyaa",
    descriptionEn: "Report news, create content, and manage public communications",
    descriptionAm: "ዜና ማስተላልፍ፣ ይዘት መፍጠር እና ግንኙነት መቆጣጠር",
    careerPaths: JSON.stringify(["Journalist", "News Anchor", "PR Specialist", "Content Creator", "Media Analyst"]),
    growthRate: "+16%",
    salaryRange: "ETB 10,000 - 38,000/mo",
    universityCount: 14,
  },
  {
    nameOr: "Artii Saffisaa fi Fiilmii",
    nameEn: "Theatre Arts & Film",
    nameAm: "ቴያትር እና ፊልም",
    category: "A",
    descriptionOr: "Saffisa akka barreeffama isaatiin ykn fiilmii qopheessuu",
    descriptionEn: "Perform, direct, or produce theatre plays and films",
    descriptionAm: "ተወዳይም፣ ዳይሬክተር ወይም ፕሮዲዩሰር መሆን",
    careerPaths: JSON.stringify(["Film Director", "Actor/Actress", "Screenwriter", "Producer", "Cinematographer"]),
    growthRate: "+19%",
    salaryRange: "ETB 8,000 - 40,000/mo",
    universityCount: 6,
  },

  // ── Social (S) ──
  {
    nameOr: "Hojii Namootaa",
    nameEn: "Social Work",
    nameAm: "ማህበራዊ ስራ",
    category: "S",
    descriptionOr: "Hawaasa fi namoota fayyumaa isaanii dabaluu gargaaruu",
    descriptionEn: "Support individuals and communities to improve their well-being",
    descriptionAm: "ተበዳች ሰዎችን እና ማህበረሰቦችን ድጋፍ መስጠት",
    careerPaths: JSON.stringify(["Social Worker", "Community Developer", "NGO Program Manager", "Child Protection Officer", "Counselor"]),
    growthRate: "+17%",
    salaryRange: "ETB 10,000 - 32,000/mo",
    universityCount: 20,
  },
  {
    nameOr: "Barachisa",
    nameEn: "Education",
    nameAm: "ትምህርት",
    category: "S",
    descriptionOr: "Barreeffamtoota dorgommii hordofii fi haaraa barsiisuu",
    descriptionEn: "Teach and shape the minds of the next generation",
    descriptionAm: "የሚቀጥለውን ትውልቅ መማር እና መምረጥ",
    careerPaths: JSON.stringify(["Teacher", "School Principal", "Curriculum Developer", "Education Consultant", "Lecturer"]),
    growthRate: "+14%",
    salaryRange: "ETB 8,000 - 30,000/mo",
    universityCount: 40,
  },
  {
    nameOr: "Saayikoloogii",
    nameEn: "Psychology",
    nameAm: "ሳይኮሎጂ",
    category: "S",
    descriptionOr: "Hawaasa fi saayikoloogii namootaa barachuu fi gargaaruu",
    descriptionEn: "Study human behavior and mental processes to help individuals",
    descriptionAm: "የሰው ባህሪ እና የአእምሮ ሂደቶችን መጠናከር",
    careerPaths: JSON.stringify(["Psychologist", "Clinical Therapist", "HR Psychologist", "School Counselor", "Research Psychologist"]),
    growthRate: "+21%",
    salaryRange: "ETB 12,000 - 40,000/mo",
    universityCount: 15,
  },

  // ── Enterprising (E) ──
  {
    nameOr: "Buleti Biznesii",
    nameEn: "Business Administration",
    nameAm: "የንግድ አስተዳደር",
    category: "E",
    descriptionOr: "Organizaashinii halluu, teamii hogganaa fi straatejii biznesii",
    descriptionEn: "Manage organizations, lead teams, and drive business strategy",
    descriptionAm: "ድርጅቶችን መቆጣጠር፣ ቡድኖችን መመራት እና የንግድ ስትራቴጂ",
    careerPaths: JSON.stringify(["Business Manager", "CEO/COO", "Management Consultant", "Operations Director", "Entrepreneur"]),
    growthRate: "+16%",
    salaryRange: "ETB 14,000 - 65,000/mo",
    universityCount: 48,
  },
  {
    nameOr: "Ekoonomiksii",
    nameEn: "Economics",
    nameAm: "ኢኮኖሚክስ",
    category: "E",
    descriptionOr: "Trendii ekoonomiksii, polisiyyii fi sirba finansaanii qorachuun",
    descriptionEn: "Analyze economic trends, policies, and financial systems",
    descriptionAm: "የኢኮኖሚ ግብሮች፣ ፖሊሲዎች እና የፋይናንስ ስርዓቶች ማተኮር",
    careerPaths: JSON.stringify(["Economist", "Policy Analyst", "Financial Advisor", "Banking Officer", "Trade Analyst"]),
    growthRate: "+15%",
    salaryRange: "ETB 14,000 - 55,000/mo",
    universityCount: 30,
  },
  {
    nameOr: "Seeraa (LLB)",
    nameEn: "Law (LLB)",
    nameAm: "ሕግ (LLB)",
    category: "E",
    descriptionOr: "Mirkanaa eegu, seeraa hojii hojjachuu fi gorsa seeraa",
    descriptionEn: "Uphold justice, practice law, and provide legal counsel",
    descriptionAm: "ፍትህን ማስጠበቅ፣ ሕግን መስራት እና ህጋዊ ምክር መስጠት",
    careerPaths: JSON.stringify(["Lawyer", "Judge", "Legal Advisor", "Corporate Counsel", "Human Rights Advocate"]),
    growthRate: "+13%",
    salaryRange: "ETB 12,000 - 55,000/mo",
    universityCount: 25,
  },

  // ── Conventional (C) ──
  {
    nameOr: "Akaawuntii fi Finansa",
    nameEn: "Accounting & Finance",
    nameAm: "ሂሳብ እና ፋይናንስ",
    category: "C",
    descriptionOr: "Gabaabsoo finansa, aadiitii fi qophiiffannoo finansaa",
    descriptionEn: "Manage financial records, audits, and financial planning",
    descriptionAm: "የፋይናንስ መዝገብ፣ ኦዲት እና የፋይናንስ እቅድ",
    careerPaths: JSON.stringify(["Accountant", "Auditor", "Financial Analyst", "Tax Consultant", "CFO"]),
    growthRate: "+14%",
    salaryRange: "ETB 12,000 - 50,000/mo",
    universityCount: 35,
  },
  {
    nameOr: "Tiriiqqee",
    nameEn: "Statistics",
    nameAm: "ስታቲስቲክስ",
    category: "C",
    descriptionOr: "Daataa kaayyoo istiitiistikii fi moodeela meetimaatiksiin seensii",
    descriptionEn: "Analyze data using statistical methods and mathematical models",
    descriptionAm: "በስታቲስቲክ ዘዴዎች እና ሂሳባዊ ሞዴሎች ዳታ ማተኮር",
    careerPaths: JSON.stringify(["Statistician", "Data Analyst", "Biostatistician", "Actuary", "Research Analyst"]),
    growthRate: "+24%",
    salaryRange: "ETB 13,000 - 45,000/mo",
    universityCount: 18,
  },
  {
    nameOr: "Mataa Odeeffannoo",
    nameEn: "Information Systems",
    nameAm: "የመረጃ ስርዓቶች",
    category: "C",
    descriptionOr: "Teeknoolojii fi biznesii gidduutti kan daataa fi sirba IT",
    descriptionEn: "Bridge technology and business by managing IT systems and data",
    descriptionAm: "ቴክኖሎጂ እና ንግድን ማገናኘት እና IT ስርዓቶችን መቆጣጠር",
    careerPaths: JSON.stringify(["IT Manager", "Systems Analyst", "Database Administrator", "IT Consultant", "Business Analyst"]),
    growthRate: "+26%",
    salaryRange: "ETB 14,000 - 55,000/mo",
    universityCount: 22,
  },
];

async function main() {
  console.log("🌱 Seeding departments table...\n");

  // Clear existing data
  await db.department.deleteMany();
  console.log("  ✓ Cleared existing departments");

  // Insert all departments
  const result = await db.department.createMany({
    data: departments,
  });

  console.log(`  ✓ Inserted ${result.count} departments\n`);

  // Verify UTF-8 storage by reading back a sample
  const sample = await db.department.findFirst({
    where: { category: "I", nameEn: "Medicine (MD)" },
  });

  if (sample) {
    console.log("  ✓ UTF-8 verification:");
    console.log(`    EN: ${sample.nameEn}`);
    console.log(`    OR: ${sample.nameOr}`);
    console.log(`    AM: ${sample.nameAm}`);
    console.log(`    Paths: ${sample.careerPaths}`);
  }

  // Summary per category
  const categories = ["R", "I", "A", "S", "E", "C"] as const;
  const labels = { R: "Realistic", I: "Investigative", A: "Artistic", S: "Social", E: "Enterprising", C: "Conventional" };
  console.log("\n  📊 Departments by category:");
  for (const cat of categories) {
    const count = await db.department.count({ where: { category: cat } });
    console.log(`    ${cat} (${labels[cat]}): ${count} departments`);
  }

  console.log("\n✅ Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
