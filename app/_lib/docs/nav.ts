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
      {
        label: "Navigation",
        status: "soon",
        items: [
          { label: "Navbar", href: "/docs/components/navigation/navbar" },
          { label: "Mega Menu", href: "/docs/components/navigation/mega-menu" },
          { label: "Mobile Menu", href: "/docs/components/navigation/mobile-menu" },
          { label: "Drawer Navigation", href: "/docs/components/navigation/drawer-navigation" },
          { label: "Sidebar", href: "/docs/components/navigation/sidebar" },
          { label: "Tabs", href: "/docs/components/navigation/tabs" },
          { label: "Route Tabs", href: "/docs/components/navigation/route-tabs" },
          { label: "Breadcrumb", href: "/docs/components/navigation/breadcrumb" },
          { label: "Pagination", href: "/docs/components/navigation/pagination" },
          { label: "Stepper / Wizard", href: "/docs/components/navigation/stepper" },
          { label: "Progress Nav", href: "/docs/components/navigation/progress-nav" },
          { label: "Table of Contents", href: "/docs/components/navigation/table-of-contents" },
          { label: "Command Palette", href: "/docs/components/navigation/command-palette" },
          { label: "Search Bar", href: "/docs/components/navigation/search-bar" },
          { label: "Bottom Navigation", href: "/docs/components/navigation/bottom-navigation" },
          { label: "Dock", href: "/docs/components/navigation/dock" },
          { label: "Footer", href: "/docs/components/navigation/footer" },
          { label: "Skip Link", href: "/docs/components/navigation/skip-link" },
          { label: "Back / Next Links", href: "/docs/components/navigation/back-next-links" },
          { label: "Nav Link", href: "/docs/components/navigation/nav-link" },
          { label: "Language Switcher", href: "/docs/components/navigation/language-switcher" },
          { label: "Theme Switcher", href: "/docs/components/navigation/theme-switcher" },
          { label: "User Menu", href: "/docs/components/navigation/user-menu" },
          { label: "Announcement Bar", href: "/docs/components/navigation/announcement-bar" },
        ],
      },
      {
        label: "Cards & Layout",
        status: "soon",
        items: [
          { label: "Card", href: "/docs/components/cards-layout/card" },
          { label: "Product Card", href: "/docs/components/cards-layout/product-card" },
          { label: "Profile / Team Card", href: "/docs/components/cards-layout/profile-team-card" },
          { label: "Pricing Card", href: "/docs/components/cards-layout/pricing-card" },
          { label: "Testimonial Card", href: "/docs/components/cards-layout/testimonial-card" },
          { label: "Feature Card", href: "/docs/components/cards-layout/feature-card" },
          { label: "Stat Card", href: "/docs/components/cards-layout/stat-card" },
          { label: "Blog / Article Card", href: "/docs/components/cards-layout/blog-article-card" },
          { label: "Service Card", href: "/docs/components/cards-layout/service-card" },
          { label: "Menu Item Card", href: "/docs/components/cards-layout/menu-item-card" },
          { label: "Review Card", href: "/docs/components/cards-layout/review-card" },
          { label: "Bento Grid", href: "/docs/components/cards-layout/bento-grid" },
          { label: "Hero", href: "/docs/components/cards-layout/hero" },
          { label: "Section", href: "/docs/components/cards-layout/section" },
          { label: "Container", href: "/docs/components/cards-layout/container" },
          { label: "Grid / Stack / Flex", href: "/docs/components/cards-layout/grid-stack-flex" },
          { label: "Masonry", href: "/docs/components/cards-layout/masonry" },
          { label: "Gallery", href: "/docs/components/cards-layout/gallery" },
          { label: "Carousel / Slider", href: "/docs/components/cards-layout/carousel-slider" },
          { label: "Accordion", href: "/docs/components/cards-layout/accordion" },
          { label: "Collapsible", href: "/docs/components/cards-layout/collapsible" },
          { label: "Tabs Content Panels", href: "/docs/components/cards-layout/tabs-content-panels" },
          { label: "Timeline", href: "/docs/components/cards-layout/timeline" },
          { label: "Table", href: "/docs/components/cards-layout/table" },
          { label: "Data List", href: "/docs/components/cards-layout/data-list" },
          { label: "Avatar / Avatar Group", href: "/docs/components/cards-layout/avatar-avatar-group" },
          { label: "Badge / Tag / Chip", href: "/docs/components/cards-layout/badge-tag-chip" },
          { label: "Divider", href: "/docs/components/cards-layout/divider" },
          { label: "Aspect Ratio Box", href: "/docs/components/cards-layout/aspect-ratio-box" },
          { label: "Scroll Area", href: "/docs/components/cards-layout/scroll-area" },
          { label: "Split Pane / Resizable", href: "/docs/components/cards-layout/split-pane-resizable" },
          { label: "Sticky Header / Footer", href: "/docs/components/cards-layout/sticky-header-footer" },
          { label: "Page Layouts", href: "/docs/components/cards-layout/page-layouts" },
        ],
      },
      {
        label: "Feedback",
        status: "soon",
        items: [
          { label: "Toast", status: "soon" },
          { label: "Alert / Banner", status: "soon" },
          { label: "Modal / Dialog", status: "soon" },
          { label: "Drawer / Bottom Sheet", status: "soon" },
          { label: "Popover", status: "soon" },
          { label: "Tooltip", status: "soon" },
          { label: "Hover Card", status: "soon" },
          { label: "Spinner", status: "soon" },
          { label: "Progress Bar", status: "soon" },
          { label: "Skeleton", status: "soon" },
          { label: "Empty State", status: "soon" },
          { label: "Error State", status: "soon" },
          { label: "Success State", status: "soon" },
          { label: "Confirmation", status: "soon" },
          { label: "Form Validation Message", status: "soon" },
          { label: "Status Badge", status: "soon" },
          { label: "Notification List", status: "soon" },
          { label: "Cookie Consent", status: "soon" },
          { label: "Rating / Feedback", status: "soon" },
          { label: "Survey / NPS Prompt", status: "soon" },
          { label: "Loading Overlay", status: "soon" },
          { label: "Offline Banner", status: "soon" },
          { label: "Maintenance Notice", status: "soon" },
          { label: "Confetti / Celebration", status: "soon" },
          { label: "Inline Status", status: "soon" },
        ],
      },
      {
        label: "Animations",
        status: "soon",
        items: [
          { label: "Text Effects", status: "soon" },
          { label: "Entrance & Scroll", status: "soon" },
          { label: "Hover & Micro", status: "soon" },
          { label: "Background & Ambient", status: "soon" },
          { label: "Transitions & Layout", status: "soon" },
          { label: "3D & Interactive", status: "soon" },
          { label: "Number & Data", status: "soon" },
          { label: "Media & Loading", status: "soon" },
        ],
      },
    ],
  },
  {
    title: "Sri Lankan Localization",
    items: [
      { label: "Sinhala & Tamil Type", href: "/docs/localization/typography" },
      { label: "Singlish & Tanglish Input", href: "/docs/localization/singlish-input" },
      { label: "NIC & +94 Phone", href: "/docs/localization/nic-phone" },
      { label: "LKR Currency", href: "/docs/localization/lkr-currency" },
      { label: "Lang Switcher", href: "/docs/localization/lang-switcher" },
      { label: "Sri Lankan Blocks", href: "/docs/localization/blocks" },
    ],
  },
];
