"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [["Blog", "/blog"], ["Categories", "/categories"], ["Calculators", "/calculators"], ["About", "/about"], ["Contact", "/contact"]];

export default function Header({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="border-b-4 border-navy">
      <div className="wrap flex flex-wrap items-center justify-between gap-3 py-4">
        <Link href="/" className="font-serif text-2xl font-bold text-navy">{name}<span className="text-emerald">.</span></Link>
        <button className="rounded border border-navy px-3 py-2 lg:hidden" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" aria-label="Main" className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-7`}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}
              className="font-semibold text-navy hover:text-emerald aria-[current]:text-emerald">{label}</Link>
          ))}
          <form action="/search" role="search" className="flex gap-2">
            <input name="q" type="search" required maxLength={80} placeholder="Search" aria-label="Search articles" className="field !mt-0 w-full lg:w-44" />
            <button className="btn">Go</button>
          </form>
        </nav>
      </div>
    </header>
  );
}
