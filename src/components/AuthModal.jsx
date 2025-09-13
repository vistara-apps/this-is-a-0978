import React, { useState } from 'react'
import { Button } from './Button'
import { Input } from './Input'
import { useAuth } from '../contexts/AuthContext'

export function AuthModal({ onClose }) {
  const [isSignup, setIsSignup] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    username: ''
  })
  const [errors, setErrors] = useState({})
  const { login, signup, isLoading } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})

    try {
      if (isSignup) {
        await signup(formData.email, formData.password, formData.name, formData.username)
      } else {
        await login(formData.email, formData.password)
      }
      onClose()
    } catch (error) {
      setErrors({ general: error.message })
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-text">
          {isSignup ? 'Create Your Account' : 'Welcome Back'}
        </h2>
        <p className="mt-2 text-gray-400">
          {isSignup 
            ? 'Start monetizing your creativity today' 
            : 'Sign in to your CreatorFlow account'
          }
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignup && (
          <>
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
            <Input
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a unique username"
              required
            />
          </>
        )}
        
        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />
        
        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          required
        />

        {errors.general && (
          <p className="text-sm text-red-500">{errors.general}</p>
        )}

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          loading={isLoading}
        >
          {isSignup ? 'Create Account' : 'Sign In'}
        </Button>
      </form>

      <div className="text-center">
        <button
          onClick={() => setIsSignup(!isSignup)}
          className="text-primary hover:text-accent transition-colors"
        >
          {isSignup 
            ? 'Already have an account? Sign in' 
            : "Don't have an account? Sign up"
          }
        </button>
      </div>
    </div>
  )
}