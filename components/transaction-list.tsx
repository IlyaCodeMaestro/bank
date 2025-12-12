"use client"

import type { ITransaction } from "@/lib/bank-service"
import { Card } from "@/components/ui/card"
import { ArrowDownToLine, ArrowUpFromLine, Send, ArrowDownRight, History } from "lucide-react"
import { format } from "date-fns"
import { ru } from "date-fns/locale"

interface TransactionListProps {
  transactions: ITransaction[]
}

export function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <Card className="p-16 text-center border-2">
        <div className="max-w-md mx-auto space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-muted mx-auto flex items-center justify-center">
            <History className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-lg font-medium text-muted-foreground">Транзакций пока нет</p>
          <p className="text-sm text-muted-foreground">Совершите первую операцию</p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {transactions.map((transaction, index) => {
        const isDeposit = transaction.type === "deposit"
        const isWithdraw = transaction.type === "withdraw"
        const isTransferOut = transaction.type === "transfer_out"
        const isTransferIn = transaction.type === "transfer_in"
        const isPositive = isDeposit || isTransferIn

        let icon = <ArrowDownToLine className="w-6 h-6" />
        let bgColor = "bg-accent/10 text-accent"

        if (isWithdraw) {
          icon = <ArrowUpFromLine className="w-6 h-6" />
          bgColor = "bg-destructive/10 text-destructive"
        } else if (isTransferOut) {
          icon = <Send className="w-6 h-6" />
          bgColor = "bg-primary/10 text-primary"
        } else if (isTransferIn) {
          icon = <ArrowDownRight className="w-6 h-6" />
          bgColor = "bg-accent/10 text-accent"
        }

        return (
          <Card
            key={transaction.id}
            className="p-6 hover:shadow-xl hover:scale-[1.01] transition-all duration-300 animate-fade-in-up border-2 group"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-center gap-5">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${bgColor}`}
              >
                {icon}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-lg mb-1 tracking-tight">{transaction.description}</p>
                {transaction.recipient && (
                  <p className="text-xs text-muted-foreground mb-1.5 font-medium">{transaction.recipient}</p>
                )}
                <p className="text-sm text-muted-foreground font-light">
                  {format(new Date(transaction.timestamp), "dd MMMM yyyy, HH:mm", {
                    locale: ru,
                  })}
                </p>
              </div>

              <div className="text-right">
                <p
                  className={`text-2xl font-semibold tracking-tight ${
                    isPositive ? "text-accent" : isTransferOut ? "text-primary" : "text-destructive"
                  }`}
                >
                  {isPositive ? "+" : "-"}
                  {transaction.amount.toLocaleString("ru-RU")} ₸
                </p>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
