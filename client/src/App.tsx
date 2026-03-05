import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { AppShell } from './components/shell'
import { DashboardPage } from './sections/dashboard'
import { OrderListPage } from './sections/order-list/OrderListPage'
import { PickingPage } from './sections/picking-view/PickingPage'
import { OrderImportPage } from './sections/order-import'
import { LoginPage } from './sections/login/LoginPage'
import { PasswordChangeModal } from './components/PasswordChangeModal'
import { UserManagementModal } from './components/UserManagementModal'

function ProtectedRoutes() {
  const { t } = useTranslation()
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 dark:bg-stone-950">
        <p className="text-sm text-stone-500">{t('common.loading')}</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <AppContent />
}

function AppContent() {
  const navigate = useNavigate()
  const { user, logout, changePassword } = useAuth()
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [showUserManagement, setShowUserManagement] = useState(false)

  if (!user) return null

  return (
    <>
      <PasswordChangeModal
        open={showPasswordModal}
        onOpenChange={setShowPasswordModal}
        onChangePassword={changePassword}
      />
      {user && user.profile === 'administrator' && (
        <UserManagementModal
          open={showUserManagement}
          onOpenChange={setShowUserManagement}
        />
      )}
      <AppShell
        user={{
          id: user.id,
          name: user.displayName,
          profile: user.profile,
        }}
        onNavigate={(href) => navigate(href)}
        onPasswordChange={() => setShowPasswordModal(true)}
        onManageUsers={user.profile === 'administrator' ? () => setShowUserManagement(true) : undefined}
        onLogout={logout}
      >
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/order-list" element={<OrderListPage />} />
        <Route path="/picking/:orderId" element={<PickingPage />} />
        <Route path="/order-import" element={<OrderImportPage />} />
      </Routes>
    </AppShell>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/*" element={<ProtectedRoutes />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
