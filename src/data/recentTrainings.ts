export type RecentTrainingCategory = "corporate" | "education";

export type RecentTraining = {
  id: string;
  title: string;
  organization: string;
  audience: string;
  category: RecentTrainingCategory;
  categoryLabel: string;
  summary: string;
  /** Optional. Add a confirmed date later, e.g. "March 2026". */
  date?: string;
  /** Optional. Add a real photo path later. Leave unset until a photo exists. */
  photo?: string;
  tools?: string[];
};

export const recentTrainingFilters: { id: "all" | RecentTrainingCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "corporate", label: "Corporate" },
  { id: "education", label: "Education" },
];

export const recentTrainings: RecentTraining[] = [
  {
    id: "silentmode-sales-branding",
    title: "Sales and Branding with AI",
    organization: "Silentmode",
    audience: "Sales & Branding with AI (Corporate)",
    category: "corporate",
    categoryLabel: "Corporate",
    summary: "Corporate training for Silentmode on sales and branding with AI.",
  },
  {
    id: "kpmb-lecturers",
    title: "AI Training for Lecturers",
    organization: "KPMB",
    audience: "Lecturers / Education",
    category: "education",
    categoryLabel: "Education",
    summary: "AI training for lecturers, delivered for KPMB.",
  },
  {
    id: "mdec-ibm-bob",
    title: "AI Training for Lecturers using IBM BOB",
    organization: "MDEC",
    audience: "Lecturers, featuring IBM BOB",
    category: "education",
    categoryLabel: "Education",
    summary: "AI training for lecturers delivered for MDEC, featuring IBM BOB.",
    tools: ["IBM BOB"],
  },
];
