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
          { label: "Icon Buttons", href: "/docs/components/actions/icon-buttons" },
          { label: "Button Groups", href: "/docs/components/actions/button-groups" },
          { label: "Link Buttons", href: "/docs/components/actions/link-button" },
          { label: "Dropdown Menu", href: "/docs/components/actions/dropdown-menu" },
          { label: "Toggle", href: "/docs/components/actions/toggle" },
          { label: "Toggle Group", href: "/docs/components/actions/toggle-group" },
          { label: "Copy Button", href: "/docs/components/actions/copy-button" },
          { label: "Floating Action Button", href: "/docs/components/actions/floating-action-button" },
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
