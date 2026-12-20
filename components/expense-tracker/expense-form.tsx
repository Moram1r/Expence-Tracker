
import { useRef, useState } from 'react'
import { Alert, Button, Card, CardContent, CircularProgress, InputAdornment, MenuItem, Stack, TextField, Typography } from '@mui/material'
import AddRounded from '@mui/icons-material/AddRounded'
import { CATEGORIES, type Category } from '@/lib/expenses'
import { CATEGORY_META } from './category-meta'

export type NewExpenseInput = { title: string; amountKopecks: number; category: Category }

type FormErrors = Partial<Record<'title' | 'amount' | 'category', string>>

const MAX_AMOUNT_KOPECKS = 100_000_000_00

function validate(title: string, amount: string, category: string) {
  const errors: FormErrors = {}
  const trimmedTitle = title.trim()

  if (!trimmedTitle) errors.title = 'Введите название расхода'
  else if (trimmedTitle.length > 80) errors.title = 'Название должно быть не длиннее 80 символов'

  const normalized = amount.trim().replace(/\s/g, '').replace(',', '.')
  if (!normalized) {
    errors.amount = 'Укажите сумму'
  } else if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    errors.amount = 'Введите число, например 450 или 450,50'
  } else {
    const kopecks = Math.round(Number(normalized) * 100)
    if (kopecks <= 0) errors.amount = 'Сумма должна быть больше нуля'
    else if (kopecks > MAX_AMOUNT_KOPECKS) errors.amount = 'Сумма слишком большая'
  }

  if (!CATEGORIES.includes(category as Category)) errors.category = 'Выберите категорию'

  return { errors, kopecks: Math.round(Number(normalized) * 100), trimmedTitle }
}

type ExpenseFormProps = {
  disabled: boolean
  onSubmit: (input: NewExpenseInput) => Promise<void>
}

export function ExpenseForm({ disabled, onSubmit }: ExpenseFormProps) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [failed, setFailed] = useState(false)
  const pending = useRef(false)
  const [submitting, setSubmitting] = useState(false)

  const titleRef = useRef<HTMLInputElement>(null)
  const amountRef = useRef<HTMLInputElement>(null)
  const categoryRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current || disabled) return

    const result = validate(title, amount, category)
    setErrors(result.errors)

    if (result.errors.title) return titleRef.current?.focus()
    if (result.errors.amount) return amountRef.current?.focus()
    if (result.errors.category) return categoryRef.current?.focus()

    pending.current = true
    setFailed(false)
    setSubmitting(true)
    try {
      await onSubmit({ title: result.trimmedTitle, amountKopecks: result.kopecks, category: category as Category })
      setTitle('')
      setAmount('')
      setCategory('')
      setErrors({})
    } catch {
      setFailed(true)
    } finally {
      pending.current = false
      setSubmitting(false)
    }
  }

  function clearError(field: keyof FormErrors) {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const fieldsDisabled = submitting || disabled

  return (
    <Card component="section" aria-labelledby="new-expense-title" sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Typography id="new-expense-title" component="h2" variant="h6" sx={{ fontWeight: 600, mb: 2.5 }}>
          Новый расход
        </Typography>

        {/* Each field reserves one helper-text line (~22px), which forms the 20–24px gap and holds validation errors without layout shift. */}
        <Stack
          component="form"
          noValidate
          onSubmit={handleSubmit}
          spacing={0}
          sx={{ '& .MuiFormHelperText-root': { minHeight: 20, mt: 0.25 } }}
        >
          <TextField
            label="Название расхода"
            placeholder="Например, продукты на неделю"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              clearError('title')
            }}
            inputRef={titleRef}
            error={Boolean(errors.title)}
            helperText={errors.title ?? ' '}
            required
            fullWidth
            disabled={fieldsDisabled}
            slotProps={{ htmlInput: { maxLength: 80, autoComplete: 'off' } }}
          />

          <TextField
            label="Сумма"
            placeholder="0,00"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value)
              clearError('amount')
            }}
            inputRef={amountRef}
            error={Boolean(errors.amount)}
            helperText={errors.amount ?? ' '}
            required
            fullWidth
            disabled={fieldsDisabled}
            slotProps={{
              htmlInput: { inputMode: 'decimal', autoComplete: 'off' },
              input: { endAdornment: <InputAdornment position="end">₽</InputAdornment> },
            }}
          />

          <TextField
            select
            label="Категория"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value)
              clearError('category')
            }}
            inputRef={categoryRef}
            error={Boolean(errors.category)}
            helperText={errors.category ?? ' '}
            required
            fullWidth
            disabled={fieldsDisabled}
            sx={{ '& .MuiSelect-select': { display: 'flex', alignItems: 'center', gap: 1.5 } }}
          >
            {CATEGORIES.map((option) => {
              const { Icon, color } = CATEGORY_META[option]
              return (
                <MenuItem key={option} value={option} sx={{ gap: 1.5 }}>
                  <Icon fontSize="small" sx={{ color }} aria-hidden />
                  {option}
                </MenuItem>
              )
            })}
          </TextField>

          {failed && <Alert severity="error">Не удалось сохранить расход. Повторите отправку.</Alert>}
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={fieldsDisabled}
            aria-busy={submitting}
            startIcon={submitting ? <CircularProgress size={18} color="inherit" aria-hidden /> : <AddRounded />}
          >
            {submitting ? 'Добавляем…' : 'Добавить расход'}
          </Button>

          {disabled && !submitting && (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
              Добавление станет доступно после загрузки расходов
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  )
}
