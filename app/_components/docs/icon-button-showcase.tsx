"use client";

import { PreviewThemeSwitcher } from "./preview-theme";
import type { ReactNode } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Bell,
  BellOff,
  Bold,
  Bookmark,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleHelp,
  CircleX,
  ClipboardPaste,
  Copy,
  CreditCard,
  Download,
  Ellipsis,
  EllipsisVertical,
  ExternalLink,
  Eye,
  EyeOff,
  File,
  Filter,
  Flag,
  Folder,
  Globe,
  GripVertical,
  Heart,
  House,
  Image as ImageIcon,
  Inbox,
  Info,
  Italic,
  Keyboard,
  LayoutGrid,
  Link as LinkIcon,
  List,
  LoaderCircle,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  Mic,
  Minimize2,
  Minus,
  Moon,
  Paperclip,
  Pause,
  Pencil,
  Phone,
  Pin,
  Play,
  Plus,
  Printer,
  Receipt,
  Redo2,
  RefreshCw,
  Save,
  Scissors,
  Search,
  Send,
  Settings,
  Share2,
  ShoppingCart,
  SkipBack,
  SkipForward,
  Square,
  Star,
  Sun,
  Tag,
  Trash2,
  TriangleAlert,
  Type,
  Underline,
  Undo2,
  Unlock,
  Upload,
  User,
  Volume2,
  VolumeX,
  Wifi,
  X,
  ZoomIn,
  ZoomOut,
  Blocks,
  BookOpen,
  Bot,
  Braces,
  Brain,
  Bug,
  CalendarDays,
  Clock,
  Cloud,
  Code2,
  Cpu,
  Database,
  Feather,
  FileText,
  GitBranch,
  Hash,
  Landmark,
  Layers,
  MessageSquare,
  MessageSquareCode,
  Newspaper,
  Orbit,
  PenTool,
  QrCode,
  Quote,
  Rocket,
  Rss,
  Server,
  Sparkles,
  Terminal,
  TerminalSquare,
  Wallet,
  Wand2,
  Zap,
} from "lucide-react";

type IconEntry = {
  label: string;
  icon: ReactNode;
  motionClass?: string;
  boldBg?: string;
  cleanBg?: string;
};

const sz = "h-4 w-4";

