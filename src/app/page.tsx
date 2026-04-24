"use client";

// ═══════════════════════════════════════════════════════════════════
// Dandeettii-Hubannoo — Complete Single-Page Application
// Views: Landing → Quiz → Results (client-side state managed)
// ═══════════════════════════════════════════════════════════════════

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TraitRadarChart from "@/components/TraitRadarChart";
import { generateResultsPDF } from "@/lib/generate-pdf";
import { useAuthStore } from "@/stores/auth-store";
import { UserMenu, AuthButtons } from "@/components/auth/user-menu";
import { AuthForm } from "@/components/auth/auth-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  GraduationCap,
  TrendingUp,
  Globe,
  Menu,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Users,
  Award,
  BookOpen,
  Target,
  Compass,
  Star,
  // ─── RIASEC & Department Icons ───
  Wrench,
  Microscope,
  Palette,
  ClipboardList,
  Stethoscope,
  Pill,
  Code,
  Paintbrush,
  Newspaper,
  Clapperboard,
  HeartHandshake,
  BrainCircuit,
  Briefcase,
  Scale,
  Calculator,
  BarChart3,
  Database,
  HardHat,
  Cog,
  Building2,
  RotateCcw,
  HomeIcon,
  CheckCircle2,
  PartyPopper,
  Download,
} from "lucide-react";

// ═══════════════════════════════════════════════════════════════════
// DATA & TYPES — Import from quiz-data.ts
// ═══════════════════════════════════════════════════════════════════
import {
  type Language,
  type AppView,
  type RIASEC,
  type TraitScore,
  type Department,
  questions,
  quizT,
  likertLabels,
  riasecInfo,
  departmentsByTrait,
  calculateScores,
  getTopTrait,
  getTopTwoTraits,
  getRecommendedDepartments,
} from "@/lib/quiz-data";

// ═══════════════════════════════════════════════════════════════════
// ICON MAPPING — String name from data → lucide icon component
// ═══════════════════════════════════════════════════════════════════
const traitIconMap: Record<string, any> = {
  Wrench,
  Microscope,
  Palette,
  Users,
  TrendingUp,
  ClipboardList,
  Stethoscope,
  Pill,
  Code,
  Paintbrush,
  Newspaper,
  Clapperboard,
  HeartHandshake,
  BrainCircuit,
  Briefcase,
  Scale,
  Calculator,
  BarChart3,
  Database,
  GraduationCap,
  HardHat,
  Cog,
  Building2,
};

function getTraitIcon(iconName: string) {
  return traitIconMap[iconName] || Sparkles;
}

// ═══════════════════════════════════════════════════════════════════
// LANDING PAGE TRANSLATIONS (kept from original)
// ═══════════════════════════════════════════════════════════════════
interface TranslationStrings {
  navHome: string;
  navDepartments: string;
  navAbout: string;
  heroHeading: string;
  heroSubtext: string;
  heroCta: string;
  heroSecondary: string;
  featuresTitle: string;
  featuresSubtitle: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  feature1Cta: string;
  feature2Cta: string;
  feature3Cta: string;
  statsStudents: string;
  statsDepartments: string;
  statsUniversities: string;
  statsSuccess: string;
  howTitle: string;
  howSubtitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  ctaTitle: string;
  ctaDesc: string;
  ctaButton: string;
  footerDesc: string;
  footerQuickLinks: string;
  footerResources: string;
  footerContact: string;
  footerContactEmail: string;
  footerContactPhone: string;
  footerContactAddress: string;
  footerRights: string;
}

