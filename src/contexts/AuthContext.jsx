import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = async (email, password) => {
    setIsLoading(true)
    // Mock login
    setTimeout(() => {
      setUser({
        id: '1',
        email,
        name: 'Creator User',
        username: 'creatoruser',
        role: 'creator'
      })
      setIsLoading(false)
    }, 1000)
  }

  const signup = async (email, password, name, username) => {
    setIsLoading(true)
    // Mock signup
    setTimeout(() => {
      setUser({
        id: '1',
        email,
        name,
        username,
        role: 'creator'
      })
      setIsLoading(false)
    }, 1000)
  }

  const logout = () => {
    setUser(null)
  }

  const value = {
    user,
    login,
    signup,
    logout,
    isLoading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}