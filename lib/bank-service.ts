// Интерфейс для банковской операции
export interface ITransaction {
  id: string
  type: "deposit" | "withdraw" | "transfer_in" | "transfer_out"
  amount: number
  timestamp: Date
  description: string
  recipient?: string
}

// Интерфейс для банковского аккаунта
export interface IBankAccount {
  getBalance(): number
  deposit(amount: number): void
  withdraw(amount: number): void
  getTransactionHistory(): ITransaction[]
  performTransfer(recipient: string, amount: number, direction: "in" | "out"): void
}

// Кастомное исключение для овердрафта
export class OverdraftException extends Error {
  constructor(message: string) {
    super(message)
    this.name = "OverdraftException"
  }
}

// Класс для управления банковским счетом
class BankAccount implements IBankAccount {
  private balance: number
  private transactions: ITransaction[]

  constructor(initialBalance = 0) {
    this.balance = initialBalance
    this.transactions = []

    if (initialBalance > 0) {
      this.transactions.push({
        id: crypto.randomUUID(),
        type: "deposit",
        amount: initialBalance,
        timestamp: new Date(),
        description: "Начальный баланс",
      })
    }
  }

  public getBalance(): number {
    return this.balance
  }

  public deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error("Сумма пополнения должна быть больше нуля")
    }

    this.balance += amount
    this.transactions.push({
      id: crypto.randomUUID(),
      type: "deposit",
      amount,
      timestamp: new Date(),
      description: "Пополнение счета",
    })
  }

  public withdraw(amount: number): void {
    if (amount <= 0) {
      throw new Error("Сумма снятия должна быть больше нуля")
    }

    if (amount > this.balance) {
      throw new OverdraftException(`Недостаточно средств. Доступный баланс: ${this.balance.toFixed(2)} ₸`)
    }

    this.balance -= amount
    this.transactions.push({
      id: crypto.randomUUID(),
      type: "withdraw",
      amount,
      timestamp: new Date(),
      description: "Снятие со счета",
    })
  }

  public getTransactionHistory(): ITransaction[] {
    return [...this.transactions].reverse()
  }

  public performTransfer(recipient: string, amount: number, direction: "in" | "out"): void {
    if (direction === "out") {
      this.balance -= amount
      this.transactions.push({
        id: crypto.randomUUID(),
        type: "transfer_out",
        amount,
        timestamp: new Date(),
        description: `Перевод на ${recipient}`,
        recipient,
      })
    } else {
      this.balance += amount
      this.transactions.push({
        id: crypto.randomUUID(),
        type: "transfer_in",
        amount,
        timestamp: new Date(),
        description: `Получен перевод`,
        recipient,
      })
    }
  }
}

class TransferService {
  private accounts: Map<string, BankAccount>

  constructor() {
    this.accounts = new Map()
    // Создаем основной аккаунт
    this.accounts.set("main", new BankAccount(50000))
    // Создаем тестовых получателей
    this.accounts.set("+7 777 123 4567", new BankAccount(0))
    this.accounts.set("+7 707 987 6543", new BankAccount(0))
    this.accounts.set("+7 701 555 1234", new BankAccount(0))
  }

  public getMainAccount(): BankAccount {
    return this.accounts.get("main")!
  }

  public accountExists(recipient: string): boolean {
    return true // Любой валидный номер теперь существует
  }

  public transfer(recipient: string, amount: number): void {
    if (amount <= 0) {
      throw new Error("Сумма перевода должна быть больше нуля")
    }

    // Если аккаунта получателя нет, создаем его
    if (!this.accounts.has(recipient)) {
      this.accounts.set(recipient, new BankAccount(0))
    }

    const mainAccount = this.getMainAccount()
    const recipientAccount = this.accounts.get(recipient)!

    // Проверяем баланс
    if (amount > mainAccount.getBalance()) {
      throw new OverdraftException(`Недостаточно средств. Доступный баланс: ${mainAccount.getBalance().toFixed(2)} ₸`)
    }

    // Выполняем перевод
    mainAccount.performTransfer(recipient, amount, "out")
    recipientAccount.performTransfer("main", amount, "in")
  }
}

// Сервис для управления банковскими операциями
export class AccountService {
  private transferService: TransferService

  constructor() {
    this.transferService = new TransferService()
  }

  public getBalance(): number {
    return this.transferService.getMainAccount().getBalance()
  }

  public deposit(amount: number): void {
    this.transferService.getMainAccount().deposit(amount)
  }

  public withdraw(amount: number): void {
    this.transferService.getMainAccount().withdraw(amount)
  }

  public transfer(recipient: string, amount: number): void {
    this.transferService.transfer(recipient, amount)
  }

  public accountExists(recipient: string): boolean {
    return this.transferService.accountExists(recipient)
  }

  public getTransactionHistory(): ITransaction[] {
    return this.transferService.getMainAccount().getTransactionHistory()
  }
}

// Singleton экземпляр для использования в приложении
let accountServiceInstance: AccountService | null = null

export function getAccountService(): AccountService {
  if (!accountServiceInstance) {
    accountServiceInstance = new AccountService()
  }
  return accountServiceInstance
}
