"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, User, CheckCircle2 } from "lucide-react"
import { getAccountService } from "@/lib/bank-service"

const QUICK_RECIPIENTS = [
  { phone: "+7 777 123 4567", name: "Алия К." },
  { phone: "+7 707 987 6543", name: "Ернур А." },
  { phone: "+7 701 555 1234", name: "Динара М." },
]

const QUICK_AMOUNTS = [5000, 10000, 25000, 50000]

function validateKazakhstanPhone(phone: string): { isValid: boolean; error?: string } {
  // Удаляем все пробелы и дефисы
  const cleanPhone = phone.replace(/[\s-]/g, "")

  // Проверяем формат казахстанского номера: +7 или 8, затем 10 цифр
  const phoneRegex = /^(\+7|8|7)\d{10}$/

  if (!cleanPhone) {
    return { isValid: false, error: "Введите номер телефона" }
  }

  if (!phoneRegex.test(cleanPhone)) {
    return { isValid: false, error: "Неверный формат номера. Используйте формат: +7 777 123 4567" }
  }

  // Проверяем корректность оператора (70X, 77X, 71X, 75X, 76X)
  const operatorCode = cleanPhone.slice(-10, -7)
  const validOperators = ["700", "701", "702", "705", "707", "708", "747", "771", "775", "776", "777", "778"]

  if (!validOperators.includes(operatorCode)) {
    return { isValid: false, error: "Неверный код оператора" }
  }

  return { isValid: true }
}

function formatPhone(phone: string): string {
  const cleanPhone = phone.replace(/[\s-]/g, "")

  // Преобразуем в формат +7XXXXXXXXXX
  if (cleanPhone.startsWith("8")) {
    return "+7" + cleanPhone.slice(1)
  } else if (cleanPhone.startsWith("7") && !cleanPhone.startsWith("+7")) {
    return "+7" + cleanPhone.slice(1)
  }

  return cleanPhone
}

export default function TransferPage() {
  const router = useRouter()
  const [recipient, setRecipient] = useState("")
  const [amount, setAmount] = useState("")
  const [error, setError] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleRecipientChange = (value: string) => {
    // Удаляем все нецифровые символы для подсчета
    const digitsOnly = value.replace(/\D/g, "")

    // Ограничиваем максимум 11 цифрами
    if (digitsOnly.length <= 11) {
      setRecipient(value)
      setError("")
    }
  }

  const handleTransfer = async () => {
    setError("")

    const validation = validateKazakhstanPhone(recipient)
    if (!validation.isValid) {
      setError(validation.error || "Неверный номер телефона")
      return
    }

    const transferAmount = Number.parseFloat(amount)

    if (!amount || transferAmount <= 0) {
      setError("Введите корректную сумму")
      return
    }

    try {
      setIsProcessing(true)
      const accountService = getAccountService()

      const formattedPhone = formatPhone(recipient)

      accountService.transfer(formattedPhone, transferAmount)

      // Показываем успех
      setShowSuccess(true)

      // Перенаправляем через 2 секунды
      setTimeout(() => {
        router.push("/")
      }, 2000)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
      setIsProcessing(false)
    }
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen pt-24 md:pt-32 pb-24 md:pb-8 px-4 flex items-center justify-center">
        <div className="container mx-auto max-w-md">
          <Card className="p-12 text-center animate-fade-in-scale border-2 shadow-2xl">
            <div className="w-24 h-24 rounded-3xl bg-accent/20 flex items-center justify-center mx-auto mb-6 animate-pulse-subtle">
              <CheckCircle2 className="w-12 h-12 text-accent" />
            </div>
            <h2 className="text-3xl font-light mb-3 tracking-tight">Перевод выполнен</h2>
            <p className="text-4xl font-semibold text-accent mb-2">
              {Number.parseFloat(amount).toLocaleString("ru-KZ")} ₸
            </p>
            <p className="text-sm text-muted-foreground font-light">Получатель: {formatPhone(recipient)}</p>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-24 md:pb-8 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="flex items-center gap-4 mb-8 animate-fade-in-up">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shadow-lg">
            <Send className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-light tracking-tight">Перевод</h1>
            <p className="text-muted-foreground font-light">Отправьте средства другому человеку</p>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="p-8 animate-fade-in-scale border-2 hover:shadow-2xl transition-all duration-500">
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Номер телефона получателя</label>
                <Input
                  type="tel"
                  placeholder="+7 777 123 4567"
                  value={recipient}
                  onChange={(e) => handleRecipientChange(e.target.value)}
                  maxLength={16}
                  className="text-lg h-14"
                />
                <div className="mt-3 space-y-2">
                  <p className="text-xs text-muted-foreground">Быстрый выбор:</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_RECIPIENTS.map((r) => (
                      <button
                        key={r.phone}
                        onClick={() => handleRecipientChange(r.phone)}
                        className="px-3 py-2 text-sm bg-muted hover:bg-accent/10 hover:text-accent rounded-lg transition-all flex items-center gap-2"
                      >
                        <User className="w-4 h-4" />
                        {r.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Сумма перевода</label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-3xl font-bold h-20 pr-12"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-muted-foreground">
                    ₸
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {QUICK_AMOUNTS.map((quickAmount) => (
                    <button
                      key={quickAmount}
                      onClick={() => setAmount(quickAmount.toString())}
                      className="px-3 py-2 text-sm bg-muted hover:bg-primary hover:text-primary-foreground rounded-lg transition-all"
                    >
                      {quickAmount.toLocaleString("ru-KZ")}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg animate-shake">
                  <p className="text-sm text-destructive font-medium">{error}</p>
                </div>
              )}

              <Button onClick={handleTransfer} disabled={isProcessing} className="w-full h-14 text-lg" size="lg">
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin">⏳</span>
                    Обработка...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    Отправить перевод
                  </span>
                )}
              </Button>
            </div>
          </Card>

          <Card
            className="p-6 bg-accent/5 border-2 border-accent/20 animate-slide-in-left"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-accent text-sm">ℹ</span>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Переводы выполняются мгновенно и без комиссии.</p>
                <p>Поддерживаются все казахстанские операторы.</p>
                <p>Можно отправить на любой номер телефона Казахстана.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
