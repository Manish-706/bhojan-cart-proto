import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { DashboardPage } from '@/pages/DashboardPage'
import { PlaceholderPage } from '@/pages/PlaceholderPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      {
        path: 'kitchen',
        element: (
          <PlaceholderPage
            title="Kitchen Operations"
            description="Manage kitchen workflows, prep schedules, and live order queues."
          />
        ),
      },
      {
        path: 'menus',
        element: (
          <PlaceholderPage
            title="Menus"
            description="Create and update thali menus, pricing, and availability."
          />
        ),
      },
      {
        path: 'customers',
        element: (
          <PlaceholderPage
            title="Customers"
            description="View subscriber profiles, order history, and support tickets."
          />
        ),
      },
      {
        path: 'messages',
        element: <PlaceholderPage title="Messages" />,
      },
      {
        path: 'payments',
        element: <PlaceholderPage title="Payments" />,
      },
      { path: 'labels', element: <PlaceholderPage title="Generate Labels" /> },
      { path: 'help', element: <PlaceholderPage title="Get Help" /> },
      { path: 'logout', element: <PlaceholderPage title="Logout" /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