const translations: Record<Language, TranslationStrings> = {
  or: {
    navHome: "Fuula",
    navDepartments: "Qubeettii",
    navAbout: "Waa'ee",
    heroHeading: "Dandeettii Kee Adda Baasi,\nFuuldura Kee Karoorfadhu!",
    heroSubtext:
      "Fayyadama saiyyentistii waliin dandeettii keessanii argachuun, qubeettii barataachaa taateeffachuu dandeessan addunyaa irratti hordofi, fuuldura jaalatamoo keenya irratti akka bilchaattan gargaaruu keessan.",
    heroCta: "Ajajaa Jalqabi",
    heroSecondary: "Qubeettii Argachuu",
    featuresTitle: "Galata Keenya Ilaali",
    featuresSubtitle:
      "Dandeettii qajeelfama keenya irraa fayyadamuun fuuldura keessanii cabsiisuu dandeessuu gaaffii tokko malee.",
    feature1Title: "Ajajaa Saiyyentistii",
    feature1Desc:
      "Ajajaa saayiikoologii qajeelfamaa moochuun dandeettii, galii fi fakkii keessanii argadhu. Bu'aa sirriittii fi hiikoo kennuu.",
    feature2Title: "Qubeettii Mana Mootummaa",
    feature2Desc:
      "Qubeettii barataachaa har'a tureessan haqaawwan addunyaa irratti ilaaluu. Pilaan barachaa sirriittii filuu.",
    feature3Title: "Ibsa Laaqana",
    feature3Desc:
      "Laalammii kana baay'ee gaarii irratti haaqaachuuf qaamoota dorgommii wajjiin ilaaluu fi yaaddoo.",
    feature1Cta: "Ajajaa Dhufu",
    feature2Cta: "Qubeettii Ilaalu",
    feature3Cta: "Laalammii Argachuu",
    statsStudents: "Barataa",
    statsDepartments: "Qubeettii",
    statsUniversities: "Yunivarsiitii",
    statsSuccess: "Milkaa'ina",
    howTitle: "Itti hojjetti",
    howSubtitle: "Gama sadii keessatti fuuldura keessanii jalqabuu",
    step1Title: "Ajajaa Dhufu",
    step1Desc: "Ajajaa saiyyentistii qajeelfamaa moochuun dandeettii fi galii keessanii argachuuf ajajaa jalqabaa.",
    step2Title: "Bu'aa Argachu",
    step2Desc: "Bu'aa ajajaati keessan ilaaluu fi qubeettii waliigalaa qajeelfamaan kabajuu.",
    step3Title: "Fuuldura Jalqabuu",
    step3Desc: "Faktaa waliigalaa qajeelfamaa irraa fayyadameen pilaan barachaa keessanii to'achuuf gargaara.",
    ctaTitle: "Fuuldura Keessanii Kanneen Jalqabaa!",
    ctaDesc:
      "Ajajaa saayiikoologii waliin dandeettii keessanii argachuun yeroo ammaa jalqabaa. Barataa biyya keenyaa hedduu ni dandeessan fuuldura wajjiin.",
    ctaButton: "Ajajaa Jalqabaa",
    footerDesc: "Dandeettii-Hubannoon kan barattoota Itoophiyaaf dandeettii qajeelfamaa kennuu fi qubeettii barataachaa argachuuf dha.",
    footerQuickLinks: "Lakkadda Ariifataa",
    footerResources: "Qajeelfamoota",
    footerContact: "Quunnamtii",
    footerContactEmail: "info@dandeettii.com",
    footerContactPhone: "+251 11 123 4567",
    footerContactAddress: "Finfinnee, Oromiyaa, Itoophiyaa",
    footerRights: "© 2025 Dandeettii-Hubannoo. Mirgaa hunda eegame.",
  },
  en: {
    navHome: "Home",
    navDepartments: "Departments",
    navAbout: "About",
    heroHeading: "Discover Your Potential,\nShape Your Future!",
    heroSubtext:
      "Find your strengths through psychometric testing, explore departments that match your talents, and build the successful future you deserve.",
    heroCta: "Start Test",
    heroSecondary: "Explore Departments",
    featuresTitle: "What We Offer",
    featuresSubtitle:
      "Everything you need to shape your future — all in one place, completely free.",
    feature1Title: "Psychometric Test",
    feature1Desc:
      "Take a comprehensive psychological assessment to uncover your aptitudes, interests, and personality traits. Get accurate, actionable results.",
    feature2Title: "Ethiopian Department Explorer",
    feature2Desc:
      "Browse through every university department available in Ethiopian universities. Make informed decisions about your academic journey.",
    feature3Title: "Career Path Insights",
    feature3Desc:
      "Explore career outcomes associated with each department. See real-world data on job prospects, salary ranges, and growth opportunities.",
    feature1Cta: "Take Test",
    feature2Cta: "Explore Now",
    feature3Cta: "View Insights",
    statsStudents: "Students",
    statsDepartments: "Departments",
    statsUniversities: "Universities",
    statsSuccess: "Success Rate",
    howTitle: "How It Works",
    howSubtitle: "Three simple steps to start shaping your future",
    step1Title: "Take the Test",
    step1Desc:
      "Complete our scientifically designed psychometric assessment to discover your aptitudes and interests.",
    step2Title: "Get Your Results",
    step2Desc: "Review your personalized results with matching departments and career paths tailored for you.",
    step3Title: "Start Your Journey",
    step3Desc:
      "Use your personalized academic plan to confidently choose the right department and begin your studies.",
    ctaTitle: "Ready to Shape Your Future?",
    ctaDesc:
      "Join thousands of Ethiopian students who have already discovered their ideal career path. Start your journey today.",
    ctaButton: "Start Test Now",
    footerDesc: "Dandeettii-Hubannoo helps Ethiopian students discover their potential through psychometric testing and department exploration.",
    footerQuickLinks: "Quick Links",
    footerResources: "Resources",
    footerContact: "Contact Us",
    footerContactEmail: "info@dandeettii.com",
    footerContactPhone: "+251 11 123 4567",
    footerContactAddress: "Addis Ababa, Oromia, Ethiopia",
    footerRights: "© 2025 Dandeettii-Hubannoo. All rights reserved.",
  },
  am: {
    navHome: "መነሻ",
    navDepartments: "የመምሪያ ክፍሎች",
    navAbout: "ስለ እኛ",
    heroHeading: "እቅድዎን አግኝ፣\nየወደፊትዎን ይህሩ!",
    heroSubtext:
      "የሳይኮሜትሪክ ፈተና በመውሰድ ጠንክሮዎችዎን ይገንቡ፣ ከባህሎችዎ ጋር የሚዛመዱ መምሪያ ክፍሎችን ያስሱ እና ዘመናዊ የወደፊት ስኬት ያስተላልፉ።",
    heroCta: "ፈተና ጀምር",
    heroSecondary: "መምሪያ ክፍሎችን አስስ",
    featuresTitle: "የእኛ አገልግሎት",
    featuresSubtitle:
      "የወደፊትዎን ለመገንባት ያስፈልግዎት ሁሉ — በአንድ ቦታ ውስጥ ሙሉ በሙሉ ነፃ።",
    feature1Title: "የሳይኮሜትሪክ ፈተና",
    feature1Desc:
      "ሙሉ በሙሉ የሳይኮሎጂ ግምገማ በመውሰድ ብልህነትዎን፣ እርማቶችዎን እና የሰው ምግብ ባህሪዎችዎን ያግኙ። ትክክለኛ ውጤቶች ያገኙ።",
    feature2Title: "የኢትዮጵያ መምሪያ አስስ",
    feature2Desc:
      "በኢትዮጵያ ዩኒቨርሲቲዎች ያሉ ሁሉንም መምሪያ ክፍሎች ያስሱ። ስለ አካደሚያዊ ጉዞዎ ትክክለኛ ውሳኔ ይውሰዱ።",
    feature3Title: "የስራ መንገድ እይታ",
    feature3Desc:
      "ከእያንዳንዱ መምሪያ ክፍል ጋር የተያያዙ የስራ ውጤቶችን ያስሱ። በእውነተኛ ዓለም ላይ ስራ እድሎችን ያዩ።",
    feature1Cta: "ፈተና ውሰድ",
    feature2Cta: "አስስ",
    feature3Cta: "እይታ ይመልከቱ",
    statsStudents: "ተማሪዎች",
    statsDepartments: "መምሪያ",
    statsUniversities: "ዩኒቨርሲቲ",
    statsSuccess: "ስኬት",
    howTitle: "እንዴት ይሰራል",
    howSubtitle: "የወደፊትዎን ለመገንባት ሶስት ቀላል እርምጃዎች",
    step1Title: "ፈተናውን ውሰድ",
    step1Desc:
      "ብልህነትዎን እና እርማቶችዎን ለማግኘት የሳይንሳዊ በተዘጋጀ ሳይኮሜትሪክ ግምገማ ይጨርሱ።",
    step2Title: "ውጤቶችዎን ያግኙ",
    step2Desc:
      "ከእርስዎ ጋር የሚዛመዱ መምሪያ ክፍሎች እና ስራ መንገዶች ያለዎትን የግል ውጤቶች ይገምግሙ።",
    step3Title: "ጉዞዎን ጀምር",
    step3Desc:
      "ስለ ትክክለኛው መምሪያ ክፍል በእርግጠኝነት ለመምረጥ የግል የአካደሚያ ዕቅድዎን ይጠቀሙ።",
    ctaTitle: "የወደፊትዎን ለመገንባት ዝግጁ ኖት?",
    ctaDesc:
      "የራሳቸውን ትክክለኛ የስራ መንገድ ባገኙ ብዙ ኢትዮጵያዊ ተማሪዎች ይቀላቀሉ። ዛሬ ጉዞዎን ይጀምሩ።",
    ctaButton: "ፈተና አሁን ጀምር",
    footerDesc: "ዳንዲቲ-ሁባኑ የኢትዮጵያ ተማሪዎች በሳይኮሜትሪክ ፈተና እና መምሪያ አስስ ብልህነታቸውን እንዲገነቡ ይረዳል።",
    footerQuickLinks: "ፈጣን ማገናኛዎች",
    footerResources: "ሀብቶች",
    footerContact: "ያግኙን",
    footerContactEmail: "info@dandeettii.com",
    footerContactPhone: "+251 11 123 4567",
    footerContactAddress: "አዲስ አበባ፣ ኦሮሚያ፣ ኢትዮጵያ",
    footerRights: "© 2025 ዳንዲቲ-ሁባኑ. መብቱ ሁሉ ተጠብቋል.",
  },
};

