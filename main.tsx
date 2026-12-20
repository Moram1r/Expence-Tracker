import {createRoot} from 'react-dom/client'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import {ThemeRegistry} from './components/theme-registry'
import {ExpenseTracker} from './components/expense-tracker/expense-tracker'
createRoot(document.getElementById('root')!).render(<ThemeRegistry><ExpenseTracker/></ThemeRegistry>)
