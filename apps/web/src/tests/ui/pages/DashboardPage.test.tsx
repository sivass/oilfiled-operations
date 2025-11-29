import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { render, screen } from '@testing-library/react'

import { AnalyticsEntity } from '@/domain/analytics/entities/AnalyticsEntity'
import DashboardPage from '@/ui/pages/DashboardPage'
import analyticsReducer from '@/infrastructure/store/slices/analyticsSlice'
import userSessionReducer from '@/infrastructure/store/slices/userSessionSlice'

const renderDashboard = () => {
  const entity = AnalyticsEntity.create({
    wellStatus: [
      { status: 'active', count: 4 },
      { status: 'offline', count: 1 },
      { status: 'maintenance', count: 2 },
    ],
    productionTrend: [],
    lastUpdated: 'today',
  })

  const store = configureStore({
    reducer: {
      analytics: analyticsReducer,
      userSession: userSessionReducer,
    },
      preloadedState: {
        analytics: { data: entity, status: 'succeeded' as const },
        userSession: {
          token: 'token',
          user: {
            id: '1',
            name: 'Ops Lead',
            email: 'lead@rig.io',
            role: 'supervisor' as const,
          },
          status: 'authenticated' as const,
        },
      },
  })

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    </Provider>,
  )
}

describe('DashboardPage', () => {
  it('renders analytics summary cards', () => {
    renderDashboard()
    expect(screen.getByText(/Field Performance Overview/)).toBeInTheDocument()
    expect(screen.getByText('Total wells')).toBeInTheDocument()
    expect(screen.getByText('7')).toBeInTheDocument()
  })
})

