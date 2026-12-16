"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function NavBar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="Main" className="order-last md:order-none" onKeyDown={event => {
      if (event.key === "Escape") {
        setOpen(false);
        event.currentTarget.querySelector("button")?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button type="button" className="grid size-10 place-items-center md:hidden"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open} aria-controls="main-links" onClick={() => setOpen(!open)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <div id="main-links" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-white/10 bg-[#0c0c10] px-6 py-2 md:static md:flex md:flex-row md:gap-5 lg:gap-9 md:border-0 md:bg-transparent md:p-0`}>
        {[
          ["Examples", "/#examples"], ["Quick start", "/#quick-start"], ["Supported models", "/supported-models"], ["FAQ", "/#faq"],
        ].map(([name, href]) => (
          <Link key={href} href={href} prefetch={false} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}
            className="whitespace-nowrap py-3 text-sm font-medium text-zinc-300 transition-colors hover:text-white aria-[current=page]:text-[#ff848b]">{name}</Link>
        ))}
      </div>
    </nav>
  );
}
