
import { useEffect, useState } from 'react'
import { Alert, Container, Grid, Snackbar, Stack } from '@mui/material'
import { sortByNewest, sumKopecks, type Expense } from '@/lib/expenses'
import { AppHeader } from './app-header'

import { ExpenseForm, type NewExpenseInput } from './expense-form'
import { ExpenseHistory } from './expense-history'
import { TotalCard } from './total-card'
import type { LoadStatus } from './types'

export function ExpenseTracker() {
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [toastOpen, setToastOpen] = useState(false)

  async function handleRetry() {
    setStatus('loading')
    try {
      const response = await fetch('/expenses', {cache: 'no-store'})
      if (!response.ok) throw Error()
      setExpenses(sortByNewest(await response.json()))
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }

  useEffect(() => { void handleRetry() }, [])

  async function handleAdd(input: NewExpenseInput) {
    setToastOpen(false)
    const response = await fetch('/expenses', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({...input, id: crypto.randomUUID(), date: new Date().toISOString()})
    })
    if (!response.ok) throw Error()
    const saved: Expense = await response.json()
    setExpenses(prev => [saved, ...prev])
    setToastOpen(true)
  }

  return (
    <Container component="main" maxWidth={false} sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, sm: 3 }, py: { xs: 2, md: 4 } }}>
      <Stack spacing={3}>

        <AppHeader />
        <TotalCard status={status} totalKopecks={sumKopecks(expenses)} count={expenses.length} />

        <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <ExpenseForm disabled={status !== 'ready'} onSubmit={handleAdd} />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <ExpenseHistory status={status} expenses={expenses} onRetry={handleRetry} />
          </Grid>
        </Grid>
      </Stack>

      <Snackbar
        open={toastOpen}
        autoHideDuration={3500}
        onClose={(_, reason) => reason !== 'clickaway' && setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setToastOpen(false)} severity="success" variant="filled" sx={{ width: '100%' }}>
          Расход успешно добавлен
        </Alert>
      </Snackbar>
    </Container>
  )
}