const categories: { title: string; items: IconEntry[] }[] = [
  {
    title: "CORE",
    items: [
      { label: "X", icon: <X className={sz} /> },
      { label: "Menu", icon: <Menu className={sz} /> },
      { label: "Search", icon: <Search className={sz} /> },
      {
        label: "Settings",
        icon: <Settings className={sz} />,
        motionClass: "hover:rotate-90 active:scale-95",
      },
      { label: "House", icon: <House className={sz} /> },
      { label: "Ellipsis", icon: <Ellipsis className={sz} /> },
      { label: "EllipsisVertical", icon: <EllipsisVertical className={sz} /> },
      { label: "CircleHelp", icon: <CircleHelp className={sz} /> },
      { label: "Info", icon: <Info className={sz} /> },
      { label: "ArrowLeft", icon: <ArrowLeft className={sz} /> },
      { label: "ArrowRight", icon: <ArrowRight className={sz} /> },
      { label: "ArrowUp", icon: <ArrowUp className={sz} /> },
      { label: "ArrowDown", icon: <ArrowDown className={sz} /> },
      { label: "ChevronLeft", icon: <ChevronLeft className={sz} /> },
      { label: "ChevronRight", icon: <ChevronRight className={sz} /> },
      { label: "ChevronUp", icon: <ChevronUp className={sz} /> },
      { label: "ChevronDown", icon: <ChevronDown className={sz} /> },
      { label: "ExternalLink", icon: <ExternalLink className={sz} /> },
      {
        label: "RefreshCw",
        icon: <RefreshCw className={sz} />,
        motionClass: "hover:rotate-180 active:scale-95",
      },
      { label: "Filter", icon: <Filter className={sz} /> },
      { label: "ArrowUpDown", icon: <ArrowUpDown className={sz} /> },
    ],
  },
  {
    title: "EDIT",
    items: [
      { label: "Plus", icon: <Plus className={sz} /> },
      { label: "Minus", icon: <Minus className={sz} /> },
      { label: "Pencil", icon: <Pencil className={sz} /> },
      { label: "Trash2", icon: <Trash2 className={sz} /> },
      { label: "Copy", icon: <Copy className={sz} /> },
      { label: "ClipboardPaste", icon: <ClipboardPaste className={sz} /> },
      { label: "Scissors", icon: <Scissors className={sz} /> },
      { label: "Save", icon: <Save className={sz} /> },
      { label: "Undo2", icon: <Undo2 className={sz} /> },
      { label: "Redo2", icon: <Redo2 className={sz} /> },
      { label: "Bold", icon: <Bold className={sz} /> },
      { label: "Italic", icon: <Italic className={sz} /> },
      { label: "Underline", icon: <Underline className={sz} /> },
      { label: "Link", icon: <LinkIcon className={sz} /> },
      { label: "Image", icon: <ImageIcon className={sz} /> },
      { label: "List", icon: <List className={sz} /> },
      { label: "AlignLeft", icon: <AlignLeft className={sz} /> },
      { label: "AlignCenter", icon: <AlignCenter className={sz} /> },
      { label: "AlignRight", icon: <AlignRight className={sz} /> },
    ],
  },
  {
    title: "FILE",
    items: [
      { label: "Download", icon: <Download className={sz} /> },
      { label: "Upload", icon: <Upload className={sz} /> },
      { label: "Paperclip", icon: <Paperclip className={sz} /> },
      { label: "Printer", icon: <Printer className={sz} /> },
      { label: "Share2", icon: <Share2 className={sz} /> },
      { label: "Folder", icon: <Folder className={sz} /> },
      { label: "File", icon: <File className={sz} /> },
    ],
  },
  {
    title: "VIEW",
    items: [
      { label: "Eye", icon: <Eye className={sz} /> },
      { label: "EyeOff", icon: <EyeOff className={sz} /> },
      { label: "ZoomIn", icon: <ZoomIn className={sz} /> },
      { label: "ZoomOut", icon: <ZoomOut className={sz} /> },
      { label: "Maximize2", icon: <Maximize2 className={sz} /> },
      { label: "Minimize2", icon: <Minimize2 className={sz} /> },
      { label: "LayoutGrid", icon: <LayoutGrid className={sz} /> },
      { label: "GripVertical", icon: <GripVertical className={sz} /> },
    ],
  },
  {
    title: "TOGGLE",
    items: [
      {
        label: "Sun",
        icon: <Sun className={sz} />,
        motionClass: "hover:rotate-45 active:scale-95",
      },
      { label: "Moon", icon: <Moon className={sz} /> },
      {
        label: "Heart",
        icon: <Heart className={sz} />,
        motionClass: "hover:scale-125 active:scale-90",
      },
      { label: "Bookmark", icon: <Bookmark className={sz} /> },
      {
        label: "Star",
        icon: <Star className={sz} />,
        motionClass: "hover:rotate-12 hover:scale-110 active:scale-95",
      },
      { label: "Pin", icon: <Pin className={sz} /> },
      { label: "Flag", icon: <Flag className={sz} /> },
      { label: "Volume2", icon: <Volume2 className={sz} /> },
      { label: "VolumeX", icon: <VolumeX className={sz} /> },
      { label: "Wifi", icon: <Wifi className={sz} /> },
      { label: "Lock", icon: <Lock className={sz} /> },
      { label: "Unlock", icon: <Unlock className={sz} /> },
      {
        label: "Bell",
        icon: <Bell className={sz} />,
        motionClass: "hover:-rotate-12 active:scale-95",
      },
      { label: "BellOff", icon: <BellOff className={sz} /> },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      { label: "User", icon: <User className={sz} /> },
      { label: "LogIn", icon: <LogIn className={sz} /> },
      { label: "LogOut", icon: <LogOut className={sz} /> },
      { label: "Mail", icon: <Mail className={sz} /> },
      { label: "Inbox", icon: <Inbox className={sz} /> },
    ],
  },
  {
    title: "COMMERCE",
    items: [
      { label: "ShoppingCart", icon: <ShoppingCart className={sz} /> },
      { label: "Tag", icon: <Tag className={sz} /> },
      { label: "CreditCard", icon: <CreditCard className={sz} /> },
      { label: "Receipt", icon: <Receipt className={sz} /> },
    ],
  },
  {
    title: "MEDIA",
    items: [
      { label: "Play", icon: <Play className={sz} /> },
      { label: "Pause", icon: <Pause className={sz} /> },
      { label: "Square", icon: <Square className={sz} /> },
      { label: "SkipBack", icon: <SkipBack className={sz} /> },
      { label: "SkipForward", icon: <SkipForward className={sz} /> },
      { label: "Camera", icon: <Camera className={sz} /> },
      { label: "Mic", icon: <Mic className={sz} /> },
    ],
  },
  {
    title: "CONTACT",
    items: [
      { label: "Phone", icon: <Phone className={sz} /> },
      { label: "MapPin", icon: <MapPin className={sz} /> },
      { label: "MessageCircle", icon: <MessageCircle className={sz} /> },
      { label: "Send", icon: <Send className={sz} /> },
    ],
  },
  {
    title: "STATUS",
    items: [
      { label: "Check", icon: <Check className={sz} /> },
      { label: "TriangleAlert", icon: <TriangleAlert className={sz} /> },
      { label: "CircleX", icon: <CircleX className={sz} /> },
      {
        label: "LoaderCircle",
        icon: <LoaderCircle className={`${sz} animate-spin`} />,
      },
    ],
  },
  {
    title: "SINHALA",
    items: [
      { label: "Globe", icon: <Globe className={sz} /> },
      { label: "Keyboard", icon: <Keyboard className={sz} /> },
      { label: "Type", icon: <Type className={sz} /> },
    ],
  },
  {
    title: "SOCIAL (Simple Icons)",
    items: [
      {
        label: "WhatsApp",
        boldBg: "bg-emerald-300 text-ink",
        cleanBg: "bg-emerald-500 text-white hover:bg-emerald-600",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.82 2.02.89 2.17.07.15.12.32.02.51-.1.19-.15.31-.3.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.08.18-.21.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.12.07.7-.17 1.38z" />
          </svg>
        ),
      },
      {
        label: "Facebook",
        boldBg: "bg-blue-300 text-ink",
        cleanBg: "bg-blue-600 text-white hover:bg-blue-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        ),
      },
      {
        label: "Instagram",
        boldBg: "bg-rose-300 text-ink",
        cleanBg: "bg-pink-600 text-white hover:bg-pink-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        ),
      },
      {
        label: "TikTok",
        boldBg: "bg-fuchsia-300 text-ink",
        cleanBg: "bg-slate-800 text-white hover:bg-slate-900",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
          </svg>
        ),
      },
      {
        label: "YouTube",
        boldBg: "bg-red-300 text-ink",
        cleanBg: "bg-red-600 text-white hover:bg-red-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        ),
      },
      {
        label: "X",
        boldBg: "bg-amber-300 text-ink",
        cleanBg: "bg-slate-700 text-white hover:bg-slate-800",
        icon: (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        ),
      },
      {
        label: "LinkedIn",
        boldBg: "bg-sky-400 text-ink",
        cleanBg: "bg-sky-600 text-white hover:bg-sky-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        ),
      },
      {
        label: "GitHub",
        boldBg: "bg-violet-300 text-ink",
        cleanBg: "bg-slate-800 text-white hover:bg-slate-900",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
        ),
      },
      {
        label: "Discord",
        boldBg: "bg-indigo-300 text-ink",
        cleanBg: "bg-indigo-600 text-white hover:bg-indigo-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
          </svg>
        ),
      },
      {
        label: "Telegram",
        boldBg: "bg-cyan-300 text-ink",
        cleanBg: "bg-sky-500 text-white hover:bg-sky-600",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
          </svg>
        ),
      },
      {
        label: "Viber",
        boldBg: "bg-purple-300 text-ink",
        cleanBg: "bg-purple-600 text-white hover:bg-purple-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M11.398.002C9.473.028 5.331.344 3.014 2.467 1.287 4.043.679 6.382.616 9.314c-.063 2.932-.147 8.431 5.17 9.935h.005l-.005 2.275s-.035.921.572 1.111c.734.23 1.167-.473 1.872-1.231.386-.416.917-1.028 1.32-1.497 3.638.306 6.437-.395 6.757-.499.736-.239 4.901-.772 5.58-6.298.7-5.714-.338-9.321-2.277-10.953-.001 0-.001-.001-.002-.001-1.106-.993-3.173-2.067-7.798-2.144 0 0-.165-.013-.412-.01zm.19 1.662c3.92.067 5.71.972 6.662 1.829 1.633 1.382 2.456 4.558 1.863 9.37-.563 4.581-3.923 4.903-4.539 5.103-.265.086-2.735.697-5.847.492 0 0-2.318 2.796-3.041 3.527-.114.115-.248.16-.337.138-.126-.032-.161-.182-.16-.403l.014-3.798c-4.415-1.224-4.158-5.829-4.106-8.282.053-2.454.513-4.462 1.883-5.718C5.932 2.138 9.527 1.688 11.167 1.665c.185-.002.313-.002.421-.001z" />
          </svg>
        ),
      },
      {
        label: "Messenger",
        boldBg: "bg-sky-300 text-ink",
        cleanBg: "bg-blue-500 text-white hover:bg-blue-600",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.3 2.246.464 3.443.464 6.627 0 12-4.975 12-11.111S18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8l3.131 3.259L19.752 8l-6.561 6.963z" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "PAYMENTS (Cards & Wallets)",
    items: [
      {
        label: "Visa",
        boldBg: "bg-blue-300 text-ink",
        cleanBg: "bg-blue-700 text-white hover:bg-blue-800",
        icon: (
          <svg viewBox="0 0 36 24" className="h-4 w-6 fill-current">
            <text x="18" y="16" textAnchor="middle" fontSize="11" fontWeight="900" fontStyle="italic" fontFamily="sans-serif">VISA</text>
          </svg>
        ),
      },
      {
        label: "Mastercard",
        boldBg: "bg-amber-300 text-ink",
        cleanBg: "bg-slate-900 text-white hover:bg-slate-800",
        icon: (
          <svg viewBox="0 0 32 24" className="h-4 w-5">
            <circle cx="12" cy="12" r="7" fill="#EB001B" />
            <circle cx="20" cy="12" r="7" fill="#F79E1B" fillOpacity="0.88" />
          </svg>
        ),
      },
      {
        label: "American Express",
        boldBg: "bg-sky-300 text-ink",
        cleanBg: "bg-sky-600 text-white hover:bg-sky-700",
        icon: (
          <svg viewBox="0 0 36 24" className="h-4 w-6 fill-current">
            <text x="18" y="15.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fontFamily="sans-serif">AMEX</text>
          </svg>
        ),
      },
      {
        label: "PayPal",
        boldBg: "bg-indigo-300 text-ink",
        cleanBg: "bg-indigo-600 text-white hover:bg-indigo-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.72a.77.77 0 0 1 .757-.64h6.72c2.88 0 4.86 1.46 4.46 4.19-.37 2.53-2.19 4.02-5.17 4.02H9.52l-1.1 6.72a.64.64 0 0 1-.63.54h-.714zm10.17-12.51c-.39 2.66-2.3 4.35-5.41 4.35h-1.85l-1.08 6.66a.56.56 0 0 0 .55.65h3.15a.68.68 0 0 0 .67-.57l.69-4.27h1.41c2.51 0 4.25-1.29 4.61-3.71.22-1.49-.21-2.54-1.19-3.11-.51-.3-1.03-.44-1.55-.47z" />
          </svg>
        ),
      },
      {
        label: "Stripe",
        boldBg: "bg-violet-300 text-ink",
        cleanBg: "bg-violet-600 text-white hover:bg-violet-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" />
          </svg>
        ),
      },
      {
        label: "Apple Pay",
        boldBg: "bg-lime text-ink",
        cleanBg: "bg-slate-900 text-white hover:bg-slate-800",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
          </svg>
        ),
      },
      {
        label: "Google Pay",
        boldBg: "bg-emerald-300 text-ink",
        cleanBg: "bg-emerald-600 text-white hover:bg-emerald-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
          </svg>
        ),
      },
      {
        label: "Discover",
        boldBg: "bg-orange-300 text-ink",
        cleanBg: "bg-orange-600 text-white hover:bg-orange-700",
        icon: (
          <svg viewBox="0 0 36 24" className="h-4 w-6 fill-current">
            <text x="18" y="15.5" textAnchor="middle" fontSize="8" fontWeight="900" fontFamily="sans-serif">DISC</text>
          </svg>
        ),
      },
      {
        label: "LankaQR",
        boldBg: "bg-rose-300 text-ink",
        cleanBg: "bg-rose-600 text-white hover:bg-rose-700",
        icon: <QrCode className={sz} />,
      },
      {
        label: "Bank Transfer",
        boldBg: "bg-cyan-300 text-ink",
        cleanBg: "bg-cyan-600 text-white hover:bg-cyan-700",
        icon: <Landmark className={sz} />,
      },
      {
        label: "Wallet",
        boldBg: "bg-fuchsia-300 text-ink",
        cleanBg: "bg-fuchsia-600 text-white hover:bg-fuchsia-700",
        icon: <Wallet className={sz} />,
      },
    ],
  },
  {
    title: "BLOG & CONTENT",
    items: [
      { label: "Rss", icon: <Rss className={sz} /> },
      { label: "BookOpen", icon: <BookOpen className={sz} /> },
      { label: "Newspaper", icon: <Newspaper className={sz} /> },
      { label: "PenTool", icon: <PenTool className={sz} /> },
      { label: "Feather", icon: <Feather className={sz} /> },
      { label: "Quote", icon: <Quote className={sz} /> },
      { label: "Hash", icon: <Hash className={sz} /> },
      { label: "MessageSquare", icon: <MessageSquare className={sz} /> },
      { label: "FileText", icon: <FileText className={sz} /> },
      { label: "CalendarDays", icon: <CalendarDays className={sz} /> },
      { label: "Clock", icon: <Clock className={sz} /> },
    ],
  },
  {
    title: "AI TOOLS",
    items: [
      {
        label: "OpenAI",
        boldBg: "bg-emerald-300 text-ink",
        cleanBg: "bg-emerald-600 text-white hover:bg-emerald-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494z" />
          </svg>
        ),
      },
      {
        label: "Gemini",
        boldBg: "bg-sky-300 text-ink",
        cleanBg: "bg-sky-600 text-white hover:bg-sky-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12 1C12 7.075 16.925 12 23 12c-6.075 0-11 4.925-11 11 0-6.075-4.925-11-11-11 6.075 0 11-4.925 11-11z" />
          </svg>
        ),
      },
      {
        label: "Claude",
        boldBg: "bg-amber-300 text-ink",
        cleanBg: "bg-amber-600 text-white hover:bg-amber-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12 2l2.2 6.8L21 6.5l-4.2 5.5L21 17.5l-6.8-2.3L12 22l-2.2-6.8L3 17.5l4.2-5.5L3 6.5l6.8 2.3L12 2z" />
          </svg>
        ),
      },
      { label: "Sparkles", icon: <Sparkles className={sz} /> },
      { label: "Bot", icon: <Bot className={sz} /> },
      { label: "Brain", icon: <Brain className={sz} /> },
      { label: "Cpu", icon: <Cpu className={sz} /> },
      { label: "Wand2", icon: <Wand2 className={sz} /> },
      { label: "MessageSquareCode", icon: <MessageSquareCode className={sz} /> },
      { label: "Orbit", icon: <Orbit className={sz} /> },
      { label: "Zap", icon: <Zap className={sz} /> },
    ],
  },
  {
    title: "TECH & DEV",
    items: [
      {
        label: "React",
        boldBg: "bg-cyan-300 text-ink",
        cleanBg: "bg-cyan-600 text-white hover:bg-cyan-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.6">
            <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        label: "Next.js",
        boldBg: "bg-lime text-ink",
        cleanBg: "bg-slate-900 text-white hover:bg-slate-800",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.8 14.9L9.6 8.8v6.7H8.2V7.2h1.5l6.5 8.5V7.2h1.4v9.7h-1.8z" />
          </svg>
        ),
      },
      {
        label: "TypeScript",
        boldBg: "bg-blue-300 text-ink",
        cleanBg: "bg-blue-600 text-white hover:bg-blue-700",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <text x="12" y="16.5" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="monospace">TS</text>
          </svg>
        ),
      },
      {
        label: "Tailwind CSS",
        boldBg: "bg-sky-300 text-ink",
        cleanBg: "bg-sky-500 text-white hover:bg-sky-600",
        icon: (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
          </svg>
        ),
      },
      { label: "Code2", icon: <Code2 className={sz} /> },
      { label: "Terminal", icon: <Terminal className={sz} /> },
      { label: "TerminalSquare", icon: <TerminalSquare className={sz} /> },
      { label: "Braces", icon: <Braces className={sz} /> },
      { label: "GitBranch", icon: <GitBranch className={sz} /> },
      { label: "Database", icon: <Database className={sz} /> },
      { label: "Server", icon: <Server className={sz} /> },
      { label: "Cloud", icon: <Cloud className={sz} /> },
      { label: "Blocks", icon: <Blocks className={sz} /> },
      { label: "Layers", icon: <Layers className={sz} /> },
      { label: "Bug", icon: <Bug className={sz} /> },
      { label: "Rocket", icon: <Rocket className={sz} /> },
    ],
  },
];

