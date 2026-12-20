import ShoppingBasketOutlined from '@mui/icons-material/ShoppingBasketOutlined'
import DirectionsBusOutlined from '@mui/icons-material/DirectionsBusOutlined'
import LocalCafeOutlined from '@mui/icons-material/LocalCafeOutlined'
import TheaterComedyOutlined from '@mui/icons-material/TheaterComedyOutlined'
import FavoriteBorderOutlined from '@mui/icons-material/FavoriteBorderOutlined'
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined'
import CategoryOutlined from '@mui/icons-material/CategoryOutlined'
import type { SvgIconComponent } from '@mui/icons-material'
import type { Category } from '@/lib/expenses'

export const CATEGORY_META: Record<Category, { Icon: SvgIconComponent; color: string; bg: string }> = {
  Продукты: { Icon: ShoppingBasketOutlined, color: '#2e7d32', bg: '#e8f5e9' },
  Транспорт: { Icon: DirectionsBusOutlined, color: '#1565c0', bg: '#e3f2fd' },
  Кафе: { Icon: LocalCafeOutlined, color: '#b45309', bg: '#fff3e0' },
  Развлечения: { Icon: TheaterComedyOutlined, color: '#7b1fa2', bg: '#f3e5f5' },
  Здоровье: { Icon: FavoriteBorderOutlined, color: '#c62828', bg: '#ffebee' },
  Покупки: { Icon: ShoppingBagOutlined, color: '#00838f', bg: '#e0f7fa' },
  Другое: { Icon: CategoryOutlined, color: '#546e7a', bg: '#eceff1' },
}
