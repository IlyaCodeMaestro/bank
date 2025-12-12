"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { getAccountService } from "@/lib/bank-service"
import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowDownToLine, Check, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const quickAmounts = [1000, 5000, 10000, 25000, 50000]

export default function DepositPage() {
  const [amount, setAmount] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleDeposit = async () => {
    const depositAmount = Number.parseFloat(amount)

    if (!depositAmount || depositAmount <= 0) {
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
      service.deposit(depositAmount)

      toast({
        title: (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
              <Check className="w-4 h-4 text-green-500" />
            </div>
            <span>Успешно!</span>
            <Sparkles className="w-4 h-4 text-yellow-500 animate-pulse" />
          </div>
        ),
        description: (
          <div className="mt-2 text-base">
            Счет пополнен на <span className="font-bold text-green-600">{depositAmount.toLocaleString("ru-RU")} ₸</span>
          </div>
        ),
        className: "border-green-500/50 bg-green-50 dark:bg-green-950",
      })

      setTimeout(() => {
        router.push("/")
      }, 1500)
    } catch (error) {
      toast({
        title: "Ошибка",
        description: error instanceof Error ? error.message : "Что-то пошло не так",
        variant: "destructive",
      })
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
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center shadow-lg">
                <ArrowDownToLine className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h1 className="text-4xl font-light tracking-tight">Пополнение</h1>
                <p className="text-muted-foreground font-light">Внесите средства на счет</p>
              </div>
            </div>
          </div>

          <Card className="p-8 animate-fade-in-scale hover:shadow-2xl transition-all duration-500 border-2">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-lg font-semibold">
                  Сумма пополнения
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
                      className="h-12 text-sm font-semibold hover:scale-105 transition-transform duration-200"
                    >
                      {(quickAmount / 1000).toFixed(0)}k
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleDeposit}
                disabled={isLoading}
                size="lg"
                className="w-full h-14 text-lg hover:scale-[1.02] transition-transform duration-200"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Обработка...
                  </span>
                ) : (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Пополнить счет
                  </>
                )}
              </Button>

              <p className="text-sm text-muted-foreground text-center">Средства будут зачислены мгновенно</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
