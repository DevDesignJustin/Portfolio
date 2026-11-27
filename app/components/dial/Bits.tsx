"use client";

import { useEffect, useState } from "react";
import { EMAIL } from "@/app/content";

function njTime(d: Date) {
  try {
    return new Intl.DateTimeFormat("en-GB", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(d);
  } catch {
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
}

/** The time in New Jersey, refreshed every 15 seconds. */
export function NjTime() {
  const [t, setT] = useState(() => njTime(new Date()));
  useEffect(() => {
    const id = setInterval(() => setT(njTime(new Date())), 15000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t}</span>;
}

export function CopyEmail() {
  const [state, setState] = useState<"" | "ok" | "no">("");
  useEffect(() => {
    if (!state) return;
    const id = setTimeout(() => setState(""), 2200);
    return () => clearTimeout(id);
  }, [state]);
  const copy = () => {
    if (!navigator.clipboard) return setState("no");
    navigator.clipboard.writeText(EMAIL).then(() => setState("ok"), () => setState("no"));
  };
  return (
    <button type="button" className="ct-copy" onClick={copy}>
      {state === "ok" ? "Copied ✓" : state === "no" ? "Select it to copy" : "Copy"}
    </button>
  );
}
