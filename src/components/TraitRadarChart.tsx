"use client";

// ═══════════════════════════════════════════════════════════════════
// RadarChart — RIASEC Personality Radar Visualization
// Renders a 6-axis radar chart showing trait percentages
// ═══════════════════════════════════════════════════════════════════

import { useRef, useEffect } from "react";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";
import type { TraitScore, RIASEC, Language } from "@/lib/quiz-data";
import { riasecInfo } from "@/lib/quiz-data";

// Register Chart.js components
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface TraitRadarChartProps {
  scores: TraitScore[];
  language: Language;
}

export default function TraitRadarChart({ scores, language }: TraitRadarChartProps) {
  const chartRef = useRef<ChartJS<"radar"> | null>(null);

  // Sort scores by trait letter to ensure consistent axis ordering
  const traitOrder: RIASEC[] = ["R", "I", "A", "S", "E", "C"];
  const sortedScores = traitOrder
    .map((trait) => scores.find((s) => s.trait === trait))
    .filter((s) => s !== undefined) as TraitScore[];

  const labels = sortedScores.map((s) => riasecInfo[s.trait].name[language]);
  const data = sortedScores.map((s) => s.percentage);
  const colors = sortedScores.map((s) => riasecInfo[s.trait].color);

  // Animate chart on mount
  useEffect(() => {
    const chart = chartRef.current;
    if (chart) {
      // Trigger a smooth animation on load
      chart.update("default");
    }
  }, []);

  const chartData = {
    labels,
    datasets: [
      {
        label:
          language === "or"
            ? "Bu'aa Keessan"
            : language === "am"
              ? "ውጤቶችዎ"
              : "Your Scores",
        data,
        backgroundColor: "rgba(26, 115, 232, 0.15)",
        borderColor: "#1A73E8",
        borderWidth: 2.5,
        pointBackgroundColor: colors,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 9,
        pointHoverBorderWidth: 3,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    animation: {
      duration: 1200,
      easing: "easeOutQuart" as const,
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
          color: "#9CA3AF",
          backdropColor: "transparent",
          font: { size: 10 },
        },
        grid: {
          color: "rgba(156, 163, 175, 0.2)",
        },
        angleLines: {
          color: "rgba(156, 163, 175, 0.2)",
        },
        pointLabels: {
          color: "#374151",
          font: {
            size: 12,
            weight: "600" as const,
            family: "var(--font-inter), Inter, sans-serif",
          },
          padding: 16,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        titleColor: "#111827",
        bodyColor: "#374151",
        borderColor: "#E5E7EB",
        borderWidth: 1,
        cornerRadius: 12,
        padding: 12,
        titleFont: { size: 13, weight: "bold" as const },
        bodyFont: { size: 12 },
        callbacks: {
          label: (ctx: { parsed: { r: number } }) => `${ctx.parsed.r}%`,
        },
      },
    },
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Radar ref={chartRef} data={chartData} options={chartOptions} />
    </div>
  );
}
