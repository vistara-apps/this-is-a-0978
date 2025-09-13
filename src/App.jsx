import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { HomePage } from './pages/HomePage'
import { CreatorDashboard } from './pages/CreatorDashboard'
import { CreatorProfile } from './pages/CreatorProfile'
import { AuthProvider } from './contexts/AuthContext'

function App() {
  return (
    <AuthProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<CreatorDashboard />} />
          <Route path="/creator/:username" element={<CreatorProfile />} />
        </Routes>
      </AppShell>
    </AuthProvider>
  )
}

export default App