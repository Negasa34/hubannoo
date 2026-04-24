// ═══════════════════════════════════════════════════════════════════
// generateResultsPDF — jsPDF Report Generator
// Generates a professional PDF summary of the student's RIASEC results
// ═══════════════════════════════════════════════════════════════════

import jsPDF from "jspdf";
import type { TraitScore, RIASEC, Language, Department } from "@/lib/quiz-data";
import { riasecInfo } from "@/lib/quiz-data";

interface PDFGenerationParams {
  scores: TraitScore[];
  topTrait: RIASEC;
  language: Language;
  recommendedDepts: Department[];
}

// Trivial UTF-8 safe subset — only basic Latin & common punctuation
const SAFE_CHARS = /^[A-Za-z0-9\s.,:;!?'"+\-()/%&@#$*<>=\[\]{}\n\r]+$/;

function safeText(text: string): string {
  // jsPDF default fonts don't support Ethiopic script, so we sanitize
  // For Amharic/Oromo text, provide a transliterated fallback
  if (SAFE_CHARS.test(text)) return text;
  // If it contains non-Latin chars, indicate it should be viewed online
  return "[See online version for full multilingual content]";
}

// Trilingual department names (ASCII-safe fallbacks)
const deptNamesAscii: Record<string, string> = {
  "Civil Engineering": "Civil Engineering",
  "Mechanical Engineering": "Mechanical Engineering",
  Architecture: "Architecture",
  "Medicine (MD)": "Medicine (MD)",
  Pharmacy: "Pharmacy",
  "Computer Science": "Computer Science",
  "Fine Arts & Design": "Fine Arts & Design",
  "Journalism & Communication": "Journalism & Communication",
  "Theatre Arts & Film": "Theatre Arts & Film",
  "Social Work": "Social Work",
  Education: "Education",
  Psychology: "Psychology",
  "Business Administration": "Business Administration",
  Economics: "Economics",
  "Law (LLB)": "Law (LLB)",
  "Accounting & Finance": "Accounting & Finance",
  Statistics: "Statistics",
  "Information Systems": "Information Systems",
};

export function generateResultsPDF({
  scores,
  topTrait,
  language,
  recommendedDepts,
}: PDFGenerationParams) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // ─── Color palette ───
  const primary = [26, 115, 232] as [number, number, number]; // #1A73E8
  const dark = [17, 24, 39] as [number, number, number]; // #111827
  const gray = [107, 114, 128] as [number, number, number]; // #6B7280
  const lightGray = [243, 244, 246] as [number, number, number]; // #F3F4F6
  const orange = [245, 158, 11] as [number, number, number]; // #F59E0B

  // ─── Helper: draw horizontal line ───
  const drawLine = ( yPos: number) => {
    doc.setDrawColor(...lightGray);
    doc.setLineWidth(0.5);
    doc.line(margin, yPos, pageWidth - margin, yPos);
  };

  // ─── Helper: add new page if needed ───
  const checkPage = (needed: number) => {
    if (y + needed > 270) {
      doc.addPage();
      y = margin;
    }
  };

  // ═══════════════════════════════════════════════════════════════
  // HEADER
  // ═══════════════════════════════════════════════════════════════

  // Blue header bar
  doc.setFillColor(...primary);
  doc.roundedRect(0, 0, pageWidth, 42, 0, 0, "F");

  // Logo text
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Dandeettii-Hubannoo", margin, 18);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Career Guidance System — RIASEC Assessment Report", margin, 28);

  // Date on the right
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  doc.text(today, pageWidth - margin, 18, { align: "right" });

  // Language indicator
  const langLabel = language === "or" ? "Afaan Oromoo" : language === "am" ? "Amharic" : "English";
  doc.setFontSize(9);
  doc.text(`Language: ${langLabel}`, pageWidth - margin, 28, { align: "right" });

  y = 54;

  // ═══════════════════════════════════════════════════════════════
  // TITLE: Your Career Profile
  // ═══════════════════════════════════════════════════════════════
  doc.setTextColor(...dark);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Your Career Profile", margin, y);
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...gray);
  doc.text(
    "Based on your RIASEC psychometric assessment, here is your personalized career guidance.",
    margin,
    y
  );
  y += 14;

  drawLine(y);
  y += 10;

  // ═══════════════════════════════════════════════════════════════
  // TOP TRAIT HIGHLIGHT
  // ═══════════════════════════════════════════════════════════════
  const topInfo = riasecInfo[topTrait];
  const topName = deptNamesAscii[topInfo.name.en] || topInfo.name.en;

  // Orange accent bar
  doc.setFillColor(...orange);
  doc.roundedRect(margin, y, contentWidth, 28, 3, 3, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text(`Your Top Trait: ${topName}`, margin + 10, y + 12);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  const topDesc = safeText(topInfo.description.en);
  doc.text(topDesc.substring(0, 80) + (topDesc.length > 80 ? "..." : ""), margin + 10, y + 21);

  y += 38;

  // ═══════════════════════════════════════════════════════════════
  // TRAIT SCORES TABLE
  // ═══════════════════════════════════════════════════════════════
  doc.setTextColor(...dark);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("RIASEC Trait Scores", margin, y);
  y += 10;

  // Table header
  doc.setFillColor(...lightGray);
  doc.roundedRect(margin, y, contentWidth, 8, 2, 2, "F");
  doc.setTextColor(...dark);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Trait", margin + 6, y + 5.5);
  doc.text("Score", margin + 80, y + 5.5);
  doc.text("Percentage", margin + 110, y + 5.5);
  y += 12;

  // Table rows
  const traitOrder: RIASEC[] = ["R", "I", "A", "S", "E", "C"];
  traitOrder.forEach((trait) => {
    const s = scores.find((sc) => sc.trait === trait);
    if (!s) return;

    const info = riasecInfo[trait];
    const isTop = trait === topTrait;
    const name = info.name.en;

    // Highlight top trait row
    if (isTop) {
      doc.setFillColor(26, 115, 232, 10);
      doc.roundedRect(margin, y - 4, contentWidth, 10, 1, 1, "F");
    }

    doc.setTextColor(isTop ? primary[0] : dark[0], isTop ? primary[1] : dark[1], isTop ? primary[2] : dark[2]);
    doc.setFont(isTop ? "helvetica" : "helvetica", isTop ? "bold" : "normal");
    doc.setFontSize(9);
    doc.text(name, margin + 6, y + 3);

    doc.text(String(s.score), margin + 80, y + 3);
    doc.text(`${s.percentage}%`, margin + 110, y + 3);

    // Mini bar
    const barWidth = (s.percentage / 100) * 55;
    doc.setFillColor(isTop ? primary[0] : 209, isTop ? primary[1] : 213, isTop ? primary[2] : 219);
    doc.roundedRect(margin + 130, y - 2, Math.max(barWidth, 1), 6, 2, 2, "F");

    y += 11;
  });

  y += 6;
  drawLine(y);
  y += 10;

  // ═══════════════════════════════════════════════════════════════
  // RECOMMENDED DEPARTMENTS
  // ═══════════════════════════════════════════════════════════════
  doc.setTextColor(...dark);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Recommended Departments", margin, y);
  y += 10;

  recommendedDepts.slice(0, 4).forEach((dept, i) => {
    checkPage(30);

    const deptName = deptNamesAscii[dept.name.en] || dept.name.en;
    const desc = safeText(dept.description.en);

    // Card background
    doc.setFillColor(...lightGray);
    doc.roundedRect(margin, y - 3, contentWidth, 24, 2, 2, "F");

    // Department name
    doc.setTextColor(...dark);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(`${i + 1}. ${deptName}`, margin + 6, y + 5);

    // Description
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...gray);
    doc.text(desc.substring(0, 90) + (desc.length > 90 ? "..." : ""), margin + 6, y + 11);

    // Salary + Growth
    doc.setFontSize(8);
    const salary = dept.salaryRange.en;
    const growth = dept.growth;
    doc.setTextColor(22, 163, 74); // green-600
    doc.text(`Growth: ${growth}`, margin + 6, y + 17);
    doc.setTextColor(...gray);
    doc.text(`Salary: ${salary}`, margin + 60, y + 17);

    y += 30;
  });

  y += 4;
  drawLine(y);
  y += 10;

  // ═══════════════════════════════════════════════════════════════
  // FOOTER
  // ═══════════════════════════════════════════════════════════════
  checkPage(20);
  doc.setTextColor(...gray);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(
    "This report was generated by Dandeettii-Hubannoo Career Guidance System.",
    margin,
    y
  );
  doc.text(
    "For the full interactive experience with multilingual content, visit the online platform.",
    margin,
    y + 5
  );
  doc.text(
    "© 2025 Dandeettii-Hubannoo. All rights reserved.",
    margin,
    y + 12
  );

  // ─── Save ───
  doc.save("Dandeettii-Hubannoo_Results.pdf");
}
