import { Navigate, Route, Routes } from 'react-router-dom'

import DashboardPage from '@/ui/pages/DashboardPage'
import LoginPage from '@/ui/pages/LoginPage'
import RegisterPage from '@/ui/pages/RegisterPage'
import ProtectedRoute from '@/ui/router/ProtectedRoute'

const AppRouter = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/dashboard" replace />} />
    <Route path="/login" element={<LoginPage />} />

    <Route element={<ProtectedRoute />}>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/dashboard/register" element={<RegisterPage />} />
    </Route>

    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes>
)

export default AppRouter

