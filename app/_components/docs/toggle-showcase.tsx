"use client";

import { useState } from "react";
import {
  Bell,
  BellOff,
  Bold,
  Bookmark,
  Camera,
  CameraOff,
  ChevronDown,
  Eye,
  EyeOff,
  Flag,
  Heart,
  LayoutGrid,
  List,
  LoaderCircle,
  Lock,
  Mic,
  MicOff,
  Moon,
  Pause,
  Pin,
  Play,
  Star,
  Sun,
  ThumbsUp,
  Unlock,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
} from "lucide-react";

export function ToggleShowcase({
  motion,
  onMotionChange,
}: {
  motion: boolean;
  onMotionChange: (m: boolean) => void;
}) {
  const [swBasic, setSwBasic] = useState(true);
  const [swText, setSwText] = useState(false);
  const [swIcon, setSwIcon] = useState(true);
  const [triState, setTriState] = useState<"off" | "on" | "auto">("auto");

  const [boldOn, setBoldOn] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [fav, setFav] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [starred, setStarred] = useState(true);
  const [pinned, setPinned] = useState(false);
  const [upvoted, setUpvoted] = useState(false);
  const [following, setFollowing] = useState(false);

  const [themeMode, setThemeMode] = useState<"System" | "Light" | "Dark">("Light");
  const [viewMode, setViewMode] = useState<"Grid" | "List">("Grid");
  const [lang, setLang] = useState<"සිං" | "EN">("EN");

  const [showPw, setShowPw] = useState(false);
  const [accOpen, setAccOpen] = useState(false);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [wifiOn, setWifiOn] = useState(true);
  const [notifOn, setNotifOn] = useState(true);
  const [locked, setLocked] = useState(true);

  const [billing, setBilling] = useState<"Monthly" | "Yearly">("Monthly");
  const [currency, setCurrency] = useState<"LKR" | "USD">("LKR");
  const [shopOpen, setShopOpen] = useState(true);
  const [dineMode, setDineMode] = useState<"Dine-in" | "Takeaway">("Dine-in");

  const [published, setPublished] = useState(true);
  const [debugMode, setDebugMode] = useState(false);

  const motionCls = motion ? "transition duration-150" : "transition-none";

  const pillBtn = (active: boolean, activeBg = "bg-saffron") =>
    `border-2 border-ink px-3 py-1.5 text-xs font-bold ${motionCls} ${
      active
        ? `translate-x-[2px] translate-y-[2px] ${activeBg} text-ink shadow-none`
        : "bg-white text-ink shadow-[3px_3px_0_0_#0a0a0a] hover:bg-paper"
    }`;

  const iconBtn = (active: boolean, activeBg = "bg-saffron") =>
    `grid h-10 w-10 place-items-center border-2 border-ink ${motionCls} ${
      active
        ? `translate-x-[2px] translate-y-[2px] ${activeBg} text-ink shadow-none`
        : "bg-white text-ink shadow-[3px_3px_0_0_#0a0a0a] hover:bg-paper"
    }`;

  return (
    <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink/15 bg-paper px-4 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
          Interactive Preview
        </span>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
            Motion
          </span>
          <div className="flex border-2 border-ink bg-white">
            {[
              { label: "On", value: true },
              { label: "Off", value: false },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => onMotionChange(opt.value)}
                className={`px-3 py-1 font-mono text-xs font-bold uppercase transition ${
                  motion === opt.value
                    ? "bg-saffron text-ink"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-7 p-6">
        {/* 1. Switches */}
        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            1. Switches (role=&quot;switch&quot;)
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              role="switch"
              aria-checked={swBasic}
              aria-label="Basic switch"
              onClick={() => setSwBasic((v) => !v)}
              className={`relative h-7 w-13 border-2 border-ink p-0.5 ${motionCls} ${
                swBasic ? "bg-emerald-300" : "bg-paper"
              }`}
            >
              <span
                className={`block h-5 w-5 border-2 border-ink bg-white ${motionCls} ${
                  swBasic ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={swText}
              aria-label="ON/OFF switch"
              onClick={() => setSwText((v) => !v)}
              className={`inline-flex items-center gap-1.5 border-2 border-ink px-2.5 py-1 font-mono text-xs font-black ${motionCls} ${
                swText ? "bg-saffron text-ink" : "bg-white text-ink/60"
              }`}
            >
              <span>{swText ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={swIcon}
              aria-label="Theme switch"
              onClick={() => setSwIcon((v) => !v)}
              className={`inline-flex items-center gap-2 border-2 border-ink px-3 py-1.5 text-xs font-bold ${motionCls} ${
                swIcon ? "bg-violet-300 text-ink" : "bg-amber-200 text-ink"
              }`}
            >
              {swIcon ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
              {swIcon ? "Dark" : "Light"}
            </button>

            <button
              type="button"
              disabled
              aria-label="Loading switch"
              className="inline-flex cursor-wait items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1.5 text-xs font-bold opacity-70"
            >
              <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
              Saving
            </button>

            <div className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white">
              {(["off", "on", "auto"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setTriState(st)}
                  className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                    triState === st ? "bg-sky-300 text-ink" : "hover:bg-paper"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. User Actions */}
        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            2. User Actions (aria-pressed)
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              aria-label="Bold"
              aria-pressed={boldOn}
              onClick={() => setBoldOn((v) => !v)}
              className={iconBtn(boldOn, "bg-saffron")}
            >
              <Bold className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-pressed={subscribed}
              onClick={() => setSubscribed((v) => !v)}
              className={pillBtn(subscribed, "bg-emerald-300")}
            >
              {subscribed ? "Subscribed" : "Subscribe"}
            </button>

            <button
              type="button"
              aria-pressed={fav}
              onClick={() => setFav((v) => !v)}
              className={`inline-flex items-center gap-1.5 ${pillBtn(fav, "bg-rose-300")}`}
            >
              <Heart className={`h-3.5 w-3.5 ${fav ? "fill-red-600 text-red-600" : ""}`} />
              Like
            </button>

            <button
              type="button"
              aria-label="Bookmark"
              aria-pressed={bookmarked}
              onClick={() => setBookmarked((v) => !v)}
              className={iconBtn(bookmarked, "bg-amber-300")}
            >
              <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-ink" : ""}`} />
            </button>

            <button
              type="button"
              aria-label="Star"
              aria-pressed={starred}
              onClick={() => setStarred((v) => !v)}
              className={iconBtn(starred, "bg-amber-300")}
            >
              <Star className={`h-4 w-4 ${starred ? "fill-ink" : ""}`} />
            </button>

            <button
              type="button"
              aria-label="Pin"
              aria-pressed={pinned}
              onClick={() => setPinned((v) => !v)}
              className={iconBtn(pinned, "bg-sky-300")}
            >
              <Pin className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-pressed={upvoted}
              onClick={() => setUpvoted((v) => !v)}
              className={`inline-flex items-center gap-1.5 ${pillBtn(upvoted, "bg-sky-300")}`}
            >
              <ThumbsUp className="h-3.5 w-3.5" />
              {upvoted ? "24" : "23"}
            </button>

            <button
              type="button"
              aria-pressed={following}
              onClick={() => setFollowing((v) => !v)}
              className={pillBtn(following, "bg-violet-300")}
            >
              {following ? "Following" : "Follow"}
            </button>

            <button
              type="button"
              aria-label="Flag"
              aria-pressed={false}
              className={iconBtn(false)}
            >
              <Flag className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3. Theme, Display & Visibility */}
        <div className="flex flex-wrap gap-6">
          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              3. Theme &amp; Display
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white">
                {(["System", "Light", "Dark"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setThemeMode(m)}
                    className={`px-2.5 py-1.5 text-xs font-bold ${
                      themeMode === m ? "bg-saffron text-ink" : "hover:bg-paper"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white">
                <button
                  type="button"
                  aria-label="Grid view"
                  onClick={() => setViewMode("Grid")}
                  className={`p-2 ${viewMode === "Grid" ? "bg-sky-300" : "hover:bg-paper"}`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  onClick={() => setViewMode("List")}
                  className={`p-2 ${viewMode === "List" ? "bg-sky-300" : "hover:bg-paper"}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLang((l) => (l === "EN" ? "සිං" : "EN"))}
                className={pillBtn(lang === "සිං", "bg-emerald-300")}
              >
                {lang}
              </button>
            </div>
          </div>

          <div>
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
              4. Visibility &amp; Disclosure
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                aria-pressed={showPw}
                onClick={() => setShowPw((v) => !v)}
                className={`inline-flex items-center gap-1.5 ${pillBtn(showPw, "bg-amber-200")}`}
              >
                {showPw ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showPw ? "Hide secret" : "Show secret"}
              </button>

              <button
                type="button"
                aria-expanded={accOpen}
                onClick={() => setAccOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 ${pillBtn(accOpen, "bg-sky-200")}`}
              >
                Details
                <ChevronDown
                  className={`h-3.5 w-3.5 ${motion ? "transition-transform" : ""} ${
                    accOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* 5. Media & Device */}
        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            5. Media &amp; Device
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              aria-label={playing ? "Pause" : "Play"}
              aria-pressed={playing}
              onClick={() => setPlaying((v) => !v)}
              className={iconBtn(playing, "bg-emerald-300")}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Mute"
              aria-pressed={muted}
              onClick={() => setMuted((v) => !v)}
              className={iconBtn(muted, "bg-rose-300")}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Mic"
              aria-pressed={micOn}
              onClick={() => setMicOn((v) => !v)}
              className={iconBtn(micOn, "bg-sky-300")}
            >
              {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Camera"
              aria-pressed={camOn}
              onClick={() => setCamOn((v) => !v)}
              className={iconBtn(camOn, "bg-sky-300")}
            >
              {camOn ? <Camera className="h-4 w-4" /> : <CameraOff className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Wifi"
              aria-pressed={wifiOn}
              onClick={() => setWifiOn((v) => !v)}
              className={iconBtn(wifiOn, "bg-emerald-300")}
            >
              {wifiOn ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Notifications"
              aria-pressed={notifOn}
              onClick={() => setNotifOn((v) => !v)}
              className={iconBtn(notifOn, "bg-amber-300")}
            >
              {notifOn ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Lock"
              aria-pressed={locked}
              onClick={() => setLocked((v) => !v)}
              className={iconBtn(locked, "bg-violet-300")}
            >
              {locked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* 6. Commerce, Local & Admin */}
        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
            6. Commerce, Local &amp; Admin
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setBilling((b) => (b === "Monthly" ? "Yearly" : "Monthly"))}
              className={pillBtn(billing === "Yearly", "bg-saffron")}
            >
              Billing: {billing}
            </button>
            <button
              type="button"
              onClick={() => setCurrency((c) => (c === "LKR" ? "USD" : "LKR"))}
              className={pillBtn(currency === "USD", "bg-sky-300")}
            >
              {currency}
            </button>
            <button
              type="button"
              onClick={() => setShopOpen((v) => !v)}
              className={pillBtn(shopOpen, "bg-emerald-300")}
            >
              {shopOpen ? "Open Now" : "Closed"}
            </button>
            <button
              type="button"
              onClick={() => setDineMode((d) => (d === "Dine-in" ? "Takeaway" : "Dine-in"))}
              className={pillBtn(dineMode === "Takeaway", "bg-amber-300")}
            >
              {dineMode}
            </button>
            <button
              type="button"
              onClick={() => setPublished((v) => !v)}
              className={pillBtn(published, "bg-emerald-300")}
            >
              {published ? "Published" : "Draft"}
            </button>
            <button
              type="button"
              onClick={() => setDebugMode((v) => !v)}
              className={pillBtn(debugMode, "bg-rose-300")}
            >
              Debug: {debugMode ? "ON" : "OFF"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
