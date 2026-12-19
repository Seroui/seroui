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
      { label: "Installation", href: "/docs/installation" },
      { label: "CLI (init)", href: "/docs/cli" },
      { label: "Changelog", href: "/docs/changelog" },
    ],
  },
  {
    title: "AI Agents",
    items: [
      { label: "Agent Setup", href: "/docs/agents/setup" },
      { label: "Skill File", href: "/docs/agents/skill-file" },
      { label: "llms.txt", href: "/docs/agents/llms-txt" },
    ],
  },
  {
    title: "Customization",
    items: [
      { label: "Theme Studio", href: "/docs/studio/theme-studio" },
      { label: "CSS Variables", href: "/docs/studio/css-variables" },
      { label: "Dark Mode & Scoping", href: "/docs/studio/dark-mode" },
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
          { label: "Table", href: "/docs/components/cards-layout/table" },
          { label: "Data List", href: "/docs/components/cards-layout/data-list" },
          { label: "Avatar / Avatar Group", href: "/docs/components/cards-layout/avatar-avatar-group" },
          { label: "Divider", href: "/docs/components/cards-layout/divider" },
          { label: "Aspect Ratio Box", href: "/docs/components/cards-layout/aspect-ratio-box" },
          { label: "Scroll Area", href: "/docs/components/cards-layout/scroll-area" },
          { label: "Split Pane / Resizable", href: "/docs/components/cards-layout/split-pane-resizable" },
          { label: "Sticky Header / Footer", href: "/docs/components/cards-layout/sticky-header-footer" },
          { label: "Page Layouts", href: "/docs/components/cards-layout/page-layouts" },
        ],
      },
      {
        label: "Forms & Inputs",
        status: "soon",
        items: [
          { label: "Form", href: "/docs/components/forms/form" },
          { label: "Textarea", href: "/docs/components/forms/textarea" },
          { label: "Checkbox", href: "/docs/components/forms/checkbox" },
          { label: "OTP Input", href: "/docs/components/forms/otp-input" },
          { label: "File Drop Zone", href: "/docs/components/forms/file-drop-zone" },
          { label: "Image Upload", href: "/docs/components/forms/image-upload" },
          { label: "Sign In Form", href: "/docs/components/forms/sign-in-form" },
        ],
      },
      {
        label: "Date & Time",
        status: "soon",
        items: [
          { label: "Calendar", href: "/docs/components/date-time/calendar" },
          { label: "Date Picker", href: "/docs/components/date-time/date-picker" },
          { label: "Event Calendar", href: "/docs/components/date-time/event-calendar" },
        ],
      },
      {
        label: "Data Display",
        status: "soon",
        items: [
          { label: "Stat Card", href: "/docs/components/data-display/stat-card" },
          { label: "Timeline", href: "/docs/components/data-display/timeline" },
          { label: "Cascade", href: "/docs/components/data-display/cascade" },
        ],
      },
      {
        label: "Data Visualization",
        status: "soon",
        items: [
          { label: "Line & Area Chart", href: "/docs/components/charts/line-area-chart" },
          { label: "Bar Chart", href: "/docs/components/charts/bar-chart" },
          { label: "Pie & Donut Chart", href: "/docs/components/charts/pie-donut-chart" },
          { label: "Sparkline", href: "/docs/components/charts/sparkline" },
        ],
      },
      {
        label: "Feedback",
        status: "soon",
        items: [
          { label: "Toast", href: "/docs/components/feedback/toast" },
          { label: "Alert / Banner", href: "/docs/components/feedback/alert-banner" },
          { label: "Modal / Dialog", href: "/docs/components/feedback/modal-dialog" },
          { label: "Drawer / Bottom Sheet", href: "/docs/components/feedback/drawer-bottom-sheet" },
          { label: "Popover", href: "/docs/components/feedback/popover" },
          { label: "Tooltip", href: "/docs/components/feedback/tooltip" },
          { label: "Hover Card", href: "/docs/components/feedback/hover-card" },
          { label: "Spinner", href: "/docs/components/feedback/spinner" },
          { label: "Progress Bar", href: "/docs/components/feedback/progress-bar" },
          { label: "Skeleton", href: "/docs/components/feedback/skeleton" },
          { label: "Empty State", href: "/docs/components/feedback/empty-state" },
          { label: "Error State", href: "/docs/components/feedback/error-state" },
          { label: "Success State", href: "/docs/components/feedback/success-state" },
          { label: "Confirmation", href: "/docs/components/feedback/confirmation" },
          { label: "Form Validation Message", href: "/docs/components/feedback/form-validation-message" },
          { label: "Status Badge / Tag / Chip", href: "/docs/components/feedback/status-badge" },
          { label: "Notification List", href: "/docs/components/feedback/notification-list" },
          { label: "Cookie Consent", href: "/docs/components/feedback/cookie-consent" },
          { label: "Rating / Feedback", href: "/docs/components/feedback/rating-feedback" },
          { label: "Survey / NPS Prompt", href: "/docs/components/feedback/survey-nps-prompt" },
          { label: "Loading Overlay", href: "/docs/components/feedback/loading-overlay" },
          { label: "Offline Banner", href: "/docs/components/feedback/offline-banner" },
          { label: "Maintenance Notice", href: "/docs/components/feedback/maintenance-notice" },
          { label: "Confetti / Celebration", href: "/docs/components/feedback/confetti-celebration" },
          { label: "Inline Status", href: "/docs/components/feedback/inline-status" },
        ],
      },
      {
        label: "Animations",
        status: "soon",
        items: [
          { label: "Text Effects", href: "/docs/components/animations/text-effects" },
          { label: "Entrance & Scroll", href: "/docs/components/animations/entrance-scroll" },
          { label: "Hover & Micro", href: "/docs/components/animations/hover-micro" },
          { label: "Background & Ambient", href: "/docs/components/animations/background-ambient" },
          { label: "Transitions & Layout", href: "/docs/components/animations/transitions-layout" },
          { label: "3D & Interactive", href: "/docs/components/animations/3d-interactive" },
          { label: "Number & Data", href: "/docs/components/animations/number-data" },
          { label: "Media & Loading", href: "/docs/components/animations/media-loading" },
        ],
      },
    ],
  },
  {
    title: "Sri Lankan Localization",
    items: [
      { label: "Sinhala, English & Tamil Type", href: "/docs/localization/typography" },
      { label: "Singlish & Tanglish Input", href: "/docs/localization/singlish-input" },
      { label: "NIC & +94 Phone", href: "/docs/localization/nic-phone" },
      { label: "LKR Currency", href: "/docs/localization/lkr-currency" },
      { label: "Lang Switcher", href: "/docs/localization/lang-switcher" },
      { label: "Sri Lankan Blocks", href: "/docs/localization/blocks" },
    ],
  },
];
