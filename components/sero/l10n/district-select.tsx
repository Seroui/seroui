"use client";

import { useState } from "react";
import { Select } from "@base-ui/react/select";
import { Check, ChevronDown, MapPin } from "lucide-react";
import {
  SL_DISTRICTS,
  SL_PROVINCES,
  getDistrictName,
  getProvinceName,
  type SeroLocale,
} from "@/lib/sero/l10n";
import { useSeroLocale, useSeroTheme } from "./locale-provider";

export function SLDistrictSelect({
  label = "District (25 Districts)",
  value,
  onValueChange,
  locale: localeProp,
  className = "",
}: {
  label?: string;
  value?: string;
  onValueChange?: (districtCode: string) => void;
  locale?: SeroLocale;
  className?: string;
}) {
  const ctx = useSeroLocale();
  const theme = useSeroTheme();
  const locale = localeProp ?? ctx.locale;
  const [internal, setInternal] = useState("LK-11");

  const currentCode = value ?? internal;
  const selectedDistrict =
    SL_DISTRICTS.find((d) => d.code === currentCode) ?? SL_DISTRICTS[0];

  const handleSelect = (next: string | null) => {
    if (!next) return;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <p
          style={{ color: "var(--sero-fg-primary)" }}
          className="text-xs font-bold tracking-tight"
        >
          {label}
        </p>
      )}

      <Select.Root value={currentCode} onValueChange={handleSelect}>
        <Select.Trigger
          aria-label={label}
          style={{
            borderWidth: "var(--sero-border-width)",
            borderColor: "var(--sero-border-color)",
            borderRadius: "var(--sero-radius-control)",
            backgroundColor: "var(--sero-bg-surface)",
            color: "var(--sero-fg-primary)",
            boxShadow: "var(--sero-shadow-control)",
          }}
          className="flex min-h-10 w-full items-center justify-between gap-2 border px-3 py-2 text-left text-sm font-bold transition hover:brightness-95"
        >
          <span className="flex min-w-0 items-center gap-2">
            <MapPin
              style={{ color: "var(--sero-fg-muted)" }}
              className="h-4 w-4 shrink-0"
            />
            <span lang={locale} className="truncate">
              {getDistrictName(selectedDistrict, locale)}
            </span>
            <span
              style={{ color: "var(--sero-fg-muted)" }}
              className="font-mono text-[10px] font-bold"
            >
              {selectedDistrict.code}
            </span>
          </span>
          <Select.Icon>
            <ChevronDown className="h-4 w-4 shrink-0 opacity-70" />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Positioner sideOffset={6} align="start" className="z-50">
            <Select.Popup
              data-theme={theme}
              style={{
                borderWidth: "var(--sero-border-width)",
                borderColor: "var(--sero-border-color)",
                borderRadius: "var(--sero-radius-control)",
                backgroundColor: "var(--sero-bg-surface)",
                color: "var(--sero-fg-primary)",
                boxShadow: "var(--sero-shadow-card)",
              }}
              className="max-h-72 w-72 overflow-y-auto border p-1.5 outline-none"
            >
              <Select.List>
                {SL_PROVINCES.map((province) => {
                  const districts = SL_DISTRICTS.filter(
                    (d) => d.provinceCode === province.code,
                  );
                  return (
                    <Select.Group key={province.code} className="mb-1.5 last:mb-0">
                      <Select.GroupLabel
                        lang={locale}
                        style={{ color: "var(--sero-fg-muted)" }}
                        className="px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider"
                      >
                        {getProvinceName(province, locale)}
                      </Select.GroupLabel>
                      {districts.map((district) => (
                        <Select.Item
                          key={district.code}
                          value={district.code}
                          className="flex cursor-pointer items-center justify-between gap-2 px-2.5 py-1.5 text-sm font-semibold outline-none data-[highlighted]:bg-saffron data-[highlighted]:text-ink"
                        >
                          <Select.ItemText>
                            <span lang={locale}>
                              {getDistrictName(district, locale)}
                            </span>
                          </Select.ItemText>
                          <Select.ItemIndicator>
                            <Check className="h-3.5 w-3.5 shrink-0" />
                          </Select.ItemIndicator>
                        </Select.Item>
                      ))}
                    </Select.Group>
                  );
                })}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
