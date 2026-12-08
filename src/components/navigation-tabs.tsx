"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/sell", label: "Sell" },
  { href: "/inventory", label: "Inventory" },
];

export function NavigationTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="border-b border-outline-variant medium:px-3">
      <ul className="flex">
        {tabs.map((tab) => {
          const active = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
          return (
            <li key={tab.href} className="flex-1 medium:flex-none">
              <Link href={tab.href} aria-current={active ? "page" : undefined} className="tab">
                <span className="tab-label">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
