export const CATEGORIES = [
  'Продукты',
  'Транспорт',
  'Кафе',
  'Развлечения',
  'Здоровье',
  'Покупки',
  'Другое',
] as const

export type Category = (typeof CATEGORIES)[number]

export type Expense = {
  id: string
  title: string
  amountKopecks: number
  category: Category
  date: string
}


const rubleFormatter = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatRubles(kopecks: number) {
  return `${rubleFormatter.format(kopecks / 100)}\u00A0₽`
}

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Moscow',
})

export function formatDate(iso: string) {
  return dateFormatter.format(new Date(iso)).replace(/\s?г\.$/, '')
}

export function sortByNewest(expenses: Expense[]) {
  return [...expenses].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
}

export function sumKopecks(expenses: Expense[]) {
  return expenses.reduce((total, expense) => total + expense.amountKopecks, 0)
}
