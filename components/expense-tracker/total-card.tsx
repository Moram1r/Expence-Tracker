import { Box, Card, CardContent, Skeleton, Typography } from '@mui/material'
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined'
import { formatRubles } from '@/lib/expenses'
import type { LoadStatus } from './types'

type TotalCardProps = {
  status: LoadStatus
  totalKopecks: number
  count: number
}

function pluralizeRecords(count: number) {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return 'запись'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'записи'
  return 'записей'
}

export function TotalCard({ status, totalKopecks, count }: TotalCardProps) {
  return (
    <Card component="section" aria-labelledby="total-title" sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>
      <CardContent sx={{ px: { xs: 2.5, md: 4 }, py: 2, '&:last-child': { pb: 2 }, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography id="total-title" component="h2" variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
            Всего расходов
          </Typography>

          {status === 'loading' ? (
            <Box aria-busy="true" aria-label="Загрузка суммы">
              <Skeleton variant="text" width={220} sx={{ fontSize: '2.5rem', lineHeight: 1.15, bgcolor: 'rgba(255,255,255,0.25)' }} />
              <Skeleton variant="text" width={90} sx={{ bgcolor: 'rgba(255,255,255,0.25)' }} />
            </Box>
          ) : (
            <>
              <Typography
                aria-live="polite"
                sx={{ fontSize: { xs: '2rem', md: '2.5rem' }, fontWeight: 700, lineHeight: 1.15, fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' }}
              >
                {status === 'error' ? '—' : formatRubles(totalKopecks)}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.85 }}>
                {status === 'error' ? 'Данные недоступны' : `${count} ${pluralizeRecords(count)}`}
              </Typography>
            </>
          )}
        </Box>

        <Box
          aria-hidden
          sx={{ display: { xs: 'none', sm: 'grid' }, placeItems: 'center', width: 52, height: 52, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.16)', flexShrink: 0 }}
        >
          <PaymentsOutlined sx={{ fontSize: 28 }} />
        </Box>
      </CardContent>
    </Card>
  )
}
