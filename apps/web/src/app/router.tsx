import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { ProfessionalsPage } from '../features/professionals/pages/ProfessionalsPage'
import { ServicesPage } from '../features/services/pages/ServicesPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'professionals', element: <ProfessionalsPage /> },
    ],
  },
])
