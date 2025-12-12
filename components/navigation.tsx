"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, History, ArrowDownToLine, ArrowUpFromLine, Send } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  {
    href: "/",
    label: "Главная",
    icon: Home,
  },
  {
    href: "/deposit",
    label: "Пополнить",
    icon: ArrowDownToLine,
  },
  {
    href: "/withdraw",
    label: "Снять",
    icon: ArrowUpFromLine,
  },
  {
    href: "/transfer",
    label: "Перевести",
    icon: Send,
  },
  {
    href: "/history",
    label: "История",
    icon: History,
  },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:top-0 md:bottom-auto bg-card/95 backdrop-blur-xl border-t md:border-t-0 md:border-b border-border shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex md:flex-row items-center justify-around md:justify-center md:gap-8 h-20">
          <div className="hidden md:flex items-center gap-3 mr-auto">
            <div className="w-11 h-11 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <span className="text-primary-foreground font-bold text-xl">Ⓑ</span>
            </div>
            <span className="text-2xl font-light tracking-tight">BankApp</span>
          </div>

          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-1 md:gap-2 px-4 md:px-5 py-2.5 rounded-2xl transition-all duration-300",
                  isActive
                    ? "text-primary bg-primary/10 shadow-md scale-105"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted hover:scale-105",
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs md:text-sm font-medium">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
