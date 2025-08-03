"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart2, LayoutDashboard, Settings, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import Image from "next/image";

const navItems = [
  { href: "/overview", icon: LayoutDashboard, label: "Overview" },
  { href: "/analytics", icon: BarChart2, label: "Analytics" },
  { href: "/reports", icon: FileText, label: "Reports" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

const Sidebar = () => {
  const pathname = usePathname();
  const { theme } = useTheme();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-card border-r p-4">
      <div className="flex items-center gap-2 px-2 mb-8">
       
        {theme === 'dark' ? <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h3l3-9 4 18 4-9h3"/>
      </svg> : <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h3l3-9 4 18 4-9h3"/>
      </svg>}
         
        <h1 className="text-xl font-bold">ADmyBRAND</h1>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary relative",
              pathname === item.href && "text-primary bg-secondary"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
            {pathname === item.href && (
              <motion.div
                layoutId="active-nav-item"
                className="absolute inset-0 bg-secondary rounded-lg"
                style={{ zIndex: -1 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;