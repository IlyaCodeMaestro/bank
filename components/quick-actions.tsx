"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowDownToLine, ArrowUpFromLine, Send } from "lucide-react"

export function QuickActions() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-6 hover:shadow-2xl hover:scale-[1.03] transition-all duration-500 group border-2">
        <div className="space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-300">
            <ArrowDownToLine className="w-8 h-8 text-accent group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2 tracking-tight">Пополнить</h3>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">Внесите средства на счет</p>
            <Button asChild className="w-full h-12 font-medium" size="lg">
              <Link href="/deposit">Пополнить</Link>
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-6 hover:shadow-2xl hover:scale-[1.03] transition-all duration-500 group border-2">
        <div className="space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center group-hover:bg-destructive/20 transition-all duration-300">
            <ArrowUpFromLine className="w-8 h-8 text-destructive group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2 tracking-tight">Снять</h3>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">Выведите средства со счета</p>
            <Button asChild className="w-full h-12 font-medium" size="lg" variant="secondary">
              <Link href="/withdraw">Снять</Link>
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-6 hover:shadow-2xl hover:scale-[1.03] transition-all duration-500 group border-2">
        <div className="space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300">
            <Send className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2 tracking-tight">Перевести</h3>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">Отправьте деньги другим</p>
            <Button asChild className="w-full h-12 font-medium bg-transparent" size="lg" variant="outline">
              <Link href="/transfer">Перевести</Link>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
