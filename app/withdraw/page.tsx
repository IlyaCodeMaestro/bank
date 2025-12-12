"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { getAccountService, OverdraftException } from "@/lib/bank-service"
import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowUpFromLine, AlertCircle, Check, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Alert, AlertDescription } from "@/components/ui/alert"

const quickAmounts = [1000, 5000, 10000, 25000, 50000]

export default function WithdrawPage() {
  const [amount, setAmount] = useState("")
  const [balance, setBalance] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const service = getAccountService()
    setBalance(service.getBalance())
  }, [])

  const handleWithdraw = async () => {
    const withdrawAmount = Number.parseFloat(amount)

    if (!withdrawAmount || withdrawAmount <= 0) {
      toast({
        title: "Ошибка",
        description: "Введите корректную сумму",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      // Имитация задержки для эффекта загрузки
      await new Promise((resolve) => setTimeout(resolve, 800))

      const service = getAccountService()
      service.withdraw(withdrawAmount)

      toast({
        title: (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
              <Check className="w-4 h-4 text-blue-500" />
            </div>
            <span>Успешно!</span>
            <Sparkles className="w-4 h-4 text-yellow-500 animate-pulse" />
          </div>
        ),
        description: (
          <div className="mt-2 text-base">
            Со счета снято <span className="font-bold text-blue-600">{withdrawAmount.toLocaleString("ru-RU")} ₸</span>
          </div>
        ),
        className: "border-blue-500/50 bg-blue-50 dark:bg-blue-950",
      })

      setTimeout(() => {
        router.push("/")
      }, 1500)
    } catch (error) {
      if (error instanceof OverdraftException) {
        toast({
          title: "Недостаточно средств",
          description: error.message,
          variant: "destructive",
        })
      } else {
        toast({
          title: "Ошибка",
          description: error instanceof Error ? error.message : "Что-то пошло не так",
          variant: "destructive",
        })
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen pb-24 md:pb-8 md:pt-24">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="space-y-2 animate-fade-in-up">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center shadow-lg">
                <ArrowUpFromLine className="w-8 h-8 text-destructive" />
              </div>
              <div>
                <h1 className="text-4xl font-light tracking-tight">Снятие средств</h1>
                <p className="text-muted-foreground font-light">Выведите деньги со счета</p>
              </div>
            </div>
          </div>

          <Alert className="animate-fade-in-scale border-2 border-primary/30 bg-primary/5">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Доступный баланс: <strong>{balance.toLocaleString("ru-RU")} ₸</strong>
            </AlertDescription>
          </Alert>

          <Card
            className="p-8 animate-fade-in-scale hover:shadow-2xl transition-all duration-500 border-2"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-lg font-semibold">
                  Сумма снятия
                </Label>
                <div className="relative">
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-3xl font-bold h-20 pr-16 transition-all duration-300 focus:scale-[1.02]"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-muted-foreground">
                    ₸
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">Быстрый выбор</Label>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                  {quickAmounts.map((quickAmount) => (
                    <Button
                      key={quickAmount}
                      variant="outline"
                      onClick={() => setAmount(quickAmount.toString())}
                      disabled={quickAmount > balance}
                      className="h-12 text-sm font-semibold hover:scale-105 transition-transform duration-200 disabled:opacity-50"
                    >
                      {(quickAmount / 1000).toFixed(0)}k
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleWithdraw}
                disabled={isLoading}
                size="lg"
                variant="secondary"
                className="w-full h-14 text-lg hover:scale-[1.02] transition-transform duration-200"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Обработка...
                  </span>
                ) : (
                  <>
                    <ArrowUpFromLine className="w-5 h-5 mr-2" />
                    Снять средства
                  </>
                )}
              </Button>

              <p className="text-sm text-muted-foreground text-center">Операция будет выполнена мгновенно</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
