import { Avatar, Box, Button, Card, CardContent, Divider, List, ListItem, ListItemAvatar, ListItemText, Skeleton, Typography } from '@mui/material'
import ReceiptLongOutlined from '@mui/icons-material/ReceiptLongOutlined'
import CloudOffOutlined from '@mui/icons-material/CloudOffOutlined'
import RefreshRounded from '@mui/icons-material/RefreshRounded'
import { formatDate, formatRubles, type Expense } from '@/lib/expenses'
import { CATEGORY_META } from './category-meta'
import type { LoadStatus } from './types'

type ExpenseHistoryProps = {
  status: LoadStatus
  expenses: Expense[]
  onRetry: () => void
}

function StateMessage({ icon, title, action, tone = 'default' }: { icon: React.ReactNode; title: string; action?: React.ReactNode; tone?: 'default' | 'error' }) {
  return (
    <Box role={tone === 'error' ? 'alert' : 'status'} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 2, py: 7, px: 2 }}>
      <Box
        aria-hidden
        sx={{
          display: 'grid',
          placeItems: 'center',
          width: 64,
          height: 64,
          borderRadius: '50%',
          bgcolor: tone === 'error' ? '#ffebee' : 'primary.light',
          color: tone === 'error' ? 'error.main' : 'primary.dark',
        }}
      >
        {icon}
      </Box>
      <Typography sx={{ maxWidth: 280, color: 'text.secondary', textWrap: 'balance' }}>{title}</Typography>
      {action}
    </Box>
  )
}

function HistorySkeleton() {
  return (
    <List aria-busy="true" aria-label="Загрузка расходов" disablePadding>
      {Array.from({ length: 5 }, (_, i) => (
        <ListItem key={i} disableGutters sx={{ py: 1.5, gap: 2 }}>
          <Skeleton variant="circular" width={44} height={44} />
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width="55%" />
            <Skeleton variant="text" width="35%" />
          </Box>
          <Skeleton variant="text" width={80} />
        </ListItem>
      ))}
    </List>
  )
}

export function ExpenseHistory({ status, expenses, onRetry }: ExpenseHistoryProps) {
  return (
    <Card component="section" aria-labelledby="history-title" sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Typography id="history-title" component="h2" variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          История расходов
        </Typography>

        {status === 'loading' && <HistorySkeleton />}

        {status === 'error' && (
          <StateMessage
            tone="error"
            icon={<CloudOffOutlined fontSize="large" />}
            title="Не удалось загрузить расходы"
            action={
              <Button variant="outlined" startIcon={<RefreshRounded />} onClick={onRetry}>
                Повторить
              </Button>
            }
          />
        )}

        {status === 'ready' && expenses.length === 0 && (
          <StateMessage icon={<ReceiptLongOutlined fontSize="large" />} title="Расходов пока нет. Добавьте первый расход" />
        )}

        {status === 'ready' && expenses.length > 0 && (
          <List disablePadding>
            {expenses.map((expense, index) => {
              const { Icon, color, bg } = CATEGORY_META[expense.category]
              return (
                <Box component="li" key={expense.id} sx={{ listStyle: 'none' }}>
                  {index > 0 && <Divider component="div" sx={{ ml: 7.5 }} />}
                  <ListItem
                    component="div"
                    disableGutters
                    sx={{ py: 1.5, gap: 1, animation: expense.id.startsWith('new-') ? 'expenseIn 400ms ease-out' : undefined, '@keyframes expenseIn': { from: { opacity: 0, transform: 'translateY(-6px)' }, to: { opacity: 1, transform: 'none' } } }}
                  >
                    <ListItemAvatar sx={{ minWidth: 52 }}>
                      <Avatar sx={{ bgcolor: bg, color, width: 44, height: 44 }}>
                        <Icon aria-hidden />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={expense.title}
                      secondary={`${expense.category} · ${formatDate(expense.date)}`}
                      slotProps={{
                        primary: { sx: { fontWeight: 500, overflowWrap: 'anywhere' } },
                      }}
                      sx={{ minWidth: 0 }}
                    />
                    <Typography sx={{ fontWeight: 600, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                      {formatRubles(expense.amountKopecks)}
                    </Typography>
                  </ListItem>
                </Box>
              )
            })}
          </List>
        )}
      </CardContent>
    </Card>
  )
}
