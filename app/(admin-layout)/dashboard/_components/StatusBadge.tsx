import React from "react";

type BadgeTone =
  | "neutral"
  | "dark"
  | "red"
  | "green"
  | "amber"
  | "blue";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "border-[#e4e4e4] bg-[#fafafa] text-[#636363]",
  dark: "border-black bg-black text-white",
  red: "border-[#F03333]/30 bg-[#F03333]/10 text-[#F03333]",
  green: "border-emerald-200 bg-emerald-50 text-emerald-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  blue: "border-blue-200 bg-blue-50 text-blue-700",
};

export function getToneForStatus(status: string): BadgeTone {
  switch (status.toLowerCase()) {
    case "completed":
    case "paid":
    case "active":
    case "published":
    case "approved":
    case "replied":
    case "in stock":
      return "green";
    case "pending":
    case "pending_approval":
    case "unpaid (cod)":
    case "unread":
    case "low stock":
      return "amber";
    case "processing":
    case "shipped":
    case "admin":
      return "blue";
    case "cancelled":
    case "rejected":
    case "suspended":
    case "failed":
    case "blocked":
    case "refunded":
    case "hidden":
    case "out of stock":
    case "expired":
      return "red";
    case "hot":
      return "dark";
    default:
      return "neutral";
  }
}

export default function StatusBadge({
  label,
  tone,
}: {
  label: string;
  tone?: BadgeTone;
}) {
  const resolved = tone ?? getToneForStatus(label);
  const displayLabel = label.replace(/_/g, " ");
  return (
    <span
      className={`inline-flex items-center rounded-[4px] border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.03em] ${TONE_CLASSES[resolved]}`}
    >
      {displayLabel}
    </span>
  );
}
