"use client"

import { useState, useEffect } from "react"
import { getAccountService, type ITransaction } from "@/lib/bank-service"
import { Navigation } from "@/components/navigation"
import { TransactionList } from "@/components/transaction-list"
import { Card } from "@/components/ui/card"
import { History, TrendingUp, TrendingDown } from "lucide-react"

export default function HistoryPage() {
  const [transactions, setTransactions] = useState<ITransaction[]>([])
  const [totalDeposits, setTotalDeposits] = useState(0)
  const [totalWithdrawals, setTotalWithdrawals] = useState(0)

  useEffect(() => {
    const service = getAccountService()
    const history = service.getTransactionHistory()
    setTransactions(history)

    const deposits = history.filter((t) => t.type === "deposit").reduce((sum, t) => sum + t.amount, 0)
    const withdrawals = history.filter((t) => t.type === "withdraw").reduce((sum, t) => sum + t.amount, 0)

    setTotalDeposits(deposits)
    setTotalWithdrawals(withdrawals)
  }, [])

  return (
    <div className="min-h-screen pb-24 md:pb-8 md:pt-24">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-2 animate-fade-in-up">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shadow-lg">
                <History className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl font-light tracking-tight">История</h1>
                <p className="text-muted-foreground font-light">Все транзакции в одном месте</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-scale">
            <Card className="p-6 border-2 hover:shadow-xl transition-all duration-500">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Всего пополнений</p>
                  <p className="text-2xl font-semibold text-accent mt-1">+{totalDeposits.toLocaleString("ru-RU")} ₸</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-2 hover:shadow-xl transition-all duration-500">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center">
                  <TrendingDown className="w-7 h-7 text-destructive" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Всего снятий</p>
                  <p className="text-2xl font-semibold text-destructive mt-1">
                    -{totalWithdrawals.toLocaleString("ru-RU")} ₸
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-2xl font-light tracking-tight mb-6">Все операции ({transactions.length})</h2>
            <TransactionList transactions={transactions} />
          </div>
        </div>
      </div>
    </div>
  )
}
