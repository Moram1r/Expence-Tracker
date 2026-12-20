import { Box, Typography } from '@mui/material'
import AccountBalanceWalletOutlined from '@mui/icons-material/AccountBalanceWalletOutlined'

export function AppHeader() {
  return (
    <Box component="header" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Box
        aria-hidden
        sx={{
          display: 'grid',
          placeItems: 'center',
          width: 44,
          height: 44,
          borderRadius: 3,
          bgcolor: 'primary.light',
          color: 'primary.dark',
        }}
      >
        <AccountBalanceWalletOutlined />
      </Box>
      <Typography component="h1" variant="h5" sx={{ fontWeight: 700 }}>
        Трекер расходов
      </Typography>
    </Box>
  )
}