const boldPalette = [
  "bg-sky-300 text-ink",
  "bg-rose-300 text-ink",
  "bg-emerald-300 text-ink",
  "bg-violet-300 text-ink",
  "bg-amber-300 text-ink",
  "bg-cyan-300 text-ink",
  "bg-fuchsia-300 text-ink",
  "bg-lime text-ink",
];

export function IconButtonShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="sero-preview-chrome flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          Interactive Preview
        </span>
        <PreviewThemeSwitcher />
      </div>

      <div className="space-y-6 p-6">
        {categories.map((cat) => (
          <div key={cat.title}>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              {cat.title} ({cat.items.length})
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {cat.items.map((item, idx) => {
                const defaultMotion = "hover:-translate-y-0.5 active:scale-95";
                const boldBg =
                  item.boldBg ?? boldPalette[idx % boldPalette.length];

                return (
                  <button
                    key={`${cat.title}-${item.label}`}
                    type="button"
                    aria-label={item.label}
                    title={item.label}
                    className={`grid h-10 w-10 place-items-center border-2 border-ink shadow-[2px_2px_0_0_#0a0a0a] ${boldBg} ${
                      motion
                        ? `transition duration-200 ${item.motionClass ?? defaultMotion}`
                        : "transition-none"
                    }`}
                  >
                    {item.icon}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
