"use client"

import { useState, useEffect } from "react"
import { getAccountService } from "@/lib/bank-service"
import { Navigation } from "@/components/navigation"
import { BankCard } from "@/components/bank-card"
import { QuickActions } from "@/components/quick-actions"
import { TransactionList } from "@/components/transaction-list"
import { Card } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownLeft, Wallet, Clock } from "lucide-react"

export default function HomePage() {
  const [balance, setBalance] = useState(0)
  const [recentTransactions, setRecentTransactions] = useState<any[]>([])
  const [stats, setStats] = useState({ income: 0, expense: 0, total: 0 })

  useEffect(() => {
    const service = getAccountService()
    setBalance(service.getBalance())
    const transactions = service.getTransactionHistory()
    setRecentTransactions(transactions.slice(0, 5))

    const income = transactions
      .filter((t) => t.type === "deposit" || t.type === "transfer_in")
      .reduce((sum, t) => sum + t.amount, 0)
    const expense = transactions
      .filter((t) => t.type === "withdrawal" || t.type === "transfer_out")
      .reduce((sum, t) => sum + t.amount, 0)
    setStats({ income, expense, total: transactions.length })
  }, [])

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      <Navigation />

      <div className="container mx-auto px-4 py-6 md:py-12 max-w-7xl">
        {/* Приветствие - минималистичное */}
        <div className="mb-8 md:mb-12 animate-fade-in-up">
          <h1 className="text-3xl md:text-5xl font-light text-balance mb-2 tracking-tight">Финансовая свобода</h1>
          <p className="text-lg md:text-xl text-muted-foreground font-light">Управляйте своими средствами элегантно</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Банковская карта */}
          <div className="lg:col-span-2 animate-fade-in-scale">
            <BankCard balance={balance} />
          </div>

          {/* Статистика в столбик справа */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 animate-slide-in-right">
            <Card className="p-6 hover:shadow-xl transition-all duration-500 hover:scale-[1.02] border-2">
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <ArrowUpRight className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Доход</p>
                  <p className="text-2xl font-semibold mt-1">{stats.income.toLocaleString()} ₸</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-500 hover:scale-[1.02] border-2">
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 rounded-2xl bg-destructive/10 flex items-center justify-center">
                  <ArrowDownLeft className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Расход</p>
                  <p className="text-2xl font-semibold mt-1">{stats.expense.toLocaleString()} ₸</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-500 hover:scale-[1.02] border-2 col-span-2 lg:col-span-1">
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Операций</p>
                  <p className="text-2xl font-semibold mt-1">{stats.total}</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="mb-8 animate-slide-in-left" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-3 mb-6">
            <Wallet className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-light tracking-tight">Операции</h2>
          </div>
          <QuickActions />
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <h2 className="text-2xl font-light tracking-tight mb-6">История транзакций</h2>
          <TransactionList transactions={recentTransactions} />
        </div>
      </div>
    </div>
  )
}
