"use client"

import { CheckCircle2, Sparkles } from "lucide-react"

interface ToastSuccessProps {
  amount: number
  type: "deposit" | "withdraw"
}

export function ToastSuccess({ amount, type }: ToastSuccessProps) {
  return (
    <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-lg animate-in slide-in-from-top-5">
      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
        <CheckCircle2 className="w-6 h-6" />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <p className="font-bold text-lg">Успешно!</p>
          <Sparkles className="w-4 h-4 animate-pulse" />
        </div>
        <p className="text-sm text-white/90">
          {type === "deposit" ? "Счет пополнен на" : "Со счета снято"}{" "}
          <span className="font-bold">{amount.toLocaleString("ru-RU")} ₸</span>
        </p>
      </div>
    </div>
  )
}