const languageLabels: Record<Language, string> = {
  or: "Afaan Oromoo",
  en: "English",
  am: "አማርኛ",
};

// ═══════════════════════════════════════════════════════════════════
// ANIMATION VARIANTS
// ═══════════════════════════════════════════════════════════════════
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.25 } },
};

const barGrow = {
  hidden: { width: 0 },
  visible: (pct: number) => ({
    width: `${pct}%`,
    transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
  }),
};

const cardStagger = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

// ─── Quiz Card Fade-In Animation ─────────────────────────────────
const quizCardFadeIn = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.97,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

// ─── Glassmorphism base classes ────────────────────────────────────
const glassCard =
  "bg-white/70 backdrop-blur-xl border border-white/60 shadow-lg shadow-black/[0.04]";
const glassCardHover =
  "hover:bg-white/80 hover:shadow-xl hover:shadow-black/[0.06] hover:-translate-y-1";

// ═══════════════════════════════════════════════════════════════════
// MAIN PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════════
export default function Home() {
  // ─── State ───
  const [view, setView] = useState<AppView>("landing");
  const [lang, setLang] = useState<Language>("en");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [scores, setScores] = useState<TraitScore[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [authDefaultMode, setAuthDefaultMode] = useState<'login' | 'signup'>('login');

  // ─── Auth Store ───
  const { isAuthenticated, isLoading: authLoading, hydrate } = useAuthStore();

  // Hydrate auth state on mount
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const openAuthDialog = (mode: 'login' | 'signup' = 'login') => {
    setAuthDefaultMode(mode);
    setAuthDialogOpen(true);
  };

  const t = translations[lang];
  const qt = quizT[lang];
  const quizCardRef = useRef<HTMLDivElement>(null);

  // Derived data
  const topTrait = scores.length > 0 ? getTopTrait(scores) : null;
  const topTwoTraits = scores.length > 0 ? getTopTwoTraits(scores) : [];
  const recommendedDepts = topTwoTraits.length > 0 ? getRecommendedDepartments(topTwoTraits) : [];

  // ─── Handlers ───
  const handleSelectAnswer = (value: number) => {
    setAnswers((prev) => ({ ...prev, [questions[currentQ].id]: value }));
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((prev) => prev + 1);
    } else {
      // Calculate results
      const result = calculateScores(answers);
      setScores(result);
      setView("results");
    }
  };

  const handlePrevious = () => {
    if (currentQ > 0) setCurrentQ((prev) => prev - 1);
  };

  const handleRetakeQuiz = () => {
    setAnswers({});
    setCurrentQ(0);
    setScores([]);
    setView("quiz");
  };

  const handleGoHome = () => {
    setAnswers({});
    setCurrentQ(0);
    setScores([]);
    setView("landing");
  };

  // Auto-scroll to top of quiz card on question change
  useEffect(() => {
    if (view === "quiz" && quizCardRef.current) {
      quizCardRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [currentQ, view]);

  // ─── Nav links ───
  const navLinks = [
    { label: t.navHome, action: () => { setView("landing"); setMobileMenuOpen(false); } },
    { label: t.navDepartments, action: () => { setView("quiz"); setMobileMenuOpen(false); } },
    { label: t.navAbout, action: () => { setView("landing"); setMobileMenuOpen(false); } },
  ];

  // ─── Data for landing sections ───
  const features = [
    {
      icon: Brain,
      title: t.feature1Title,
      description: t.feature1Desc,
      cta: t.feature1Cta,
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      icon: GraduationCap,
      title: t.feature2Title,
      description: t.feature2Desc,
      cta: t.feature2Cta,
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      icon: TrendingUp,
      title: t.feature3Title,
      description: t.feature3Desc,
      cta: t.feature3Cta,
      gradient: "from-amber-500 to-orange-600",
    },
  ];

  const stats = [
    { value: "10,000+", label: t.statsStudents, icon: Users },
    { value: "200+", label: t.statsDepartments, icon: BookOpen },
    { value: "50+", label: t.statsUniversities, icon: Award },
    { value: "95%", label: t.statsSuccess, icon: Star },
  ];

  const steps = [
    { icon: Target, title: t.step1Title, description: t.step1Desc, step: "01" },
    { icon: Compass, title: t.step2Title, description: t.step2Desc, step: "02" },
    { icon: Sparkles, title: t.step3Title, description: t.step3Desc, step: "03" },
  ];

  // ═══════════════════════════════════════════════════════════════
  return (
    <div className="min-h-screen flex flex-col font-[var(--font-inter)]">
      {/* ═══════ HEADER / NAVBAR ═══════ */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => setView("landing")}
              className="flex items-center gap-2.5"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1A73E8] text-white shadow-md shadow-[#1A73E8]/20">
                <GraduationCap className="size-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-gray-900">
                Dandeettii<span className="text-[#1A73E8]">-Hubannoo</span>
              </span>
            </button>

            {/* Desktop Navigation — hidden on quiz view */}
            {view !== "quiz" && (
              <nav className="hidden md:flex items-center gap-1">
                {navLinks.map((link, idx) => (
                  <button
                    key={idx}
                    onClick={link.action}
                    className="px-4 py-2 text-sm font-medium text-gray-600 rounded-lg transition-colors hover:text-[#1A73E8] hover:bg-[#1A73E8]/5"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            )}

            {/* Right side: Auth + Language Switcher + Mobile Menu */}
            <div className="flex items-center gap-2">
              {/* Auth: Show UserMenu when logged in, AuthButtons when logged out */}
              {!authLoading && (
                isAuthenticated ? (
                  <UserMenu />
                ) : (
                  <div className="hidden sm:flex">
                    <AuthButtons
                      onLoginClick={() => openAuthDialog('login')}
                      onSignupClick={() => openAuthDialog('signup')}
                    />
                  </div>
                )
              )}
              {/* Language Switcher */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-1.5 text-gray-600 hover:text-[#1A73E8] hover:bg-[#1A73E8]/5"
                  >
                    <Globe className="size-4" />
                    <span className="hidden sm:inline text-sm font-medium uppercase">
                      {lang}
                    </span>
                    <ChevronDown className="size-3.5 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  {(["or", "en", "am"] as Language[]).map((l) => (
                    <DropdownMenuItem
                      key={l}
                      onClick={() => setLang(l)}
                      className={lang === l ? "bg-[#1A73E8]/5 text-[#1A73E8] font-medium" : ""}
                    >
                      <span className="font-mono text-xs w-6">{l.toUpperCase()}</span>
                      <span>{languageLabels[l]}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Menu — only show hamburger if not on quiz, or show back icon on quiz */}
              {view === "quiz" ? (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setView("landing")}
                  className="md:hidden text-gray-600"
                  aria-label="Back to home"
                >
                  <ArrowLeft className="size-5" />
                </Button>
              ) : (
                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="md:hidden text-gray-600"
                    >
                      <Menu className="size-5" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-72">
                    <SheetHeader>
                      <SheetTitle className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A73E8] text-white">
                          <GraduationCap className="size-4" />
                        </div>
                        <span className="text-base font-bold">
                          Dandeettii<span className="text-[#1A73E8]">-Hubannoo</span>
                        </span>
                      </SheetTitle>
                    </SheetHeader>
                    <nav className="flex flex-col gap-1 px-4">
                      {navLinks.map((link, idx) => (
                        <SheetClose asChild key={idx}>
                          <button
                            onClick={link.action}
                            className="flex items-center rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-[#1A73E8]/5 hover:text-[#1A73E8] text-left"
                          >
                            {link.label}
                          </button>
                        </SheetClose>
                      ))}
                      <div className="my-2 h-px bg-gray-100" />
                      <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Language
                      </p>
                      {(["or", "en", "am"] as Language[]).map((l) => (
                        <button
                          key={l}
                          onClick={() => {
                            setLang(l);
                            setMobileMenuOpen(false);
                          }}
                          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                            lang === l
                              ? "bg-[#1A73E8]/5 text-[#1A73E8] font-medium"
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          <span className="font-mono text-xs w-5">{l.toUpperCase()}</span>
                          <span>{languageLabels[l]}</span>
                        </button>
                      ))}
                    </nav>
                  </SheetContent>
                </Sheet>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ═══════ MAIN CONTENT ═══════ */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {/* ═══════════════════════════════════════════════════════════════
              VIEW 1: LANDING
              ═══════════════════════════════════════════════════════════════ */}
          {view === "landing" && (
            <motion.div
              key="landing"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageTransition}
            >
              {/* ─── HERO SECTION ─── */}
              <section className="relative overflow-hidden">
                {/* Background decorations */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1A73E8]/[0.03] via-white to-[#1A73E8]/[0.06]" />
                <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-[#1A73E8]/[0.07] blur-3xl" />
                <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-[#1A73E8]/[0.05] blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-[#1A73E8]/[0.03] blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
                  <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left: Text Content */}
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      variants={staggerContainer}
                      className="text-center lg:text-left"
                    >
                      <motion.div variants={fadeInUp} custom={0}>
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#1A73E8]/10 px-4 py-1.5 text-sm font-semibold text-[#1A73E8] mb-6">
                          <Sparkles className="size-4" />
                          {lang === "or"
                            ? "Dandeettii Qajeelfamaa"
                            : lang === "am"
                              ? "የሳይኮሜትሪክ ፈተና"
                              : "Psychometric Testing"}
                        </span>
                      </motion.div>

                      <motion.h1
                        variants={fadeInUp}
                        custom={1}
                        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-gray-900"
                      >
                        {t.heroHeading.split("\n").map((line, i) => (
                          <span key={i}>
                            {i === 1 ? (
                              <span className="text-[#1A73E8]">{line}</span>
                            ) : (
                              line
                            )}
                            {i === 0 && <br />}
                          </span>
                        ))}
                      </motion.h1>

                      <motion.p
                        variants={fadeInUp}
                        custom={2}
                        className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-xl mx-auto lg:mx-0"
                      >
                        {t.heroSubtext}
                      </motion.p>

                      <motion.div
                        variants={fadeInUp}
                        custom={3}
                        className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
                      >
                        <Button
                          size="lg"
                          onClick={() => setView("quiz")}
                          className="bg-[#F59E0B] hover:bg-[#D97706] text-white shadow-lg shadow-[#F59E0B]/25 hover:shadow-xl hover:shadow-[#F59E0B]/30 h-12 px-8 text-base font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                        >
                          <ArrowRight className="size-4 mr-1" />
                          {t.heroCta}
                        </Button>
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() => setView("quiz")}
                          className="h-12 px-8 text-base font-medium rounded-xl border-[#1A73E8] text-[#1A73E8] hover:bg-[#1A73E8]/5 transition-all duration-300"
                        >
                          <BookOpen className="size-4 mr-2" />
                          {t.heroSecondary}
                        </Button>
                      </motion.div>

                      {/* Trust Indicators */}
                      <motion.div
                        variants={fadeInUp}
                        custom={4}
                        className="mt-10 flex items-center gap-6 justify-center lg:justify-start"
                      >
                        <div className="flex -space-x-2">
                          {[
                            "bg-gradient-to-br from-blue-400 to-blue-600",
                            "bg-gradient-to-br from-emerald-400 to-emerald-600",
                            "bg-gradient-to-br from-amber-400 to-amber-600",
                            "bg-gradient-to-br from-rose-400 to-rose-600",
                          ].map((color, i) => (
                            <div
                              key={i}
                              className={`h-8 w-8 rounded-full ${color} border-2 border-white flex items-center justify-center text-[10px] font-bold text-white`}
                            >
                              {["A", "B", "M", "T"][i]}
                            </div>
                          ))}
                        </div>
                        <div className="text-sm text-gray-500">
                          <span className="font-semibold text-gray-900">2,500+</span>{" "}
                          {lang === "or"
                            ? "barattoonni jerreefaman"
                            : lang === "am"
                              ? "ተማሪዎች ደስተኛ ናቸው"
                              : "students trust us"}
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Right: Hero Illustration */}
                    <motion.div
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="relative hidden lg:block"
                    >
                      <div className="relative">
                        <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#1A73E8]/10 to-[#1A73E8]/5 rotate-3" />
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#1A73E8]/15 border border-white/50">
                          <img
                            src="/hero-illustration.png"
                            alt="Students celebrating academic success"
                            className="w-full h-auto object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
                        </div>
                        <motion.div
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2.5 border border-gray-100"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
                            <TrendingUp className="size-5 text-emerald-600" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-900">95% Success</p>
                            <p className="text-[10px] text-gray-400">Rate</p>
                          </div>
                        </motion.div>
                        <motion.div
                          animate={{ y: [0, 8, 0] }}
                          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2.5 border border-gray-100"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                            <Brain className="size-5 text-[#1A73E8]" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-900">
                              {lang === "or"
                                ? "Qajeelfamaa"
                                : lang === "am"
                                  ? "ሳይኮሜትሪክ"
                                  : "Psychometric"}
                            </p>
                            <p className="text-[10px] text-gray-400">
                              {lang === "or" ? "Ajajaa" : lang === "am" ? "ፈተና" : "Test"}
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* ─── STATS BAR ─── */}
              <section className="border-y border-gray-100 bg-gray-50/50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={staggerContainer}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8"
                  >
                    {stats.map((stat, i) => (
                      <motion.div
                        key={i}
                        variants={scaleIn}
                        className="flex flex-col items-center text-center"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A73E8]/10 mb-3">
                          <stat.icon className="size-5 text-[#1A73E8]" />
                        </div>
                        <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </section>

              {/* ─── FEATURES SECTION ─── */}
              <section id="features" className="py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={staggerContainer}
                    className="text-center mb-14"
                  >
                    <motion.span
                      variants={fadeInUp}
                      custom={0}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1A73E8]/10 px-4 py-1.5 text-sm font-semibold text-[#1A73E8] mb-4"
                    >
                      <Sparkles className="size-4" />
                      {lang === "or"
                        ? "Galata Keenya"
                        : lang === "am"
                          ? "አገልግሎቶቻችን"
                          : "Our Services"}
                    </motion.span>
                    <motion.h2
                      variants={fadeInUp}
                      custom={1}
                      className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900"
                    >
                      {t.featuresTitle}
                    </motion.h2>
                    <motion.p
                      variants={fadeInUp}
                      custom={2}
                      className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto"
                    >
                      {t.featuresSubtitle}
                    </motion.p>
                  </motion.div>

                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-3 gap-6 lg:gap-8"
                  >
                    {features.map((feature, i) => (
                      <motion.div key={i} variants={fadeInUp} custom={i}>
                        <Card className={`group relative overflow-hidden ${glassCard} ${glassCardHover} h-full py-0 gap-0`}>
                          <div className={`h-1.5 w-full bg-gradient-to-r ${feature.gradient}`} />
                          <CardHeader className="pb-2 pt-6">
                            <div
                              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                            >
                              <feature.icon className="size-6 text-white" />
                            </div>
                            <CardTitle className="text-xl text-gray-900">{feature.title}</CardTitle>
                          </CardHeader>
                          <CardContent className="pb-6 pt-0">
                            <CardDescription className="text-sm leading-relaxed text-gray-500 mb-5">
                              {feature.description}
                            </CardDescription>
                            <button
                              onClick={() => setView("quiz")}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A73E8] group-hover:gap-2.5 transition-all duration-300"
                            >
                              {feature.cta}
                              <ArrowRight className="size-4" />
                            </button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </section>

              {/* ─── HOW IT WORKS ─── */}
              <section id="how-it-works" className="py-20 sm:py-28 bg-gray-50/80">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={staggerContainer}
                    className="text-center mb-14"
                  >
                    <motion.span
                      variants={fadeInUp}
                      custom={0}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1A73E8]/10 px-4 py-1.5 text-sm font-semibold text-[#1A73E8] mb-4"
                    >
                      <Compass className="size-4" />
                      {lang === "or"
                        ? "Itti Hojjetti"
                        : lang === "am"
                          ? "እንዴት ይሰራል"
                          : "How It Works"}
                    </motion.span>
                    <motion.h2
                      variants={fadeInUp}
                      custom={1}
                      className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900"
                    >
                      {t.howTitle}
                    </motion.h2>
                    <motion.p
                      variants={fadeInUp}
                      custom={2}
                      className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto"
                    >
                      {t.howSubtitle}
                    </motion.p>
                  </motion.div>

                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-3 gap-8 relative"
                  >
                    <div className="hidden md:block absolute top-16 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-0.5 bg-gradient-to-r from-[#1A73E8]/20 via-[#1A73E8]/30 to-[#1A73E8]/20" />
                    {steps.map((step, i) => (
                      <motion.div key={i} variants={fadeInUp} custom={i} className="relative">
                        <div className="flex flex-col items-center text-center">
                          <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white border-2 border-[#1A73E8] shadow-lg shadow-[#1A73E8]/10 mb-5">
                            <step.icon className="size-7 text-[#1A73E8]" />
                            <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#1A73E8] text-[10px] font-bold text-white">
                              {step.step}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                          <p className="text-sm text-gray-500 leading-relaxed max-w-xs">{step.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </section>

              {/* ─── CTA SECTION ─── */}
              <section className="py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1A73E8] via-[#1A73E8] to-[#1557B0] px-6 sm:px-12 py-14 sm:py-20 text-center"
                  >
                    <div className="absolute top-0 left-0 h-64 w-64 rounded-full bg-white/5 -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-white/5 translate-x-1/3 translate-y-1/3" />
                    <div className="absolute top-1/2 left-1/4 h-40 w-40 rounded-full bg-white/[0.03]" />

                    <div className="relative z-10 max-w-2xl mx-auto">
                      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                        {t.ctaTitle}
                      </h2>
                      <p className="mt-5 text-lg text-blue-100 leading-relaxed">{t.ctaDesc}</p>
                      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button
                          size="lg"
                          onClick={() => setView("quiz")}
                          className="bg-[#F59E0B] hover:bg-[#D97706] text-white shadow-xl shadow-black/10 h-12 px-10 text-base font-bold rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                        >
                          <Sparkles className="size-4 mr-2" />
                          {t.ctaButton}
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>
            </motion.div>
          )}

          {/* ═══════════════════════════════════════════════════════════════
              VIEW 2: QUIZ
              ═══════════════════════════════════════════════════════════════ */}
          {view === "quiz" && (
            <motion.div
              key="quiz"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageTransition}
              className="py-8 sm:py-12"
            >
              <div className="mx-auto max-w-2xl px-4 sm:px-6" ref={quizCardRef}>
                {/* Quiz Card — Glassmorphism */}
                <motion.div
                  key="quiz-card"
                  variants={quizCardFadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                <Card className={`rounded-2xl ${glassCard} py-0 gap-0 overflow-hidden transition-all duration-300`}>
                  {/* ─── Progress Bar ─── */}
                  <div className="px-6 sm:px-8 pt-6 sm:pt-8 pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-lg font-bold text-gray-900">{qt.quizTitle}</h2>
                      <span className="text-sm font-medium text-gray-500">
                        {currentQ + 1} / {questions.length}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-[#1A73E8] rounded-full"
                        initial={false}
                        animate={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                      />
                    </div>
                    <p className="mt-3 text-sm text-gray-400">{qt.quizSubtitle}</p>
                  </div>

                  <CardContent className="pt-6 sm:pt-8 px-6 sm:px-8 pb-6 sm:pb-8">
                    {/* ─── Question ─── */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentQ}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-sm font-semibold text-[#1A73E8] mb-2">
                          {qt.questionOf.replace("{x}", String(currentQ + 1)).replace("{total}", String(questions.length))}
                          {" "}{qt.questionOf} {questions.length}
                        </p>
                        <p className="text-lg sm:text-xl font-medium text-gray-900 text-center leading-relaxed mb-8">
                          {questions[currentQ].text[lang]}
                        </p>

                        {/* ─── Likert Scale Buttons ─── */}
                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-2">
                          {likertLabels[lang].map((label, idx) => {
                            const value = idx + 1;
                            const isSelected = answers[questions[currentQ].id] === value;
                            return (
                              <button
                                key={idx}
                                onClick={() => handleSelectAnswer(value)}
                                className={`flex-1 px-3 sm:px-4 py-3 sm:py-4 rounded-xl text-sm font-medium border-2 transition-all duration-200 ${
                                  isSelected
                                    ? "bg-[#1A73E8] text-white border-[#1A73E8] shadow-md shadow-[#1A73E8]/20"
                                    : "bg-white border-gray-200 text-gray-600 hover:border-[#1A73E8]/50 hover:bg-[#1A73E8]/5"
                                }`}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* ─── Navigation ─── */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                      <Button
                        variant="ghost"
                        size="lg"
                        onClick={handlePrevious}
                        disabled={currentQ === 0}
                        className="text-gray-600 hover:text-[#1A73E8] hover:bg-[#1A73E8]/5 disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <ArrowLeft className="size-4 mr-1" />
                        {qt.previous}
                      </Button>

                      {currentQ === questions.length - 1 ? (
                        <Button
                          size="lg"
                          onClick={handleNext}
                          disabled={answers[questions[currentQ].id] === undefined}
                          className="bg-[#F59E0B] hover:bg-[#D97706] text-white shadow-lg shadow-[#F59E0B]/25 disabled:opacity-50 disabled:cursor-not-allowed h-11 px-6 text-base font-semibold rounded-xl transition-all duration-200"
                        >
                          {qt.seeResults}
                          <ArrowRight className="size-4 ml-1" />
                        </Button>
                      ) : (
                        <Button
                          size="lg"
                          onClick={handleNext}
                          disabled={answers[questions[currentQ].id] === undefined}
                          className="bg-[#F59E0B] hover:bg-[#D97706] text-white shadow-lg shadow-[#F59E0B]/25 disabled:opacity-50 disabled:cursor-not-allowed h-11 px-6 text-base font-semibold rounded-xl transition-all duration-200"
                        >
                          {qt.next}
                          <ArrowRight className="size-4 ml-1" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
                </motion.div>

                {/* Answered count */}
                <p className="text-center text-sm text-gray-400 mt-4">
                  {Object.keys(answers).length} {lang === "or" ? "gaaffii deebii" : lang === "am" ? "ጥያቄ መልስ" : "of"} {questions.length} {lang === "or" ? "deebifame" : lang === "am" ? "ተመልሷል" : "answered"}
                </p>
              </div>
            </motion.div>
          )}

          {/* ═══════════════════════════════════════════════════════════════
              VIEW 3: RESULTS
              ═══════════════════════════════════════════════════════════════ */}
          {view === "results" && (
            <motion.div
              key="results"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageTransition}
              className="py-8 sm:py-12"
            >
              <div className="mx-auto max-w-4xl px-4 sm:px-6">

                {/* ─── Section 1: Top Trait Hero ─── */}
                {topTrait && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                      className="inline-flex items-center justify-center h-20 w-20 rounded-2xl mb-6 shadow-lg"
                      style={{ backgroundColor: riasecInfo[topTrait].color + "20" }}
                    >
                      {(() => {
                        const Icon = getTraitIcon(riasecInfo[topTrait].icon);
                        return <Icon className="size-10" style={{ color: riasecInfo[topTrait].color }} />;
                      })()}
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3">
                        {qt.resultsTitle}
                      </h1>
                      <p className="text-lg text-gray-500 max-w-xl mx-auto mb-4">{qt.resultsSubtitle}</p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold shadow-md"
                      style={{ backgroundColor: riasecInfo[topTrait].color + "15", color: riasecInfo[topTrait].color }}
                    >
                      <PartyPopper className="size-4" />
                      {qt.yourTopTrait}: {riasecInfo[topTrait].name[lang]}
                    </motion.div>
                    <p className="mt-4 text-gray-600 max-w-lg mx-auto">
                      {riasecInfo[topTrait].description[lang]}
                    </p>
                  </motion.div>
                )}

                {/* ─── Section 2: Trait Score Bars ─── */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={staggerContainer}
                  className="mb-10"
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-6">{qt.traitScores}</h2>
                  <Card className={`rounded-2xl ${glassCard} py-0 gap-0 transition-all duration-300`}>
                    <CardContent className="p-6 sm:p-8 space-y-5">
                      {scores.map((s, i) => {
                        const isTop = i < 2;
                        const info = riasecInfo[s.trait];
                        const Icon = getTraitIcon(info.icon);
                        return (
                          <motion.div
                            key={s.trait}
                            variants={fadeInUp}
                            custom={i}
                            className="space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2.5">
                                <div
                                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                                  style={{ backgroundColor: info.color + (isTop ? "20" : "10") }}
                                >
                                  <Icon className="size-4" style={{ color: info.color, opacity: isTop ? 1 : 0.6 }} />
                                </div>
                                <span className={`text-sm font-semibold ${isTop ? "text-gray-900" : "text-gray-500"}`}>
                                  {info.name[lang]}
                                </span>
                                {isTop && (
                                  <Badge className="text-[10px] px-1.5 py-0" style={{ backgroundColor: info.color + "15", color: info.color, border: `1px solid ${info.color}30` }}>
                                    #{i + 1}
                                  </Badge>
                                )}
                              </div>
                              <span className={`text-sm font-bold ${isTop ? "text-gray-900" : "text-gray-400"}`}>
                                {s.percentage}%
                              </span>
                            </div>
                            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full"
                                style={{ backgroundColor: isTop ? info.color : info.color + "60" }}
                                custom={s.percentage}
                                variants={barGrow}
                                initial="hidden"
                                animate="visible"
                              />
                            </div>
                          </motion.div>
                        );
                      })}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* ─── Section 2.5: Radar Chart ─── */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="mb-10"
                >
                  <Card className={`rounded-2xl ${glassCard} py-0 gap-0 transition-all duration-300`}>
                    <CardHeader className="pb-0 pt-6 px-6 sm:px-8">
                      <CardTitle className="text-lg text-gray-900">{qt.careerPath}</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-6 pt-4 px-4 sm:px-6">
                      <TraitRadarChart scores={scores} language={lang} />
                    </CardContent>
                  </Card>
                </motion.div>

                {/* ─── Section 3: Recommended Departments ─── */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={staggerContainer}
                  className="mb-10"
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-6">{qt.recommendedDepartments}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {recommendedDepts.map((dept, i) => (
                      <motion.div key={dept.name.en} variants={cardStagger} custom={i}>
                        <Card className={`group relative overflow-hidden ${glassCard} ${glassCardHover} h-full py-0 gap-0`}>
                          {/* Colored top border matching trait */}
                          {(() => {
                            // Find the trait color for this department
                            let traitColor = "#1A73E8";
                            for (const trait of topTwoTraits) {
                              if (departmentsByTrait[trait].some(d => d.name.en === dept.name.en)) {
                                traitColor = riasecInfo[trait].color;
                                break;
                              }
                            }
                            return <div className="h-1.5 w-full" style={{ backgroundColor: traitColor }} />;
                          })()}

                          <CardHeader className="pb-2 pt-5">
                            <div className="flex items-start gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A73E8]/10 shrink-0">
                                {(() => {
                                  const DeptIcon = getTraitIcon(dept.icon);
                                  return <DeptIcon className="size-5 text-[#1A73E8]" />;
                                })()}
                              </div>
                              <div className="min-w-0">
                                <CardTitle className="text-base text-gray-900 leading-tight">{dept.name[lang]}</CardTitle>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="pb-5 pt-0 space-y-3">
                            <p className="text-sm text-gray-500 leading-relaxed">{dept.description[lang]}</p>

                            {/* Where to Work */}
                            <div>
                              <p className="text-xs font-semibold text-gray-700 mb-1.5">{qt.whereToWork}</p>
                              <div className="flex flex-wrap gap-1.5">
                                {dept.whereToWork[lang].map((w, wi) => (
                                  <span
                                    key={wi}
                                    className="inline-block text-xs font-medium bg-gray-100 text-gray-600 rounded-full px-2.5 py-0.5"
                                  >
                                    {w}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Future Growth + Salary */}
                            <div className="flex items-center gap-3 flex-wrap">
                              <Badge className="text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <TrendingUp className="size-3 mr-1" />
                                {qt.futureGrowth}: {dept.growth}
                              </Badge>
                              <span className="text-xs text-gray-500">
                                {qt.salaryRange}: {dept.salaryRange[lang]}
                              </span>
                            </div>

                            {/* Universities */}
                            <p className="text-xs text-gray-400 pt-1">
                              {qt.universitiesOffering}: <span className="font-semibold text-gray-600">{dept.universities}</span>
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* ─── Section 4: Actions ─── */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4 pb-8"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={handleRetakeQuiz}
                    className="h-12 px-8 text-base font-medium rounded-xl border-[#1A73E8] text-[#1A73E8] hover:bg-[#1A73E8]/5 transition-all duration-200"
                  >
                    <RotateCcw className="size-4 mr-2" />
                    {qt.retakeQuiz}
                  </Button>
                  <Button
                    size="lg"
                    variant="ghost"
                    onClick={handleGoHome}
                    className="h-12 px-8 text-base font-medium rounded-xl text-gray-600 hover:text-[#1A73E8] hover:bg-[#1A73E8]/5 transition-all duration-200"
                  >
                    <HomeIcon className="size-4 mr-2" />
                    {qt.backHome}
                  </Button>
                  {topTrait && (
                    <Button
                      size="lg"
                      onClick={() =>
                        generateResultsPDF({
                          scores,
                          topTrait,
                          language: lang,
                          recommendedDepts,
                        })
                      }
                      className="h-12 px-8 text-base font-semibold rounded-xl bg-[#1A73E8] hover:bg-[#1557B0] text-white shadow-lg shadow-[#1A73E8]/25 hover:shadow-xl hover:shadow-[#1A73E8]/30 transition-all duration-200"
                    >
                      <Download className="size-4 mr-2" />
                      {lang === "or"
                        ? "PDF Ergaa"
                        : lang === "am"
                          ? "PDF አውርድ"
                          : "Download PDF"}
                    </Button>
                  )}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* ═══════ FOOTER — only on landing view ═══════ */}
      {view === "landing" && (
        <footer className="border-t border-gray-100 bg-gray-50/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
              {/* Brand */}
              <div className="sm:col-span-2 lg:col-span-1">
                <button
                  onClick={() => setView("landing")}
                  className="flex items-center gap-2.5 mb-4"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1A73E8] text-white shadow-md shadow-[#1A73E8]/20">
                    <GraduationCap className="size-5" />
                  </div>
                  <span className="text-lg font-bold tracking-tight text-gray-900">
                    Dandeettii<span className="text-[#1A73E8]">-Hubannoo</span>
                  </span>
                </button>
                <p className="text-sm text-gray-500 leading-relaxed max-w-xs">{t.footerDesc}</p>
                <div className="flex items-center gap-3 mt-5">
                  {[
                    { icon: Facebook, label: "Facebook" },
                    { icon: Twitter, label: "Twitter" },
                    { icon: Linkedin, label: "LinkedIn" },
                    { icon: Instagram, label: "Instagram" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href="#"
                      aria-label={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-400 transition-all duration-200 hover:border-[#1A73E8]/20 hover:bg-[#1A73E8]/5 hover:text-[#1A73E8]"
                    >
                      <social.icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">{t.footerQuickLinks}</h4>
                <ul className="space-y-3">
                  {[t.navHome, t.navDepartments, t.navAbout, t.feature1Title, t.feature3Title].map((link) => (
                    <li key={link}>
                      <button
                        onClick={() => setView("landing")}
                        className="text-sm text-gray-500 hover:text-[#1A73E8] transition-colors"
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">{t.footerResources}</h4>
                <ul className="space-y-3">
                  {[
                    lang === "or" ? "Faallaa FAQ" : lang === "am" ? "ተደጋጋሚ ጥያቄዎች" : "FAQ",
                    lang === "or" ? "Blog Keenya" : lang === "am" ? "ብሎግ" : "Our Blog",
                    lang === "or" ? "Safartuu" : lang === "am" ? "መመሪያ" : "User Guide",
                    lang === "or" ? "Gaaffii Qajeelfamaa" : lang === "am" ? "የጥናት ጥያቄ" : "Sample Questions",
                    lang === "or" ? "Gargaarsa" : lang === "am" ? "ድጋፍ" : "Support",
                  ].map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-gray-500 hover:text-[#1A73E8] transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">{t.footerContact}</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5">
                    <Mail className="size-4 text-gray-400 mt-0.5 shrink-0" />
                    <a href="mailto:info@dandeettii.com" className="text-sm text-gray-500 hover:text-[#1A73E8] transition-colors">
                      {t.footerContactEmail}
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Phone className="size-4 text-gray-400 mt-0.5 shrink-0" />
                    <a href="tel:+251111234567" className="text-sm text-gray-500 hover:text-[#1A73E8] transition-colors">
                      {t.footerContactPhone}
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="size-4 text-gray-400 mt-0.5 shrink-0" />
                    <span className="text-sm text-gray-500">{t.footerContactAddress}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-400">{t.footerRights}</p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
                  {lang === "or" ? "Polisii dhuunfaa" : lang === "am" ? "የግላዊነት ፖሊሲ" : "Privacy Policy"}
                </a>
                <a href="#" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
                  {lang === "or" ? "Wiirtuu Qajeelfamaa" : lang === "am" ? "የአገልግሎት ውል" : "Terms of Service"}
                </a>
              </div>
            </div>
          </div>
        </footer>
      )}

      {/* ═══════ AUTH DIALOG ═══════ */}
      <Dialog open={authDialogOpen} onOpenChange={setAuthDialogOpen}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>
              {authDefaultMode === 'login' ? 'Sign In' : 'Create Account'}
            </DialogTitle>
            <DialogDescription>
              {authDefaultMode === 'login'
                ? 'Sign in to access your career guidance results'
                : 'Create an account to save your quiz results'}
            </DialogDescription>
          </DialogHeader>
          <AuthForm
            defaultMode={authDefaultMode}
            onSuccess={() => setAuthDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
