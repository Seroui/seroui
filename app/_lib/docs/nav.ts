export type NavItem = {
  label: string;
  href?: string;
  status?: "soon";
  items?: NavItem[];
};

export type NavGroup = {
  title: string;
  items: NavItem[];
};

/**
 * Single source of truth for the docs tree.
 * Only pages that actually exist get an `href`; everything else is a
 * non-clickable `soon` item so the tree never links to a 404.
 */
export const navGroups: NavGroup[] = [
  {
    title: "Getting Started",
    items: [
      { label: "Introduction", href: "/docs/introduction" },
      { label: "Installation", status: "soon" },
      { label: "CLI (init)", status: "soon" },
      { label: "Changelog", status: "soon" },
    ],
  },
  {
    title: "AI Agents",
    items: [
      { label: "Agent Setup", status: "soon" },
      { label: "Skill File", status: "soon" },
      { label: "llms.txt", status: "soon" },
    ],
  },
  {
    title: "Theming & Motion",
    items: [
      { label: "Design Tokens", status: "soon" },
      { label: "Bold vs Clean", status: "soon" },
      { label: "Motion Guidelines", status: "soon" },
    ],
  },
  {
    title: "Components",
    items: [
      {
        label: "Actions",
        status: "soon",
        items: [
          { label: "Button", href: "/docs/components/actions/buttons" },
          { label: "Icon Buttons", status: "soon" },
          { label: "Button Groups", status: "soon" },
          { label: "Link Button", status: "soon" },
          { label: "Dropdown Menu", status: "soon" },
          { label: "Toggle", status: "soon" },
          { label: "Toggle Group", status: "soon" },
          { label: "Copy Button", status: "soon" },
          { label: "Floating Action Button", status: "soon" },
        ],
      },
      { label: "Navigation", status: "soon" },
      { label: "Cards & Layout", status: "soon" },
      { label: "Feedback", status: "soon" },
      { label: "Animations", status: "soon" },
    ],
  },
  {
    title: "Sinhala & Localization",
    items: [
      { label: "Sinhala Typography", status: "soon" },
      { label: "Singlish Input", status: "soon" },
      { label: "NIC & Phone", status: "soon" },
      { label: "LKR Currency", status: "soon" },
      { label: "Lang Switcher", status: "soon" },
    ],
  },
];
