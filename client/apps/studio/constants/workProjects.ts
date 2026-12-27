export interface WorkProject {
  id: string;
  title: string;
  category: "ui-ux" | "branding" | "all";
  tag: string;
  description: string;
  imageSrc: string;
  aspectRatio?: string;
}

// Add real case studies here. While a list is empty, the page says they are coming soon.
export const WORK_PROJECTS_ALL: WorkProject[] = [];

export const WORK_PROJECTS_UI_UX: WorkProject[] = [];

export const WORK_PROJECTS_BRANDING: WorkProject[] = [];

export interface FilterTabConfig {
  id: "all" | "ui-ux" | "branding";
  label: string;
  href: string;
}

export const WORK_FILTER_TABS: FilterTabConfig[] = [
  { id: "all", label: "All Projects", href: "/work" },
  { id: "ui-ux", label: "UI/UX Designing", href: "/work/ui-ux" },
  { id: "branding", label: "Branding", href: "/work/branding" },
];
