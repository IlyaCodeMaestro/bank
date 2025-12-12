"use client"

import { CreditCard, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"

interface BankCardProps {
  balance: number
}

export function BankCard({ balance }: BankCardProps) {
  return (
    <Card className="relative overflow-hidden bg-primary text-primary-foreground border-0 shadow-2xl">
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Декоративный элемент */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />

      <div className="relative z-10 p-8 md:p-12">
        {/* Верхняя часть */}
        <div className="flex items-start justify-between mb-16">
          <div className="space-y-1">
            <div className="flex items-center gap-2 mb-3">
              <CreditCard className="w-8 h-8" />
            </div>
            <p className="text-sm font-light opacity-80 uppercase tracking-widest">Premium Card</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-sm opacity-90">
              <Sparkles className="w-4 h-4" />
              <span className="font-medium">VISA</span>
            </div>
          </div>
        </div>

        {/* Баланс */}
        <div className="mb-12">
          <p className="text-xs font-light opacity-70 uppercase tracking-widest mb-3">Доступный баланс</p>
          <p className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tighter">
            {balance.toLocaleString("ru-RU")} <span className="text-4xl md:text-5xl">₸</span>
          </p>
        </div>

        {/* Нижняя часть */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs opacity-60 uppercase tracking-widest mb-2">Владелец</p>
            <p className="font-medium text-lg tracking-wide">Иван Петров</p>
          </div>
          <div className="text-right">
            <p className="text-xs opacity-60 uppercase tracking-widest mb-2">Номер карты</p>
            <p className="font-mono text-base tracking-wider">•••• •••• •••• 4829</p>
          </div>
        </div>
      </div>
    </Card>
  )
}
